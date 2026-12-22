# Changed — Bundle Modifications Report (Part 120 / 134)

- **Updated at**: `2026-12-23T02:24 JST`
- **Part**: `120 / 134` (**417** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 119](part-119.md) · [Part 121 →](part-121.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (n07lhx.7a0e17e6 → txy4so.c1788b14 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1414 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8196` → after: `L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8155) · [Before (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8196)

```diff
-         this.deps.core.E_()
+         this.deps.core.JFF()
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8209` → after: `L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8168) · [Before (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8209)

```diff
-         this.deps = kk, this.state = nx.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (mk = kk.now) && void 0 !== mk ? mk : () => performance.now()
+         this.deps = FF, this.state = rZ.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (LF = FF.now) && void 0 !== LF ? LF : () => performance.now()
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8220` → after: `L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8179) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8220)

```diff
-         this.live && (this.viewerShown(!0 === (null === (mk = (Gk = this.deps).viewerOpen) || void 0 === mk ? void 0 : mk.call(Gk))), this.deps.client.recorderSession(kk, (0, FH.f)()))
+         this.live && (this.viewerShown(!0 === (null === (LF = (yF = this.deps).viewerOpen) || void 0 === LF ? void 0 : LF.call(yF))), this.deps.client.recorderSession(FF, (0, Yp.e)()))
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8227` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8186) · [Before (L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8227)

```diff
-         this.live && (this.state.recording || !0 !== (null === (kk = (mk = this.deps).viewerOpen) || void 0 === kk ? void 0 : kk.call(mk))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Uk.ld.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (FF = (LF = this.deps).viewerOpen) || void 0 === FF ? void 0 : FF.call(LF))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(eF.xd.ToggleRecording)) : this. … [truncated]
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8230` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8189) · [Before (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8230)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Uk.ld.SaveClip) : this.deps.notify(WH.c.appCantSave) : this.deps.notify(WH.c.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(eF.xd.SaveClip) : this.deps.notify(sp.b.appCantSave) : this.deps.notify(sp.b.clippingNotOn)
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8233` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8192) · [Before (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8233)

```diff
-         this.live && this.deps.client.recorderControl(kk ? Uk.ld.ViewerOpened : Uk.ld.ViewerClosed)
+         this.live && this.deps.client.recorderControl(FF ? eF.xd.ViewerOpened : eF.xd.ViewerClosed)
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8259` → after: `L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8218) · [Before (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8259)

```diff
-         this.deps.client.recorderOption(kk, void 0 === mk || null === mk ? null : null !== (Gk = JSON.stringify(mk)) && void 0 !== Gk ? Gk : null)
+         this.deps.client.recorderOption(FF, void 0 === LF || null === LF ? null : null !== (yF = JSON.stringify(LF)) && void 0 !== yF ? yF : null)
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8288` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8247) · [Before (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8288)

```diff
-         } = this.deps, hk = WH.c;
+         } = this.deps, VF = sp.b;
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8290` → after: `L8249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8249) · [Before (L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8290)

```diff
-           case Uk.hd.RecordingStarted:
+           case eF.wd.RecordingStarted:
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8297-L8298` → after: `L8256-L8257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8256-L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8256-L8257) · [Before (L8297-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8297-L8298)

```diff
-           case Uk.hd.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && Qk(hk.recordingStopped), this.saveState(Uk.yd.Recording, "saving");
+           case eF.wd.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && EF(VF.recordingStopped), this.saveState(eF.Ed.Recording, "saving");
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8300` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8259) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8300)

```diff
-           case Uk.hd.RecordingDiscarded:
+           case eF.wd.RecordingDiscarded:
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8303` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8262) · [Before (L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8303)

```diff
-           case Uk.hd.RecordingTurnedOff:
+           case eF.wd.RecordingTurnedOff:
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8306` → after: `L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8265) · [Before (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8306)

```diff
-           case Uk.hd.LimitReached:
+           case eF.wd.LimitReached:
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8309-L8310` → after: `L8268-L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8268-L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8268-L8269) · [Before (L8309-L8310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8309-L8310)

```diff
-           case Uk.hd.ClipSaved:
-             this.saveState(Uk.yd.Clip, "saving");
+           case eF.wd.ClipSaved:
+             this.saveState(eF.Ed.Clip, "saving");
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8312` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8271) · [Before (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8312)

```diff
-           case Uk.hd.ClipEmpty:
+           case eF.wd.ClipEmpty:
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8315` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8274) · [Before (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8315)

```diff
-           case Uk.hd.ClippingNotOn:
+           case eF.wd.ClippingNotOn:
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8318` → after: `L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8277) · [Before (L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8318)

```diff
-           case Uk.hd.Disallowed:
+           case eF.wd.Disallowed:
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8321` → after: `L8280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8280) · [Before (L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8321)

```diff
-           case Uk.hd.ClippingOn:
+           case eF.wd.ClippingOn:
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8328` → after: `L8287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8287) · [Before (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8328)

```diff
-           case Uk.hd.ClippingOff:
+           case eF.wd.ClippingOff:
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8335` → after: `L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8294) · [Before (L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8335)

```diff
-           case Uk.hd.ClipSettingsChanged:
+           case eF.wd.ClipSettingsChanged:
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8341` → after: `L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8300) · [Before (L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8341)

```diff
-           case Uk.hd.SaveBusy:
+           case eF.wd.SaveBusy:
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8344` → after: `L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8303) · [Before (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8344)

```diff
-           case Uk.hd.CloseViewerFirst:
+           case eF.wd.CloseViewerFirst:
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8349-L8350` → after: `L8308-L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8308-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8308-L8309) · [Before (L8349-L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8349-L8350)

```diff
-         if (!this.deps.canDownload()) return this.saveState(kk, "failed"), void this.deps.notify(WH.c.appCantSave);
-         this.deps.download(mk), this.saveState(kk, "done"), this.deps.notify(kk === Uk.yd.Clip ? WH.c.clipSaved : WH.c.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(FF, "failed"), void this.deps.notify(sp.b.appCantSave);
+         this.deps.download(LF), this.saveState(FF, "done"), this.deps.notify(FF === eF.Ed.Clip ? sp.b.clipSaved : sp.b.recordingSaved)
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8353` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8312) · [Before (L8353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8353)

```diff
-         this.saveState(kk, "failed"), this.deps.notify(kk === Uk.yd.Clip ? WH.c.clipFailed : WH.c.recordingFailed)
+         this.saveState(FF, "failed"), this.deps.notify(FF === eF.Ed.Clip ? sp.b.clipFailed : sp.b.recordingFailed)
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8356` → after: `L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8315) · [Before (L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8356)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(nx.c)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(rZ.b)
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8378` → after: `L8337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8337) · [Before (L8378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8378)

```diff
-         if (mk + cx.Cb > Gk) return null;
+         if (LF + EZ.yb > yF) return null;
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8380` → after: `L8339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8339) · [Before (L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8380)

```diff
-         if (mk += cx.Cb, Qk !== Uk.Zc) {
+         if (LF += EZ.yb, EF !== eF.id) {
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8385` → after: `L8344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8344) · [Before (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8385)

```diff
-       return mk === Gk ? hk : null
+       return LF === yF ? VF : null
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8402` → after: `L8361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8361) · [Before (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8402)

```diff
-               case Uk.Cd.Cleared:
+               case eF.Hd.Cleared:
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8404` → after: `L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8363) · [Before (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8404)

```diff
-               case Uk.Cd.Text:
+               case eF.Hd.Text:
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8406` → after: `L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8365) · [Before (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8406)

```diff
-               case Uk.Cd.Int:
+               case eF.Hd.Int:
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8408` → after: `L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8367) · [Before (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8408)

```diff
-               case Uk.Cd.Double:
+               case eF.Hd.Double:
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8423` → after: `L8382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8382) · [Before (L8423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8423)

```diff
-               case Uk.Ed.FlyingText: {
+               case eF.Id.FlyingText: {
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8427-L8428` → after: `L8386-L8387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8386-L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8386-L8387) · [Before (L8427-L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8427-L8428)

```diff
-                   Rc: Gk,
-                   oc: Qk,
+                   eU: yF,
+                   GU: EF,
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8433` → after: `L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8392) · [Before (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8433)

```diff
-               case Uk.Ed.PlayerKilled: {
+               case eF.Id.PlayerKilled: {
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8443` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8402) · [Before (L8443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8443)

```diff
-               case Uk.Ed.Killfeed: {
+               case eF.Id.Killfeed: {
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8485` → after: `L8444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8444) · [Before (L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8485)

```diff
-       return (kk, mk, ck, xk) => !(kk < Uk.ob.ReplayFailed || kk > Uk.ob.RecorderEvent) && (Gk = mk, Qk = !0, (0, lk.ae)(kk, mk, ck, xk, hk) && Qk)
+       return (FF, LF, UF, ZF) => !(FF < eF.lb.ReplayFailed || FF > eF.lb.RecorderEvent) && (yF = LF, EF = !0, (0, vF.ae)(FF, LF, UF, ZF, VF) && EF)
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8501` → after: `L8460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8460) · [Before (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8501)

```diff
-               if (hk + Uk.kb > Gk.byteLength) throw new Error(`the recorder module's events end mid-head at ${hk}`);
+               if (VF + eF.kb > yF.byteLength) throw new Error(`the recorder module's events end mid-head at ${VF}`);
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8506-L8507` → after: `L8465-L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8465-L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8465-L8466) · [Before (L8506-L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8506-L8507)

```diff
-               if (Hk + xk > Gk.byteLength || !mk(ck, Qk, Hk, xk)) throw new Error(`the recorder module wrote a malformed event ${ck} (${xk} bytes) at ${hk}`);
-               hk = Hk + (0, Uk.Le)(xk)
+               if (pF + ZF > yF.byteLength || !LF(UF, EF, pF, ZF)) throw new Error(`the recorder module wrote a malformed event ${UF} (${ZF} bytes) at ${VF}`);
+               VF = pF + (0, eF.Qe)(ZF)
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8525` → after: `L8484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8484) · [Before (L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8525)

```diff
-         const Gk = null !== (mk = this.parts.get(kk.save)) && void 0 !== mk ? mk : [];
+         const yF = null !== (LF = this.parts.get(FF.save)) && void 0 !== LF ? LF : [];
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8549` → after: `L8508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8508) · [Before (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8549)

```diff
-       return Gk.e(84).then((() => Gk(65264)))
+       return yF.e(84).then((() => yF(65220)))
```

#### 840. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8570` → after: `L8529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8529) · [Before (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8570)

```diff
-           canDownload: null !== (mk = kk.canDownload) && void 0 !== mk ? mk : () => !0,
+           canDownload: null !== (LF = FF.canDownload) && void 0 !== LF ? LF : () => !0,
```

#### 841. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8576` → after: `L8535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8535) · [Before (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8576)

```diff
-             mk === Uk.yd.Edited ? null === (Qk = this.viewer) || void 0 === Qk || Qk.saveDone(Gk) : this.recorder.fileReady(mk, Gk)
+             LF === eF.Ed.Edited ? null === (EF = this.viewer) || void 0 === EF || EF.saveDone(yF) : this.recorder.fileReady(LF, yF)
```

#### 842. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8608` → after: `L8567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8567) · [Before (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8608)

```diff
-               case Uk.hd.FileDiscarded:
+               case eF.wd.FileDiscarded:
```

#### 843. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8611` → after: `L8570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8570) · [Before (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8611)

```diff
-               case Uk.hd.SaveFailed:
+               case eF.wd.SaveFailed:
```

#### 844. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8614` → after: `L8573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8573) · [Before (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8614)

```diff
-               case Uk.hd.SaveBusy:
+               case eF.wd.SaveBusy:
```

#### 845. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8637` → after: `L8596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8596) · [Before (L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8637)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (kk = this.deps.loadViewer) && void 0 !== kk ? kk : dJ)().catch((kk => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (FF = this.deps.loadViewer) && void 0 !== FF ? FF : uu)().catch((FF => {
```

#### 846. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8655` → after: `L8614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8614) · [Before (L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8655)

```diff
-           kk > 0 && this.recorder.kM()
+           FF > 0 && this.recorder.Kr()
```

#### 847. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8667` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8626) · [Before (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8667)

```diff
-         kk === Uk.yd.Edited ? null === (mk = this.viewer) || void 0 === mk || mk.saveFailed(!1) : this.recorder.failed(kk)
+         FF === eF.Ed.Edited ? null === (LF = this.viewer) || void 0 === LF || LF.saveFailed(!1) : this.recorder.failed(FF)
```

#### 848. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8670-L8673` → after: `L8629-L8632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8629-L8632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8629-L8632) · [Before (L8670-L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8670-L8673)

```diff
-     var jJ = Gk(44002),
-       MJ = Gk(44010),
-       nJ = Gk(7799),
-       eJ = Gk(44199);
+     var Nu = yF(44080),
+       ru = yF(44092),
+       Au = yF(7766),
+       Cu = yF(44276);
```

#### 849. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8680` → after: `L8639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8639) · [Before (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8680)

```diff
-         const Gk = (0, IG.g)(0, performance.now()),
+         const yF = (0, gy.l)(0, performance.now()),
```

#### 850. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8683` → after: `L8642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8642) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8683)

```diff
-           (0, IG.l)(Uk.Mb.MouseDown, 0, 0, 0, Gk), (0, IG.l)(Uk.Mb.MouseMove, 0, kk * Qk, mk * Qk, 0), (0, IG.l)(Uk.Mb.MouseUp, 0, 0, 0, Gk)
+           (0, gy.r)(eF.Rb.MouseDown, 0, 0, 0, yF), (0, gy.r)(eF.Rb.MouseMove, 0, FF * EF, LF * EF, 0), (0, gy.r)(eF.Rb.MouseUp, 0, 0, 0, yF)
```

#### 851. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8688` → after: `L8647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8647) · [Before (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8688)

```diff
-         this.analogue[0] = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.x) && void 0 !== mk ? mk : 0, this.analogue[1] = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.y) && void 0 !== Gk ? Gk : 0, this.send()
+         this.analogue[0] = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.x) && void 0 !== LF ? LF : 0, this.analogue[1] = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.y) && void 0 !== yF ? yF : 0, this.send()
```

#### 852. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8691-L8692` → after: `L8650-L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8650-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8650-L8651) · [Before (L8691-L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8691-L8692)

```diff
-         const Gk = "freeCamUp" === kk ? lk.Zb.Up : lk.Zb.Down;
-         this.keys = mk ? this.keys | Gk : this.keys & ~Gk, this.send()
+         const yF = "freeCamUp" === FF ? vF.Mb.Up : vF.Mb.Down;
+         this.keys = LF ? this.keys | yF : this.keys & ~yF, this.send()
```

#### 853. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8699` → after: `L8658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8658) · [Before (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8699)

```diff
-         this.unsent = null !== kk && !(0, lk.re)(kk, 0, this.analogue, this.keys)
+         this.unsent = null !== FF && !(0, vF.ve)(FF, 0, this.analogue, this.keys)
```

#### 854. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8702-L8708` → after: `L8661-L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8661-L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8661-L8667) · [Before (L8702-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8702-L8708)

```diff
-     var UJ = Gk(6534),
-       gJ = Gk(1109),
-       lJ = Gk(110),
-       pJ = Gk(13151),
-       qJ = Gk(39041),
-       CJ = Gk(12995),
-       oJ = Gk(5919);
+     var Gu = yF(6538),
+       eu = yF(1070),
+       bu = yF(104),
+       vu = yF(13127),
+       Qu = yF(39205),
+       Mu = yF(12972),
+       wu = yF(5899);
```

#### 855. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8712` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8671) · [Before (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8712)

```diff
-         mk = (0, gJ.s)(kk);
+         LF = (0, eu.w)(FF);
```

#### 856. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8714` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8673) · [Before (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8714)

```diff
-         mouse: (0, lJ.isMobile)() ? mk : kk.mouseSensitivity,
+         mouse: (0, bu.isMobile)() ? LF : FF.mouseSensitivity,
```

#### 857. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8716` → after: `L8675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8675) · [Before (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8716)

```diff
-         fovPercent: (0, gJ.j)(kk)
+         fovPercent: (0, eu.l)(FF)
```

#### 858. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8721` → after: `L8680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8680) · [Before (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8721)

```diff
-       const kk = (0, pJ.b)(),
+       const FF = (0, vu.e)(),
```

#### 859. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8723` → after: `L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8682) · [Before (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8723)

```diff
-       return mk > 0 ? kk / mk : 1
+       return LF > 0 ? FF / LF : 1
```

#### 860. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8742` → after: `L8701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8701) · [Before (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8742)

```diff
-           cellLight: (0, UJ.l)("cellLight") ? (0, UJ.l)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, Gu.i)("cellLight") ? (0, Gu.i)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 861. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8744` → after: `L8703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8703) · [Before (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8744)

```diff
-         Gk && (0, Uk.te)(Gk) === (0, Uk.te)(xk) && Gk.fogChunks === hk || (Gk = xk, kk.setEnvPrefs(Gk))
+         yF && (0, eF.ye)(yF) === (0, eF.ye)(ZF) && yF.fogChunks === VF || (yF = ZF, FF.setEnvPrefs(yF))
```

#### 862. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8758` → after: `L8717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8717) · [Before (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8758)

```diff
-             touchWalk: !(0, CJ.h)(),
+             touchWalk: !(0, Mu.e)(),
```

#### 863. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8760-L8761` → after: `L8719-L8720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8719-L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8719-L8720) · [Before (L8760-L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8760-L8761)

```diff
-             nametagCutDistance: (0, qJ.d)(),
-             plainOthers: (0, oJ.l)()
+             nametagCutDistance: (0, Qu.f)(),
+             plainOthers: (0, wu.j)()
```

#### 864. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8764` → after: `L8723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8723) · [Before (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8764)

```diff
-         (0, xk.Xc)(hk, mk) || (hk = mk, kk.setUiPrefs(mk))
+         (0, ZF.dd)(VF, LF) || (VF = LF, FF.setUiPrefs(LF))
```

#### 865. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8769` → after: `L8728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8728) · [Before (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8769)

```diff
-         (0, xk.Xc)(Hk, mk) || (Hk = mk, kk.setLookPrefs(mk))
+         (0, ZF.dd)(pF, LF) || (pF = LF, FF.setLookPrefs(LF))
```

#### 866. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8772` → after: `L8731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8731) · [Before (L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8772)

```diff
-       const Zk = [(0, Jk.n)("appManagerUpdated|soundVolume", mk), (0, Jk.n)("appManagerUpdated|soundOnFromAd", mk), (0, Jk.n)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const NF = [(0, uF.l)("appManagerUpdated|soundVolume", LF), (0, uF.l)("appManagerUpdated|soundOnFromAd", LF), (0, uF.l)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 867. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8774` → after: `L8733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8733) · [Before (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8774)

```diff
-       })), (0, Jk.n)(CJ.d, ck), (0, Jk.n)("appManagerUpdated|enabledDebugFeatures", Qk), (0, Jk.n)("appManagerUpdated|areNametagsHidden", ck), (0, Jk.n)("appManagerUpdated|showDistantNametags", ck), (0, gJ.t)(dk)];
+       })), (0, uF.l)(Mu.b, UF), (0, uF.l)("appManagerUpdated|enabledDebugFeatures", EF), (0, uF.l)("appManagerUpdated|areNametagsHidden", UF), (0, uF.l)("appManagerUpdated|showDistantNametags", UF), (0, eu.x)(HF)];
```

#### 868. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8779-L8784` → after: `L8738-L8743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8738-L8743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8738-L8743) · [Before (L8779-L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8779-L8784)

```diff
-     var iJ = Gk(44174),
-       IJ = Gk(44176);
-     var TJ = (0, IJ.e)("lend"),
-       vJ = (0, IJ.e)("starting"),
-       SJ = (0, IJ.e)("generation"),
-       uJ = (0, IJ.e)("end");
+     var gu = yF(44241),
+       fu = yF(44245);
+     var tu = (0, fu.b)("lend"),
+       Xu = (0, fu.b)("starting"),
+       ku = (0, fu.b)("generation"),
+       Pu = (0, fu.b)("end");
```

#### 869. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8801` → after: `L8760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8760) · [Before (L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8801)

```diff
-         return null !== (0, iJ.d)(this, TJ)[TJ] || (0, iJ.d)(this, vJ)[vJ]
+         return null !== (0, gu.e)(this, tu)[tu] || (0, gu.e)(this, Xu)[Xu]
```

#### 870. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8805-L8806` → after: `L8764-L8765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8764-L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8764-L8765) · [Before (L8805-L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8805-L8806)

```diff
-         const mk = (0, iJ.d)(this, SJ)[SJ];
-         (0, iJ.d)(this, vJ)[vJ] = !0;
+         const LF = (0, gu.e)(this, ku)[ku];
+         (0, gu.e)(this, Xu)[Xu] = !0;
```

#### 871. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8810` → after: `L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8769) · [Before (L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8810)

```diff
-           (0, iJ.d)(this, vJ)[vJ] = !1
+           (0, gu.e)(this, Xu)[Xu] = !1
```

#### 872. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8812` → after: `L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8771) · [Before (L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8812)

```diff
-         if (mk !== (0, iJ.d)(this, SJ)[SJ]) return "refused";
+         if (LF !== (0, gu.e)(this, ku)[ku]) return "refused";
```

#### 873. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8821-L8822` → after: `L8780-L8781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8780-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8780-L8781) · [Before (L8821-L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8821-L8822)

```diff
-           0 !== Hk ? (new Uint8Array(mk.buffer, Hk, xk.length).set(xk), kk.lmk(Gk.headLen, Qk, hk) && (ck = "sealing")) : ck = "tooLarge"
-         }), !0), "sealing" !== ck ? (Gk.end(), ck) : ((0, iJ.d)(this, TJ)[TJ] = Gk, "sealing")
+           0 !== pF ? (new Uint8Array(LF.buffer, pF, ZF.length).set(ZF), FF.OLF(yF.headLen, EF, VF) && (UF = "sealing")) : UF = "tooLarge"
+         }), !0), "sealing" !== UF ? (yF.end(), UF) : ((0, gu.e)(this, tu)[tu] = yF, "sealing")
```

#### 874. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8825` → after: `L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8784) · [Before (L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8825)

```diff
-         const kk = (0, iJ.d)(this, TJ)[TJ];
+         const FF = (0, gu.e)(this, tu)[tu];
```

#### 875. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8830-L8832` → after: `L8789-L8791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8789-L8791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8789-L8791) · [Before (L8830-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8830-L8832)

```diff
-             mk = kk.pmk(), mk > 0 && (Gk = kk.qmk())
-           }))) return (0, iJ.d)(this, uJ)[uJ](kk, "stopped");
-         if (mk < 0) return (0, iJ.d)(this, uJ)[uJ](kk, "read");
+             LF = FF.jLF(), LF > 0 && (yF = FF.YLF())
+           }))) return (0, gu.e)(this, Pu)[Pu](FF, "stopped");
+         if (LF < 0) return (0, gu.e)(this, Pu)[Pu](FF, "read");
```

#### 876. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8842` → after: `L8801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8801) · [Before (L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8842)

```diff
-           kk.Cmk()
+           FF.xLF()
```

#### 877. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8844` → after: `L8803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8803) · [Before (L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8844)

```diff
-         const xk = (0, iJ.d)(this, uJ)[uJ](kk, ck ? "givenUp" : "stopped");
+         const ZF = (0, gu.e)(this, Pu)[Pu](FF, UF ? "givenUp" : "stopped");
```

#### 878. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8848-L8849` → after: `L8807-L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8807-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8807-L8808) · [Before (L8848-L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8848-L8849)

```diff
-         (0, iJ.d)(this, SJ)[SJ]++;
-         const kk = (0, iJ.d)(this, TJ)[TJ];
+         (0, gu.e)(this, ku)[ku]++;
+         const FF = (0, gu.e)(this, tu)[tu];
```

#### 879. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8851-L8852` → after: `L8810-L8811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8810-L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8810-L8811) · [Before (L8851-L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8851-L8852)

```diff
-           kk.Cmk()
-         })), (0, iJ.d)(this, uJ)[uJ](kk, "stopped"))
+           FF.xLF()
+         })), (0, gu.e)(this, Pu)[Pu](FF, "stopped"))
```

#### 880. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8857` → after: `L8816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8816) · [Before (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8857)

```diff
-       return (0, iJ.d)(this, TJ)[TJ] = null, kk.end(), mk
+       return (0, gu.e)(this, tu)[tu] = null, FF.end(), LF
```

#### 881. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8878` → after: `L8837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8837) · [Before (L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8878)

```diff
-         if (kk.busy() || !EJ(kk.memoryBytes(), kk.clipSeconds())) return "Sj";
+         if (FF.busy() || !Wu(FF.memoryBytes(), FF.clipSeconds())) return "Ar";
```

#### 882. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8886` → after: `L8845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8845) · [Before (L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8886)

```diff
-         if (!Gk) return kk.trapped() ? "trapped" : kk.Xe() ? "Xe" : "failed";
+         if (!yF) return FF.trapped() ? "trapped" : FF.yJ() ? "yJ" : "failed";
```

#### 883. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8894` → after: `L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8853) · [Before (L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8894)

```diff
-       tJ = new Set([Uk.ld.ToggleRecording, Uk.ld.SaveClip]);
+       zu = new Set([eF.xd.ToggleRecording, eF.xd.SaveClip]);
```

#### 884. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8897-L8945` → after: `L8856-L8904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8856-L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8856-L8904) · [Before (L8897-L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8897-L8945)

```diff
-     var WJ = (0, IJ.e)("bindings"),
-       VJ = (0, IJ.e)("module"),
-       zJ = (0, IJ.e)("memory"),
-       AJ = (0, IJ.e)("trapped"),
-       yJ = (0, IJ.e)("busyAtStep"),
-       FJ = (0, IJ.e)("Xe"),
-       fJ = (0, IJ.e)("recycleDue"),
-       rJ = (0, IJ.e)("loading"),
-       sJ = (0, IJ.e)("generation"),
-       kd = (0, IJ.e)("viewDrawn"),
-       md = (0, IJ.e)("refusedByGame"),
-       Gd = (0, IJ.e)("loadedAhead"),
-       Qd = (0, IJ.e)("clip"),
-       hd = (0, IJ.e)("session"),
-       cd = (0, IJ.e)("control"),
-       xd = (0, IJ.e)("deferred"),
- ... (33 more removed lines; see GitHub link above)
+     var su = (0, fu.b)("bindings"),
+       Su = (0, fu.b)("module"),
+       lu = (0, fu.b)("memory"),
+       Ou = (0, fu.b)("trapped"),
+       ju = (0, fu.b)("busyAtStep"),
+       Yu = (0, fu.b)("yJ"),
+       xu = (0, fu.b)("recycleDue"),
+       Tu = (0, fu.b)("loading"),
+       iu = (0, fu.b)("generation"),
+       du = (0, fu.b)("viewDrawn"),
+       FH = (0, fu.b)("refusedByGame"),
+       LH = (0, fu.b)("loadedAhead"),
+       yH = (0, fu.b)("clip"),
+       EH = (0, fu.b)("session"),
+       VH = (0, fu.b)("control"),
+       UH = (0, fu.b)("deferred"),
+ ... (33 more added lines; see GitHub link above)
```

#### 885. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9066-L9067` → after: `L9025-L9026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9025-L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9025-L9026) · [Before (L9066-L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9066-L9067)

```diff
-         }), (0, iJ.d)(this, Zd)[Zd] = new DJ({
-           ensureLoaded: () => (0, iJ.d)(this, Cd)[Cd]("edited"),
+         }), (0, gu.e)(this, HH)[HH] = new nu({
+           ensureLoaded: () => (0, gu.e)(this, MH)[MH]("edited"),
```

#### 886. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9069-L9070` → after: `L9028-L9029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9028-L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9028-L9029) · [Before (L9069-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9069-L9070)

```diff
-             mk && (0, iJ.d)(this, Md)[Md]("an edited save's stage");
-             const Gk = (0, iJ.d)(this, bd)[bd](((mk, Gk) => (kk(mk, Gk), !0)));
+             LF && (0, gu.e)(this, rH)[rH]("an edited save's stage");
+             const yF = (0, gu.e)(this, cH)[cH](((LF, yF) => (FF(LF, yF), !0)));
```

#### 887. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9078` → after: `L9037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9037) · [Before (L9078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9078)

```diff
-         return null !== (0, iJ.d)(this, VJ)[VJ]
+         return null !== (0, gu.e)(this, Su)[Su]
```

#### 888. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9081` → after: `L9040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9040) · [Before (L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9081)

```diff
-         return (0, iJ.d)(this, AJ)[AJ]
+         return (0, gu.e)(this, Ou)[Ou]
```

#### 889. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9084` → after: `L9043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9043) · [Before (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9084)

```diff
-         return (0, iJ.d)(this, yJ)[yJ]
+         return (0, gu.e)(this, ju)[ju]
```

#### 890. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9087` → after: `L9046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9046) · [Before (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9087)

```diff
-         return null !== (0, iJ.d)(this, rJ)[rJ]
+         return null !== (0, gu.e)(this, Tu)[Tu]
```

#### 891. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9090` → after: `L9049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9049) · [Before (L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9090)

```diff
-         (0, iJ.d)(this, FJ)[FJ] || (0, iJ.d)(this, AJ)[AJ] || (0, iJ.d)(this, VJ)[VJ] || (0, iJ.d)(this, rJ)[rJ] || this.deps.prefetch()
+         (0, gu.e)(this, Yu)[Yu] || (0, gu.e)(this, Ou)[Ou] || (0, gu.e)(this, Su)[Su] || (0, gu.e)(this, Tu)[Tu] || this.deps.prefetch()
```

#### 892. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9093` → after: `L9052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9052) · [Before (L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9093)

```diff
-         (0, iJ.d)(this, kd)[kd] = !0, (0, iJ.d)(this, Xd)[Xd]("clip")
+         (0, gu.e)(this, du)[du] = !0, (0, gu.e)(this, JH)[JH]("clip")
```

#### 893. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9096` → after: `L9055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9055) · [Before (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9096)

```diff
-         (0, iJ.d)(this, md)[md] && (0, iJ.d)(this, Xd)[Xd]("gate")
+         (0, gu.e)(this, FH)[FH] && (0, gu.e)(this, JH)[JH]("gate")
```

#### 894. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9099` → after: `L9058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9058) · [Before (L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9099)

```diff
-         (0, iJ.d)(this, pd)[pd]()
+         (0, gu.e)(this, vH)[vH]()
```

#### 895. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9102` → after: `L9061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9061) · [Before (L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9102)

```diff
-         (0, iJ.d)(this, Qd)[Qd] = {
+         (0, gu.e)(this, yH)[yH] = {
```

#### 896. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9105` → after: `L9064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9064) · [Before (L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9105)

```diff
-         }, (0, iJ.d)(this, Sd)[Sd](Uk.fd.Prefs, wJ(kk, mk)), kk || (0, iJ.d)(this, pd)[pd](), (0, iJ.d)(this, Xd)[Xd]("clip")
+         }, (0, gu.e)(this, XH)[XH](eF.sd.Prefs, Du(FF, LF)), FF || (0, gu.e)(this, vH)[vH](), (0, gu.e)(this, JH)[JH]("clip")
```

#### 897. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9112` → after: `L9071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9071) · [Before (L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9112)

```diff
-           if (!(0, iJ.d)(this, AJ)[AJ]) return (0, iJ.d)(this, VJ)[VJ] ? void(0, iJ.d)(this, Sd)[Sd](Uk.fd.Control, mk) : ((0, iJ.d)(this, cd)[cd] = mk, void(0, iJ.d)(this, qd)[qd]("press"));
+           if (!(0, gu.e)(this, Ou)[Ou]) return (0, gu.e)(this, Su)[Su] ? void(0, gu.e)(this, XH)[XH](eF.sd.Control, LF) : ((0, gu.e)(this, VH)[VH] = LF, void(0, gu.e)(this, QH)[QH]("press"));
```

#### 898. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9114` → after: `L9073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9073) · [Before (L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9114)

```diff
-         } else(0, iJ.d)(this, FJ)[FJ] || this.deps.coreCommand(Uk.fd.Control, mk)
+         } else(0, gu.e)(this, Yu)[Yu] || this.deps.coreCommand(eF.sd.Control, LF)
```

#### 899. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9117` → after: `L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9076) · [Before (L9117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9117)

```diff
-         (0, iJ.d)(this, hd)[hd] = kk, (0, iJ.d)(this, jd)[jd](kk)
+         (0, gu.e)(this, EH)[EH] = FF, (0, gu.e)(this, NH)[NH](FF)
```

#### 900. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9120` → after: `L9079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9079) · [Before (L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9120)

```diff
-         (0, iJ.d)(this, Sd)[Sd](Uk.fd.FilePartDone, function(kk, mk) {
+         (0, gu.e)(this, XH)[XH](eF.sd.FilePartDone, function(FF, LF) {
```

#### 901. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9127` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9086) · [Before (L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9127)

```diff
-         return (0, iJ.d)(this, Sd)[Sd](Uk.fd.FileDone, function(kk) {
+         return (0, gu.e)(this, XH)[XH](eF.sd.FileDone, function(FF) {
```

#### 902. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9130` → after: `L9089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9089) · [Before (L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9130)

```diff
-         }(kk)), (0, iJ.d)(this, Rd)[Rd]()
+         }(FF)), (0, gu.e)(this, aH)[aH]()
```

#### 903. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9133` → after: `L9092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9092) · [Before (L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9133)

```diff
-         return (0, iJ.d)(this, Md)[Md]("saveEdited"), (0, iJ.d)(this, Zd)[Zd].start(kk)
+         return (0, gu.e)(this, rH)[rH]("saveEdited"), (0, gu.e)(this, HH)[HH].start(FF)
```

#### 904. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9136-L9142` → after: `L9095-L9101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9095-L9101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9095-L9101) · [Before (L9136-L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9136-L9142)

```diff
-         if (!(0, iJ.d)(this, VJ)[VJ]) return;
-         "read" === (0, iJ.d)(this, Zd)[Zd].beforeRecorderStep() && (0, iJ.d)(this, Rd)[Rd]();
-         const kk = (0, iJ.d)(this, fJ)[fJ];
-         (0, iJ.d)(this, fJ)[fJ] = null;
-         const mk = (0, iJ.d)(this, VJ)[VJ],
-           Gk = (0, iJ.d)(this, zJ)[zJ];
-         if (!mk || !Gk) return void(null === kk || void 0 === kk || kk.resolve((0, iJ.d)(this, AJ)[AJ] ? "trapped" : "Sj"));
+         if (!(0, gu.e)(this, Su)[Su]) return;
+         "read" === (0, gu.e)(this, HH)[HH].beforeRecorderStep() && (0, gu.e)(this, aH)[aH]();
+         const FF = (0, gu.e)(this, xu)[xu];
+         (0, gu.e)(this, xu)[xu] = null;
+         const LF = (0, gu.e)(this, Su)[Su],
+           yF = (0, gu.e)(this, lu)[lu];
+         if (!LF || !yF) return void(null === FF || void 0 === FF || FF.resolve((0, gu.e)(this, Ou)[Ou] ? "trapped" : "Ar"));
```

#### 905. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9145` → after: `L9104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9104) · [Before (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9145)

```diff
-         } = this.deps, hk = Qk.T_(2);
+         } = this.deps, VF = EF.AFF(2);
```

#### 906. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9150-L9151` → after: `L9109-L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9109-L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9109-L9110) · [Before (L9150-L9151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9150-L9151)

```diff
-           const kk = (0, iJ.d)(this, Yd)[Yd]();
-           dk = null !== (jk = kk[hk >>> 2]) && void 0 !== jk ? jk : 0, Zk = null !== (Mk = kk[1 + (hk >>> 2)]) && void 0 !== Mk ? Mk : 0
+           const FF = (0, gu.e)(this, DH)[DH]();
+           HF = null !== (rF = FF[VF >>> 2]) && void 0 !== rF ? rF : 0, NF = null !== (AF = FF[1 + (VF >>> 2)]) && void 0 !== AF ? AF : 0
```

#### 907. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9156` → after: `L9115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9115) · [Before (L9156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9156)

```diff
-             0 !== kk && (0, iJ.d)(this, Od)[Od](Gk).set((0, iJ.d)(this, Ed)[Ed]().subarray(dk, dk + Zk), kk)
+             0 !== FF && (0, gu.e)(this, WH)[WH](yF).set((0, gu.e)(this, IH)[IH]().subarray(HF, HF + NF), FF)
```

#### 908. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9158` → after: `L9117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9117) · [Before (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9158)

```diff
-           ck = mk.step(), xk = mk.Lmk(), Hk = mk.imk(), Jk = mk.Imk()
+           UF = LF.step(), ZF = LF.FyF(), pF = LF.LyF(), uF = LF.yyF()
```

#### 909. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9160` → after: `L9119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9119) · [Before (L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9160)

```diff
-           if (!(0, iJ.d)(this, Bd)[Bd](ek)) throw null === kk || void 0 === kk || kk.resolve("Sj"), ek;
+           if (!(0, gu.e)(this, hH)[hH](JF)) throw null === FF || void 0 === FF || FF.resolve("Ar"), JF;
```

#### 910. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9164-L9165` → after: `L9123-L9124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9123-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9123-L9124) · [Before (L9164-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9164-L9165)

```diff
-           const kk = Qk.L_(2, ck);
-           0 !== kk && (0, iJ.d)(this, Ed)[Ed]().set((0, iJ.d)(this, Od)[Od](Gk).subarray(xk, xk + ck), kk)
+           const FF = EF.NFF(2, UF);
+           0 !== FF && (0, gu.e)(this, IH)[IH]().set((0, gu.e)(this, WH)[WH](yF).subarray(ZF, ZF + UF), FF)
```

#### 911. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9168` → after: `L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9127) · [Before (L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9168)

```diff
-           (0, iJ.d)(this, xd)[xd] = [];
+           (0, gu.e)(this, UH)[UH] = [];
```

#### 912. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9172` → after: `L9131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9131) · [Before (L9172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9172)

```diff
-             throw null === kk || void 0 === kk || kk.resolve("Sj"), ek
+             throw null === FF || void 0 === FF || FF.resolve("Ar"), JF
```

#### 913. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9174-L9176` → after: `L9133-L9135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9133-L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9133-L9135) · [Before (L9174-L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9174-L9176)

```diff
-             const kk = (0, iJ.d)(this, xd)[xd];
-             (0, iJ.d)(this, xd)[xd] = null;
-             for (const [mk, Gk] of kk)(0, iJ.d)(this, Sd)[Sd](mk, Gk)
+             const FF = (0, gu.e)(this, UH)[UH];
+             (0, gu.e)(this, UH)[UH] = null;
+             for (const [LF, yF] of FF)(0, gu.e)(this, XH)[XH](LF, yF)
```

#### 914. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9179-L9181` → after: `L9138-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9138-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9138-L9140) · [Before (L9179-L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9179-L9181)

```diff
-         const nk = (0, iJ.d)(this, ed)[ed]();
-         if (!(0, iJ.d)(this, nd)[nd]() && !nk) return (0, iJ.d)(this, ud)[ud](), void(null === kk || void 0 === kk || kk.resolve("Sj"));
-         nk !== (0, iJ.d)(this, yJ)[yJ] && null !== (0, iJ.d)(this, VJ)[VJ] && ((0, iJ.d)(this, yJ)[yJ] = nk, this.deps.busyOrModuleChanged()), null === kk || void 0 === kk || kk.resolve((0, iJ.d)(this, vd)[vd]())
+         const CF = (0, gu.e)(this, CH)[CH]();
+         if (!(0, gu.e)(this, AH)[AH]() && !CF) return (0, gu.e)(this, kH)[kH](), void(null === FF || void 0 === FF || FF.resolve("Ar"));
+         CF !== (0, gu.e)(this, ju)[ju] && null !== (0, gu.e)(this, Su)[Su] && ((0, gu.e)(this, ju)[ju] = CF, this.deps.busyOrModuleChanged()), null === FF || void 0 === FF || FF.resolve((0, gu.e)(this, tH)[tH]())
```

#### 915. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9184` → after: `L9143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9143) · [Before (L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9184)

```diff
-         (0, iJ.d)(this, FJ)[FJ] = !0, (0, iJ.d)(this, ud)[ud]()
+         (0, gu.e)(this, Yu)[Yu] = !0, (0, gu.e)(this, kH)[kH]()
```

#### 916. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9189` → after: `L9148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9148) · [Before (L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9189)

```diff
-       (0, iJ.d)(this, Sd)[Sd](Uk.fd.Session, function(kk) {
+       (0, gu.e)(this, XH)[XH](eF.sd.Session, function(FF) {
```

#### 917. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9211` → after: `L9170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9170) · [Before (L9211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9211)

```diff
-       return null !== (kk = null === (mk = (0, iJ.d)(this, Qd)[Qd]) || void 0 === mk ? void 0 : mk.on) && void 0 !== kk && kk
+       return null !== (FF = null === (LF = (0, gu.e)(this, yH)[yH]) || void 0 === LF ? void 0 : LF.on) && void 0 !== FF && FF
```

#### 918. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9215` → after: `L9174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9174) · [Before (L9215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9215)

```diff
-       const kk = (0, iJ.d)(this, VJ)[VJ];
+       const FF = (0, gu.e)(this, Su)[Su];
```

#### 919. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9220` → after: `L9179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9179) · [Before (L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9220)

```diff
-         if (!(0, iJ.d)(this, Bd)[Bd](Gk)) throw Gk
+         if (!(0, gu.e)(this, hH)[hH](yF)) throw yF
```

#### 920. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9222` → after: `L9181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9181) · [Before (L9222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9222)

```diff
-       return mk || (0, iJ.d)(this, Zd)[Zd].active
+       return LF || (0, gu.e)(this, HH)[HH].active
```

#### 921. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9226` → after: `L9185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9185) · [Before (L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9226)

```diff
-       (0, iJ.d)(this, nd)[nd]() && ((0, iJ.d)(this, kd)[kd] ? (0, iJ.d)(this, qd)[qd](kk) : (0, iJ.d)(this, Ud)[Ud]())
+       (0, gu.e)(this, AH)[AH]() && ((0, gu.e)(this, du)[du] ? (0, gu.e)(this, QH)[QH](FF) : (0, gu.e)(this, GH)[GH]())
```

#### 922. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9230-L9232` → after: `L9189-L9191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9189-L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9189-L9191) · [Before (L9230-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9230-L9232)

```diff
-       if ((0, iJ.d)(this, Gd)[Gd] || (0, iJ.d)(this, FJ)[FJ] || (0, iJ.d)(this, AJ)[AJ] || (0, iJ.d)(this, VJ)[VJ] || (0, iJ.d)(this, rJ)[rJ] || !this.deps.loadsAhead()) return;
-       (0, iJ.d)(this, Gd)[Gd] = !0;
-       const kk = (0, iJ.d)(this, sJ)[sJ],
+       if ((0, gu.e)(this, LH)[LH] || (0, gu.e)(this, Yu)[Yu] || (0, gu.e)(this, Ou)[Ou] || (0, gu.e)(this, Su)[Su] || (0, gu.e)(this, Tu)[Tu] || !this.deps.loadsAhead()) return;
+       (0, gu.e)(this, LH)[LH] = !0;
+       const FF = (0, gu.e)(this, iu)[iu],
```

#### 923. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9236` → after: `L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9195) · [Before (L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9236)

```diff
-         (0, iJ.d)(this, gd)[gd](Qk, "clip", "loading", Gk), kk !== (0, iJ.d)(this, sJ)[sJ] && (0, iJ.d)(this, ld)[ld](mk)
+         (0, gu.e)(this, eH)[eH](EF, "clip", "loading", yF), FF !== (0, gu.e)(this, iu)[iu] && (0, gu.e)(this, bH)[bH](LF)
```

#### 924. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9244` → after: `L9203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9203) · [Before (L9244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9244)

```diff
-         const hk = kk.omk();
+         const VF = FF.TLF();
```

#### 925. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9257` → after: `L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9216) · [Before (L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9257)

```diff
-       !(0, iJ.d)(this, Gd)[Gd] || (0, iJ.d)(this, VJ)[VJ] || (0, iJ.d)(this, rJ)[rJ] || (0, iJ.d)(this, ud)[ud]()
+       !(0, gu.e)(this, LH)[LH] || (0, gu.e)(this, Su)[Su] || (0, gu.e)(this, Tu)[Tu] || (0, gu.e)(this, kH)[kH]()
```

#### 926. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9260-L9261` → after: `L9219-L9220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9219-L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9219-L9220) · [Before (L9260-L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9260-L9261)

```diff
-       if (!(0, iJ.d)(this, FJ)[FJ]) return this.deps.allowed() ? void await (0, iJ.d)(this, Cd)[Cd](kk) : ((0, iJ.d)(this, cd)[cd] = null, void((0, iJ.d)(this, md)[md] = !0));
-       (0, iJ.d)(this, cd)[cd] = null
+       if (!(0, gu.e)(this, Yu)[Yu]) return this.deps.allowed() ? void await (0, gu.e)(this, MH)[MH](FF) : ((0, gu.e)(this, VH)[VH] = null, void((0, gu.e)(this, FH)[FH] = !0));
+       (0, gu.e)(this, VH)[VH] = null
```

#### 927. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9265` → after: `L9224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9224) · [Before (L9265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9265)

```diff
-       return (0, iJ.d)(this, AJ)[AJ] || (0, iJ.d)(this, FJ)[FJ] ? Promise.resolve(!1) : (0, iJ.d)(this, VJ)[VJ] ? Promise.resolve(!0) : ((0, iJ.d)(this, md)[md] = !1, (0, iJ.d)(this, rJ)[rJ] ??= (0, iJ.d)(this, od)[od](kk), (0, iJ.d)(this, rJ)[rJ])
+       return (0, gu.e)(this, Ou)[Ou] || (0, gu.e)(this, Yu)[Yu] ? Promise.resolve(!1) : (0, gu.e)(this, Su)[Su] ? Promise.resolve(!0) : ((0, gu.e)(this, FH)[FH] = !1, (0, gu.e)(this, Tu)[Tu] ??= (0, gu.e)(this, wH)[wH](FF), (0, gu.e)(this, Tu)[Tu])
```

#### 928. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9270` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9229) · [Before (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9270)

```diff
-         return mk = await (0, iJ.d)(this, Ld)[Ld](kk), mk
+         return LF = await (0, gu.e)(this, qH)[qH](FF), LF
```

#### 929. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9272` → after: `L9231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9231) · [Before (L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9272)

```diff
-         mk || ((0, iJ.d)(this, cd)[cd] = null), (0, iJ.d)(this, rJ)[rJ] = null
+         LF || ((0, gu.e)(this, VH)[VH] = null), (0, gu.e)(this, Tu)[Tu] = null
```

#### 930. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9277-L9278` → after: `L9236-L9237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9236-L9237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9236-L9237) · [Before (L9277-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9277-L9278)

```diff
-       if (!(0, iJ.d)(this, VJ)[VJ]) return Promise.resolve((0, iJ.d)(this, AJ)[AJ] ? "trapped" : "Sj");
-       if (!(0, iJ.d)(this, fJ)[fJ]) {
+       if (!(0, gu.e)(this, Su)[Su]) return Promise.resolve((0, gu.e)(this, Ou)[Ou] ? "trapped" : "Ar");
+       if (!(0, gu.e)(this, xu)[xu]) {
```

#### 931. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9283` → after: `L9242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9242) · [Before (L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9283)

```diff
-         (0, iJ.d)(this, fJ)[fJ] = {
+         (0, gu.e)(this, xu)[xu] = {
```

#### 932. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9288` → after: `L9247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9247) · [Before (L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9288)

```diff
-       return (0, iJ.d)(this, fJ)[fJ].promise
+       return (0, gu.e)(this, xu)[xu].promise
```

#### 933. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9292-L9293` → after: `L9251-L9252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9251-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9251-L9252) · [Before (L9292-L9293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9292-L9293)

```diff
-       const mk = (0, iJ.d)(this, fJ)[fJ];
-       (0, iJ.d)(this, fJ)[fJ] = null, null === mk || void 0 === mk || mk.resolve(kk)
+       const LF = (0, gu.e)(this, xu)[xu];
+       (0, gu.e)(this, xu)[xu] = null, null === LF || void 0 === LF || LF.resolve(FF)
```

#### 934. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9296` → after: `L9255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9255) · [Before (L9296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9296)

```diff
-       let mk = (0, iJ.d)(this, WJ)[WJ];
+       let LF = (0, gu.e)(this, su)[su];
```

#### 935. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9298` → after: `L9257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9257) · [Before (L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9298)

```diff
-         const Gk = (0, iJ.d)(this, sJ)[sJ],
+         const yF = (0, gu.e)(this, iu)[iu],
```

#### 936. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9300` → after: `L9259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9259) · [Before (L9300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9300)

```diff
-           ck = (0, iJ.d)(this, kd)[kd] ? "in_game" : "loading",
+           UF = (0, gu.e)(this, du)[du] ? "in_game" : "loading",
```

#### 937. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9305` → after: `L9264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9264) · [Before (L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9305)

```diff
-           return Gk === (0, iJ.d)(this, sJ)[sJ] && await (0, iJ.d)(this, Kd)[Kd](Qk), !1
+           return yF === (0, gu.e)(this, iu)[iu] && await (0, gu.e)(this, KH)[KH](EF), !1
```

#### 938. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9307` → after: `L9266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9266) · [Before (L9307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9307)

```diff
-         if ((0, iJ.d)(this, gd)[gd](mk, kk, ck, xk), Gk !== (0, iJ.d)(this, sJ)[sJ]) return (0, iJ.d)(this, ld)[ld](hk), !1;
+         if ((0, gu.e)(this, eH)[eH](LF, FF, UF, ZF), yF !== (0, gu.e)(this, iu)[iu]) return (0, gu.e)(this, bH)[bH](VF), !1;
```

#### 939. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9309` → after: `L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9268) · [Before (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9309)

```diff
-           Jk = (0, iJ.d)(this, td)[td]((() => Hk.A_()));
+           uF = (0, gu.e)(this, mH)[mH]((() => pF.QFF()));
```

#### 940. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9311-L9313` → after: `L9270-L9272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9270-L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9270-L9272) · [Before (L9311-L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9311-L9313)

```diff
-         const dk = this.deps.core.y_();
-         if (Jk !== dk) return await (0, iJ.d)(this, Kd)[Kd](new Error(`recorder port version ${Jk}, the core's ${dk}`)), !1;
-         (0, iJ.d)(this, WJ)[WJ] = mk
+         const HF = this.deps.core.MFF();
+         if (uF !== HF) return await (0, gu.e)(this, KH)[KH](new Error(`recorder port version ${uF}, the core's ${HF}`)), !1;
+         (0, gu.e)(this, su)[su] = LF
```

#### 941. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9317-L9320` → after: `L9276-L9279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9276-L9279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9276-L9279) · [Before (L9317-L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9317-L9320)

```diff
-         if (!(0, iJ.d)(this, td)[td]((() => ((0, iJ.d)(this, VJ)[VJ] = new Gk.Pmk, (0, iJ.d)(this, zJ)[zJ] = Gk.omk(), !0)))) return !1;
-         (0, iJ.d)(this, Td)[Td]();
-         const kk = (0, iJ.d)(this, cd)[cd];
-         return (0, iJ.d)(this, cd)[cd] = null, kk && (0, iJ.d)(this, Sd)[Sd](Uk.fd.Control, kk), (0, iJ.d)(this, Id)[Id]()
+         if (!(0, gu.e)(this, mH)[mH]((() => ((0, gu.e)(this, Su)[Su] = new yF.dLF, (0, gu.e)(this, lu)[lu] = yF.TLF(), !0)))) return !1;
+         (0, gu.e)(this, fH)[fH]();
+         const FF = (0, gu.e)(this, VH)[VH];
+         return (0, gu.e)(this, VH)[VH] = null, FF && (0, gu.e)(this, XH)[XH](eF.sd.Control, FF), (0, gu.e)(this, gH)[gH]()
```

#### 942. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9322` → after: `L9281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9281) · [Before (L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9322)

```diff
-         return (0, iJ.d)(this, ud)[ud](), await (0, iJ.d)(this, Kd)[Kd](Qk), !1
+         return (0, gu.e)(this, kH)[kH](), await (0, gu.e)(this, KH)[KH](EF), !1
```

#### 943. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9327` → after: `L9286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9286) · [Before (L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9327)

```diff
-       return this.deps.core.i_(0), 1 === this.deps.core.i_(1) || ((0, iJ.d)(this, ud)[ud](), this.deps.failed(KJ), !1)
+       return this.deps.core.rFF(0), 1 === this.deps.core.rFF(1) || ((0, gu.e)(this, kH)[kH](), this.deps.failed(mu), !1)
```

#### 944. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9331` → after: `L9290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9290) · [Before (L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9331)

```diff
-       (0, iJ.d)(this, Qd)[Qd] && (0, iJ.d)(this, Sd)[Sd](Uk.fd.Prefs, wJ((0, iJ.d)(this, Qd)[Qd].on, (0, iJ.d)(this, Qd)[Qd].seconds)), (0, iJ.d)(this, hd)[hd] && (0, iJ.d)(this, jd)[jd]((0, iJ.d)(this, hd)[hd])
+       (0, gu.e)(this, yH)[yH] && (0, gu.e)(this, XH)[XH](eF.sd.Prefs, Du((0, gu.e)(this, yH)[yH].on, (0, gu.e)(this, yH)[yH].seconds)), (0, gu.e)(this, EH)[EH] && (0, gu.e)(this, NH)[NH]((0, gu.e)(this, EH)[EH])
```

#### 945. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9339` → after: `L9298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9298) · [Before (L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9339)

```diff
-           return null !== (kk = null === (mk = (0, iJ.d)(this, Qd)[Qd]) || void 0 === mk ? void 0 : mk.seconds) && void 0 !== kk ? kk : 0
+           return null !== (FF = null === (LF = (0, gu.e)(this, yH)[yH]) || void 0 === LF ? void 0 : LF.seconds) && void 0 !== FF ? FF : 0
```

#### 946. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9341-L9344` → after: `L9300-L9303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9300-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9300-L9303) · [Before (L9341-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9341-L9344)

```diff
-         trapped: () => (0, iJ.d)(this, AJ)[AJ],
-         busy: () => (0, iJ.d)(this, ed)[ed](),
-         loadInFlight: () => (0, iJ.d)(this, rJ)[rJ],
-         Xe: () => (0, iJ.d)(this, FJ)[FJ],
+         trapped: () => (0, gu.e)(this, Ou)[Ou],
+         busy: () => (0, gu.e)(this, CH)[CH](),
+         loadInFlight: () => (0, gu.e)(this, Tu)[Tu],
+         yJ: () => (0, gu.e)(this, Yu)[Yu],
```

#### 947. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9346` → after: `L9305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9305) · [Before (L9346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9346)

```diff
-           (0, iJ.d)(this, ud)[ud]()
+           (0, gu.e)(this, kH)[kH]()
```

#### 948. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9348` → after: `L9307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9307) · [Before (L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9348)

```diff
-         load: () => (0, iJ.d)(this, Cd)[Cd]("recycle")
+         load: () => (0, gu.e)(this, MH)[MH]("recycle")
```

#### 949. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9353-L9354` → after: `L9312-L9313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9312-L9313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9312-L9313) · [Before (L9353-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9353-L9354)

```diff
-       (0, iJ.d)(this, xd)[xd] ? (0, iJ.d)(this, xd)[xd].push([kk, mk]): (0, iJ.d)(this, bd)[bd](((Gk, Qk) => {
-         const hk = Gk.Rmk(mk.length);
+       (0, gu.e)(this, UH)[UH] ? (0, gu.e)(this, UH)[UH].push([FF, LF]): (0, gu.e)(this, cH)[cH](((yF, EF) => {
+         const VF = yF.iLF(LF.length);
```

#### 950. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9360` → after: `L9319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9319) · [Before (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9360)

```diff
-       (0, iJ.d)(this, sJ)[sJ]++, (0, iJ.d)(this, Gd)[Gd] = !1, (0, iJ.d)(this, Pd)[Pd]("Sj"), (0, iJ.d)(this, Zd)[Zd].stop(), this.deps.core.i_(0), (0, iJ.d)(this, wd)[wd](), (0, iJ.d)(this, AJ)[AJ] || ((0, iJ.d)(this, WJ)[WJ] = null, this.deps.unload()), (0, iJ.d)(this, Dd)[Dd]( … [truncated]
+       (0, gu.e)(this, iu)[iu]++, (0, gu.e)(this, LH)[LH] = !1, (0, gu.e)(this, RH)[RH]("Ar"), (0, gu.e)(this, HH)[HH].stop(), this.deps.core.rFF(0), (0, gu.e)(this, nH)[nH](), (0, gu.e)(this, Ou)[Ou] || ((0, gu.e)(this, su)[su] = null, this.deps.unload()), (0, gu.e)(this, PH)[PH] … [truncated]
```

#### 951. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9364` → after: `L9323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9323) · [Before (L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9364)

```diff
-       (0, iJ.d)(this, yJ)[yJ] = !1, this.deps.busyOrModuleChanged()
+       (0, gu.e)(this, ju)[ju] = !1, this.deps.busyOrModuleChanged()
```

#### 952. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9368` → after: `L9327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9327) · [Before (L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9368)

```diff
-       (0, iJ.d)(this, bd)[bd]((kk => {
+       (0, gu.e)(this, cH)[cH]((FF => {
```

#### 953. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9370` → after: `L9329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9329) · [Before (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9370)

```diff
-       })), (0, iJ.d)(this, VJ)[VJ] = null, (0, iJ.d)(this, zJ)[zJ] = null, (0, iJ.d)(this, dd)[dd] = null
+       })), (0, gu.e)(this, Su)[Su] = null, (0, gu.e)(this, lu)[lu] = null, (0, gu.e)(this, uH)[uH] = null
```

#### 954. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9376` → after: `L9335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9335) · [Before (L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9376)

```diff
-       return (null === (kk = (0, iJ.d)(this, Hd)[Hd]) || void 0 === kk ? void 0 : kk.buffer) !== mk && ((0, iJ.d)(this, Hd)[Hd] = new Uint8Array(mk)), (0, iJ.d)(this, Hd)[Hd]
+       return (null === (FF = (0, gu.e)(this, ZH)[ZH]) || void 0 === FF ? void 0 : FF.buffer) !== LF && ((0, gu.e)(this, ZH)[ZH] = new Uint8Array(LF)), (0, gu.e)(this, ZH)[ZH]
```

#### 955. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9382` → after: `L9341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9341) · [Before (L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9382)

```diff
-       return (null === (kk = (0, iJ.d)(this, Jd)[Jd]) || void 0 === kk ? void 0 : kk.buffer) !== mk && ((0, iJ.d)(this, Jd)[Jd] = new Uint32Array(mk, 0, mk.byteLength >>> 2)), (0, iJ.d)(this, Jd)[Jd]
+       return (null === (FF = (0, gu.e)(this, pH)[pH]) || void 0 === FF ? void 0 : FF.buffer) !== LF && ((0, gu.e)(this, pH)[pH] = new Uint32Array(LF, 0, LF.byteLength >>> 2)), (0, gu.e)(this, pH)[pH]
```

#### 956. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9388` → after: `L9347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9347) · [Before (L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9388)

```diff
-       return (null === (mk = (0, iJ.d)(this, dd)[dd]) || void 0 === mk ? void 0 : mk.buffer) !== Gk && ((0, iJ.d)(this, dd)[dd] = new Uint8Array(Gk)), (0, iJ.d)(this, dd)[dd]
+       return (null === (LF = (0, gu.e)(this, uH)[uH]) || void 0 === LF ? void 0 : LF.buffer) !== yF && ((0, gu.e)(this, uH)[uH] = new Uint8Array(yF)), (0, gu.e)(this, uH)[uH]
```

#### 957. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9397-L9399` → after: `L9356-L9358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9356-L9358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9356-L9358) · [Before (L9397-L9399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9397-L9399)

```diff
-       const mk = (0, iJ.d)(this, VJ)[VJ],
-         Gk = (0, iJ.d)(this, zJ)[zJ];
-       if (mk && Gk) return (0, iJ.d)(this, td)[td]((() => kk(mk, Gk)))
+       const LF = (0, gu.e)(this, Su)[Su],
+         yF = (0, gu.e)(this, lu)[lu];
+       if (LF && yF) return (0, gu.e)(this, mH)[mH]((() => FF(LF, yF)))
```

#### 958. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9403` → after: `L9362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9362) · [Before (L9403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9403)

```diff
-       if (!(0, iJ.d)(this, AJ)[AJ]) try {
+       if (!(0, gu.e)(this, Ou)[Ou]) try {
```

#### 959. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9406` → after: `L9365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9365) · [Before (L9406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9406)

```diff
-         if (!(0, iJ.d)(this, Bd)[Bd](mk)) throw mk;
+         if (!(0, gu.e)(this, hH)[hH](LF)) throw LF;
```

#### 960. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9412` → after: `L9371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9371) · [Before (L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9412)

```diff
-       return kk instanceof WebAssembly.RuntimeError && ((0, iJ.d)(this, AJ)[AJ] = !0, (0, iJ.d)(this, VJ)[VJ] = null, (0, iJ.d)(this, zJ)[zJ] = null, (0, iJ.d)(this, dd)[dd] = null, (0, iJ.d)(this, WJ)[WJ] = null, (0, iJ.d)(this, cd)[cd] = null, (0, iJ.d)(this, Dd)[Dd](), (0, iJ. … [truncated]
+       return FF instanceof WebAssembly.RuntimeError && ((0, gu.e)(this, Ou)[Ou] = !0, (0, gu.e)(this, Su)[Su] = null, (0, gu.e)(this, lu)[lu] = null, (0, gu.e)(this, uH)[uH] = null, (0, gu.e)(this, su)[su] = null, (0, gu.e)(this, VH)[VH] = null, (0, gu.e)(this, PH)[PH](), (0, gu. … [truncated]
```

#### 961. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9414` → after: `L9373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9373) · [Before (L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9414)

```diff
-     var qZ = Gk(54215);
+     var bN = yF(54229);
```

#### 962. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9416` → after: `L9375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9375) · [Before (L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9416)

```diff
-       ["skyblock", () => Gk.e(68).then((() => Gk(65348)))]
+       ["skyblock", () => yF.e(68).then((() => yF(65310)))]
```

#### 963. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9422-L9423` → after: `L9381-L9382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9381-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9381-L9382) · [Before (L9422-L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9422-L9423)

```diff
-         const mk = (0, qZ.c)(kk);
-         if (!mk) throw new Error(`${kk}'s replay hook module registered no hook`);
+         const LF = (0, bN.e)(FF);
+         if (!LF) throw new Error(`${FF}'s replay hook module registered no hook`);
```

#### 964. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9503-L9521` → after: `L9462-L9480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9462-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9462-L9480) · [Before (L9503-L9521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9503-L9521)

```diff
-     var PZ = (0, IJ.e)("bindings"),
-       LZ = (0, IJ.e)("module"),
-       iZ = (0, IJ.e)("memory"),
-       IZ = (0, IJ.e)("trapped"),
-       TZ = (0, IJ.e)("generation"),
-       vZ = (0, IJ.e)("loading"),
-       SZ = (0, IJ.e)("lend"),
-       uZ = (0, IJ.e)("givenUp"),
-       DZ = (0, IJ.e)("afterSave"),
-       aZ = (0, IJ.e)("opens"),
-       wZ = (0, IJ.e)("saveAskedAt"),
-       EZ = (0, IJ.e)("unload"),
-       YZ = (0, IJ.e)("dropModule"),
-       OZ = (0, IJ.e)("loadFailed"),
-       KZ = (0, IJ.e)("saveReadsBody"),
-       bZ = (0, IJ.e)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var wN = (0, fu.b)("bindings"),
+       aN = (0, fu.b)("module"),
+       RN = (0, fu.b)("memory"),
+       qN = (0, fu.b)("trapped"),
+       gN = (0, fu.b)("generation"),
+       fN = (0, fu.b)("loading"),
+       tN = (0, fu.b)("lend"),
+       XN = (0, fu.b)("givenUp"),
+       kN = (0, fu.b)("afterSave"),
+       PN = (0, fu.b)("opens"),
+       nN = (0, fu.b)("saveAskedAt"),
+       IN = (0, fu.b)("unload"),
+       DN = (0, fu.b)("dropModule"),
+       WN = (0, fu.b)("loadFailed"),
+       KN = (0, fu.b)("saveReadsBody"),
+       cN = (0, fu.b)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 965. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9577` → after: `L9536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9536) · [Before (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9577)

```diff
-         return null !== (0, iJ.d)(this, LZ)[LZ] && null === (0, iJ.d)(this, DZ)[DZ]
+         return null !== (0, gu.e)(this, aN)[aN] && null === (0, gu.e)(this, kN)[kN]
```

#### 966. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9581-L9582` → after: `L9540-L9541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9540-L9541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9540-L9541) · [Before (L9581-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9581-L9582)

```diff
-         if ((0, iJ.d)(this, IZ)[IZ]) return Uk.ud.ModuleTrap;
-         let Qk = (0, iJ.d)(this, PZ)[PZ];
+         if ((0, gu.e)(this, qN)[qN]) return eF.Dd.ModuleTrap;
+         let EF = (0, gu.e)(this, wN)[wN];
```

#### 967. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9584-L9585` → after: `L9543-L9544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9543-L9544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9543-L9544) · [Before (L9584-L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9584-L9585)

```diff
-           const kk = (0, iJ.d)(this, TZ)[TZ];
-           (0, iJ.d)(this, vZ)[vZ]++;
+           const FF = (0, gu.e)(this, gN)[gN];
+           (0, gu.e)(this, fN)[fN]++;
```

#### 968. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9589` → after: `L9548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9548) · [Before (L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9589)

```diff
-             return (0, iJ.d)(this, vZ)[vZ]--, kk !== (0, iJ.d)(this, TZ)[TZ] ? "stopped" : (0, iJ.d)(this, OZ)[OZ](ck, mk)
+             return (0, gu.e)(this, fN)[fN]--, FF !== (0, gu.e)(this, gN)[gN] ? "stopped" : (0, gu.e)(this, WN)[WN](UF, LF)
```

#### 969. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9591-L9596` → after: `L9550-L9555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9550-L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9550-L9555) · [Before (L9591-L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9591-L9596)

```diff
-           if ((0, iJ.d)(this, vZ)[vZ]--, kk !== (0, iJ.d)(this, TZ)[TZ]) return (0, iJ.d)(this, PZ)[PZ] || 0 !== (0, iJ.d)(this, vZ)[vZ] || (0, iJ.d)(this, IZ)[IZ] || this.deps.unload(), "stopped";
-           if ((0, iJ.d)(this, IZ)[IZ]) return Uk.ud.ModuleTrap;
-           const Gk = Qk.A_(),
-             hk = this.deps.core.y_();
-           if (Gk !== hk) return (0, iJ.d)(this, OZ)[OZ](new Error(`replay port version ${Gk}, the core's ${hk}`), mk);
-           (0, iJ.d)(this, PZ)[PZ] = Qk
+           if ((0, gu.e)(this, fN)[fN]--, FF !== (0, gu.e)(this, gN)[gN]) return (0, gu.e)(this, wN)[wN] || 0 !== (0, gu.e)(this, fN)[fN] || (0, gu.e)(this, qN)[qN] || this.deps.unload(), "stopped";
+           if ((0, gu.e)(this, qN)[qN]) return eF.Dd.ModuleTrap;
+           const yF = EF.QFF(),
+             VF = this.deps.core.MFF();
+           if (yF !== VF) return (0, gu.e)(this, WN)[WN](new Error(`replay port version ${yF}, the core's ${VF}`), LF);
+           (0, gu.e)(this, wN)[wN] = EF
```

#### 970. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9598` → after: `L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9557) · [Before (L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9598)

```diff
-         if (!(0, iJ.d)(this, LZ)[LZ]) {
+         if (!(0, gu.e)(this, aN)[aN]) {
```

#### 971. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9600-L9602` → after: `L9559-L9561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9559-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9559-L9561) · [Before (L9600-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9600-L9602)

```diff
-           if (!(0, iJ.d)(this, BZ)[BZ]((() => {
-               (0, iJ.d)(this, LZ)[LZ] = new kk.Tmk, (0, iJ.d)(this, iZ)[iZ] = kk.vmk()
-             }))) return Uk.ud.ModuleTrap
+           if (!(0, gu.e)(this, hN)[hN]((() => {
+               (0, gu.e)(this, aN)[aN] = new FF.EyF, (0, gu.e)(this, RN)[RN] = FF.VyF()
+             }))) return eF.Dd.ModuleTrap
```

#### 972. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9605-L9606` → after: `L9564-L9565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9564-L9565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9564-L9565) · [Before (L9605-L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9605-L9606)

```diff
-         return (0, iJ.d)(this, tZ)[tZ](((mk, Qk) => {
-           null !== (0, iJ.d)(this, DZ)[DZ] && mk.step(0, 0);
+         return (0, gu.e)(this, mN)[mN](((LF, EF) => {
+           null !== (0, gu.e)(this, kN)[kN] && LF.step(0, 0);
```

#### 973. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9608-L9609` → after: `L9567-L9568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9567-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9567-L9568) · [Before (L9608-L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9608-L9609)

```diff
-           0 !== ck && (new Uint8Array(Qk.buffer, ck, kk.length).set(kk), mk.open(), null !== Gk && mk.Smk(Gk), (0, iJ.d)(this, uZ)[uZ] = (0, iJ.d)(this, SZ)[SZ], (0, iJ.d)(this, DZ)[DZ] = null, (0, iJ.d)(this, aZ)[aZ]++, hk = !0)
-         })) ? hk ? "opening" : Uk.ud.TooLarge : Uk.ud.ModuleTrap
+           0 !== UF && (new Uint8Array(EF.buffer, UF, FF.length).set(FF), LF.open(), null !== yF && LF.UyF(yF), (0, gu.e)(this, XN)[XN] = (0, gu.e)(this, tN)[tN], (0, gu.e)(this, kN)[kN] = null, (0, gu.e)(this, PN)[PN]++, VF = !0)
+         })) ? VF ? "opening" : eF.Dd.TooLarge : eF.Dd.ModuleTrap
```

#### 974. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9612-L9614` → after: `L9571-L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9571-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9571-L9573) · [Before (L9612-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9612-L9614)

```diff
-         const mk = (0, iJ.d)(this, LZ)[LZ],
-           Gk = (0, iJ.d)(this, iZ)[iZ];
-         if (!mk || !Gk || null !== (0, iJ.d)(this, DZ)[DZ]) return;
+         const LF = (0, gu.e)(this, aN)[aN],
+           yF = (0, gu.e)(this, RN)[RN];
+         if (!LF || !yF || null !== (0, gu.e)(this, kN)[kN]) return;
```

#### 975. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9617` → after: `L9576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9576) · [Before (L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9617)

```diff
-         } = this.deps, hk = Qk.B_(kk);
+         } = this.deps, VF = EF.bFF(FF);
```

#### 976. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9622` → after: `L9581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9581) · [Before (L9622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9622)

```diff
-           xk = mk.step(ck, hk - ck), Hk = mk.Lmk()
+           ZF = LF.step(UF, VF - UF), pF = LF.FyF()
```

#### 977. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9624` → after: `L9583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9583) · [Before (L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9624)

```diff
-           return void(0, iJ.d)(this, NZ)[NZ](dk)
+           return void(0, gu.e)(this, zN)[zN](HF)
```

#### 978. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9626` → after: `L9585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9585) · [Before (L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9626)

```diff
-         const Jk = Qk.L_(1, xk);
+         const uF = EF.NFF(1, ZF);
```

#### 979. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9628` → after: `L9587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9587) · [Before (L9628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9628)

```diff
-           const kk = (0, iJ.d)(this, tZ)[tZ]((kk => {
+           const FF = (0, gu.e)(this, mN)[mN]((FF => {
```

#### 980. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9632` → after: `L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9591) · [Before (L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9632)

```diff
-           return (0, iJ.d)(this, KZ)[KZ] ? (0, iJ.d)(this, DZ)[DZ] = "drop" : (0, iJ.d)(this, YZ)[YZ](), void Qk.b_(Uk.ud.Port)
+           return (0, gu.e)(this, KN)[KN] ? (0, gu.e)(this, kN)[kN] = "drop" : (0, gu.e)(this, DN)[DN](), void EF.eFF(eF.Dd.Port)
```

#### 981. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9637` → after: `L9596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9596) · [Before (L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9637)

```diff
-         (0, iJ.d)(this, bZ)[bZ]((kk => {
+         (0, gu.e)(this, cN)[cN]((FF => {
```

#### 982. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9642` → after: `L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9601) · [Before (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9642)

```diff
-         (0, iJ.d)(this, bZ)[bZ]((kk => {
+         (0, gu.e)(this, cN)[cN]((FF => {
```

#### 983. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9648` → after: `L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9607) · [Before (L9648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9648)

```diff
-         (0, iJ.d)(this, bZ)[bZ]((Gk => {
+         (0, gu.e)(this, cN)[cN]((yF => {
```

#### 984. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9653-L9654` → after: `L9612-L9613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9612-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9612-L9613) · [Before (L9653-L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9653-L9654)

```diff
-         return (0, iJ.d)(this, bZ)[bZ]((Gk => {
-           Gk.umk(kk, mk)
+         return (0, gu.e)(this, cN)[cN]((yF => {
+           yF.ZyF(FF, LF)
```

#### 985. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9658-L9659` → after: `L9617-L9618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9617-L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9617-L9618) · [Before (L9658-L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9658-L9659)

```diff
-         return (0, iJ.d)(this, bZ)[bZ]((Gk => {
-           Gk.Dmk(kk[0], kk[1], kk[2], mk[0], mk[1], mk[2])
+         return (0, gu.e)(this, cN)[cN]((yF => {
+           yF.pyF(FF[0], FF[1], FF[2], LF[0], LF[1], LF[2])
```

#### 986. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9663-L9664` → after: `L9622-L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9622-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9622-L9623) · [Before (L9663-L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9663-L9664)

```diff
-         return (0, iJ.d)(this, bZ)[bZ]((Gk => {
-           Gk.amk(kk, mk)
+         return (0, gu.e)(this, cN)[cN]((yF => {
+           yF.uyF(FF, LF)
```

#### 987. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9668-L9669` → after: `L9627-L9628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9627-L9628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9627-L9628) · [Before (L9668-L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9668-L9669)

```diff
-         return (0, iJ.d)(this, bZ)[bZ]((Gk => {
-           Gk.wmk(kk, mk)
+         return (0, gu.e)(this, cN)[cN]((yF => {
+           yF.HyF(FF, LF)
```

#### 988. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9673-L9674` → after: `L9632-L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9632-L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9632-L9633) · [Before (L9673-L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9673-L9674)

```diff
-         return (0, iJ.d)(this, bZ)[bZ]((Gk => {
-           Gk.Emk(kk, mk)
+         return (0, gu.e)(this, cN)[cN]((yF => {
+           yF.NyF(FF, LF)
```

#### 989. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9678` → after: `L9637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9637) · [Before (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9678)

```diff
-         return null === (0, iJ.d)(this, SZ)[SZ] && (0, iJ.d)(this, bZ)[bZ]((Gk => {
+         return null === (0, gu.e)(this, tN)[tN] && (0, gu.e)(this, cN)[cN]((yF => {
```

#### 990. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9683-L9684` → after: `L9642-L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9642-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9642-L9643) · [Before (L9683-L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9683-L9684)

```diff
-         const kk = (0, iJ.d)(this, wZ)[wZ];
-         if ((0, iJ.d)(this, wZ)[wZ] = null, null !== kk && kk !== (0, iJ.d)(this, aZ)[aZ]) return null;
+         const FF = (0, gu.e)(this, nN)[nN];
+         if ((0, gu.e)(this, nN)[nN] = null, null !== FF && FF !== (0, gu.e)(this, PN)[PN]) return null;
```

#### 991. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9687-L9688` → after: `L9646-L9647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9646-L9647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9646-L9647) · [Before (L9687-L9688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9687-L9688)

```diff
-         if ((0, iJ.d)(this, tZ)[tZ](((kk, Qk) => {
-             mk = kk.save(), 0 !== mk && (Gk = new Uint8Array(Qk.buffer, kk.Ymk(), kk.Omk()).slice())
+         if ((0, gu.e)(this, mN)[mN](((FF, EF) => {
+             LF = FF.save(), 0 !== LF && (yF = new Uint8Array(EF.buffer, FF.AyF(), FF.CyF()).slice())
```

#### 992. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9693` → after: `L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9652) · [Before (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9693)

```diff
-           givenUp: () => (0, iJ.d)(this, uZ)[uZ] === Qk,
+           givenUp: () => (0, gu.e)(this, XN)[XN] === EF,
```

#### 993. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9695` → after: `L9654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9654) · [Before (L9695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9695)

```diff
-             if ((0, iJ.d)(this, SZ)[SZ] !== Qk || !(0, iJ.d)(this, KZ)[KZ]) return null;
+             if ((0, gu.e)(this, tN)[tN] !== EF || !(0, gu.e)(this, KN)[KN]) return null;
```

#### 994. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9697-L9699` → after: `L9656-L9658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9656-L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9656-L9658) · [Before (L9697-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9697-L9699)

```diff
-             return (0, iJ.d)(this, tZ)[tZ](((Qk, hk) => {
-               const ck = Qk.Kmk();
-               0 !== ck && kk >= 0 && mk >= 0 && kk + mk <= ck && (Gk = new Uint8Array(hk.buffer, Qk.bmk() + kk, mk))
+             return (0, gu.e)(this, mN)[mN](((EF, VF) => {
+               const UF = EF.JyF();
+               0 !== UF && FF >= 0 && LF >= 0 && FF + LF <= UF && (yF = new Uint8Array(VF.buffer, EF.GyF() + FF, LF))
```

#### 995. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9703-L9705` → after: `L9662-L9664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9662-L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9662-L9664) · [Before (L9703-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9703-L9705)

```diff
-             if ((0, iJ.d)(this, SZ)[SZ] !== Qk) return;
-             (0, iJ.d)(this, SZ)[SZ] = null, (0, iJ.d)(this, uZ)[uZ] = null, (0, iJ.d)(this, tZ)[tZ]((kk => {
-               kk.tmk()
+             if ((0, gu.e)(this, tN)[tN] !== EF) return;
+             (0, gu.e)(this, tN)[tN] = null, (0, gu.e)(this, XN)[XN] = null, (0, gu.e)(this, mN)[mN]((FF => {
+               FF.eyF()
```

#### 996. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9707-L9708` → after: `L9666-L9667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9666-L9667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9666-L9667) · [Before (L9707-L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9707-L9708)

```diff
-             const kk = (0, iJ.d)(this, DZ)[DZ];
-             (0, iJ.d)(this, DZ)[DZ] = null, "unload" === kk ? (0, iJ.d)(this, EZ)[EZ]() : "drop" === kk && (0, iJ.d)(this, YZ)[YZ]()
+             const FF = (0, gu.e)(this, kN)[kN];
+             (0, gu.e)(this, kN)[kN] = null, "unload" === FF ? (0, gu.e)(this, IN)[IN]() : "drop" === FF && (0, gu.e)(this, DN)[DN]()
```

#### 997. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9711` → after: `L9670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9670) · [Before (L9711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9711)

```diff
-         return (0, iJ.d)(this, SZ)[SZ] = Qk, Qk
+         return (0, gu.e)(this, tN)[tN] = EF, EF
```

#### 998. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9714` → after: `L9673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9673) · [Before (L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9714)

```diff
-         (0, iJ.d)(this, wZ)[wZ] = (0, iJ.d)(this, aZ)[aZ]
+         (0, gu.e)(this, nN)[nN] = (0, gu.e)(this, PN)[PN]
```

#### 999. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9717-L9718` → after: `L9676-L9677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9676-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9676-L9677) · [Before (L9717-L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9717-L9718)

```diff
-         (0, iJ.d)(this, bZ)[bZ]((mk => {
-           mk.Bmk(kk)
+         (0, gu.e)(this, cN)[cN]((LF => {
+           LF.byF(FF)
```

#### 1000. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9722-L9723` → after: `L9681-L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9681-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9681-L9682) · [Before (L9722-L9723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9722-L9723)

```diff
-         (0, iJ.d)(this, bZ)[bZ]((mk => {
-           mk.Nmk(kk)
+         (0, gu.e)(this, cN)[cN]((LF => {
+           LF.vyF(FF)
```

#### 1001. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9727` → after: `L9686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9686) · [Before (L9727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9727)

```diff
-         (0, iJ.d)(this, bZ)[bZ]((kk => {
+         (0, gu.e)(this, cN)[cN]((FF => {
```

#### 1002. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9732` → after: `L9691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9691) · [Before (L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9732)

```diff
-         (0, iJ.d)(this, TZ)[TZ]++, (0, iJ.d)(this, KZ)[KZ] && ((0, iJ.d)(this, tZ)[tZ]((kk => {
+         (0, gu.e)(this, gN)[gN]++, (0, gu.e)(this, KN)[KN] && ((0, gu.e)(this, mN)[mN]((FF => {
```

#### 1003. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9734` → after: `L9693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9693) · [Before (L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9734)

```diff
-         })), (0, iJ.d)(this, LZ)[LZ]) ? (0, iJ.d)(this, DZ)[DZ] = "unload" : (0, iJ.d)(this, EZ)[EZ]()
+         })), (0, gu.e)(this, aN)[aN]) ? (0, gu.e)(this, kN)[kN] = "unload" : (0, gu.e)(this, IN)[IN]()
```

#### 1004. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9739` → after: `L9698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9698) · [Before (L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9739)

```diff
-       (0, iJ.d)(this, YZ)[YZ](), (0, iJ.d)(this, IZ)[IZ] || ((0, iJ.d)(this, PZ)[PZ] = null, this.deps.unload())
+       (0, gu.e)(this, DN)[DN](), (0, gu.e)(this, qN)[qN] || ((0, gu.e)(this, wN)[wN] = null, this.deps.unload())
```

#### 1005. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9743` → after: `L9702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9702) · [Before (L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9743)

```diff
-       (0, iJ.d)(this, tZ)[tZ]((kk => {
+       (0, gu.e)(this, mN)[mN]((FF => {
```

#### 1006. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9745` → after: `L9704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9704) · [Before (L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9745)

```diff
-       })), (0, iJ.d)(this, LZ)[LZ] = null, (0, iJ.d)(this, iZ)[iZ] = null
+       })), (0, gu.e)(this, aN)[aN] = null, (0, gu.e)(this, RN)[RN] = null
```

#### 1007. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9750` → after: `L9709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9709) · [Before (L9750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9750)

```diff
-       }) ? "reloading" : Uk.ud.ModuleLoad
+       }) ? "reloading" : eF.Dd.ModuleLoad
```

#### 1008. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9754` → after: `L9713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9713) · [Before (L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9754)

```diff
-       return null !== (0, iJ.d)(this, SZ)[SZ] && (0, iJ.d)(this, uZ)[uZ] !== (0, iJ.d)(this, SZ)[SZ]
+       return null !== (0, gu.e)(this, tN)[tN] && (0, gu.e)(this, XN)[XN] !== (0, gu.e)(this, tN)[tN]
```

#### 1009. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9758` → after: `L9717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9717) · [Before (L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9758)

```diff
-       return null === (0, iJ.d)(this, DZ)[DZ] && (0, iJ.d)(this, tZ)[tZ](kk)
+       return null === (0, gu.e)(this, kN)[kN] && (0, gu.e)(this, mN)[mN](FF)
```

#### 1010. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9762-L9764` → after: `L9721-L9723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9721-L9723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9721-L9723) · [Before (L9762-L9764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9762-L9764)

```diff
-       const mk = (0, iJ.d)(this, LZ)[LZ],
-         Gk = (0, iJ.d)(this, iZ)[iZ];
-       return !(!mk || !Gk) && (0, iJ.d)(this, BZ)[BZ]((() => {
+       const LF = (0, gu.e)(this, aN)[aN],
+         yF = (0, gu.e)(this, RN)[RN];
+       return !(!LF || !yF) && (0, gu.e)(this, hN)[hN]((() => {
```

#### 1011. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9770` → after: `L9729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9729) · [Before (L9770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9770)

```diff
-       if ((0, iJ.d)(this, IZ)[IZ]) return !1;
+       if ((0, gu.e)(this, qN)[qN]) return !1;
```

#### 1012. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9774` → after: `L9733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9733) · [Before (L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9774)

```diff
-         return (0, iJ.d)(this, NZ)[NZ](mk), !1
+         return (0, gu.e)(this, zN)[zN](LF), !1
```

#### 1013. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9780` → after: `L9739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9739) · [Before (L9780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9780)

```diff
-       (0, iJ.d)(this, IZ)[IZ] = !0, (0, iJ.d)(this, LZ)[LZ] = null, (0, iJ.d)(this, iZ)[iZ] = null, (0, iJ.d)(this, PZ)[PZ] = null, this.deps.crash(this.deps.markTrapped(kk)), this.deps.core.b_(Uk.ud.ModuleTrap)
+       (0, gu.e)(this, qN)[qN] = !0, (0, gu.e)(this, aN)[aN] = null, (0, gu.e)(this, RN)[RN] = null, (0, gu.e)(this, wN)[wN] = null, this.deps.crash(this.deps.markTrapped(FF)), this.deps.core.eFF(eF.Dd.ModuleTrap)
```

#### 1014. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9782-L9783` → after: `L9741-L9742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9741-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9741-L9742) · [Before (L9782-L9783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9782-L9783)

```diff
-     var kj = Gk(9539),
-       mj = Gk(44346);
+     var TN = yF(9487),
+       iN = yF(44423);
```

#### 1015. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9794` → after: `L9753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9753) · [Before (L9794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9794)

```diff
-         case Uk.Ed.FlyingText: {
+         case eF.Id.FlyingText: {
```

#### 1016. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9799` → after: `L9758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9758) · [Before (L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9799)

```diff
-             return void console.warn(`${Gj} a replay's flying text isn't JSON`, dk)
+             return void console.warn(`${dN} a replay's flying text isn't JSON`, HF)
```

#### 1017. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9801` → after: `L9760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9760) · [Before (L9801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9801)

```diff
-           Jk.l.Ij("forceFlyingMiddleMessage", {
+           uF.j.Hr("forceFlyingMiddleMessage", {
```

#### 1018. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9803` → after: `L9762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9762) · [Before (L9803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9803)

```diff
-             oc: kk.oc,
+             GU: FF.GU,
```

#### 1019. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9805` → after: `L9764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9764) · [Before (L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805)

```diff
-             Rc: kk.Rc
+             eU: FF.eU
```

#### 1020. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9809-L9810` → after: `L9768-L9769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9768-L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9768-L9769) · [Before (L9809-L9810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9809-L9810)

```diff
-         case Uk.Ed.PlayerKilled:
-           (0, mj.f)({
+         case eF.Id.PlayerKilled:
+           (0, iN.i)({
```

#### 1021. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9813` → after: `L9772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9772) · [Before (L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9813)

```diff
-               deadEId: null !== (mk = hj(kk.dead)) && void 0 !== mk ? mk : "",
+               deadEId: null !== (LF = Lr(FF.dead)) && void 0 !== LF ? LF : "",
```

#### 1022. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9815` → after: `L9774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9774) · [Before (L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9815)

```diff
-               withItem: null !== (Gk = kk.withItem) && void 0 !== Gk ? Gk : "",
+               withItem: null !== (yF = FF.withItem) && void 0 !== yF ? yF : "",
```

#### 1023. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9820-L9821` → after: `L9779-L9780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9779-L9780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9779-L9780) · [Before (L9820-L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9820-L9821)

```diff
-         case Uk.Ed.Killfeed:
-           (0, mj.f)({
+         case eF.Id.Killfeed:
+           (0, iN.i)({
```

#### 1024. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9826-L9827` → after: `L9785-L9786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9785-L9786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9785-L9786) · [Before (L9826-L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9826-L9827)

```diff
-                 name: null !== (Qk = kk.killerName) && void 0 !== Qk ? Qk : void 0,
-                 colour: null !== (hk = kk.killerColour) && void 0 !== hk ? hk : void 0
+                 name: null !== (EF = FF.killerName) && void 0 !== EF ? EF : void 0,
+                 colour: null !== (VF = FF.killerColour) && void 0 !== VF ? VF : void 0
```

#### 1025. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9831-L9832` → after: `L9790-L9791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9790-L9791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9790-L9791) · [Before (L9831-L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9831-L9832)

```diff
-                 name: null !== (ck = kk.victimName) && void 0 !== ck ? ck : void 0,
-                 colour: null !== (xk = kk.victimColour) && void 0 !== xk ? xk : void 0
+                 name: null !== (UF = FF.victimName) && void 0 !== UF ? UF : void 0,
+                 colour: null !== (ZF = FF.victimColour) && void 0 !== ZF ? ZF : void 0
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9834` → after: `L9793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9793) · [Before (L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9834)

```diff
-               withItem: null !== (Hk = kk.withItem) && void 0 !== Hk ? Hk : ""
+               withItem: null !== (pF = FF.withItem) && void 0 !== pF ? pF : ""
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9844` → after: `L9803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9803) · [Before (L9844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9844)

```diff
-       return Number.isInteger(mk) && mk > GJ && mk <= 2147483647 ? mk : null
+       return Number.isInteger(LF) && LF > Lu && LF <= 2147483647 ? LF : null
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9856` → after: `L9815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9815) · [Before (L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9856)

```diff
-       const mk = (0, MJ.p)(cx.rc.PlayerKilled, (mk => {
+       const LF = (0, ru.l)(EZ.sc.PlayerKilled, (LF => {
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9858-L9859` → after: `L9817-L9818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9817-L9818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9817-L9818) · [Before (L9858-L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9858-L9859)

```diff
-           const hk = (0, jJ.h)(mk);
-           if (!(0, jJ.b)(hk)) return;
+           const VF = (0, Nu.i)(LF);
+           if (!(0, Nu.c)(VF)) return;
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9866` → after: `L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9825) · [Before (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9866)

```diff
-           kk.recordPlayerKilled(null !== (Gk = Hj(ck)) && void 0 !== Gk ? Gk : GJ, null !== (Qk = Hj(xk)) && void 0 !== Qk ? Qk : GJ, "number" === typeof Jk ? Jk : 0, "string" === typeof Hk ? Hk : "")
+           FF.recordPlayerKilled(null !== (yF = Vr(UF)) && void 0 !== yF ? yF : Lu, null !== (EF = Vr(ZF)) && void 0 !== EF ? EF : Lu, "number" === typeof uF ? uF : 0, "string" === typeof pF ? pF : "")
```

#### 1031. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9868-L9870` → after: `L9827-L9829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9827-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9827-L9829) · [Before (L9868-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9868-L9870)

```diff
-         Gk = (0, MJ.p)(cx.rc.CustomKillfeed, (mk => {
-           const Gk = (0, jJ.h)(mk);
-           if (!(0, jJ.b)(Gk) || !(0, jJ.b)(Gk.killer) || !(0, jJ.b)(Gk.victim)) return;
+         yF = (0, ru.l)(EZ.sc.CustomKillfeed, (LF => {
+           const yF = (0, Nu.i)(LF);
+           if (!(0, Nu.c)(yF) || !(0, Nu.c)(yF.killer) || !(0, Nu.c)(yF.victim)) return;
```

#### 1032. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9876` → after: `L9835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9835) · [Before (L9876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9876)

```diff
-           kk.recordKillfeed(Jj(Qk), Jj(hk), "string" === typeof ck ? ck : null)
+           FF.recordKillfeed(Ur(EF), Ur(VF), "string" === typeof UF ? UF : null)
```

#### 1033. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9889` → after: `L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9848) · [Before (L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889)

```diff
-         } = BQ.b.get("clientEscMenuOptions"), hk = `${Gk}:${Qk}`;
+         } = zE.b.get("clientEscMenuOptions"), VF = `${yF}:${EF}`;
```

#### 1034. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9892` → after: `L9851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9851) · [Before (L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9892)

```diff
-       return Gk(), (0, Jk.n)("appManagerUpdated|clientEscMenuOptions", Gk)
+       return yF(), (0, uF.l)("appManagerUpdated|clientEscMenuOptions", yF)
```

#### 1035. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9908` → after: `L9867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9867) · [Before (L9908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9908)

```diff
-         return kk.isStopped ? Gk : mk(...arguments)
+         return FF.isStopped ? yF : LF(...arguments)
```

#### 1036. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9912` → after: `L9871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9871) · [Before (L9912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9912)

```diff
-       open: () => Promise.reject(new Error(WH.c.coreStopped.text)),
+       open: () => Promise.reject(new Error(sp.b.coreStopped.text)),
```

#### 1037. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9920` → after: `L9879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9879) · [Before (L9920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9920)

```diff
-       return Gk.e(90).then((() => Gk(65327)))
+       return yF.e(90).then((() => yF(65289)))
```

#### 1038. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9924` → after: `L9883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9883) · [Before (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9924)

```diff
-       (0, WH.k)({
+       (0, sp.g)({
```

#### 1039. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9936` → after: `L9895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9895) · [Before (L9936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9936)

```diff
-         } = kk, ck = () => kk.memory().buffer, Hk = () => mk.isStopped ? null : mk.rings.cmd, Jk = Uj(mk, ((kk, mk) => hk.L_(kk, mk)), 0), dk = () => hk.y_();
+         } = FF, UF = () => FF.memory().buffer, pF = () => LF.isStopped ? null : LF.rings.cmd, uF = Cr(LF, ((FF, LF) => VF.NFF(FF, LF)), 0), HF = () => VF.MFF();
```

#### 1040. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9940-L9944` → after: `L9899-L9903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9899-L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9899-L9903) · [Before (L9940-L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9940-L9944)

```diff
-             B_: Uj(mk, (kk => hk.B_(kk)), -1),
-             L_: Jk,
-             y_: dk,
-             b_: Uj(mk, (kk => {
-               hk.b_(kk)
+             bFF: Cr(LF, (FF => VF.bFF(FF)), -1),
+             NFF: uF,
+             MFF: HF,
+             eFF: Cr(LF, (FF => {
+               VF.eFF(FF)
```

#### 1041. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9948` → after: `L9907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9907) · [Before (L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9948)

```diff
-           load: async () => (Zk = await Gk.e(91).then((() => Gk(65338))), Zk.loadReplayModule()),
+           load: async () => (NF = await yF.e(91).then((() => yF(65297))), NF.loadReplayModule()),
```

#### 1042. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9962` → after: `L9921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9921) · [Before (L9962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9962)

```diff
-           return null !== (kk = null === (mk = jk) || void 0 === mk ? void 0 : mk.recorderMemoryBytes()) && void 0 !== kk ? kk : 0
+           return null !== (FF = null === (LF = rF) || void 0 === LF ? void 0 : LF.recorderMemoryBytes()) && void 0 !== FF ? FF : 0
```

#### 1043. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9966-L9969` → after: `L9925-L9928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9925-L9928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9925-L9928) · [Before (L9966-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9966-L9969)

```diff
-             i_: Uj(mk, (kk => hk.i_(kk)), 0),
-             T_: Uj(mk, (kk => hk.T_(kk)), 0),
-             L_: Jk,
-             y_: dk
+             rFF: Cr(LF, (FF => VF.rFF(FF)), 0),
+             AFF: Cr(LF, (FF => VF.AFF(FF)), 0),
+             NFF: uF,
+             MFF: HF
```

#### 1044. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9979` → after: `L9938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9938) · [Before (L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9979)

```diff
-               console.warn(`${xj} the recorder module didn't prefetch, so a save loads it:`, kk)
+               console.warn(`${Er} the recorder module didn't prefetch, so a save loads it:`, FF)
```

#### 1045. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9993` → after: `L9952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9952) · [Before (L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9993)

```diff
-           loadsAhead: () => !Mj(kk.options) && (0, AH.b)(),
+           loadsAhead: () => !Hr(FF.options) && (0, Op.d)(),
```

#### 1046. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9995` → after: `L9954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9954) · [Before (L9995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9995)

```diff
-             (0, tH.B)({
+             (0, zp.H)({
```

#### 1047. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10016-L10018` → after: `L9975-L9977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9975-L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9975-L9977) · [Before (L10016-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10016-L10018)

```diff
-             Jkk: Uj(mk, (kk => hk.Jkk(kk)), 0),
-             E_: Uj(mk, (() => {
-               hk.E_()
+             cFF: Cr(LF, (FF => VF.cFF(FF)), 0),
+             JFF: Cr(LF, (() => {
+               VF.JFF()
```

#### 1048. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10020-L10021` → after: `L9979-L9980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9979-L9980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9979-L9980) · [Before (L10020-L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10020-L10021)

```diff
-             Ge: Uj(mk, (() => hk.Ge()), 0),
-             N_: Uj(mk, (() => hk.N_()), 0)
+             hC: Cr(LF, (() => VF.hC()), 0),
+             vFF: Cr(LF, (() => VF.vFF()), 0)
```

#### 1049. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10034` → after: `L9993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9993) · [Before (L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10034)

```diff
-             console.warn(`${xj} the recorded game's replay hooks:`, kk)
+             console.warn(`${Er} the recorded game's replay hooks:`, FF)
```

#### 1050. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10040-L10042` → after: `L9999-L10001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9999-L10001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9999-L10001) · [Before (L10040-L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10040-L10042)

```diff
-             const mk = (0, yH.c)(Uk.recorder.current, this.recorder.busy, Mk()),
-               Gk = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.recState) && void 0 !== kk ? kk : null;
-             Gk !== ek && (ek = Gk, (0, zH.V)())
+             const LF = (0, jp.f)(eF.recorder.current, this.recorder.busy, AF()),
+               yF = null !== (FF = null === LF || void 0 === LF ? void 0 : LF.recState) && void 0 !== FF ? FF : null;
+             yF !== JF && (JF = yF, (0, lp.jb)())
```

#### 1051. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10050` → after: `L10009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10009) · [Before (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10050)

```diff
-             notify: WH.k,
+             notify: sp.g,
```

#### 1052. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10053` → after: `L10012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10012) · [Before (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10053)

```diff
-               null === (kk = (0, yH.g)()) || void 0 === kk || kk.recorderChanged(), Xk()
+               null === (FF = (0, jp.k)()) || void 0 === FF || FF.recorderChanged(), GF()
```

#### 1053. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10057` → after: `L10016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10016) · [Before (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10057)

```diff
-               null === (kk = (0, yH.g)()) || void 0 === kk || kk.viewerChanged()
+               null === (FF = (0, jp.k)()) || void 0 === FF || FF.viewerChanged()
```

#### 1054. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10062` → after: `L10021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10021) · [Before (L10062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10062)

```diff
-                 const hk = cx.zb[mk.key];
+                 const VF = EZ.ub[LF.key];
```

#### 1055. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10064-L10065` → after: `L10023-L10024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10023-L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10023-L10024) · [Before (L10064-L10065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10064-L10065)

```diff
-                 let ck = null !== (Gk = mk.value) && void 0 !== Gk ? Gk : JSON.parse(JSON.stringify(null !== (Qk = kj.c[hk]) && void 0 !== Qk ? Qk : null));
-                 if (null !== mk.value && mk.key < cx._b.Environment && "string" === typeof ck) try {
+                 let UF = null !== (yF = LF.value) && void 0 !== yF ? yF : JSON.parse(JSON.stringify(null !== (EF = TN.b[VF]) && void 0 !== EF ? EF : null));
+                 if (null !== LF.value && LF.key < EZ.Zb.Environment && "string" === typeof UF) try {
```

#### 1056. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10068` → after: `L10027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10027) · [Before (L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10068)

```diff
-                   return void console.warn(`${Gj} a replay's ${hk} isn't JSON`, xk)
+                   return void console.warn(`${dN} a replay's ${VF} isn't JSON`, ZF)
```

#### 1057. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10081` → after: `L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10040) · [Before (L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10081)

```diff
-               return null !== (kk = null === (Gk = mk.lastHeader) || void 0 === Gk ? void 0 : Gk.renderPending) && void 0 !== kk ? kk : 0
+               return null !== (FF = null === (yF = LF.lastHeader) || void 0 === yF ? void 0 : yF.renderPending) && void 0 !== FF ? FF : 0
```

#### 1058. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10083` → after: `L10042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10042) · [Before (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10083)

```diff
-             viewerOpen: VH.d,
+             viewerOpen: Sp.b,
```

#### 1059. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10085` → after: `L10044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10044) · [Before (L10085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10085)

```diff
-               (0, BH.j)(kk)
+               (0, Bp.k)(FF)
```

#### 1060. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10087` → after: `L10046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10046) · [Before (L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10087)

```diff
-             canDownload: BH.f
+             canDownload: Bp.g
```

#### 1061. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10089` → after: `L10048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10048) · [Before (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10089)

```diff
-         this.runtime = Uk, Qk.replay = Uk.sink, (0, yH.s)(Uk, {
+         this.runtime = eF, EF.replay = eF.sink, (0, jp.x)(eF, {
```

#### 1062. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10102-L10103` → after: `L10061-L10062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10061-L10062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10061-L10062) · [Before (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10102-L10103)

```diff
-         this.freecam = gk, (0, yH.o)(gk), this.recordedOptions = function(kk, mk) {
-           const Gk = cx.zb,
+         this.freecam = bF, (0, jp.u)(bF), this.recordedOptions = function(FF, LF) {
+           const yF = EZ.ub,
```

#### 1063. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10115` → after: `L10074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10074) · [Before (L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10115)

```diff
-         }(Uk.recorder, kk.options), this.stops = [(0, Xx.n)((kk => {
+         }(eF.recorder, FF.options), this.stops = [(0, CZ.o)((FF => {
```

#### 1064. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10122` → after: `L10081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10081) · [Before (L10122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10122)

```diff
-         })), (0, Xx.B)(((kk, mk) => {
+         })), (0, CZ.G)(((FF, LF) => {
```

#### 1065. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10141` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10100) · [Before (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10141)

```diff
-         }, dj(Uk.recorder), (0, nJ.h)((kk => {
+         }, Zr(eF.recorder), (0, Au.k)((FF => {
```

#### 1066. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10147` → after: `L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10106) · [Before (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10147)

```diff
-           Gk && (null === (Qk = (0, yH.g)()) || void 0 === Qk || Qk.keyDown(mk))
+           yF && (null === (EF = (0, jp.k)()) || void 0 === EF || EF.keyDown(LF))
```

#### 1067. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10151` → after: `L10110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10110) · [Before (L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10151)

```diff
-           return !0 === (null === kk || void 0 === kk ? void 0 : kk.isOpen) ? kk : null
+           return !0 === (null === FF || void 0 === FF ? void 0 : FF.isOpen) ? FF : null
```

#### 1068. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10153` → after: `L10112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10112) · [Before (L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10153)

```diff
-         (0, NH.i)({
+         (0, op.e)({
```

#### 1069. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10157` → after: `L10116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10116) · [Before (L10157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10157)

```diff
-             return null !== (kk = null === (mk = Ck()) || void 0 === mk ? void 0 : mk.id) && void 0 !== kk ? kk : null
+             return null !== (FF = null === (LF = wF()) || void 0 === LF ? void 0 : LF.id) && void 0 !== FF ? FF : null
```

#### 1070. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10162` → after: `L10121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10121) · [Before (L10162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10162)

```diff
-             return null !== (kk = null === (mk = Ck()) || void 0 === mk ? void 0 : mk.saveRefusal) && void 0 !== kk ? kk : null
+             return null !== (FF = null === (LF = wF()) || void 0 === LF ? void 0 : LF.saveRefusal) && void 0 !== FF ? FF : null
```

#### 1071. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10166` → after: `L10125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10125) · [Before (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10166)

```diff
-             return null !== (kk = null === (mk = Ck()) || void 0 === mk ? void 0 : mk.save()) && void 0 !== kk ? kk : Promise.resolve(null)
+             return null !== (FF = null === (LF = wF()) || void 0 === LF ? void 0 : LF.save()) && void 0 !== FF ? FF : Promise.resolve(null)
```

#### 1072. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10170` → after: `L10129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10129) · [Before (L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10170)

```diff
-             return null !== (kk = null === (mk = Uk.currentViewer) || void 0 === mk ? void 0 : mk.fileHandle) && void 0 !== kk ? kk : null
+             return null !== (FF = null === (LF = eF.currentViewer) || void 0 === LF ? void 0 : LF.fileHandle) && void 0 !== FF ? FF : null
```

#### 1073. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10180` → after: `L10139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10139) · [Before (L10180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10180)

```diff
-           if (kk.phase === Uk.X.Activated) {
+           if (FF.phase === eF.Q.Activated) {
```

#### 1074. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10184` → after: `L10143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10143) · [Before (L10184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10184)

```diff
-               lobbyType: (0, Dk.h)(mk.lobbyName),
+               lobbyType: (0, nF.j)(LF.lobbyName),
```

#### 1075. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10188` → after: `L10147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10147) · [Before (L10188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10188)

```diff
-           } else kk.phase !== Uk.X.Left && kk.phase !== Uk.X.Closed || kk.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else FF.phase !== eF.Q.Left && FF.phase !== eF.Q.Closed || FF.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 1076. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10194` → after: `L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10153) · [Before (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10194)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, yH.k)() === this.runtime && (0, yH.s)(null), (0, yH.h)() === this.freecam && (0, yH.o)(null), (0, NH.i)(gj), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, jp.p)() === this.runtime && (0, jp.x)(null), (0, jp.n)() === this.freecam && (0, jp.u)(null), (0, op.e)(Jr), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 1077. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10201-L10202` → after: `L10160-L10161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10160-L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10160-L10161) · [Before (L10201-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10201-L10202)

```diff
-         if (Gk.isStopped) throw new Error(WH.c.coreStopped.text);
-         if (kk.byteLength > Xj) throw new Error(WH.c.cantOpen.text);
+         if (yF.isStopped) throw new Error(sp.b.coreStopped.text);
+         if (FF.byteLength > Ar) throw new Error(sp.b.cantOpen.text);
```

#### 1078. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10208` → after: `L10167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10167) · [Before (L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10208)

```diff
-             return mk.inPlayback || (0, Xx.O)().leaveGame(null), mk
+             return LF.inPlayback || (0, CZ.N)().leaveGame(null), LF
```

#### 1079. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10211` → after: `L10170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10170) · [Before (L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10211)

```diff
-           throw console.warn(`${xj} the replay viewer didn't load`, ck), new Error(WH.c.viewerLoadFailed.text)
+           throw console.warn(`${Er} the replay viewer didn't load`, UF), new Error(sp.b.viewerLoadFailed.text)
```

#### 1080. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10213-L10214` → after: `L10172-L10173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10172-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10172-L10173) · [Before (L10213-L10214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10213-L10214)

```diff
-         if (Gk.isStopped) throw new Error(WH.c.coreStopped.text);
-         await hk.open(kk, mk), (0, tH.E)(performance.now() - Qk)
+         if (yF.isStopped) throw new Error(sp.b.coreStopped.text);
+         await VF.open(FF, LF), (0, zp.J)(performance.now() - EF)
```

#### 1081. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10217-L10222` → after: `L10176-L10181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10176-L10181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10176-L10181) · [Before (L10217-L10222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10217-L10222)

```diff
-     var Cj = Gk(41495),
-       oj = Gk(41578),
-       Rj = Gk(44224),
-       Pj = Gk(44298),
-       Lj = Gk(3363),
-       ij = Gk(44231);
+     var vr = yF(41636),
+       Qr = yF(41704),
+       Mr = yF(44311),
+       wr = yF(44386),
+       ar = yF(3371),
+       Rr = yF(44317);
```

#### 1082. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10230` → after: `L10189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10189) · [Before (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10230)

```diff
-         super(`sky image decode abandoned, unsettled after ${Rj.c} ms`), this.name = "SkyDecodeAbandoned"
+         super(`sky image decode abandoned, unsettled after ${Mr.e} ms`), this.name = "SkyDecodeAbandoned"
```

#### 1083. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10262` → after: `L10221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10221) · [Before (L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10262)

```diff
-               hk = null !== (ck = this.running) && void 0 !== ck ? ck : this.started()
+               VF = null !== (UF = this.running) && void 0 !== UF ? UF : this.started()
```

#### 1084. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10292` → after: `L10251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10251) · [Before (L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10292)

```diff
-           const mk = null !== kk && void 0 !== kk ? kk : {},
+           const LF = null !== FF && void 0 !== FF ? FF : {},
```

#### 1085. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10312` → after: `L10271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10271) · [Before (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10312)

```diff
-           for (const Qk of Gk) Qk.reject(null !== kk && void 0 !== kk ? kk : new Error("the R8 texels worker stopped"));
+           for (const EF of yF) EF.reject(null !== FF && void 0 !== FF ? FF : new Error("the R8 texels worker stopped"));
```

#### 1086. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10317` → after: `L10276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10276) · [Before (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10317)

```diff
-         takes: Rj.z,
+         takes: Mr.C,
```

#### 1087. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10325` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10284) · [Before (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10325)

```diff
-           return (0, Rj.q)(mk, Gk, Qk)
+           return (0, Mr.u)(LF, yF, EF)
```

#### 1088. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10332` → after: `L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10291) · [Before (L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10332)

```diff
-       !Dj.has(Gk) && Dj.size < 4 && (Dj.add(Gk), console.warn(`skyTexels: ${kk} didn't decode to R8 texels; the stars load as bitmaps`, mk))
+       !kr.has(yF) && kr.size < 4 && (kr.add(yF), console.warn(`skyTexels: ${FF} didn't decode to R8 texels; the stars load as bitmaps`, LF))
```

#### 1089. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10337` → after: `L10296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10296) · [Before (L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10337)

```diff
-         this.host = kk, this.sets = new Map, this.table = [], this.generation = 0, this.Xe = !1
+         this.host = FF, this.sets = new Map, this.table = [], this.generation = 0, this.yJ = !1
```

#### 1090. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10341` → after: `L10300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10300) · [Before (L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10341)

```diff
-           if (kk.byteLength !== Uk.Kd) return null;
+           if (FF.byteLength !== eF.Vd) return null;
```

#### 1091. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10348` → after: `L10307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10307) · [Before (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10348)

```diff
-         mk && !this.Xe && (mk.release !== Uk.Md && this.release(mk.release), mk.want !== Uk.Md && this.want(mk.want))
+         LF && !this.yJ && (LF.release !== eF.Xd && this.release(LF.release), LF.want !== eF.Xd && this.want(LF.want))
```

#### 1092. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10351` → after: `L10310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10310) · [Before (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10351)

```diff
-         if (!this.Xe) {
+         if (!this.yJ) {
```

#### 1093. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10357-L10358` → after: `L10316-L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10316-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10316-L10317) · [Before (L10357-L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10357-L10358)

```diff
-         if (this.Xe) return;
-         this.Xe = !0, this.generation++, this.table = [];
+         if (this.yJ) return;
+         this.yJ = !0, this.generation++, this.table = [];
```

#### 1094. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10364` → after: `L10323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10323) · [Before (L10364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10364)

```diff
-             this.host.tV(kk)
+             this.host.J_(FF)
```

#### 1095. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10381` → after: `L10340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10340) · [Before (L10381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10381)

```diff
-         if (!Gk || 1 !== Gk.urls.length && Gk.urls.length !== cx.mc.CubeFaces) return this.host.sendReady(Kj(kk)), void this.host.onLoadFailed(kk, "", new Error(`no image set ${kk}`));
+         if (!yF || 1 !== yF.urls.length && yF.urls.length !== EZ.kc.CubeFaces) return this.host.sendReady(Kr(FF)), void this.host.onLoadFailed(FF, "", new Error(`no image set ${FF}`));
```

#### 1096. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10399` → after: `L10358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10358) · [Before (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10399)

```diff
-           if (!Jk || !Gk.wanted) return this.Xe ? void this.releaseAfterDispose(Hk.map(Yj)) : (this.releaseAll(Hk.map(Yj)), void(Jk && this.sets.delete(kk)));
+           if (!uF || !yF.wanted) return this.yJ ? void this.releaseAfterDispose(pF.map(Dr)) : (this.releaseAll(pF.map(Dr)), void(uF && this.sets.delete(FF)));
```

#### 1097. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10406` → after: `L10365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10365) · [Before (L10406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10406)

```diff
-         const [hk] = Qk, ck = [hk.width, hk.height], xk = Qk.every((kk => kk.width === ck[0] && kk.height === ck[1])), Hk = mk.urls.length === cx.mc.CubeFaces;
+         const [VF] = EF, UF = [VF.width, VF.height], ZF = EF.every((FF => FF.width === UF[0] && FF.height === UF[1])), pF = LF.urls.length === EZ.kc.CubeFaces;
```

#### 1098. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10409-L10410` → after: `L10368-L10369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10368-L10369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10368-L10369) · [Before (L10409-L10410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10409-L10410)

```diff
-           const Gk = Qk.map((kk => `${kk.width}x${kk.height}`));
-           return void this.host.onLoadFailed(kk, mk.urls[0], new Error(`set ${kk}'s images can't make its texture: ${Gk.join(", ")}`))
+           const yF = EF.map((FF => `${FF.width}x${FF.height}`));
+           return void this.host.onLoadFailed(FF, LF.urls[0], new Error(`set ${FF}'s images can't make its texture: ${yF.join(", ")}`))
```

#### 1099. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10426` → after: `L10385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10385) · [Before (L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10426)

```diff
-         for (const mk of kk) this.host.tV(mk)
+         for (const LF of FF) this.host.J_(LF)
```

#### 1100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10430` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389) · [Before (L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10430)

```diff
-           this.host.tV(mk)
+           this.host.J_(LF)
```

#### 1101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10440` → after: `L10399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10399) · [Before (L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10440)

```diff
-       const Qk = new Uint8Array(cx.mc.SkyImagesReadyBytes),
+       const EF = new Uint8Array(EZ.kc.SkyImagesReadyBytes),
```

#### 1102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10442` → after: `L10401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10401) · [Before (L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10442)

```diff
-       return hk.setUint16(0, kk, !0), hk.setUint16(2, mk.length, !0), hk.setUint16(4, Gk[0], !0), hk.setUint16(6, Gk[1], !0), mk.slice(0, cx.mc.CubeFaces).forEach(((kk, mk) => {
+       return VF.setUint16(0, FF, !0), VF.setUint16(2, LF.length, !0), VF.setUint16(4, yF[0], !0), VF.setUint16(6, yF[1], !0), LF.slice(0, EZ.kc.CubeFaces).forEach(((FF, LF) => {
```

#### 1103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10448` → after: `L10407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10407) · [Before (L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10448)

```diff
-       const mk = new Uint8Array(cx.mc.SkyImagesReadyBytes),
+       const LF = new Uint8Array(EZ.kc.SkyImagesReadyBytes),
```

#### 1104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10450` → after: `L10409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10409) · [Before (L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10450)

```diff
-       return Gk.setUint16(0, kk, !0), Gk.setUint16(2, cx.mc.Failed, !0), mk
+       return yF.setUint16(0, FF, !0), yF.setUint16(2, EZ.kc.Failed, !0), LF
```

#### 1105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10476` → after: `L10435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10435) · [Before (L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10476)

```diff
-               Qk = Gk && (null !== (Hk = this.olderByKey.get(kk)) && void 0 !== Hk ? Hk : 0) >= 1;
+               EF = yF && (null !== (pF = this.olderByKey.get(FF)) && void 0 !== pF ? pF : 0) >= 1;
```

#### 1106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10499` → after: `L10458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10458) · [Before (L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10499)

```diff
-         }), ij.d), kk.abandonTimer = setTimeout((() => {
+         }), Rr.c), FF.abandonTimer = setTimeout((() => {
```

#### 1107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10503` → after: `L10462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10462) · [Before (L10503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10503)

```diff
-         }), Rj.c);
+         }), Mr.e);
```

#### 1108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10520` → after: `L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10479) · [Before (L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10520)

```diff
-         const Qk = (null !== (Gk = this.olderByKey.get(kk)) && void 0 !== Gk ? Gk : 0) + mk;
+         const EF = (null !== (yF = this.olderByKey.get(FF)) && void 0 !== yF ? yF : 0) + LF;
```

#### 1109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10552` → after: `L10511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10511) · [Before (L10552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10552)

```diff
-         hk = await (0, Lj.H)(kk)
+         VF = await (0, ar.A)(FF)
```

#### 1110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10554` → after: `L10513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10513) · [Before (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10554)

```diff
-         throw new Rj.f("fetch", kk, {
+         throw new Mr.g("fetch", FF, {
```

#### 1111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10578` → after: `L10537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10537) · [Before (L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10578)

```diff
-         throw new Rj.f("decode", kk, {
+         throw new Mr.g("decode", FF, {
```

#### 1112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10582` → after: `L10541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10541) · [Before (L10582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10582)

```diff
-       const xk = hk.byteLength <= ck.width * ck.height * 4 ? hk : null;
+       const ZF = VF.byteLength <= UF.width * UF.height * 4 ? VF : null;
```

#### 1113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10584` → after: `L10543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10543) · [Before (L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10584)

```diff
-         id: (0, Rj.p)(ck, null !== xk && void 0 !== xk ? xk : new Uint8Array(0), Bj(xk, kk, Qk), kk),
+         id: (0, Mr.s)(UF, null !== ZF && void 0 !== ZF ? ZF : new Uint8Array(0), hr(ZF, FF, EF), FF),
```

#### 1114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10592` → after: `L10551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10551) · [Before (L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10592)

```diff
-       return () => bj.request(Qk, (async () => Nj(null !== kk && void 0 !== kk ? kk : await (0, Lj.H)(mk), Gk)), {
+       return () => cr.request(EF, (async () => zr(null !== FF && void 0 !== FF ? FF : await (0, ar.A)(LF), yF)), {
```

#### 1115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10620-L10622` → after: `L10579-L10581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10579-L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10579-L10581) · [Before (L10620-L10622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10620-L10622)

```diff
-     var Wj = Gk(3021),
-       Vj = Gk(38738),
-       zj = (Gk(960), Gk(6029));
+     var Br = yF(3029),
+       or = yF(38861),
+       sr = (yF(930), yF(6028));
```

#### 1116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10628-L10629` → after: `L10587-L10588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10587-L10588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10587-L10588) · [Before (L10628-L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10628-L10629)

```diff
-     const Fj = Wj.d.length,
-       fj = new Set([...Wj.d, "earth"]);
+     const Or = Br.f.length,
+       jr = new Set([...Br.f, "earth"]);
```

#### 1117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10638` → after: `L10597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10597) · [Before (L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10638)

```diff
-               kind: cx.mc.KindCustom,
+               kind: EZ.kc.KindCustom,
```

#### 1118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10649` → after: `L10608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10608) · [Before (L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10649)

```diff
-             kind: cx.mc.KindEarth,
+             kind: EZ.kc.KindEarth,
```

#### 1119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10654` → after: `L10613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10613) · [Before (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10654)

```diff
-       Wj.d.forEach(((mk, Gk) => {
+       Br.f.forEach(((LF, yF) => {
```

#### 1120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10656` → after: `L10615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10615) · [Before (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10656)

```diff
-         Qk(Gk, null !== (hk = sj(kk[mk])) && void 0 !== hk ? hk : Vj.j[mk])
+         EF(yF, null !== (VF = xr(FF[LF])) && void 0 !== VF ? VF : or.l[LF])
```

#### 1121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10667` → after: `L10626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10626) · [Before (L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10667)

```diff
-         mk.length > 255 ? Hk.push(`Ignoring texture pack skybox ${nk}, whose name is over 255 bytes`) : xk.length === cx.mc.MaxAdded ? Hk.push(`Ignoring texture pack skybox ${nk}, past the ${cx.mc.MaxAdded} skies a pack can add`) : (xk.push(mk), Qk(cx.mc.AddedId, kk))
+         LF.length > 255 ? pF.push(`Ignoring texture pack skybox ${CF}, whose name is over 255 bytes`) : ZF.length === EZ.kc.MaxAdded ? pF.push(`Ignoring texture pack skybox ${CF}, past the ${EZ.kc.MaxAdded} skies a pack can add`) : (ZF.push(LF), EF(EZ.kc.AddedId, FF))
```

#### 1122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10671` → after: `L10630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10630) · [Before (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10671)

```diff
-         urls: Vj.f.map((kk => Vj.h + kk)),
+         urls: or.g.map((FF => or.i + FF)),
```

#### 1123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10675` → after: `L10634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10634) · [Before (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10675)

```diff
-         urls: [Vj.i],
+         urls: [or.j],
```

#### 1124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10678` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10637) · [Before (L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10678)

```diff
-         urls: [Vj.b],
+         urls: [or.e],
```

#### 1125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10681` → after: `L10640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10640) · [Before (L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10681)

```diff
-       const dk = cx.mc.SkyTableHeaderBytes + Gk.length * cx.mc.SkyTableEntryBytes,
+       const HF = EZ.kc.SkyTableHeaderBytes + yF.length * EZ.kc.SkyTableEntryBytes,
```

#### 1126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10685` → after: `L10644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10644) · [Before (L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10685)

```diff
-         const Gk = cx.mc.SkyTableHeaderBytes + mk * cx.mc.SkyTableEntryBytes;
+         const yF = EZ.kc.SkyTableHeaderBytes + LF * EZ.kc.SkyTableEntryBytes;
```

#### 1127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10705` → after: `L10664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10664) · [Before (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10705)

```diff
-             "number" === typeof Jk && Number.isFinite(Jk) && (mk.setFloat32(Gk + cx.E.CameraOffsetAt + 4 * ck, Jk, !0), hk |= Hk)
+             "number" === typeof uF && Number.isFinite(uF) && (LF.setFloat32(yF + EZ.C.CameraOffsetAt + 4 * UF, uF, !0), VF |= pF)
```

#### 1128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10711` → after: `L10670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10670) · [Before (L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10711)

```diff
-           mk.setUint32(Gk + cx.E.PresentAt, hk, !0), mk.setUint8(Gk + cx.E.FlagsAt, ck)
+           LF.setUint32(yF + EZ.C.PresentAt, VF, !0), LF.setUint8(yF + EZ.C.FlagsAt, UF)
```

#### 1129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10730` → after: `L10689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10689) · [Before (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10730)

```diff
-       })) ? kk : null
+       })) ? FF : null
```

#### 1130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10733-L10740` → after: `L10692-L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10692-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10692-L10699) · [Before (L10733-L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10733-L10740)

```diff
-         ["inclination", cx.E.Inclination],
-         ["turbidity", cx.E.Turbidity],
-         ["luminance", cx.E.Luminance],
-         ["rayleigh", cx.E.Rayleigh],
-         ["mieCoefficient", cx.E.MieCoefficient],
-         ["mieDirectionalG", cx.E.MieDirectionalG],
-         ["distance", cx.E.Distance],
-         ["azimuth", cx.E.Azimuth]
+         ["inclination", EZ.C.Inclination],
+         ["turbidity", EZ.C.Turbidity],
+         ["luminance", EZ.C.Luminance],
+         ["rayleigh", EZ.C.Rayleigh],
+         ["mieCoefficient", EZ.C.MieCoefficient],
+         ["mieDirectionalG", EZ.C.MieDirectionalG],
+         ["distance", EZ.C.Distance],
+         ["azimuth", EZ.C.Azimuth]
```

#### 1131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10743-L10745` → after: `L10702-L10704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10702-L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10702-L10704) · [Before (L10743-L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10743-L10745)

```diff
-         ["sunPosition", cx.E.SunPosition, cx.E.SunPositionAt],
-         ["up", cx.E.Up, cx.E.UpAt],
-         ["vertexTint", cx.E.VertexTint, cx.E.VertexTintAt]
+         ["sunPosition", EZ.C.SunPosition, EZ.C.SunPositionAt],
+         ["up", EZ.C.Up, EZ.C.UpAt],
+         ["vertexTint", EZ.C.VertexTint, EZ.C.VertexTintAt]
```

#### 1132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10748-L10750` → after: `L10707-L10709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10707-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10707-L10709) · [Before (L10748-L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10748-L10750)

```diff
-         ["xCameraOffset", cx.E.CameraOffsetX],
-         ["yCameraOffset", cx.E.CameraOffsetY],
-         ["zCameraOffset", cx.E.CameraOffsetZ]
+         ["xCameraOffset", EZ.C.CameraOffsetX],
+         ["yCameraOffset", EZ.C.CameraOffsetY],
+         ["zCameraOffset", EZ.C.CameraOffsetZ]
```

#### 1133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10753-L10755` → after: `L10712-L10714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10712-L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10712-L10714) · [Before (L10753-L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10753-L10755)

```diff
-         ["useSunPosition", cx.E.UseSunPosition],
-         ["dithering", cx.E.Dithering],
-         ["infiniteDistance", cx.E.InfiniteDistance]
+         ["useSunPosition", EZ.C.UseSunPosition],
+         ["dithering", EZ.C.Dithering],
+         ["infiniteDistance", EZ.C.InfiniteDistance]
```

#### 1134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10785` → after: `L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10744) · [Before (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10785)

```diff
-                       return "string" !== typeof kk ? null : null !== (mk = null === (Gk = HM.exec(kk)) || void 0 === Gk || null === (Qk = Gk.groups) || void 0 === Qk ? void 0 : Qk.base64) && void 0 !== mk ? mk : null
+                       return "string" !== typeof FF ? null : null !== (LF = null === (yF = VA.exec(FF)) || void 0 === yF || null === (EF = yF.groups) || void 0 === EF ? void 0 : EF.base64) && void 0 !== LF ? LF : null
```

#### 1135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10789` → after: `L10748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10748) · [Before (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10789)

```diff
-                 }(Qk) || (Gk(`Ignoring texture pack skybox ${mk}, whose faces are not all data URLs`, null), !1)
+                 }(EF) || (yF(`Ignoring texture pack skybox ${LF}, whose faces are not all data URLs`, null), !1)
```

#### 1136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10802` → after: `L10761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10761) · [Before (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10802)

```diff
-         this.host = kk, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Xe = !1, this.wait = null !== (mk = kk.wait) && void 0 !== mk ? mk : (kk, mk) => {
+         this.host = FF, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.yJ = !1, this.wait = null !== (LF = FF.wait) && void 0 !== LF ? LF : (FF, LF) => {
```

#### 1137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10805-L10806` → after: `L10764-L10765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10764-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10764-L10765) · [Before (L10805-L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10805-L10806)

```diff
-           loadImage: null !== (Gk = kk.loadImage) && void 0 !== Gk ? Gk : tj,
-           tV: null !== (Qk = kk.tV) && void 0 !== Qk ? Qk : Rj.y,
+           loadImage: null !== (yF = FF.loadImage) && void 0 !== yF ? yF : mr,
+           J_: null !== (EF = FF.J_) && void 0 !== EF ? EF : Mr.z,
```

#### 1138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10809` → after: `L10768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10768) · [Before (L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10809)

```diff
-               kind: cx.mc.SkyImagesReady,
+               kind: EZ.kc.SkyImagesReady,
```

#### 1139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10814` → after: `L10773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10773) · [Before (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10814)

```diff
-             kk.warn(`sky image set ${mk} (${Gk}) didn't load: the last sky stays`, Qk)
+             FF.warn(`sky image set ${LF} (${yF}) didn't load: the last sky stays`, EF)
```

#### 1140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10820` → after: `L10779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10779) · [Before (L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10820)

```diff
-         this.wait(Pj.b, (() => {
+         this.wait(wr.e, (() => {
```

#### 1141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10823` → after: `L10782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10782) · [Before (L10823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10823)

```diff
-           this.write(null !== kk && void 0 !== kk ? kk : {})
+           this.write(null !== FF && void 0 !== FF ? FF : {})
```

#### 1142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10836` → after: `L10795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10795) · [Before (L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10836)

```diff
-         this.Xe = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.yJ = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10839` → after: `L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10798) · [Before (L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10839)

```diff
-         if (this.Xe) return;
+         if (this.yJ) return;
```

#### 1144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10847-L10848` → after: `L10806-L10807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10806-L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10806-L10807) · [Before (L10847-L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10847-L10848)

```diff
-           this.written = mk, this.loader.reset(mk.sets), this.queue = this.queue.filter((kk => kk.kind !== cx.mc.SkyImagesReady)), this.queue.push({
-             kind: cx.mc.SkyTable,
+           this.written = LF, this.loader.reset(LF.sets), this.queue = this.queue.filter((FF => FF.kind !== EZ.kc.SkyImagesReady)), this.queue.push({
+             kind: EZ.kc.SkyTable,
```

#### 1145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10855` → after: `L10814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10814) · [Before (L10855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10855)

```diff
-     var JM = Gk(3881);
+     var UA = yF(3864);
```

#### 1146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10866` → after: `L10825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10825) · [Before (L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10866)

```diff
-       return 1e3 / (ZM(kk) ? kk : 60)
+       return 1e3 / (pA(FF) ? FF : 60)
```

#### 1147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10906` → after: `L10865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10865) · [Before (L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10906)

```diff
-       if (ck && Gk > 60 && dM(mk, 60)) return null === hk ? MM.unclear : MM[null !== (Hk = nM(hk, xk)) && void 0 !== Hk ? Hk : eM(hk, xk)];
+       if (UF && yF > 60 && ZA(LF, 60)) return null === VF ? HA.unclear : HA[null !== (pF = NA(VF, ZF)) && void 0 !== pF ? pF : rA(VF, ZF)];
```

#### 1148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10910` → after: `L10869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10869) · [Before (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10910)

```diff
-       const dk = ck ? null : null !== Gk && void 0 !== Gk ? Gk : Qk;
+       const HF = UF ? null : null !== yF && void 0 !== yF ? yF : EF;
```

#### 1149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10913-L10914` → after: `L10872-L10873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10872-L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10872-L10873) · [Before (L10913-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10913-L10914)

```diff
-     var UM = Gk(1561),
-       gM = Gk(1633);
+     var CA = yF(1616),
+       JA = yF(1693);
```

#### 1150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10931` → after: `L10890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10890) · [Before (L10931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10931)

```diff
-         this.supported && (this.worst = UM.thisPageLoadSampled ? new gM.f(kk, (kk => {
+         this.supported && (this.worst = CA.thisPageLoadSampled ? new JA.e(FF, (FF => {
```

#### 1151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10936` → after: `L10895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10895) · [Before (L10936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10936)

```diff
-           (0, UM.logClientMeasurement)(gM.b, mk, Gk)
+           (0, CA.logClientMeasurement)(JA.c, LF, yF)
```

#### 1152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10965` → after: `L10924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10924) · [Before (L10965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10965)

```diff
-           return hk < 5e3 ? lM : {
+           return VF < 5e3 ? GA : {
```

#### 1153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10987` → after: `L10946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10946) · [Before (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10987)

```diff
-             this.totals.count++, this.totals.durationMs += Gk.duration, this.totals.scriptMs += (0, gM.q)(Gk), null === (mk = this.worst) || void 0 === mk || mk.onEntry(Gk), Gk.startTime + Gk.duration > this.blockingFromMs && (this.blockingMs += Gk.blockingDuration)
+             this.totals.count++, this.totals.durationMs += yF.duration, this.totals.scriptMs += (0, JA.l)(yF), null === (LF = this.worst) || void 0 === LF || LF.onEntry(yF), yF.startTime + yF.duration > this.blockingFromMs && (this.blockingMs += yF.blockingDuration)
```

#### 1154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11008` → after: `L10967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10967) · [Before (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11008)

```diff
-           }(kk) && !(0, oJ.i)(), this.probedVisit && null === this.stopWorker) this.startWorker();
+           }(FF) && !(0, wu.f)(), this.probedVisit && null === this.stopWorker) this.startWorker();
```

#### 1155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11103` → after: `L11062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11062) · [Before (L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11103)

```diff
-         Qk = Gk.length >= 20 ? Gk : kk;
+         EF = yF.length >= 20 ? yF : FF;
```

#### 1156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11112` → after: `L11071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11071) · [Before (L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11112)

```diff
-     var iM = Gk(1164);
+     var RA = yF(1153);
```

#### 1157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11180-L11181` → after: `L11139-L11140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11139-L11140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11139-L11140) · [Before (L11180-L11181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11180-L11181)

```diff
-             gpuPassMs: null !== (Qk = null === Zk || void 0 === Zk ? void 0 : Zk.passMs) && void 0 !== Qk ? Qk : null,
-             gpuSubmitToDoneMs: null !== (hk = null === Zk || void 0 === Zk ? void 0 : Zk.submitToDoneMs) && void 0 !== hk ? hk : null
+             gpuPassMs: null !== (EF = null === NF || void 0 === NF ? void 0 : NF.passMs) && void 0 !== EF ? EF : null,
+             gpuSubmitToDoneMs: null !== (VF = null === NF || void 0 === NF ? void 0 : NF.submitToDoneMs) && void 0 !== VF ? VF : null
```

#### 1158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11201` → after: `L11160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11160) · [Before (L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11201)

```diff
-         } = this, xk = null === Gk ? null : Gk + .5 * (null !== Qk && void 0 !== Qk ? Qk : 0);
+         } = this, ZF = null === yF ? null : yF + .5 * (null !== EF && void 0 !== EF ? EF : 0);
```

#### 1159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11213` → after: `L11172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11172) · [Before (L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11213)

```diff
-       Jk.l.Ij("refreshRateChange", kk)
+       uF.j.Hr("refreshRateChange", FF)
```

#### 1160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11237` → after: `L11196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11196) · [Before (L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11237)

```diff
-         if (this.limiterTelemetry.onFrameStart(kk, -1 !== this.prevRenderTickBeginMs && mk <= 400 ? mk : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
+         if (this.limiterTelemetry.onFrameStart(FF, -1 !== this.prevRenderTickBeginMs && LF <= 400 ? LF : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
```

#### 1161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11253` → after: `L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11212) · [Before (L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11253)

```diff
-         this.isSampling() && this.limiterTelemetry.pC(kk)
+         this.isSampling() && this.limiterTelemetry.rM(FF)
```

#### 1162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11284` → after: `L11243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11243) · [Before (L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11284)

```diff
-           }(kk, ck ? 1e3 / hk : Qk) >= .9 ? hk : Gk
+           }(FF, UF ? 1e3 / VF : EF) >= .9 ? VF : yF
```

#### 1163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11294` → after: `L11253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11253) · [Before (L11294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11294)

```diff
-         null !== Gk && this.refreshRateVoteCounts.set(Gk, (null !== (ck = this.refreshRateVoteCounts.get(Gk)) && void 0 !== ck ? ck : 0) + 1);
+         null !== yF && this.refreshRateVoteCounts.set(yF, (null !== (UF = this.refreshRateVoteCounts.get(yF)) && void 0 !== UF ? UF : 0) + 1);
```

#### 1164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11302` → after: `L11261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11261) · [Before (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11302)

```diff
-         const Jk = this.limiterTelemetry.snapshotAndReset(null !== (kk = this.latchedRefreshHz) && void 0 !== kk ? kk : this.provisionalRefreshHz(), Gk);
+         const uF = this.limiterTelemetry.snapshotAndReset(null !== (FF = this.latchedRefreshHz) && void 0 !== FF ? FF : this.provisionalRefreshHz(), yF);
```

#### 1165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11342` → after: `L11301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11301) · [Before (L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11342)

```diff
-       let mk = JM.c[0],
+       let LF = UA.e[0],
```

#### 1166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11344` → after: `L11303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11303) · [Before (L11344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11344)

```diff
-       for (const Qk of JM.c) {
+       for (const EF of UA.e) {
```

#### 1167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11350-L11352` → after: `L11309-L11311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11309-L11311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11309-L11311) · [Before (L11350-L11352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11350-L11352)

```diff
-     var aM = Gk(5812),
-       wM = Gk(5828),
-       EM = Gk(1731);
+     var PA = yF(5771),
+       nA = yF(5792),
+       IA = yF(1768);
```

#### 1168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11355-L11356` → after: `L11314-L11315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11314-L11315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11314-L11315) · [Before (L11355-L11356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11355-L11356)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, MJ.p)(Dx.I, (kk => {
-           this.onReply((0, jJ.d)(Dx.I, kk), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.stopReplies = void 0, this.stopReplies = (0, ru.l)(PZ.K, (FF => {
+           this.onReply((0, Nu.g)(PZ.K, FF), performance.now())
```

#### 1169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11360` → after: `L11319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11319) · [Before (L11360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11360)

```diff
-         null === this.id ? this.id = kk : kk !== this.id && (this.id = kk, this.sentMs = document.hidden ? null : mk)
+         null === this.id ? this.id = FF : FF !== this.id && (this.id = FF, this.sentMs = document.hidden ? null : LF)
```

#### 1170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11438` → after: `L11397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11397) · [Before (L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11438)

```diff
-           mk = kk >= 60 ? this.held / kk : null;
+           LF = FF >= 60 ? this.held / FF : null;
```

#### 1171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11447-L11449` → after: `L11406-L11408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11406-L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11406-L11408) · [Before (L11447-L11449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11447-L11449)

```diff
-         const Qk = kk.headerWord(cx.R.Pacing),
-           hk = kk.headerWord(cx.R.PacingLagUs),
-           ck = (Qk >>> cx.hb.LagsShift) - (this.word >>> cx.hb.LagsShift) & cx.hb.CountMask,
+         const EF = FF.headerWord(EZ.M.Pacing),
+           VF = FF.headerWord(EZ.M.PacingLagUs),
+           UF = (EF >>> EZ.cb.LagsShift) - (this.word >>> EZ.cb.LagsShift) & EZ.cb.CountMask,
```

#### 1172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11458` → after: `L11417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11417) · [Before (L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11458)

```diff
-         return 0 !== (this.word & cx.hb.Defaulted)
+         return 0 !== (this.word & EZ.cb.Defaulted)
```

#### 1173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11470` → after: `L11429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11429) · [Before (L11470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11470)

```diff
-     var NM = Gk(54220);
+     var zA = yF(54232);
```

#### 1174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11482` → after: `L11441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11441) · [Before (L11482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11482)

```diff
-           Sj: 0,
+           Ar: 0,
```

#### 1175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11487` → after: `L11446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11446) · [Before (L11487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11487)

```diff
-           Sj: 0,
+           Ar: 0,
```

#### 1176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11499-L11500` → after: `L11458-L11459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11458-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11458-L11459) · [Before (L11499-L11500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11499-L11500)

```diff
-           Hk = (0, NM.b)(Gk.Sj, Qk.Sj),
-           Jk = (0, NM.b)(Gk.replaced, Qk.replaced),
+           pF = (0, zA.c)(yF.Ar, EF.Ar),
+           uF = (0, zA.c)(yF.replaced, EF.replaced),
```

#### 1177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11503-L11504` → after: `L11462-L11463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11462-L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11462-L11463) · [Before (L11503-L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11503-L11504)

```diff
-           busyness: Math.min(1, (0, NM.b)(Gk.workerMs, Qk.workerMs) / hk),
-           tasksPerMin: xk((0, NM.b)(Gk.results, Qk.results)),
+           busyness: Math.min(1, (0, zA.c)(yF.workerMs, EF.workerMs) / VF),
+           tasksPerMin: ZF((0, zA.c)(yF.results, EF.results)),
```

#### 1178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11510` → after: `L11469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11469) · [Before (L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11510)

```diff
-     var zM = Gk(44169);
+     var sA = yF(44238);
```

#### 1179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11514` → after: `L11473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11473) · [Before (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11514)

```diff
-         this.tracker = kk, this.stalled = mk, this.lastBlockingLinkRead = Gk, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new zM.d
+         this.tracker = FF, this.stalled = LF, this.lastBlockingLinkRead = yF, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new sA.e
```

#### 1180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11554` → after: `L11513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11513) · [Before (L11554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11554)

```diff
-     var yM = Gk(54224);
+     var lA = yF(54240);
```

#### 1181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11591` → after: `L11550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11550) · [Before (L11591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11591)

```diff
-             Gk = (0, Gh.h)((mk => {
+             yF = (0, FV.i)((LF => {
```

#### 1182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11604-L11607` → after: `L11563-L11566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11563-L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11563-L11566) · [Before (L11604-L11607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11604-L11607)

```diff
-     var fM = Gk(2113),
-       rM = Gk(990),
-       sM = Gk(7777),
-       kn = Gk(44338);
+     var jA = yF(2172),
+       YA = yF(965),
+       xA = yF(7747),
+       TA = yF(44419);
```

#### 1183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11622` → after: `L11581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11581) · [Before (L11622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11622)

```diff
-           hk = Qk ? kn.i : this.deps.hideCauses.causeAt(this.hiddenAtMs);
+           VF = EF ? TA.d : this.deps.hideCauses.causeAt(this.hiddenAtMs);
```

#### 1184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11659` → after: `L11618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11618) · [Before (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11659)

```diff
-         null !== Gk && ("skipped" === mk ? Gk.frameSkipped = !0 : (0, sM.e)(mk) && Gk.coreRenderUs < 0 && (Gk.coreRenderUs = kk.headerWord(cx.R.RenderUs)))
+         null !== yF && ("skipped" === LF ? yF.frameSkipped = !0 : (0, xA.d)(LF) && yF.coreRenderUs < 0 && (yF.coreRenderUs = FF.headerWord(EZ.M.RenderUs)))
```

#### 1185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11716-L11733` → after: `L11675-L11692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11675-L11692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11675-L11692) · [Before (L11716-L11733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11716-L11733)

```diff
-     var hn = Gk(39032),
-       cn = Gk(44155);
-     var xn = Gk(6038),
-       Hn = Gk(3876),
-       Jn = Gk(818),
-       dn = Gk(898),
-       Zn = Gk(939),
-       jn = Gk(948),
-       Mn = Gk(6810),
-       nn = Gk(6782),
-       en = Gk(780),
-       Xn = Gk(5885),
-       Un = Gk(7279),
-       gn = Gk(42072),
-       pn = Gk(5823),
-       qn = Gk(41889),
- ... (2 more removed lines; see GitHub link above)
+     var LC = yF(39202),
+       yC = yF(44230);
+     var EC = yF(6030),
+       VC = yF(3860),
+       UC = yF(771),
+       ZC = yF(861),
+       pC = yF(905),
+       uC = yF(909),
+       HC = yF(6814),
+       NC = yF(6783),
+       rC = yF(736),
+       AC = yF(5861),
+       CC = yF(7270),
+       JC = yF(42202),
+       GC = yF(5788),
+       eC = yF(42013),
+ ... (2 more added lines; see GitHub link above)
```

#### 1186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11764` → after: `L11723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11723) · [Before (L11764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11764)

```diff
-         this.update = kk, this.data = {}, this.fields = (In ??= (0, Hn.g)(), In), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, Mn.d)({
+         this.update = FF, this.data = {}, this.fields = (wC ??= (0, VC.f)(), wC), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, HC.c)({
```

#### 1187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11767` → after: `L11726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11726) · [Before (L11767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11767)

```diff
-           autoMsaaOff: (0, Rn.e)()
+           autoMsaaOff: (0, vC.d)()
```

#### 1188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11799-L11801` → after: `L11758-L11760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11758-L11760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11758-L11760) · [Before (L11799-L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11799-L11801)

```diff
-       if ((0, Jn.Tb)(kk)) qk = (0, aM.d)(kk);
-       else if ((0, aM.h)(kk)) qk = Xk[kk];
-       else if ((0, Mn.h)(kk)) qk = Gk[kk];
+       if ((0, UC.Zb)(FF)) MF = (0, PA.b)(FF);
+       else if ((0, PA.j)(FF)) MF = GF[FF];
+       else if ((0, HC.g)(FF)) MF = yF[FF];
```

#### 1189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11806` → after: `L11765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11765) · [Before (L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11806)

```diff
-         case "yJ":
+         case "Pu":
```

#### 1190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11809-L11810` → after: `L11768-L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11768-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11768-L11769) · [Before (L11809-L11810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11809-L11810)

```diff
-         case "kd":
-           qk = (0, zj.D)((0, cn.g)().n);
+         case "Ku":
+           MF = (0, sr.z)((0, yC.e)().n);
```

#### 1191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11812` → after: `L11771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11771) · [Before (L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11812)

```diff
-         case "Gd":
+         case "cu":
```

#### 1192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11815` → after: `L11774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11774) · [Before (L11815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11815)

```diff
-         case "Qd":
+         case "mu":
```

#### 1193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11818` → after: `L11777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11777) · [Before (L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11818)

```diff
-         case "hd":
+         case "hu":
```

#### 1194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11821` → after: `L11780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11780) · [Before (L11821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11821)

```diff
-         case "xd":
+         case "zu":
```

#### 1195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11824` → after: `L11783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11783) · [Before (L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11824)

```diff
-         case "Hd":
+         case "Bu":
```

#### 1196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11827` → after: `L11786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11786) · [Before (L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11827)

```diff
-         case "Jd":
+         case "ou":
```

#### 1197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11830` → after: `L11789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11789) · [Before (L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11830)

```diff
-         case "dd":
+         case "su":
```

#### 1198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11833` → after: `L11792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11792) · [Before (L11833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11833)

```diff
-         case "Zd":
+         case "Su":
```

#### 1199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11836` → after: `L11795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11795) · [Before (L11836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11836)

```diff
-         case "jd":
+         case "lu":
```

#### 1200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11839` → after: `L11798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11798) · [Before (L11839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11839)

```diff
-         case "Md":
+         case "Ou":
```

#### 1201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11842` → after: `L11801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11801) · [Before (L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11842)

```diff
-         case "nd":
+         case "ju":
```

#### 1202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11845` → after: `L11804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11804) · [Before (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11845)

```diff
-         case "pd":
+         case "FH":
```

#### 1203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11848` → after: `L11807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11807) · [Before (L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11848)

```diff
-         case "qd":
+         case "yH":
```

#### 1204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11851` → after: `L11810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11810) · [Before (L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11851)

```diff
-         case "ed":
+         case "Yu":
```

#### 1205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11854` → after: `L11813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11813) · [Before (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11854)

```diff
-         case "Xd":
+         case "xu":
```

#### 1206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11857` → after: `L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11816) · [Before (L11857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11857)

```diff
-         case "Ud":
+         case "Tu":
```

#### 1207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11860` → after: `L11819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11819) · [Before (L11860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11860)

```diff
-         case "gd":
+         case "iu":
```

#### 1208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11863` → after: `L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11822) · [Before (L11863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11863)

```diff
-         case "ld":
+         case "du":
```

#### 1209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11866` → after: `L11825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11825) · [Before (L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11866)

```diff
-         case "Cd":
+         case "EH":
```

#### 1210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11869` → after: `L11828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11828) · [Before (L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11869)

```diff
-         case "od":
+         case "VH":
```

#### 1211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11872` → after: `L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11831) · [Before (L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11872)

```diff
-         case "Rd":
+         case "UH":
```

#### 1212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11875` → after: `L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11834) · [Before (L11875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11875)

```diff
-         case "Pd":
+         case "ZH":
```

#### 1213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11878` → after: `L11837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11837) · [Before (L11878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11878)

```diff
-         case "Ld":
+         case "pH":
```

#### 1214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11881-L11882` → after: `L11840-L11841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11840-L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11840-L11841) · [Before (L11881-L11882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11881-L11882)

```diff
-         case "bd":
-           qk = (0, JM.f)(nk);
+         case "QH":
+           MF = (0, UA.m)(CF);
```

#### 1215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11884` → after: `L11843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/84d2a5eccc93d20a88b7167dba284ac2dad31d94...build/bloxd.io/txy4so.c1788b14#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/txy4so.c1788b14/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11843) · [Before (L11884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/84d2a5eccc93d20a88b7167dba284ac2dad31d94/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11884)

```diff
-         case "sJ":
+         case "Wu":
```
