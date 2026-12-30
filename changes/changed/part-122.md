# Changed — Bundle Modifications Report (Part 122 / 137)

- **Updated at**: `2026-12-31T03:58 JST`
- **Part**: `122 / 137` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 121](part-121.md) · [Part 123 →](part-123.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1452 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 773. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8094` → after: `L8094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8094) · [Before (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8094)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Dm.$c.SaveClip) : this.deps.notify(Hg.d.appCantSave) : this.deps.notify(Hg.d.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(jD.sd.SaveClip) : this.deps.notify(Zv.b.appCantSave) : this.deps.notify(Zv.b.clippingNotOn)
```

#### 774. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8097` → after: `L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8097) · [Before (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8097)

```diff
-         this.live && this.deps.client.recorderControl(mm ? Dm.$c.ViewerOpened : Dm.$c.ViewerClosed)
+         this.live && this.deps.client.recorderControl(DD ? jD.sd.ViewerOpened : jD.sd.ViewerClosed)
```

#### 775. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8123` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8123) · [Before (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8123)

```diff
-         this.deps.client.recorderOption(mm, void 0 === xm || null === xm ? null : null !== (Qm = JSON.stringify(xm)) && void 0 !== Qm ? Qm : null)
+         this.deps.client.recorderOption(DD, void 0 === ED || null === ED ? null : null !== (aD = JSON.stringify(ED)) && void 0 !== aD ? aD : null)
```

#### 776. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8152` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8152) · [Before (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8152)

```diff
-         } = this.deps, Xm = Hg.d;
+         } = this.deps, mD = Zv.b;
```

#### 777. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8154` → after: `L8154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8154) · [Before (L8154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8154)

```diff
-           case Dm._c.RecordingStarted:
+           case jD.rd.RecordingStarted:
```

#### 778. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8161-L8162` → after: `L8161-L8162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8161-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8161-L8162) · [Before (L8161-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8161-L8162)

```diff
-           case Dm._c.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && am(Xm.recordingStopped), this.saveState(Dm.hd.Recording, "saving");
+           case jD.rd.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && cD(mD.recordingStopped), this.saveState(jD.Dd.Recording, "saving");
```

#### 779. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8164` → after: `L8164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8164) · [Before (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8164)

```diff
-           case Dm._c.RecordingDiscarded:
+           case jD.rd.RecordingDiscarded:
```

#### 780. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8167` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8167) · [Before (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8167)

```diff
-           case Dm._c.RecordingTurnedOff:
+           case jD.rd.RecordingTurnedOff:
```

#### 781. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8170` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8170) · [Before (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8170)

```diff
-           case Dm._c.LimitReached:
+           case jD.rd.LimitReached:
```

#### 782. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8173-L8174` → after: `L8173-L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8173-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8173-L8174) · [Before (L8173-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8173-L8174)

```diff
-           case Dm._c.ClipSaved:
-             this.saveState(Dm.hd.Clip, "saving");
+           case jD.rd.ClipSaved:
+             this.saveState(jD.Dd.Clip, "saving");
```

#### 783. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8176` → after: `L8176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8176) · [Before (L8176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8176)

```diff
-           case Dm._c.ClipEmpty:
+           case jD.rd.ClipEmpty:
```

#### 784. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8179` → after: `L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8179) · [Before (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8179)

```diff
-           case Dm._c.ClippingNotOn:
+           case jD.rd.ClippingNotOn:
```

#### 785. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8182` → after: `L8182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8182) · [Before (L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8182)

```diff
-           case Dm._c.Disallowed:
+           case jD.rd.Disallowed:
```

#### 786. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8185` → after: `L8185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8185) · [Before (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8185)

```diff
-           case Dm._c.ClippingOn:
+           case jD.rd.ClippingOn:
```

#### 787. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8192` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8192) · [Before (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8192)

```diff
-           case Dm._c.ClippingOff:
+           case jD.rd.ClippingOff:
```

#### 788. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8199` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8199) · [Before (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8199)

```diff
-           case Dm._c.ClipSettingsChanged:
+           case jD.rd.ClipSettingsChanged:
```

#### 789. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8205` → after: `L8205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8205) · [Before (L8205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8205)

```diff
-           case Dm._c.SaveBusy:
+           case jD.rd.SaveBusy:
```

#### 790. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8208` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8208) · [Before (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8208)

```diff
-           case Dm._c.CloseViewerFirst:
+           case jD.rd.CloseViewerFirst:
```

#### 791. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8213-L8214` → after: `L8213-L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8213-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8213-L8214) · [Before (L8213-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8213-L8214)

```diff
-         if (!this.deps.canDownload()) return this.saveState(mm, "failed"), void this.deps.notify(Hg.d.appCantSave);
-         this.deps.download(xm), this.saveState(mm, "done"), this.deps.notify(mm === Dm.hd.Clip ? Hg.d.clipSaved : Hg.d.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(DD, "failed"), void this.deps.notify(Zv.b.appCantSave);
+         this.deps.download(ED), this.saveState(DD, "done"), this.deps.notify(DD === jD.Dd.Clip ? Zv.b.clipSaved : Zv.b.recordingSaved)
```

#### 792. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8217` → after: `L8217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8217) · [Before (L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8217)

```diff
-         this.saveState(mm, "failed"), this.deps.notify(mm === Dm.hd.Clip ? Hg.d.clipFailed : Hg.d.recordingFailed)
+         this.saveState(DD, "failed"), this.deps.notify(DD === jD.Dd.Clip ? Zv.b.clipFailed : Zv.b.recordingFailed)
```

#### 793. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8220` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8220) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8220)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(un.b)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(bT.e)
```

#### 794. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8242` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8242) · [Before (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8242)

```diff
-         if (xm + vn.bc > Qm) return null;
+         if (ED + IT.hc > aD) return null;
```

#### 795. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8244` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8244) · [Before (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8244)

```diff
-         if (xm += vn.bc, am !== Dm.Lc) {
+         if (ED += IT.hc, cD !== jD.dd) {
```

#### 796. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8249` → after: `L8249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8249) · [Before (L8249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8249)

```diff
-       return xm === Qm ? Xm : null
+       return ED === aD ? mD : null
```

#### 797. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8266` → after: `L8266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8266) · [Before (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8266)

```diff
-               case Dm.ld.Cleared:
+               case jD.Hd.Cleared:
```

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8268` → after: `L8268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8268) · [Before (L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8268)

```diff
-               case Dm.ld.Text:
+               case jD.Hd.Text:
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8270` → after: `L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8270) · [Before (L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8270)

```diff
-               case Dm.ld.Int:
+               case jD.Hd.Int:
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8272` → after: `L8272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8272) · [Before (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8272)

```diff
-               case Dm.ld.Double:
+               case jD.Hd.Double:
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8287` → after: `L8287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8287) · [Before (L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8287)

```diff
-               case Dm.pd.FlyingText: {
+               case jD.Jd.FlyingText: {
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8291-L8292` → after: `L8291-L8292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8291-L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8291-L8292) · [Before (L8291-L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8291-L8292)

```diff
-                   pQ: Qm,
-                   BQ: am,
+                   Ha: aD,
+                   Ka: cD,
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8297` → after: `L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8297) · [Before (L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8297)

```diff
-               case Dm.pd.PlayerKilled: {
+               case jD.Jd.PlayerKilled: {
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8307` → after: `L8307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8307) · [Before (L8307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8307)

```diff
-               case Dm.pd.Killfeed: {
+               case jD.Jd.Killfeed: {
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8349` → after: `L8349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8349) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8349)

```diff
-       return (mm, xm, Om, nm) => !(mm < Dm.cb.ReplayFailed || mm > Dm.cb.RecorderEvent) && (Qm = xm, am = !0, (0, Pm.ve)(mm, xm, Om, nm, Xm) && am)
+       return (DD, ED, kD, TD) => !(DD < jD.lb.ReplayFailed || DD > jD.lb.RecorderEvent) && (aD = ED, cD = !0, (0, eD.fe)(DD, ED, kD, TD, mD) && cD)
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8365` → after: `L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8365) · [Before (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8365)

```diff
-               if (Xm + Dm.ab > Qm.byteLength) throw new Error(`the recorder module's events end mid-head at ${Xm}`);
+               if (mD + jD.hb > aD.byteLength) throw new Error(`the recorder module's events end mid-head at ${mD}`);
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8369-L8371` → after: `L8369-L8371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8369-L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8369-L8371) · [Before (L8369-L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8369-L8371)

```diff
-                 gm = Xm + Dm.ab;
-               if (gm + nm > Qm.byteLength || !xm(Om, am, gm, nm)) throw new Error(`the recorder module wrote a malformed event ${Om} (${nm} bytes) at ${Xm}`);
-               Xm = gm + (0, Dm.He)(nm)
+                 vD = mD + jD.hb;
+               if (vD + TD > aD.byteLength || !ED(kD, cD, vD, TD)) throw new Error(`the recorder module wrote a malformed event ${kD} (${TD} bytes) at ${mD}`);
+               mD = vD + (0, jD._e)(TD)
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8389` → after: `L8389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8389) · [Before (L8389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8389)

```diff
-         const Qm = null !== (xm = this.parts.get(mm.save)) && void 0 !== xm ? xm : [];
+         const aD = null !== (ED = this.parts.get(DD.save)) && void 0 !== ED ? ED : [];
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8413` → after: `L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8413) · [Before (L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8413)

```diff
-       return Qm.e(86).then((() => Qm(65713)))
+       return aD.e(86).then((() => aD(66163)))
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8434` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8434) · [Before (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8434)

```diff
-           canDownload: null !== (xm = mm.canDownload) && void 0 !== xm ? xm : () => !0,
+           canDownload: null !== (ED = DD.canDownload) && void 0 !== ED ? ED : () => !0,
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8440` → after: `L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8440) · [Before (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8440)

```diff
-             xm === Dm.hd.Edited ? null === (am = this.viewer) || void 0 === am || am.saveDone(Qm) : this.recorder.fileReady(xm, Qm)
+             ED === jD.Dd.Edited ? null === (cD = this.viewer) || void 0 === cD || cD.saveDone(aD) : this.recorder.fileReady(ED, aD)
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8472` → after: `L8472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8472) · [Before (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8472)

```diff
-               case Dm._c.FileDiscarded:
+               case jD.rd.FileDiscarded:
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8475` → after: `L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8475) · [Before (L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8475)

```diff
-               case Dm._c.SaveFailed:
+               case jD.rd.SaveFailed:
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8478` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8478) · [Before (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8478)

```diff
-               case Dm._c.SaveBusy:
+               case jD.rd.SaveBusy:
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8501` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8501) · [Before (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8501)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (mm = this.deps.loadViewer) && void 0 !== mm ? mm : DY)().catch((mm => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (DD = this.deps.loadViewer) && void 0 !== DD ? DD : Fn)().catch((DD => {
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8519` → after: `L8519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8519) · [Before (L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8519)

```diff
-           mm > 0 && this.recorder.Py()
+           DD > 0 && this.recorder.My()
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8531` → after: `L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8531) · [Before (L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8531)

```diff
-         mm === Dm.hd.Edited ? null === (xm = this.viewer) || void 0 === xm || xm.saveFailed(!1) : this.recorder.failed(mm)
+         DD === jD.Dd.Edited ? null === (ED = this.viewer) || void 0 === ED || ED.saveFailed(!1) : this.recorder.failed(DD)
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8534-L8537` → after: `L8534-L8537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8534-L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8534-L8537) · [Before (L8534-L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8534-L8537)

```diff
-     var PY = Qm(44409),
-       tY = Qm(44428),
-       JY = Qm(8541),
-       AY = Qm(44610);
+     var Vn = aD(44790),
+       en = aD(44804),
+       bn = aD(8582),
+       Wn = aD(45034);
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8544` → after: `L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8544) · [Before (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8544)

```diff
-         const Qm = (0, TQ.l)(0, performance.now()),
+         const aD = (0, Ga.o)(0, performance.now()),
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8546-L8547` → after: `L8546-L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8546-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8546-L8547) · [Before (L8546-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8546-L8547)

```diff
-         (0, AY.h)((() => {
-           (0, TQ.q)(Dm.Cb.MouseDown, 0, 0, 0, Qm), (0, TQ.q)(Dm.Cb.MouseMove, 0, mm * am, xm * am, 0), (0, TQ.q)(Dm.Cb.MouseUp, 0, 0, 0, Qm)
+         (0, Wn.l)((() => {
+           (0, Ga.u)(jD.Lb.MouseDown, 0, 0, 0, aD), (0, Ga.u)(jD.Lb.MouseMove, 0, DD * cD, ED * cD, 0), (0, Ga.u)(jD.Lb.MouseUp, 0, 0, 0, aD)
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8552` → after: `L8552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8552) · [Before (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8552)

```diff
-         this.analogue[0] = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.x) && void 0 !== xm ? xm : 0, this.analogue[1] = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.y) && void 0 !== Qm ? Qm : 0, this.send()
+         this.analogue[0] = null !== (ED = null === DD || void 0 === DD ? void 0 : DD.x) && void 0 !== ED ? ED : 0, this.analogue[1] = null !== (aD = null === DD || void 0 === DD ? void 0 : DD.y) && void 0 !== aD ? aD : 0, this.send()
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8555-L8556` → after: `L8555-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8555-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8555-L8556) · [Before (L8555-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8555-L8556)

```diff
-         const Qm = "freeCamUp" === mm ? Pm.$b.Up : Pm.$b.Down;
-         this.keys = xm ? this.keys | Qm : this.keys & ~Qm, this.send()
+         const aD = "freeCamUp" === DD ? eD.Ob.Up : eD.Ob.Down;
+         this.keys = ED ? this.keys | aD : this.keys & ~aD, this.send()
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8563` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8563) · [Before (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8563)

```diff
-         this.unsent = null !== mm && !(0, Pm.Oe)(mm, 0, this.analogue, this.keys)
+         this.unsent = null !== DD && !(0, eD.Be)(DD, 0, this.analogue, this.keys)
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8566-L8572` → after: `L8566-L8572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8566-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8566-L8572) · [Before (L8566-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8566-L8572)

```diff
-     var kY = Qm(7196),
-       oY = Qm(1131),
-       SY = Qm(89),
-       TY = Qm(13756),
-       rY = Qm(39644),
-       dY = Qm(13691),
-       sY = Qm(6571);
+     var Mn = aD(7270),
+       An = aD(1162),
+       Pn = aD(104),
+       Nn = aD(13893),
+       Gn = aD(39968),
+       tn = aD(13813),
+       Kn = aD(6563);
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8575` → after: `L8575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8575) · [Before (L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8575)

```diff
-       const mm = Wa.e.get("clientEscMenuOptions"),
+       const DD = lc.d.get("clientEscMenuOptions"),
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8578` → after: `L8578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8578) · [Before (L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8578)

```diff
-         mouse: (0, SY.isMobile)() ? xm : mm.mouseSensitivity,
+         mouse: (0, Pn.isMobile)() ? ED : DD.mouseSensitivity,
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8580` → after: `L8580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8580) · [Before (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8580)

```diff
-         fovPercent: (0, oY.p)(mm)
+         fovPercent: (0, An.l)(DD)
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8585` → after: `L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8585) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8585)

```diff
-       const mm = (0, TY.c)(),
+       const DD = (0, Nn.b)(),
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8587` → after: `L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8587) · [Before (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8587)

```diff
-       return xm > 0 ? mm / xm : 1
+       return ED > 0 ? DD / ED : 1
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8592` → after: `L8592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8592) · [Before (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8592)

```diff
-         mm.setSoundPrefs(Wa.e.get("soundVolume"), Wa.e.get("soundOnFromAd"))
+         DD.setSoundPrefs(lc.d.get("soundVolume"), lc.d.get("soundOnFromAd"))
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8601` → after: `L8601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8601) · [Before (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8601)

```diff
-         } = Wa.e.get("clientEscMenuOptions"), nm = {
+         } = lc.d.get("clientEscMenuOptions"), TD = {
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8606` → after: `L8606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8606) · [Before (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8606)

```diff
-           cellLight: (0, kY.k)("cellLight") ? (0, kY.k)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, Mn.m)("cellLight") ? (0, Mn.m)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8608` → after: `L8608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8608) · [Before (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8608)

```diff
-         Qm && (0, Dm.oe)(Qm) === (0, Dm.oe)(nm) && Qm.fogChunks === Xm || (Qm = nm, mm.setEnvPrefs(Qm))
+         aD && (0, jD.Je)(aD) === (0, jD.Je)(TD) && aD.fogChunks === mD || (aD = TD, DD.setEnvPrefs(aD))
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8613` → after: `L8613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8613) · [Before (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8613)

```diff
-           const mm = Wa.e.get("clientEscMenuOptions");
+           const DD = lc.d.get("clientEscMenuOptions");
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8615` → after: `L8615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8615) · [Before (L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8615)

```diff
-             nametagsHidden: Wa.e.get("areNametagsHidden"),
+             nametagsHidden: lc.d.get("areNametagsHidden"),
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8622` → after: `L8622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8622) · [Before (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8622)

```diff
-             touchWalk: !(0, dY.g)(),
+             touchWalk: !(0, tn.i)(),
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8625` → after: `L8625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8625) · [Before (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8625)

```diff
-             plainOthers: (0, sY.l)()
+             plainOthers: (0, Kn.m)()
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8628` → after: `L8628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8628) · [Before (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8628)

```diff
-         (0, nm.Xc)(Xm, xm) || (Xm = xm, mm.setUiPrefs(xm))
+         (0, TD.cd)(mD, ED) || (mD = ED, DD.setUiPrefs(ED))
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8633` → after: `L8633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8633) · [Before (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8633)

```diff
-         (0, nm.Xc)(gm, xm) || (gm = xm, mm.setLookPrefs(xm))
+         (0, TD.cd)(vD, ED) || (vD = ED, DD.setLookPrefs(ED))
```

#### 840. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8636` → after: `L8636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8636) · [Before (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8636)

```diff
-       const Km = [(0, Ym.n)("appManagerUpdated|soundVolume", xm), (0, Ym.n)("appManagerUpdated|soundOnFromAd", xm), (0, Ym.n)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const ID = [(0, nD.m)("appManagerUpdated|soundVolume", ED), (0, nD.m)("appManagerUpdated|soundOnFromAd", ED), (0, nD.m)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 841. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8638` → after: `L8638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8638) · [Before (L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8638)

```diff
-       })), (0, Ym.n)(dY.d, Om), (0, Ym.n)("appManagerUpdated|enabledDebugFeatures", am), (0, Ym.n)("appManagerUpdated|areNametagsHidden", Om), (0, Ym.n)("appManagerUpdated|showDistantNametags", Om), (0, oY.v)(cm)];
+       })), (0, nD.m)(tn.e, kD), (0, nD.m)("appManagerUpdated|enabledDebugFeatures", cD), (0, nD.m)("appManagerUpdated|areNametagsHidden", kD), (0, nD.m)("appManagerUpdated|showDistantNametags", kD), (0, An.v)(sD)];
```

#### 842. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8643-L8648` → after: `L8643-L8648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8643-L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8643-L8648) · [Before (L8643-L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8643-L8648)

```diff
-     var UY = Qm(44579),
-       NY = Qm(44584);
-     var wY = (0, NY.b)("lend"),
-       IY = (0, NY.b)("starting"),
-       EY = (0, NY.b)("generation"),
-       BY = (0, NY.b)("end");
+     var qn = aD(44997),
+       Bn = aD(44999);
+     var Jn = (0, Bn.c)("lend"),
+       Rn = (0, Bn.c)("starting"),
+       Xn = (0, Bn.c)("generation"),
+       Ln = (0, Bn.c)("end");
```

#### 843. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8665` → after: `L8665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8665) · [Before (L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8665)

```diff
-         return null !== (0, UY.b)(this, wY)[wY] || (0, UY.b)(this, IY)[IY]
+         return null !== (0, qn.c)(this, Jn)[Jn] || (0, qn.c)(this, Rn)[Rn]
```

#### 844. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8669-L8670` → after: `L8669-L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8669-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8669-L8670) · [Before (L8669-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8669-L8670)

```diff
-         const xm = (0, UY.b)(this, EY)[EY];
-         (0, UY.b)(this, IY)[IY] = !0;
+         const ED = (0, qn.c)(this, Xn)[Xn];
+         (0, qn.c)(this, Rn)[Rn] = !0;
```

#### 845. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8674` → after: `L8674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8674) · [Before (L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8674)

```diff
-           (0, UY.b)(this, IY)[IY] = !1
+           (0, qn.c)(this, Rn)[Rn] = !1
```

#### 846. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8676) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8676)

```diff
-         if (xm !== (0, UY.b)(this, EY)[EY]) return "refused";
+         if (ED !== (0, qn.c)(this, Xn)[Xn]) return "refused";
```

#### 847. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8685-L8686` → after: `L8685-L8686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8685-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8685-L8686) · [Before (L8685-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8685-L8686)

```diff
-           0 !== gm ? (new Uint8Array(xm.buffer, gm, nm.length).set(nm), mm.Tmm(Qm.headLen, am, Xm) && (Om = "sealing")) : Om = "tooLarge"
-         }), !0), "sealing" !== Om ? (Qm.end(), Om) : ((0, UY.b)(this, wY)[wY] = Qm, "sealing")
+           0 !== vD ? (new Uint8Array(ED.buffer, vD, TD.length).set(TD), DD.vED(aD.headLen, cD, mD) && (kD = "sealing")) : kD = "tooLarge"
+         }), !0), "sealing" !== kD ? (aD.end(), kD) : ((0, qn.c)(this, Jn)[Jn] = aD, "sealing")
```

#### 848. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8689` → after: `L8689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8689) · [Before (L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8689)

```diff
-         const mm = (0, UY.b)(this, wY)[wY];
+         const DD = (0, qn.c)(this, Jn)[Jn];
```

#### 849. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8694-L8696` → after: `L8694-L8696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8694-L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8694-L8696) · [Before (L8694-L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8694-L8696)

```diff
-             xm = mm.rmm(), xm > 0 && (Qm = mm.dmm())
-           }))) return (0, UY.b)(this, BY)[BY](mm, "stopped");
-         if (xm < 0) return (0, UY.b)(this, BY)[BY](mm, "read");
+             ED = DD.nED(), ED > 0 && (aD = DD.sED())
+           }))) return (0, qn.c)(this, Ln)[Ln](DD, "stopped");
+         if (ED < 0) return (0, qn.c)(this, Ln)[Ln](DD, "read");
```

#### 850. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8706` → after: `L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8706) · [Before (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8706)

```diff
-           mm.Gmm()
+           DD.IED()
```

#### 851. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8708` → after: `L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8708) · [Before (L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8708)

```diff
-         const nm = (0, UY.b)(this, BY)[BY](mm, Om ? "givenUp" : "stopped");
+         const TD = (0, qn.c)(this, Ln)[Ln](DD, kD ? "givenUp" : "stopped");
```

#### 852. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8712-L8713` → after: `L8712-L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8712-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8712-L8713) · [Before (L8712-L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8712-L8713)

```diff
-         (0, UY.b)(this, EY)[EY]++;
-         const mm = (0, UY.b)(this, wY)[wY];
+         (0, qn.c)(this, Xn)[Xn]++;
+         const DD = (0, qn.c)(this, Jn)[Jn];
```

#### 853. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8715-L8716` → after: `L8715-L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8715-L8716) · [Before (L8715-L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8715-L8716)

```diff
-           mm.Gmm()
-         })), (0, UY.b)(this, BY)[BY](mm, "stopped"))
+           DD.IED()
+         })), (0, qn.c)(this, Ln)[Ln](DD, "stopped"))
```

#### 854. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8721` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8721) · [Before (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8721)

```diff
-       return (0, UY.b)(this, wY)[wY] = null, mm.end(), xm
+       return (0, qn.c)(this, Jn)[Jn] = null, DD.end(), ED
```

#### 855. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8742` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8742) · [Before (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8742)

```diff
-         if (mm.busy() || !iY(mm.memoryBytes(), mm.clipSeconds())) return "RK";
+         if (DD.busy() || !hn(DD.memoryBytes(), DD.clipSeconds())) return "Dy";
```

#### 856. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8750` → after: `L8750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8750) · [Before (L8750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8750)

```diff
-         if (!Qm) return mm.trapped() ? "trapped" : mm.UF() ? "UF" : "failed";
+         if (!aD) return DD.trapped() ? "trapped" : DD.ZC() ? "ZC" : "failed";
```

#### 857. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8758` → after: `L8758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8758) · [Before (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8758)

```diff
-       LY = new Set([Dm.$c.ToggleRecording, Dm.$c.SaveClip]);
+       Zn = new Set([jD.sd.ToggleRecording, jD.sd.SaveClip]);
```

#### 858. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8761-L8809` → after: `L8761-L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8761-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8761-L8809) · [Before (L8761-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8761-L8809)

```diff
-     var HY = (0, NY.b)("bindings"),
-       mv = (0, NY.b)("module"),
-       xv = (0, NY.b)("memory"),
-       Qv = (0, NY.b)("trapped"),
-       av = (0, NY.b)("busyAtStep"),
-       Xv = (0, NY.b)("UF"),
-       Ov = (0, NY.b)("recycleDue"),
-       nv = (0, NY.b)("loading"),
-       gv = (0, NY.b)("generation"),
-       Yv = (0, NY.b)("viewDrawn"),
-       vv = (0, NY.b)("refusedByGame"),
-       cv = (0, NY.b)("loadedAhead"),
-       Kv = (0, NY.b)("clip"),
-       yv = (0, NY.b)("session"),
-       ev = (0, NY.b)("control"),
-       Fv = (0, NY.b)("deferred"),
- ... (33 more removed lines; see GitHub link above)
+     var Ds = (0, Bn.c)("bindings"),
+       Es = (0, Bn.c)("module"),
+       as = (0, Bn.c)("memory"),
+       cs = (0, Bn.c)("trapped"),
+       ms = (0, Bn.c)("busyAtStep"),
+       ks = (0, Bn.c)("ZC"),
+       Ts = (0, Bn.c)("recycleDue"),
+       vs = (0, Bn.c)("loading"),
+       ns = (0, Bn.c)("generation"),
+       ss = (0, Bn.c)("viewDrawn"),
+       Is = (0, Bn.c)("refusedByGame"),
+       us = (0, Bn.c)("loadedAhead"),
+       ys = (0, Bn.c)("clip"),
+       Ss = (0, Bn.c)("session"),
+       Cs = (0, Bn.c)("control"),
+       Fs = (0, Bn.c)("deferred"),
+ ... (33 more added lines; see GitHub link above)
```

#### 859. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8876` → after: `L8876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8876) · [Before (L8876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8876)

```diff
-         }), Object.defineProperty(this, xv, {
+         }), Object.defineProperty(this, as, {
```

#### 860. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8930-L8931` → after: `L8930-L8931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8930-L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8930-L8931) · [Before (L8930-L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8930-L8931)

```diff
-         }), (0, UY.b)(this, uv)[uv] = new pY({
-           ensureLoaded: () => (0, UY.b)(this, dv)[dv]("edited"),
+         }), (0, qn.c)(this, Ws)[Ws] = new xn({
+           ensureLoaded: () => (0, qn.c)(this, rs)[rs]("edited"),
```

#### 861. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8933-L8934` → after: `L8933-L8934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8933-L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8933-L8934) · [Before (L8933-L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8933-L8934)

```diff
-             xm && (0, UY.b)(this, tv)[tv]("an edited save's stage");
-             const Qm = (0, UY.b)(this, jv)[jv](((xm, Qm) => (mm(xm, Qm), !0)));
+             ED && (0, qn.c)(this, Ms)[Ms]("an edited save's stage");
+             const aD = (0, qn.c)(this, Zs)[Zs](((ED, aD) => (DD(ED, aD), !0)));
```

#### 862. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8942` → after: `L8942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8942) · [Before (L8942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8942)

```diff
-         return null !== (0, UY.b)(this, mv)[mv]
+         return null !== (0, qn.c)(this, Es)[Es]
```

#### 863. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8945` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8945) · [Before (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8945)

```diff
-         return (0, UY.b)(this, Qv)[Qv]
+         return (0, qn.c)(this, cs)[cs]
```

#### 864. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8948` → after: `L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8948) · [Before (L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8948)

```diff
-         return (0, UY.b)(this, av)[av]
+         return (0, qn.c)(this, ms)[ms]
```

#### 865. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8951` → after: `L8951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8951) · [Before (L8951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8951)

```diff
-         return null !== (0, UY.b)(this, nv)[nv]
+         return null !== (0, qn.c)(this, vs)[vs]
```

#### 866. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8954` → after: `L8954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8954) · [Before (L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8954)

```diff
-         (0, UY.b)(this, Xv)[Xv] || (0, UY.b)(this, Qv)[Qv] || (0, UY.b)(this, mv)[mv] || (0, UY.b)(this, nv)[nv] || this.deps.prefetch()
+         (0, qn.c)(this, ks)[ks] || (0, qn.c)(this, cs)[cs] || (0, qn.c)(this, Es)[Es] || (0, qn.c)(this, vs)[vs] || this.deps.prefetch()
```

#### 867. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8957` → after: `L8957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8957) · [Before (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8957)

```diff
-         (0, UY.b)(this, Yv)[Yv] = !0, (0, UY.b)(this, Zv)[Zv]("clip")
+         (0, qn.c)(this, ss)[ss] = !0, (0, qn.c)(this, Ns)[Ns]("clip")
```

#### 868. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8960` → after: `L8960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8960) · [Before (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8960)

```diff
-         (0, UY.b)(this, vv)[vv] && (0, UY.b)(this, Zv)[Zv]("gate")
+         (0, qn.c)(this, Is)[Is] && (0, qn.c)(this, Ns)[Ns]("gate")
```

#### 869. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8963` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8963) · [Before (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8963)

```diff
-         (0, UY.b)(this, Tv)[Tv]()
+         (0, qn.c)(this, Hs)[Hs]()
```

#### 870. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8966` → after: `L8966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8966) · [Before (L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8966)

```diff
-         (0, UY.b)(this, Kv)[Kv] = {
+         (0, qn.c)(this, ys)[ys] = {
```

#### 871. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8969` → after: `L8969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8969) · [Before (L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8969)

```diff
-         }, (0, UY.b)(this, Iv)[Iv](Dm.Zc.Prefs, MY(mm, xm)), mm || (0, UY.b)(this, Tv)[Tv](), (0, UY.b)(this, Zv)[Zv]("clip")
+         }, (0, qn.c)(this, zs)[zs](jD.pd.Prefs, fn(DD, ED)), DD || (0, qn.c)(this, Hs)[Hs](), (0, qn.c)(this, Ns)[Ns]("clip")
```

#### 872. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8976` → after: `L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8976) · [Before (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8976)

```diff
-           if (!(0, UY.b)(this, Qv)[Qv]) return (0, UY.b)(this, mv)[mv] ? void(0, UY.b)(this, Iv)[Iv](Dm.Zc.Control, xm) : ((0, UY.b)(this, ev)[ev] = xm, void(0, UY.b)(this, rv)[rv]("press"));
+           if (!(0, qn.c)(this, cs)[cs]) return (0, qn.c)(this, Es)[Es] ? void(0, qn.c)(this, zs)[zs](jD.pd.Control, ED) : ((0, qn.c)(this, Cs)[Cs] = ED, void(0, qn.c)(this, Qs)[Qs]("press"));
```

#### 873. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8978` → after: `L8978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8978) · [Before (L8978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8978)

```diff
-         } else(0, UY.b)(this, Xv)[Xv] || this.deps.coreCommand(Dm.Zc.Control, xm)
+         } else(0, qn.c)(this, ks)[ks] || this.deps.coreCommand(jD.pd.Control, ED)
```

#### 874. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8981` → after: `L8981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8981) · [Before (L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8981)

```diff
-         (0, UY.b)(this, yv)[yv] = mm, (0, UY.b)(this, Pv)[Pv](mm)
+         (0, qn.c)(this, Ss)[Ss] = DD, (0, qn.c)(this, ws)[ws](DD)
```

#### 875. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8984` → after: `L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8984) · [Before (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8984)

```diff
-         (0, UY.b)(this, Iv)[Iv](Dm.Zc.FilePartDone, function(mm, xm) {
+         (0, qn.c)(this, zs)[zs](jD.pd.FilePartDone, function(DD, ED) {
```

#### 876. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8991` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8991) · [Before (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8991)

```diff
-         return (0, UY.b)(this, Iv)[Iv](Dm.Zc.FileDone, function(mm) {
+         return (0, qn.c)(this, zs)[zs](jD.pd.FileDone, function(DD) {
```

#### 877. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8994` → after: `L8994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8994) · [Before (L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8994)

```diff
-         }(mm)), (0, UY.b)(this, Gv)[Gv]()
+         }(DD)), (0, qn.c)(this, Bs)[Bs]()
```

#### 878. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8997` → after: `L8997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8997) · [Before (L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8997)

```diff
-         return (0, UY.b)(this, tv)[tv]("saveEdited"), (0, UY.b)(this, uv)[uv].start(mm)
+         return (0, qn.c)(this, Ms)[Ms]("saveEdited"), (0, qn.c)(this, Ws)[Ws].start(DD)
```

#### 879. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9000-L9006` → after: `L9000-L9006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9000-L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9000-L9006) · [Before (L9000-L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9000-L9006)

```diff
-         if (!(0, UY.b)(this, mv)[mv]) return;
-         "read" === (0, UY.b)(this, uv)[uv].beforeRecorderStep() && (0, UY.b)(this, Gv)[Gv]();
-         const mm = (0, UY.b)(this, Ov)[Ov];
-         (0, UY.b)(this, Ov)[Ov] = null;
-         const xm = (0, UY.b)(this, mv)[mv],
-           Qm = (0, UY.b)(this, xv)[xv];
-         if (!xm || !Qm) return void(null === mm || void 0 === mm || mm.resolve((0, UY.b)(this, Qv)[Qv] ? "trapped" : "RK"));
+         if (!(0, qn.c)(this, Es)[Es]) return;
+         "read" === (0, qn.c)(this, Ws)[Ws].beforeRecorderStep() && (0, qn.c)(this, Bs)[Bs]();
+         const DD = (0, qn.c)(this, Ts)[Ts];
+         (0, qn.c)(this, Ts)[Ts] = null;
+         const ED = (0, qn.c)(this, Es)[Es],
+           aD = (0, qn.c)(this, as)[as];
+         if (!ED || !aD) return void(null === DD || void 0 === DD || DD.resolve((0, qn.c)(this, cs)[cs] ? "trapped" : "Dy"));
```

#### 880. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9009` → after: `L9009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9009) · [Before (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9009)

```diff
-         } = this.deps, Xm = am.RH(2);
+         } = this.deps, mD = cD.N_(2);
```

#### 881. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9014-L9015` → after: `L9014-L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9014-L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9014-L9015) · [Before (L9014-L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9014-L9015)

```diff
-           const mm = (0, UY.b)(this, Mv)[Mv]();
-           cm = null !== (ym = mm[Xm >>> 2]) && void 0 !== ym ? ym : 0, Km = null !== (em = mm[1 + (Xm >>> 2)]) && void 0 !== em ? em : 0
+           const DD = (0, qn.c)(this, Us)[Us]();
+           sD = null !== (uD = DD[mD >>> 2]) && void 0 !== uD ? uD : 0, ID = null !== (yD = DD[1 + (mD >>> 2)]) && void 0 !== yD ? yD : 0
```

#### 882. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9020` → after: `L9020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9020) · [Before (L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9020)

```diff
-             0 !== mm && (0, UY.b)(this, iv)[iv](Qm).set((0, UY.b)(this, lv)[lv]().subarray(cm, cm + Km), mm)
+             0 !== DD && (0, qn.c)(this, ps)[ps](aD).set((0, qn.c)(this, Ys)[Ys]().subarray(sD, sD + ID), DD)
```

#### 883. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9022` → after: `L9022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9022) · [Before (L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9022)

```diff
-           Om = xm.step(), nm = xm.Nmm(), gm = xm.wmm(), Ym = xm.Imm()
+           kD = ED.step(), TD = ED.CED(), vD = ED.FED(), nD = ED.jED()
```

#### 884. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9024` → after: `L9024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9024) · [Before (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9024)

```diff
-           if (!(0, UY.b)(this, zv)[zv](bm)) throw null === mm || void 0 === mm || mm.resolve("RK"), bm;
+           if (!(0, qn.c)(this, ds)[ds](CD)) throw null === DD || void 0 === DD || DD.resolve("Dy"), CD;
```

#### 885. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9028-L9029` → after: `L9028-L9029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9028-L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9028-L9029) · [Before (L9028-L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9028-L9029)

```diff
-           const mm = am.WH(2, Om);
-           0 !== mm && (0, UY.b)(this, lv)[lv]().set((0, UY.b)(this, iv)[iv](Qm).subarray(nm, nm + Om), mm)
+           const DD = cD.M_(2, kD);
+           0 !== DD && (0, qn.c)(this, Ys)[Ys]().set((0, qn.c)(this, ps)[ps](aD).subarray(TD, TD + kD), DD)
```

#### 886. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9032` → after: `L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9032) · [Before (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9032)

```diff
-           (0, UY.b)(this, Fv)[Fv] = [];
+           (0, qn.c)(this, Fs)[Fs] = [];
```

#### 887. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9036` → after: `L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9036) · [Before (L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9036)

```diff
-             throw null === mm || void 0 === mm || mm.resolve("RK"), bm
+             throw null === DD || void 0 === DD || DD.resolve("Dy"), CD
```

#### 888. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9038-L9040` → after: `L9038-L9040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9038-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9038-L9040) · [Before (L9038-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9038-L9040)

```diff
-             const mm = (0, UY.b)(this, Fv)[Fv];
-             (0, UY.b)(this, Fv)[Fv] = null;
-             for (const [xm, Qm] of mm)(0, UY.b)(this, Iv)[Iv](xm, Qm)
+             const DD = (0, qn.c)(this, Fs)[Fs];
+             (0, qn.c)(this, Fs)[Fs] = null;
+             for (const [ED, aD] of DD)(0, qn.c)(this, zs)[zs](ED, aD)
```

#### 889. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9043-L9045` → after: `L9043-L9045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9043-L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9043-L9045) · [Before (L9043-L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9043-L9045)

```diff
-         const Fm = (0, UY.b)(this, Av)[Av]();
-         if (!(0, UY.b)(this, Jv)[Jv]() && !Fm) return (0, UY.b)(this, Ev)[Ev](), void(null === mm || void 0 === mm || mm.resolve("RK"));
-         Fm !== (0, UY.b)(this, av)[av] && null !== (0, UY.b)(this, mv)[mv] && ((0, UY.b)(this, av)[av] = Fm, this.deps.busyOrModuleChanged()), null === mm || void 0 === mm || mm.resolve((0, UY.b)(this, wv)[wv]())
+         const SD = (0, qn.c)(this, Ps)[Ps]();
+         if (!(0, qn.c)(this, As)[As]() && !SD) return (0, qn.c)(this, fs)[fs](), void(null === DD || void 0 === DD || DD.resolve("Dy"));
+         SD !== (0, qn.c)(this, ms)[ms] && null !== (0, qn.c)(this, Es)[Es] && ((0, qn.c)(this, ms)[ms] = SD, this.deps.busyOrModuleChanged()), null === DD || void 0 === DD || DD.resolve((0, qn.c)(this, xs)[xs]())
```

#### 890. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9048` → after: `L9048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9048) · [Before (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9048)

```diff
-         (0, UY.b)(this, Xv)[Xv] = !0, (0, UY.b)(this, Ev)[Ev]()
+         (0, qn.c)(this, ks)[ks] = !0, (0, qn.c)(this, fs)[fs]()
```

#### 891. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9053` → after: `L9053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9053) · [Before (L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9053)

```diff
-       (0, UY.b)(this, Iv)[Iv](Dm.Zc.Session, function(mm) {
+       (0, qn.c)(this, zs)[zs](jD.pd.Session, function(DD) {
```

#### 892. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9075` → after: `L9075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9075) · [Before (L9075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9075)

```diff
-       return null !== (mm = null === (xm = (0, UY.b)(this, Kv)[Kv]) || void 0 === xm ? void 0 : xm.on) && void 0 !== mm && mm
+       return null !== (DD = null === (ED = (0, qn.c)(this, ys)[ys]) || void 0 === ED ? void 0 : ED.on) && void 0 !== DD && DD
```

#### 893. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9079` → after: `L9079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9079) · [Before (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9079)

```diff
-       const mm = (0, UY.b)(this, mv)[mv];
+       const DD = (0, qn.c)(this, Es)[Es];
```

#### 894. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9084` → after: `L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9084) · [Before (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9084)

```diff
-         if (!(0, UY.b)(this, zv)[zv](Qm)) throw Qm
+         if (!(0, qn.c)(this, ds)[ds](aD)) throw aD
```

#### 895. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9086` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9086) · [Before (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9086)

```diff
-       return xm || (0, UY.b)(this, uv)[uv].active
+       return ED || (0, qn.c)(this, Ws)[Ws].active
```

#### 896. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9090` → after: `L9090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9090) · [Before (L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9090)

```diff
-       (0, UY.b)(this, Jv)[Jv]() && ((0, UY.b)(this, Yv)[Yv] ? (0, UY.b)(this, rv)[rv](mm) : (0, UY.b)(this, kv)[kv]())
+       (0, qn.c)(this, As)[As]() && ((0, qn.c)(this, ss)[ss] ? (0, qn.c)(this, Qs)[Qs](DD) : (0, qn.c)(this, Gs)[Gs]())
```

#### 897. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9094-L9096` → after: `L9094-L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9094-L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9094-L9096) · [Before (L9094-L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9094-L9096)

```diff
-       if ((0, UY.b)(this, cv)[cv] || (0, UY.b)(this, Xv)[Xv] || (0, UY.b)(this, Qv)[Qv] || (0, UY.b)(this, mv)[mv] || (0, UY.b)(this, nv)[nv] || !this.deps.loadsAhead()) return;
-       (0, UY.b)(this, cv)[cv] = !0;
-       const mm = (0, UY.b)(this, gv)[gv],
+       if ((0, qn.c)(this, us)[us] || (0, qn.c)(this, ks)[ks] || (0, qn.c)(this, cs)[cs] || (0, qn.c)(this, Es)[Es] || (0, qn.c)(this, vs)[vs] || !this.deps.loadsAhead()) return;
+       (0, qn.c)(this, us)[us] = !0;
+       const DD = (0, qn.c)(this, ns)[ns],
```

#### 898. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9100` → after: `L9100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9100) · [Before (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9100)

```diff
-         (0, UY.b)(this, ov)[ov](am, "clip", "loading", Qm), mm !== (0, UY.b)(this, gv)[gv] && (0, UY.b)(this, Sv)[Sv](xm)
+         (0, qn.c)(this, ts)[ts](cD, "clip", "loading", aD), DD !== (0, qn.c)(this, ns)[ns] && (0, qn.c)(this, Ks)[Ks](ED)
```

#### 899. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9108` → after: `L9108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9108) · [Before (L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9108)

```diff
-         const Xm = mm.fmm();
+         const mD = DD.uED();
```

#### 900. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9121` → after: `L9121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9121) · [Before (L9121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9121)

```diff
-       !(0, UY.b)(this, cv)[cv] || (0, UY.b)(this, mv)[mv] || (0, UY.b)(this, nv)[nv] || (0, UY.b)(this, Ev)[Ev]()
+       !(0, qn.c)(this, us)[us] || (0, qn.c)(this, Es)[Es] || (0, qn.c)(this, vs)[vs] || (0, qn.c)(this, fs)[fs]()
```

#### 901. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9124-L9125` → after: `L9124-L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9124-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9124-L9125) · [Before (L9124-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9124-L9125)

```diff
-       if (!(0, UY.b)(this, Xv)[Xv]) return this.deps.allowed() ? void await (0, UY.b)(this, dv)[dv](mm) : ((0, UY.b)(this, ev)[ev] = null, void((0, UY.b)(this, vv)[vv] = !0));
-       (0, UY.b)(this, ev)[ev] = null
+       if (!(0, qn.c)(this, ks)[ks]) return this.deps.allowed() ? void await (0, qn.c)(this, rs)[rs](DD) : ((0, qn.c)(this, Cs)[Cs] = null, void((0, qn.c)(this, Is)[Is] = !0));
+       (0, qn.c)(this, Cs)[Cs] = null
```

#### 902. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9129` → after: `L9129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9129) · [Before (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9129)

```diff
-       return (0, UY.b)(this, Qv)[Qv] || (0, UY.b)(this, Xv)[Xv] ? Promise.resolve(!1) : (0, UY.b)(this, mv)[mv] ? Promise.resolve(!0) : ((0, UY.b)(this, vv)[vv] = !1, (0, UY.b)(this, nv)[nv] ??= (0, UY.b)(this, sv)[sv](mm), (0, UY.b)(this, nv)[nv])
+       return (0, qn.c)(this, cs)[cs] || (0, qn.c)(this, ks)[ks] ? Promise.resolve(!1) : (0, qn.c)(this, Es)[Es] ? Promise.resolve(!0) : ((0, qn.c)(this, Is)[Is] = !1, (0, qn.c)(this, vs)[vs] ??= (0, qn.c)(this, qs)[qs](DD), (0, qn.c)(this, vs)[vs])
```

#### 903. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9134` → after: `L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9134) · [Before (L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9134)

```diff
-         return xm = await (0, UY.b)(this, hv)[hv](mm), xm
+         return ED = await (0, qn.c)(this, Xs)[Xs](DD), ED
```

#### 904. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9136` → after: `L9136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9136) · [Before (L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9136)

```diff
-         xm || ((0, UY.b)(this, ev)[ev] = null), (0, UY.b)(this, nv)[nv] = null
+         ED || ((0, qn.c)(this, Cs)[Cs] = null), (0, qn.c)(this, vs)[vs] = null
```

#### 905. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9141-L9142` → after: `L9141-L9142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9141-L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9141-L9142) · [Before (L9141-L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9141-L9142)

```diff
-       if (!(0, UY.b)(this, mv)[mv]) return Promise.resolve((0, UY.b)(this, Qv)[Qv] ? "trapped" : "RK");
-       if (!(0, UY.b)(this, Ov)[Ov]) {
+       if (!(0, qn.c)(this, Es)[Es]) return Promise.resolve((0, qn.c)(this, cs)[cs] ? "trapped" : "Dy");
+       if (!(0, qn.c)(this, Ts)[Ts]) {
```

#### 906. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9147` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9147) · [Before (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9147)

```diff
-         (0, UY.b)(this, Ov)[Ov] = {
+         (0, qn.c)(this, Ts)[Ts] = {
```

#### 907. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9152` → after: `L9152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9152) · [Before (L9152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9152)

```diff
-       return (0, UY.b)(this, Ov)[Ov].promise
+       return (0, qn.c)(this, Ts)[Ts].promise
```

#### 908. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9156-L9157` → after: `L9156-L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9156-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9156-L9157) · [Before (L9156-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9156-L9157)

```diff
-       const xm = (0, UY.b)(this, Ov)[Ov];
-       (0, UY.b)(this, Ov)[Ov] = null, null === xm || void 0 === xm || xm.resolve(mm)
+       const ED = (0, qn.c)(this, Ts)[Ts];
+       (0, qn.c)(this, Ts)[Ts] = null, null === ED || void 0 === ED || ED.resolve(DD)
```

#### 909. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9160` → after: `L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9160) · [Before (L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9160)

```diff
-       let xm = (0, UY.b)(this, HY)[HY];
+       let ED = (0, qn.c)(this, Ds)[Ds];
```

#### 910. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9162` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9162) · [Before (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9162)

```diff
-         const Qm = (0, UY.b)(this, gv)[gv],
+         const aD = (0, qn.c)(this, ns)[ns],
```

#### 911. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9164` → after: `L9164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9164) · [Before (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9164)

```diff
-           Om = (0, UY.b)(this, Yv)[Yv] ? "in_game" : "loading",
+           kD = (0, qn.c)(this, ss)[ss] ? "in_game" : "loading",
```

#### 912. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9169` → after: `L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9169) · [Before (L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9169)

```diff
-           return Qm === (0, UY.b)(this, gv)[gv] && await (0, UY.b)(this, Wv)[Wv](am), !1
+           return aD === (0, qn.c)(this, ns)[ns] && await (0, qn.c)(this, gs)[gs](cD), !1
```

#### 913. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9171` → after: `L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9171) · [Before (L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9171)

```diff
-         if ((0, UY.b)(this, ov)[ov](xm, mm, Om, nm), Qm !== (0, UY.b)(this, gv)[gv]) return (0, UY.b)(this, Sv)[Sv](Xm), !1;
+         if ((0, qn.c)(this, ts)[ts](ED, DD, kD, TD), aD !== (0, qn.c)(this, ns)[ns]) return (0, qn.c)(this, Ks)[Ks](mD), !1;
```

#### 914. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9173` → after: `L9173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9173) · [Before (L9173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9173)

```diff
-           Ym = (0, UY.b)(this, qv)[qv]((() => gm.K9()));
+           nD = (0, qn.c)(this, Os)[Os]((() => vD.o_()));
```

#### 915. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9175-L9177` → after: `L9175-L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9175-L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9175-L9177) · [Before (L9175-L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9175-L9177)

```diff
-         const cm = this.deps.core.G9();
-         if (Ym !== cm) return await (0, UY.b)(this, Wv)[Wv](new Error(`recorder port version ${Ym}, the core's ${cm}`)), !1;
-         (0, UY.b)(this, HY)[HY] = xm
+         const sD = this.deps.core.L_();
+         if (nD !== sD) return await (0, qn.c)(this, gs)[gs](new Error(`recorder port version ${nD}, the core's ${sD}`)), !1;
+         (0, qn.c)(this, Ds)[Ds] = ED
```

#### 916. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9181-L9184` → after: `L9181-L9184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9181-L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9181-L9184) · [Before (L9181-L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9181-L9184)

```diff
-         if (!(0, UY.b)(this, qv)[qv]((() => ((0, UY.b)(this, mv)[mv] = new Qm.Umm, (0, UY.b)(this, xv)[xv] = Qm.fmm(), !0)))) return !1;
-         (0, UY.b)(this, Nv)[Nv]();
-         const mm = (0, UY.b)(this, ev)[ev];
-         return (0, UY.b)(this, ev)[ev] = null, mm && (0, UY.b)(this, Iv)[Iv](Dm.Zc.Control, mm), (0, UY.b)(this, Uv)[Uv]()
+         if (!(0, qn.c)(this, Os)[Os]((() => ((0, qn.c)(this, Es)[Es] = new aD.SED, (0, qn.c)(this, as)[as] = aD.uED(), !0)))) return !1;
+         (0, qn.c)(this, Ls)[Ls]();
+         const DD = (0, qn.c)(this, Cs)[Cs];
+         return (0, qn.c)(this, Cs)[Cs] = null, DD && (0, qn.c)(this, zs)[zs](jD.pd.Control, DD), (0, qn.c)(this, os)[os]()
```

#### 917. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9186` → after: `L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9186) · [Before (L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9186)

```diff
-         return (0, UY.b)(this, Ev)[Ev](), await (0, UY.b)(this, Wv)[Wv](am), !1
+         return (0, qn.c)(this, fs)[fs](), await (0, qn.c)(this, gs)[gs](cD), !1
```

#### 918. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9191` → after: `L9191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9191) · [Before (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9191)

```diff
-       return this.deps.core.jH(0), 1 === this.deps.core.jH(1) || ((0, UY.b)(this, Ev)[Ev](), this.deps.failed(qY), !1)
+       return this.deps.core.P_(0), 1 === this.deps.core.P_(1) || ((0, qn.c)(this, fs)[fs](), this.deps.failed(pn), !1)
```

#### 919. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9195` → after: `L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9195) · [Before (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9195)

```diff
-       (0, UY.b)(this, Kv)[Kv] && (0, UY.b)(this, Iv)[Iv](Dm.Zc.Prefs, MY((0, UY.b)(this, Kv)[Kv].on, (0, UY.b)(this, Kv)[Kv].seconds)), (0, UY.b)(this, yv)[yv] && (0, UY.b)(this, Pv)[Pv]((0, UY.b)(this, yv)[yv])
+       (0, qn.c)(this, ys)[ys] && (0, qn.c)(this, zs)[zs](jD.pd.Prefs, fn((0, qn.c)(this, ys)[ys].on, (0, qn.c)(this, ys)[ys].seconds)), (0, qn.c)(this, Ss)[Ss] && (0, qn.c)(this, ws)[ws]((0, qn.c)(this, Ss)[Ss])
```

#### 920. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9203` → after: `L9203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9203) · [Before (L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9203)

```diff
-           return null !== (mm = null === (xm = (0, UY.b)(this, Kv)[Kv]) || void 0 === xm ? void 0 : xm.seconds) && void 0 !== mm ? mm : 0
+           return null !== (DD = null === (ED = (0, qn.c)(this, ys)[ys]) || void 0 === ED ? void 0 : ED.seconds) && void 0 !== DD ? DD : 0
```

#### 921. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9205-L9208` → after: `L9205-L9208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9205-L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9205-L9208) · [Before (L9205-L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9205-L9208)

```diff
-         trapped: () => (0, UY.b)(this, Qv)[Qv],
-         busy: () => (0, UY.b)(this, Av)[Av](),
-         loadInFlight: () => (0, UY.b)(this, nv)[nv],
-         UF: () => (0, UY.b)(this, Xv)[Xv],
+         trapped: () => (0, qn.c)(this, cs)[cs],
+         busy: () => (0, qn.c)(this, Ps)[Ps](),
+         loadInFlight: () => (0, qn.c)(this, vs)[vs],
+         ZC: () => (0, qn.c)(this, ks)[ks],
```

#### 922. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9210` → after: `L9210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9210) · [Before (L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9210)

```diff
-           (0, UY.b)(this, Ev)[Ev]()
+           (0, qn.c)(this, fs)[fs]()
```

#### 923. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9212` → after: `L9212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9212) · [Before (L9212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9212)

```diff
-         load: () => (0, UY.b)(this, dv)[dv]("recycle")
+         load: () => (0, qn.c)(this, rs)[rs]("recycle")
```

#### 924. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9217-L9218` → after: `L9217-L9218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9217-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9217-L9218) · [Before (L9217-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9217-L9218)

```diff
-       (0, UY.b)(this, Fv)[Fv] ? (0, UY.b)(this, Fv)[Fv].push([mm, xm]): (0, UY.b)(this, jv)[jv](((Qm, am) => {
-         const Xm = Qm.hmm(xm.length);
+       (0, qn.c)(this, Fs)[Fs] ? (0, qn.c)(this, Fs)[Fs].push([DD, ED]): (0, qn.c)(this, Zs)[Zs](((aD, cD) => {
+         const mD = aD.yED(ED.length);
```

#### 925. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9224` → after: `L9224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9224) · [Before (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9224)

```diff
-       (0, UY.b)(this, gv)[gv]++, (0, UY.b)(this, cv)[cv] = !1, (0, UY.b)(this, fv)[fv]("RK"), (0, UY.b)(this, uv)[uv].stop(), this.deps.core.jH(0), (0, UY.b)(this, pv)[pv](), (0, UY.b)(this, Qv)[Qv] || ((0, UY.b)(this, HY)[HY] = null, this.deps.unload()), (0, UY.b)(this, Bv)[Bv]( … [truncated]
+       (0, qn.c)(this, ns)[ns]++, (0, qn.c)(this, us)[us] = !1, (0, qn.c)(this, Rs)[Rs]("Dy"), (0, qn.c)(this, Ws)[Ws].stop(), this.deps.core.P_(0), (0, qn.c)(this, hs)[hs](), (0, qn.c)(this, cs)[cs] || ((0, qn.c)(this, Ds)[Ds] = null, this.deps.unload()), (0, qn.c)(this, ls)[ls]( … [truncated]
```

#### 926. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9228` → after: `L9228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9228) · [Before (L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9228)

```diff
-       (0, UY.b)(this, av)[av] = !1, this.deps.busyOrModuleChanged()
+       (0, qn.c)(this, ms)[ms] = !1, this.deps.busyOrModuleChanged()
```

#### 927. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9232` → after: `L9232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9232) · [Before (L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9232)

```diff
-       (0, UY.b)(this, jv)[jv]((mm => {
+       (0, qn.c)(this, Zs)[Zs]((DD => {
```

#### 928. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9234` → after: `L9234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9234) · [Before (L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9234)

```diff
-       })), (0, UY.b)(this, mv)[mv] = null, (0, UY.b)(this, xv)[xv] = null, (0, UY.b)(this, Dv)[Dv] = null
+       })), (0, qn.c)(this, Es)[Es] = null, (0, qn.c)(this, as)[as] = null, (0, qn.c)(this, bs)[bs] = null
```

#### 929. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9240` → after: `L9240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9240) · [Before (L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9240)

```diff
-       return (null === (mm = (0, UY.b)(this, bv)[bv]) || void 0 === mm ? void 0 : mm.buffer) !== xm && ((0, UY.b)(this, bv)[bv] = new Uint8Array(xm)), (0, UY.b)(this, bv)[bv]
+       return (null === (DD = (0, qn.c)(this, Vs)[Vs]) || void 0 === DD ? void 0 : DD.buffer) !== ED && ((0, qn.c)(this, Vs)[Vs] = new Uint8Array(ED)), (0, qn.c)(this, Vs)[Vs]
```

#### 930. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9246` → after: `L9246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9246) · [Before (L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9246)

```diff
-       return (null === (mm = (0, UY.b)(this, Vv)[Vv]) || void 0 === mm ? void 0 : mm.buffer) !== xm && ((0, UY.b)(this, Vv)[Vv] = new Uint32Array(xm, 0, xm.byteLength >>> 2)), (0, UY.b)(this, Vv)[Vv]
+       return (null === (DD = (0, qn.c)(this, es)[es]) || void 0 === DD ? void 0 : DD.buffer) !== ED && ((0, qn.c)(this, es)[es] = new Uint32Array(ED, 0, ED.byteLength >>> 2)), (0, qn.c)(this, es)[es]
```

#### 931. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9252` → after: `L9252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9252) · [Before (L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9252)

```diff
-       return (null === (xm = (0, UY.b)(this, Dv)[Dv]) || void 0 === xm ? void 0 : xm.buffer) !== Qm && ((0, UY.b)(this, Dv)[Dv] = new Uint8Array(Qm)), (0, UY.b)(this, Dv)[Dv]
+       return (null === (ED = (0, qn.c)(this, bs)[bs]) || void 0 === ED ? void 0 : ED.buffer) !== aD && ((0, qn.c)(this, bs)[bs] = new Uint8Array(aD)), (0, qn.c)(this, bs)[bs]
```

#### 932. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9261-L9263` → after: `L9261-L9263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9261-L9263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9261-L9263) · [Before (L9261-L9263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9261-L9263)

```diff
-       const xm = (0, UY.b)(this, mv)[mv],
-         Qm = (0, UY.b)(this, xv)[xv];
-       if (xm && Qm) return (0, UY.b)(this, qv)[qv]((() => mm(xm, Qm)))
+       const ED = (0, qn.c)(this, Es)[Es],
+         aD = (0, qn.c)(this, as)[as];
+       if (ED && aD) return (0, qn.c)(this, Os)[Os]((() => DD(ED, aD)))
```

#### 933. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9267` → after: `L9267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9267) · [Before (L9267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9267)

```diff
-       if (!(0, UY.b)(this, Qv)[Qv]) try {
+       if (!(0, qn.c)(this, cs)[cs]) try {
```

#### 934. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9270` → after: `L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9270) · [Before (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9270)

```diff
-         if (!(0, UY.b)(this, zv)[zv](xm)) throw xm;
+         if (!(0, qn.c)(this, ds)[ds](ED)) throw ED;
```

#### 935. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9276` → after: `L9276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9276) · [Before (L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9276)

```diff
-       return mm instanceof WebAssembly.RuntimeError && ((0, UY.b)(this, Qv)[Qv] = !0, (0, UY.b)(this, mv)[mv] = null, (0, UY.b)(this, xv)[xv] = null, (0, UY.b)(this, Dv)[Dv] = null, (0, UY.b)(this, HY)[HY] = null, (0, UY.b)(this, ev)[ev] = null, (0, UY.b)(this, Bv)[Bv](), (0, UY. … [truncated]
+       return DD instanceof WebAssembly.RuntimeError && ((0, qn.c)(this, cs)[cs] = !0, (0, qn.c)(this, Es)[Es] = null, (0, qn.c)(this, as)[as] = null, (0, qn.c)(this, bs)[bs] = null, (0, qn.c)(this, Ds)[Ds] = null, (0, qn.c)(this, Cs)[Cs] = null, (0, qn.c)(this, ls)[ls](), (0, qn. … [truncated]
```

#### 936. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9278` → after: `L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9278) · [Before (L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9278)

```diff
-     var Sc = Qm(54650);
+     var QI = aD(55094);
```

#### 937. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9280` → after: `L9280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9280) · [Before (L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9280)

```diff
-       ["skyblock", () => Qm.e(70).then((() => Qm(65804)))]
+       ["skyblock", () => aD.e(70).then((() => aD(66253)))]
```

#### 938. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9286-L9287` → after: `L9286-L9287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9286-L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9286-L9287) · [Before (L9286-L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9286-L9287)

```diff
-         const xm = (0, Sc.c)(mm);
-         if (!xm) throw new Error(`${mm}'s replay hook module registered no hook`);
+         const ED = (0, QI.e)(DD);
+         if (!ED) throw new Error(`${DD}'s replay hook module registered no hook`);
```

#### 939. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9367-L9385` → after: `L9367-L9385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9367-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9367-L9385) · [Before (L9367-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9367-L9385)

```diff
-     var sc = (0, NY.b)("bindings"),
-       Gc = (0, NY.b)("module"),
-       fc = (0, NY.b)("memory"),
-       hc = (0, NY.b)("trapped"),
-       Uc = (0, NY.b)("generation"),
-       Nc = (0, NY.b)("loading"),
-       wc = (0, NY.b)("lend"),
-       Ic = (0, NY.b)("givenUp"),
-       Ec = (0, NY.b)("afterSave"),
-       Bc = (0, NY.b)("opens"),
-       pc = (0, NY.b)("saveAskedAt"),
-       lc = (0, NY.b)("unload"),
-       Mc = (0, NY.b)("dropModule"),
-       ic = (0, NY.b)("loadFailed"),
-       Wc = (0, NY.b)("saveReadsBody"),
-       jc = (0, NY.b)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var JI = (0, Bn.c)("bindings"),
+       RI = (0, Bn.c)("module"),
+       XI = (0, Bn.c)("memory"),
+       oI = (0, Bn.c)("trapped"),
+       LI = (0, Bn.c)("generation"),
+       xI = (0, Bn.c)("loading"),
+       iI = (0, Bn.c)("lend"),
+       zI = (0, Bn.c)("givenUp"),
+       fI = (0, Bn.c)("afterSave"),
+       lI = (0, Bn.c)("opens"),
+       hI = (0, Bn.c)("saveAskedAt"),
+       YI = (0, Bn.c)("unload"),
+       UI = (0, Bn.c)("dropModule"),
+       pI = (0, Bn.c)("loadFailed"),
+       gI = (0, Bn.c)("saveReadsBody"),
+       ZI = (0, Bn.c)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 940. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9441` → after: `L9441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9441) · [Before (L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9441)

```diff
-         return null !== (0, UY.b)(this, Gc)[Gc] && null === (0, UY.b)(this, Ec)[Ec]
+         return null !== (0, qn.c)(this, RI)[RI] && null === (0, qn.c)(this, fI)[fI]
```

#### 941. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9445-L9446` → after: `L9445-L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9445-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9445-L9446) · [Before (L9445-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9445-L9446)

```diff
-         if ((0, UY.b)(this, hc)[hc]) return Dm.gd.ModuleTrap;
-         let am = (0, UY.b)(this, sc)[sc];
+         if ((0, qn.c)(this, oI)[oI]) return jD.Ad.ModuleTrap;
+         let cD = (0, qn.c)(this, JI)[JI];
```

#### 942. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9448-L9449` → after: `L9448-L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9448-L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9448-L9449) · [Before (L9448-L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9448-L9449)

```diff
-           const mm = (0, UY.b)(this, Uc)[Uc];
-           (0, UY.b)(this, Nc)[Nc]++;
+           const DD = (0, qn.c)(this, LI)[LI];
+           (0, qn.c)(this, xI)[xI]++;
```

#### 943. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9453` → after: `L9453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9453) · [Before (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9453)

```diff
-             return (0, UY.b)(this, Nc)[Nc]--, mm !== (0, UY.b)(this, Uc)[Uc] ? "stopped" : (0, UY.b)(this, ic)[ic](Om, xm)
+             return (0, qn.c)(this, xI)[xI]--, DD !== (0, qn.c)(this, LI)[LI] ? "stopped" : (0, qn.c)(this, pI)[pI](kD, ED)
```

#### 944. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9455-L9460` → after: `L9455-L9460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9455-L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9455-L9460) · [Before (L9455-L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9455-L9460)

```diff
-           if ((0, UY.b)(this, Nc)[Nc]--, mm !== (0, UY.b)(this, Uc)[Uc]) return (0, UY.b)(this, sc)[sc] || 0 !== (0, UY.b)(this, Nc)[Nc] || (0, UY.b)(this, hc)[hc] || this.deps.unload(), "stopped";
-           if ((0, UY.b)(this, hc)[hc]) return Dm.gd.ModuleTrap;
-           const Qm = am.K9(),
-             Xm = this.deps.core.G9();
-           if (Qm !== Xm) return (0, UY.b)(this, ic)[ic](new Error(`replay port version ${Qm}, the core's ${Xm}`), xm);
-           (0, UY.b)(this, sc)[sc] = am
+           if ((0, qn.c)(this, xI)[xI]--, DD !== (0, qn.c)(this, LI)[LI]) return (0, qn.c)(this, JI)[JI] || 0 !== (0, qn.c)(this, xI)[xI] || (0, qn.c)(this, oI)[oI] || this.deps.unload(), "stopped";
+           if ((0, qn.c)(this, oI)[oI]) return jD.Ad.ModuleTrap;
+           const aD = cD.o_(),
+             mD = this.deps.core.L_();
+           if (aD !== mD) return (0, qn.c)(this, pI)[pI](new Error(`replay port version ${aD}, the core's ${mD}`), ED);
+           (0, qn.c)(this, JI)[JI] = cD
```

#### 945. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9462` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9462) · [Before (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9462)

```diff
-         if (!(0, UY.b)(this, Gc)[Gc]) {
+         if (!(0, qn.c)(this, RI)[RI]) {
```

#### 946. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9464-L9466` → after: `L9464-L9466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9464-L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9464-L9466) · [Before (L9464-L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9464-L9466)

```diff
-           if (!(0, UY.b)(this, zc)[zc]((() => {
-               (0, UY.b)(this, Gc)[Gc] = new mm.Emm, (0, UY.b)(this, fc)[fc] = mm.Bmm()
-             }))) return Dm.gd.ModuleTrap
+           if (!(0, qn.c)(this, dI)[dI]((() => {
+               (0, qn.c)(this, RI)[RI] = new DD.VED, (0, qn.c)(this, XI)[XI] = DD.eED()
+             }))) return jD.Ad.ModuleTrap
```

#### 947. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9469-L9470` → after: `L9469-L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9469-L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9469-L9470) · [Before (L9469-L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9469-L9470)

```diff
-         return (0, UY.b)(this, qc)[qc](((xm, am) => {
-           null !== (0, UY.b)(this, Ec)[Ec] && xm.step(0, 0);
+         return (0, qn.c)(this, OI)[OI](((ED, cD) => {
+           null !== (0, qn.c)(this, fI)[fI] && ED.step(0, 0);
```

#### 948. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9472-L9473` → after: `L9472-L9473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9472-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9472-L9473) · [Before (L9472-L9473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9472-L9473)

```diff
-           0 !== Om && (new Uint8Array(am.buffer, Om, mm.length).set(mm), xm.open(), null !== Qm && xm.pmm(Qm), (0, UY.b)(this, Ic)[Ic] = (0, UY.b)(this, wc)[wc], (0, UY.b)(this, Ec)[Ec] = null, (0, UY.b)(this, Bc)[Bc]++, Xm = !0)
-         })) ? Xm ? "opening" : Dm.gd.TooLarge : Dm.gd.ModuleTrap
+           0 !== kD && (new Uint8Array(cD.buffer, kD, DD.length).set(DD), ED.open(), null !== aD && ED.bED(aD), (0, qn.c)(this, zI)[zI] = (0, qn.c)(this, iI)[iI], (0, qn.c)(this, fI)[fI] = null, (0, qn.c)(this, lI)[lI]++, mD = !0)
+         })) ? mD ? "opening" : jD.Ad.TooLarge : jD.Ad.ModuleTrap
```

#### 949. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9476-L9478` → after: `L9476-L9478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9476-L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9476-L9478) · [Before (L9476-L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9476-L9478)

```diff
-         const xm = (0, UY.b)(this, Gc)[Gc],
-           Qm = (0, UY.b)(this, fc)[fc];
-         if (!xm || !Qm || null !== (0, UY.b)(this, Ec)[Ec]) return;
+         const ED = (0, qn.c)(this, RI)[RI],
+           aD = (0, qn.c)(this, XI)[XI];
+         if (!ED || !aD || null !== (0, qn.c)(this, fI)[fI]) return;
```

#### 950. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9481` → after: `L9481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9481) · [Before (L9481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9481)

```diff
-         } = this.deps, Xm = am.o4(mm);
+         } = this.deps, mD = cD.J_(DD);
```

#### 951. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9486` → after: `L9486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9486) · [Before (L9486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9486)

```diff
-           nm = xm.step(Om, Xm - Om), gm = xm.Nmm()
+           TD = ED.step(kD, mD - kD), vD = ED.CED()
```

#### 952. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9488` → after: `L9488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9488) · [Before (L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9488)

```diff
-           return void(0, UY.b)(this, Lc)[Lc](cm)
+           return void(0, qn.c)(this, Du)[Du](sD)
```

#### 953. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9490` → after: `L9490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9490) · [Before (L9490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9490)

```diff
-         const Ym = am.WH(1, nm);
+         const nD = cD.M_(1, TD);
```

#### 954. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9492` → after: `L9492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9492) · [Before (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9492)

```diff
-           const mm = (0, UY.b)(this, qc)[qc]((mm => {
+           const DD = (0, qn.c)(this, OI)[OI]((DD => {
```

#### 955. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9496` → after: `L9496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9496) · [Before (L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9496)

```diff
-           return (0, UY.b)(this, Wc)[Wc] ? (0, UY.b)(this, Ec)[Ec] = "drop" : (0, UY.b)(this, Mc)[Mc](), void am.u4(Dm.gd.Port)
+           return (0, qn.c)(this, gI)[gI] ? (0, qn.c)(this, fI)[fI] = "drop" : (0, qn.c)(this, UI)[UI](), void cD.B_(jD.Ad.Port)
```

#### 956. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9501-L9502` → after: `L9501-L9502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9501-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9501-L9502) · [Before (L9501-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9501-L9502)

```diff
-         (0, UY.b)(this, jc)[jc]((xm => {
-           xm.pmm(mm)
+         (0, qn.c)(this, ZI)[ZI]((ED => {
+           ED.bED(DD)
```

#### 957. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9506` → after: `L9506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9506) · [Before (L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9506)

```diff
-         (0, UY.b)(this, jc)[jc]((mm => {
+         (0, qn.c)(this, ZI)[ZI]((DD => {
```

#### 958. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9511` → after: `L9511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9511) · [Before (L9511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9511)

```diff
-         (0, UY.b)(this, jc)[jc]((mm => {
+         (0, qn.c)(this, ZI)[ZI]((DD => {
```

#### 959. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9517` → after: `L9517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9517) · [Before (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9517)

```diff
-         (0, UY.b)(this, jc)[jc]((Qm => {
+         (0, qn.c)(this, ZI)[ZI]((aD => {
```

#### 960. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9522-L9523` → after: `L9522-L9523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9522-L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9522-L9523) · [Before (L9522-L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9522-L9523)

```diff
-         return (0, UY.b)(this, jc)[jc]((Qm => {
-           Qm.lmm(mm, xm)
+         return (0, qn.c)(this, ZI)[ZI]((aD => {
+           aD.WED(DD, ED)
```

#### 961. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9527-L9528` → after: `L9527-L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9527-L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9527-L9528) · [Before (L9527-L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9527-L9528)

```diff
-         return (0, UY.b)(this, jc)[jc]((Qm => {
-           Qm.imm(mm[0], mm[1], mm[2], xm[0], xm[1], xm[2])
+         return (0, qn.c)(this, ZI)[ZI]((aD => {
+           aD.wED(DD[0], DD[1], DD[2], ED[0], ED[1], ED[2])
```

#### 962. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9532-L9533` → after: `L9532-L9533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9532-L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9532-L9533) · [Before (L9532-L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9532-L9533)

```diff
-         return (0, UY.b)(this, jc)[jc]((Qm => {
-           Qm.Wmm(mm, xm)
+         return (0, qn.c)(this, ZI)[ZI]((aD => {
+           aD.MED(DD, ED)
```

#### 963. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9537-L9538` → after: `L9537-L9538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9537-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9537-L9538) · [Before (L9537-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9537-L9538)

```diff
-         return (0, UY.b)(this, jc)[jc]((Qm => {
-           Qm.jmm(mm, xm)
+         return (0, qn.c)(this, ZI)[ZI]((aD => {
+           aD.PED(DD, ED)
```

#### 964. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9542-L9543` → after: `L9542-L9543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9542-L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9542-L9543) · [Before (L9542-L9543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9542-L9543)

```diff
-         return (0, UY.b)(this, jc)[jc]((Qm => {
-           Qm.qmm(mm, xm)
+         return (0, qn.c)(this, ZI)[ZI]((aD => {
+           aD.NED(DD, ED)
```

#### 965. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9547` → after: `L9547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9547) · [Before (L9547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9547)

```diff
-         return null === (0, UY.b)(this, wc)[wc] && (0, UY.b)(this, jc)[jc]((Qm => {
+         return null === (0, qn.c)(this, iI)[iI] && (0, qn.c)(this, ZI)[ZI]((aD => {
```

#### 966. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9552-L9553` → after: `L9552-L9553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9552-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9552-L9553) · [Before (L9552-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9552-L9553)

```diff
-         const mm = (0, UY.b)(this, pc)[pc];
-         if ((0, UY.b)(this, pc)[pc] = null, null !== mm && mm !== (0, UY.b)(this, Bc)[Bc]) return null;
+         const DD = (0, qn.c)(this, hI)[hI];
+         if ((0, qn.c)(this, hI)[hI] = null, null !== DD && DD !== (0, qn.c)(this, lI)[lI]) return null;
```

#### 967. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9556-L9557` → after: `L9556-L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9556-L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9556-L9557) · [Before (L9556-L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9556-L9557)

```diff
-         if ((0, UY.b)(this, qc)[qc](((mm, am) => {
-             xm = mm.save(), 0 !== xm && (Qm = new Uint8Array(am.buffer, mm.zmm(), mm.Lmm()).slice())
+         if ((0, qn.c)(this, OI)[OI](((DD, cD) => {
+             ED = DD.save(), 0 !== ED && (aD = new Uint8Array(cD.buffer, DD.GED(), DD.tED()).slice())
```

#### 968. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9562` → after: `L9562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9562) · [Before (L9562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9562)

```diff
-           givenUp: () => (0, UY.b)(this, Ic)[Ic] === am,
+           givenUp: () => (0, qn.c)(this, zI)[zI] === cD,
```

#### 969. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9564` → after: `L9564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9564) · [Before (L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9564)

```diff
-             if ((0, UY.b)(this, wc)[wc] !== am || !(0, UY.b)(this, Wc)[Wc]) return null;
+             if ((0, qn.c)(this, iI)[iI] !== cD || !(0, qn.c)(this, gI)[gI]) return null;
```

#### 970. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9566-L9568` → after: `L9566-L9568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9566-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9566-L9568) · [Before (L9566-L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9566-L9568)

```diff
-             return (0, UY.b)(this, qc)[qc](((am, Xm) => {
-               const Om = am.Cmm();
-               0 !== Om && mm >= 0 && xm >= 0 && mm + xm <= Om && (Qm = new Uint8Array(Xm.buffer, am.Rmm() + mm, xm))
+             return (0, qn.c)(this, OI)[OI](((cD, mD) => {
+               const kD = cD.KED();
+               0 !== kD && DD >= 0 && ED >= 0 && DD + ED <= kD && (aD = new Uint8Array(mD.buffer, cD.QED() + DD, ED))
```

#### 971. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9572-L9574` → after: `L9572-L9574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9572-L9574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9572-L9574) · [Before (L9572-L9574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9572-L9574)

```diff
-             if ((0, UY.b)(this, wc)[wc] !== am) return;
-             (0, UY.b)(this, wc)[wc] = null, (0, UY.b)(this, Ic)[Ic] = null, (0, UY.b)(this, qc)[qc]((mm => {
-               mm.mxm()
+             if ((0, qn.c)(this, iI)[iI] !== cD) return;
+             (0, qn.c)(this, iI)[iI] = null, (0, qn.c)(this, zI)[zI] = null, (0, qn.c)(this, OI)[OI]((DD => {
+               DD.rED()
```

#### 972. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9576-L9577` → after: `L9576-L9577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9576-L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9576-L9577) · [Before (L9576-L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9576-L9577)

```diff
-             const mm = (0, UY.b)(this, Ec)[Ec];
-             (0, UY.b)(this, Ec)[Ec] = null, "unload" === mm ? (0, UY.b)(this, lc)[lc]() : "drop" === mm && (0, UY.b)(this, Mc)[Mc]()
+             const DD = (0, qn.c)(this, fI)[fI];
+             (0, qn.c)(this, fI)[fI] = null, "unload" === DD ? (0, qn.c)(this, YI)[YI]() : "drop" === DD && (0, qn.c)(this, UI)[UI]()
```

#### 973. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9580` → after: `L9580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9580) · [Before (L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9580)

```diff
-         return (0, UY.b)(this, wc)[wc] = am, am
+         return (0, qn.c)(this, iI)[iI] = cD, cD
```

#### 974. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9583` → after: `L9583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9583) · [Before (L9583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9583)

```diff
-         (0, UY.b)(this, pc)[pc] = (0, UY.b)(this, Bc)[Bc]
+         (0, qn.c)(this, hI)[hI] = (0, qn.c)(this, lI)[lI]
```

#### 975. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9586-L9587` → after: `L9586-L9587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9586-L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9586-L9587) · [Before (L9586-L9587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9586-L9587)

```diff
-         (0, UY.b)(this, jc)[jc]((xm => {
-           xm.xxm(mm)
+         (0, qn.c)(this, ZI)[ZI]((ED => {
+           ED.qED(DD)
```

#### 976. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9591-L9592` → after: `L9591-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9591-L9592) · [Before (L9591-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9591-L9592)

```diff
-         (0, UY.b)(this, jc)[jc]((xm => {
-           xm.Qxm(mm)
+         (0, qn.c)(this, ZI)[ZI]((ED => {
+           ED.JED(DD)
```

#### 977. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9596` → after: `L9596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9596) · [Before (L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9596)

```diff
-         (0, UY.b)(this, jc)[jc]((mm => {
+         (0, qn.c)(this, ZI)[ZI]((DD => {
```

#### 978. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9601` → after: `L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9601) · [Before (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9601)

```diff
-         (0, UY.b)(this, Uc)[Uc]++, (0, UY.b)(this, Wc)[Wc] && ((0, UY.b)(this, qc)[qc]((mm => {
+         (0, qn.c)(this, LI)[LI]++, (0, qn.c)(this, gI)[gI] && ((0, qn.c)(this, OI)[OI]((DD => {
```

#### 979. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9603` → after: `L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9603) · [Before (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9603)

```diff
-         })), (0, UY.b)(this, Gc)[Gc]) ? (0, UY.b)(this, Ec)[Ec] = "unload" : (0, UY.b)(this, lc)[lc]()
+         })), (0, qn.c)(this, RI)[RI]) ? (0, qn.c)(this, fI)[fI] = "unload" : (0, qn.c)(this, YI)[YI]()
```

#### 980. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9608` → after: `L9608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9608) · [Before (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9608)

```diff
-       (0, UY.b)(this, Mc)[Mc](), (0, UY.b)(this, hc)[hc] || ((0, UY.b)(this, sc)[sc] = null, this.deps.unload())
+       (0, qn.c)(this, UI)[UI](), (0, qn.c)(this, oI)[oI] || ((0, qn.c)(this, JI)[JI] = null, this.deps.unload())
```

#### 981. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9612` → after: `L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9612) · [Before (L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9612)

```diff
-       (0, UY.b)(this, qc)[qc]((mm => {
+       (0, qn.c)(this, OI)[OI]((DD => {
```

#### 982. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9614` → after: `L9614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9614) · [Before (L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9614)

```diff
-       })), (0, UY.b)(this, Gc)[Gc] = null, (0, UY.b)(this, fc)[fc] = null
+       })), (0, qn.c)(this, RI)[RI] = null, (0, qn.c)(this, XI)[XI] = null
```

#### 983. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9619` → after: `L9619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9619) · [Before (L9619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9619)

```diff
-       }) ? "reloading" : Dm.gd.ModuleLoad
+       }) ? "reloading" : jD.Ad.ModuleLoad
```

#### 984. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9623` → after: `L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9623) · [Before (L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9623)

```diff
-       return null !== (0, UY.b)(this, wc)[wc] && (0, UY.b)(this, Ic)[Ic] !== (0, UY.b)(this, wc)[wc]
+       return null !== (0, qn.c)(this, iI)[iI] && (0, qn.c)(this, zI)[zI] !== (0, qn.c)(this, iI)[iI]
```

#### 985. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9627` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9627) · [Before (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9627)

```diff
-       return null === (0, UY.b)(this, Ec)[Ec] && (0, UY.b)(this, qc)[qc](mm)
+       return null === (0, qn.c)(this, fI)[fI] && (0, qn.c)(this, OI)[OI](DD)
```

#### 986. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9631-L9633` → after: `L9631-L9633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9631-L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9631-L9633) · [Before (L9631-L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9631-L9633)

```diff
-       const xm = (0, UY.b)(this, Gc)[Gc],
-         Qm = (0, UY.b)(this, fc)[fc];
-       return !(!xm || !Qm) && (0, UY.b)(this, zc)[zc]((() => {
+       const ED = (0, qn.c)(this, RI)[RI],
+         aD = (0, qn.c)(this, XI)[XI];
+       return !(!ED || !aD) && (0, qn.c)(this, dI)[dI]((() => {
```

#### 987. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9639` → after: `L9639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9639) · [Before (L9639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9639)

```diff
-       if ((0, UY.b)(this, hc)[hc]) return !1;
+       if ((0, qn.c)(this, oI)[oI]) return !1;
```

#### 988. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9643` → after: `L9643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9643) · [Before (L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9643)

```diff
-         return (0, UY.b)(this, Lc)[Lc](xm), !1
+         return (0, qn.c)(this, Du)[Du](ED), !1
```

#### 989. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9649` → after: `L9649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9649) · [Before (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9649)

```diff
-       (0, UY.b)(this, hc)[hc] = !0, (0, UY.b)(this, Gc)[Gc] = null, (0, UY.b)(this, fc)[fc] = null, (0, UY.b)(this, sc)[sc] = null, this.deps.crash(this.deps.markTrapped(mm)), this.deps.core.u4(Dm.gd.ModuleTrap)
+       (0, qn.c)(this, oI)[oI] = !0, (0, qn.c)(this, RI)[RI] = null, (0, qn.c)(this, XI)[XI] = null, (0, qn.c)(this, JI)[JI] = null, this.deps.crash(this.deps.markTrapped(DD)), this.deps.core.B_(jD.Ad.ModuleTrap)
```

#### 990. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9651-L9652` → after: `L9651-L9652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9651-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9651-L9652) · [Before (L9651-L9652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9651-L9652)

```diff
-     var nK = Qm(10187),
-       gK = Qm(44768);
+     var Iu = aD(10294),
+       uu = aD(45190);
```

#### 991. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9663` → after: `L9663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9663) · [Before (L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9663)

```diff
-         case Dm.pd.FlyingText: {
+         case jD.Jd.FlyingText: {
```

#### 992. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9668` → after: `L9668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9668) · [Before (L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9668)

```diff
-             return void console.warn(`${YK} a replay's flying text isn't JSON`, cm)
+             return void console.warn(`${yu} a replay's flying text isn't JSON`, sD)
```

#### 993. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9670` → after: `L9670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9670) · [Before (L9670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9670)

```diff
-           Ym.k.LK("forceFlyingMiddleMessage", {
+           nD.l.Ou("forceFlyingMiddleMessage", {
```

#### 994. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9672` → after: `L9672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9672) · [Before (L9672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9672)

```diff
-             BQ: mm.BQ,
+             Ka: DD.Ka,
```

#### 995. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9674` → after: `L9674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9674) · [Before (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9674)

```diff
-             pQ: mm.pQ
+             Ha: DD.Ha
```

#### 996. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9678-L9679` → after: `L9678-L9679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9678-L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9678-L9679) · [Before (L9678-L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9678-L9679)

```diff
-         case Dm.pd.PlayerKilled:
-           (0, gK.f)({
+         case jD.Jd.PlayerKilled:
+           (0, uu.e)({
```

#### 997. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9682` → after: `L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9682) · [Before (L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9682)

```diff
-               deadEId: null !== (xm = cK(mm.dead)) && void 0 !== xm ? xm : "",
+               deadEId: null !== (ED = Cu(DD.dead)) && void 0 !== ED ? ED : "",
```

#### 998. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9684` → after: `L9684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9684) · [Before (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9684)

```diff
-               withItem: null !== (Qm = mm.withItem) && void 0 !== Qm ? Qm : "",
+               withItem: null !== (aD = DD.withItem) && void 0 !== aD ? aD : "",
```

#### 999. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9689-L9690` → after: `L9689-L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9689-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9689-L9690) · [Before (L9689-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9689-L9690)

```diff
-         case Dm.pd.Killfeed:
-           (0, gK.f)({
+         case jD.Jd.Killfeed:
+           (0, uu.e)({
```

#### 1000. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9695-L9696` → after: `L9695-L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9695-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9695-L9696) · [Before (L9695-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9695-L9696)

```diff
-                 name: null !== (am = mm.killerName) && void 0 !== am ? am : void 0,
-                 colour: null !== (Xm = mm.killerColour) && void 0 !== Xm ? Xm : void 0
+                 name: null !== (cD = DD.killerName) && void 0 !== cD ? cD : void 0,
+                 colour: null !== (mD = DD.killerColour) && void 0 !== mD ? mD : void 0
```

#### 1001. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9700-L9701` → after: `L9700-L9701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9700-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9700-L9701) · [Before (L9700-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9700-L9701)

```diff
-                 name: null !== (Om = mm.victimName) && void 0 !== Om ? Om : void 0,
-                 colour: null !== (nm = mm.victimColour) && void 0 !== nm ? nm : void 0
+                 name: null !== (kD = DD.victimName) && void 0 !== kD ? kD : void 0,
+                 colour: null !== (TD = DD.victimColour) && void 0 !== TD ? TD : void 0
```

#### 1002. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9703` → after: `L9703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9703) · [Before (L9703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9703)

```diff
-               withItem: null !== (gm = mm.withItem) && void 0 !== gm ? gm : ""
+               withItem: null !== (vD = DD.withItem) && void 0 !== vD ? vD : ""
```

#### 1003. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9713` → after: `L9713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9713) · [Before (L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9713)

```diff
-       return Number.isInteger(xm) && xm > cY && xm <= 2147483647 ? xm : null
+       return Number.isInteger(ED) && ED > nn && ED <= 2147483647 ? ED : null
```

#### 1004. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9725` → after: `L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9725) · [Before (L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9725)

```diff
-       const xm = (0, tY.k)(vn.Wc.PlayerKilled, (xm => {
+       const ED = (0, en.j)(IT.bd.PlayerKilled, (ED => {
```

#### 1005. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9728` → after: `L9728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9728) · [Before (L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9728)

```diff
-           if (!(0, PY.b)(Xm)) return;
+           if (!(0, Vn.d)(mD)) return;
```

#### 1006. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9735` → after: `L9735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9735) · [Before (L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9735)

```diff
-           mm.recordPlayerKilled(null !== (Qm = eK(Om)) && void 0 !== Qm ? Qm : cY, null !== (am = eK(nm)) && void 0 !== am ? am : cY, "number" === typeof Ym ? Ym : 0, "string" === typeof gm ? gm : "")
+           DD.recordPlayerKilled(null !== (aD = Vu(kD)) && void 0 !== aD ? aD : nn, null !== (cD = Vu(TD)) && void 0 !== cD ? cD : nn, "number" === typeof nD ? nD : 0, "string" === typeof vD ? vD : "")
```

#### 1007. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9737` → after: `L9737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9737) · [Before (L9737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9737)

```diff
-         Qm = (0, tY.k)(vn.Wc.CustomKillfeed, (xm => {
+         aD = (0, en.j)(IT.bd.CustomKillfeed, (ED => {
```

#### 1008. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9739` → after: `L9739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9739) · [Before (L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9739)

```diff
-           if (!(0, PY.b)(Qm) || !(0, PY.b)(Qm.killer) || !(0, PY.b)(Qm.victim)) return;
+           if (!(0, Vn.d)(aD) || !(0, Vn.d)(aD.killer) || !(0, Vn.d)(aD.victim)) return;
```

#### 1009. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9745` → after: `L9745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9745) · [Before (L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9745)

```diff
-           mm.recordKillfeed(FK(am), FK(Xm), "string" === typeof Om ? Om : null)
+           DD.recordKillfeed(eu(cD), eu(mD), "string" === typeof kD ? kD : null)
```

#### 1010. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9758` → after: `L9758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9758) · [Before (L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9758)

```diff
-         } = Wa.e.get("clientEscMenuOptions"), Xm = `${Qm}:${am}`;
+         } = lc.d.get("clientEscMenuOptions"), mD = `${aD}:${cD}`;
```

#### 1011. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9761` → after: `L9761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9761) · [Before (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9761)

```diff
-       return Qm(), (0, Ym.n)("appManagerUpdated|clientEscMenuOptions", Qm)
+       return aD(), (0, nD.m)("appManagerUpdated|clientEscMenuOptions", aD)
```

#### 1012. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9777` → after: `L9777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9777) · [Before (L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9777)

```diff
-         return mm.isStopped ? Qm : xm(...arguments)
+         return DD.isStopped ? aD : ED(...arguments)
```

#### 1013. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9781` → after: `L9781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9781) · [Before (L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9781)

```diff
-       open: () => Promise.reject(new Error(Hg.d.coreStopped.text)),
+       open: () => Promise.reject(new Error(Zv.b.coreStopped.text)),
```

#### 1014. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9789` → after: `L9789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9789) · [Before (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9789)

```diff
-       return Qm.e(92).then((() => Qm(65786)))
+       return aD.e(92).then((() => aD(66231)))
```

#### 1015. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9793` → after: `L9793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9793) · [Before (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9793)

```diff
-       (0, Hg.l)({
+       (0, Zv.i)({
```

#### 1016. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9805` → after: `L9805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805) · [Before (L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805)

```diff
-         } = mm, Om = () => mm.memory().buffer, gm = () => xm.isStopped ? null : xm.rings.cmd, Ym = AK(xm, ((mm, xm) => Xm.WH(mm, xm)), 0), cm = () => Xm.G9();
+         } = DD, kD = () => DD.memory().buffer, vD = () => ED.isStopped ? null : ED.rings.cmd, nD = Gu(ED, ((DD, ED) => mD.M_(DD, ED)), 0), sD = () => mD.L_();
```

#### 1017. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9809-L9813` → after: `L9809-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9809-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9809-L9813) · [Before (L9809-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9809-L9813)

```diff
-             o4: AK(xm, (mm => Xm.o4(mm)), -1),
-             WH: Ym,
-             G9: cm,
-             u4: AK(xm, (mm => {
-               Xm.u4(mm)
+             J_: Gu(ED, (DD => mD.J_(DD)), -1),
+             M_: nD,
+             L_: sD,
+             B_: Gu(ED, (DD => {
+               mD.B_(DD)
```

#### 1018. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9817` → after: `L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9817) · [Before (L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9817)

```diff
-           load: async () => (Km = await Qm.e(93).then((() => Qm(65794))), Km.loadReplayModule()),
+           load: async () => (ID = await aD.e(93).then((() => aD(66245))), ID.loadReplayModule()),
```

#### 1019. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9831` → after: `L9831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9831) · [Before (L9831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9831)

```diff
-           return null !== (mm = null === (xm = ym) || void 0 === xm ? void 0 : xm.recorderMemoryBytes()) && void 0 !== mm ? mm : 0
+           return null !== (DD = null === (ED = uD) || void 0 === ED ? void 0 : ED.recorderMemoryBytes()) && void 0 !== DD ? DD : 0
```

#### 1020. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9835-L9838` → after: `L9835-L9838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9835-L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9835-L9838) · [Before (L9835-L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9835-L9838)

```diff
-             jH: AK(xm, (mm => Xm.jH(mm)), 0),
-             RH: AK(xm, (mm => Xm.RH(mm)), 0),
-             WH: Ym,
-             G9: cm
+             P_: Gu(ED, (DD => mD.P_(DD)), 0),
+             N_: Gu(ED, (DD => mD.N_(DD)), 0),
+             M_: nD,
+             L_: sD
```

#### 1021. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9848` → after: `L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9848) · [Before (L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9848)

```diff
-               console.warn(`${yK} the recorder module didn't prefetch, so a save loads it:`, mm)
+               console.warn(`${ju} the recorder module didn't prefetch, so a save loads it:`, DD)
```

#### 1022. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9864` → after: `L9864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9864) · [Before (L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9864)

```diff
-             (0, Lg.O)({
+             (0, Uv.T)({
```

#### 1023. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9885-L9887` → after: `L9885-L9887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9885-L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9885-L9887) · [Before (L9885-L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9885-L9887)

```diff
-             Q_: AK(xm, (mm => Xm.Q_(mm)), 0),
-             O4: AK(xm, (() => {
-               Xm.O4()
+             EDD: Gu(ED, (DD => mD.EDD(DD)), 0),
+             r_: Gu(ED, (() => {
+               mD.r_()
```

#### 1024. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9889-L9890` → after: `L9889-L9890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9889-L9890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889-L9890) · [Before (L9889-L9890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889-L9890)

```diff
-             DF: AK(xm, (() => Xm.DF()), 0),
-             W4: AK(xm, (() => Xm.W4()), 0)
+             RC: Gu(ED, (() => mD.RC()), 0),
+             R_: Gu(ED, (() => mD.R_()), 0)
```

#### 1025. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9903` → after: `L9903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9903) · [Before (L9903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9903)

```diff
-             console.warn(`${yK} the recorded game's replay hooks:`, mm)
+             console.warn(`${ju} the recorded game's replay hooks:`, DD)
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9910-L9911` → after: `L9910-L9911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9910-L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9910-L9911) · [Before (L9910-L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9910-L9911)

```diff
-               Qm = null !== (mm = null === xm || void 0 === xm ? void 0 : xm.recState) && void 0 !== mm ? mm : null;
-             Qm !== bm && (bm = Qm, (0, xY.Y)())
+               aD = null !== (DD = null === ED || void 0 === ED ? void 0 : ED.recState) && void 0 !== DD ? DD : null;
+             aD !== CD && (CD = aD, (0, dv.Z)())
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9919` → after: `L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9919) · [Before (L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9919)

```diff
-             notify: Hg.l,
+             notify: Zv.i,
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9922` → after: `L9922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9922) · [Before (L9922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9922)

```diff
-               null === (mm = (0, aY.k)()) || void 0 === mm || mm.recorderChanged(), Vm()
+               null === (DD = (0, En.m)()) || void 0 === DD || DD.recorderChanged(), FD()
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9926` → after: `L9926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9926) · [Before (L9926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9926)

```diff
-               null === (mm = (0, aY.k)()) || void 0 === mm || mm.viewerChanged()
+               null === (DD = (0, En.m)()) || void 0 === DD || DD.viewerChanged()
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9931` → after: `L9931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9931) · [Before (L9931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9931)

```diff
-                 const Xm = vn.ac[xm.key];
+                 const mD = IT.gc[ED.key];
```

#### 1031. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9933-L9934` → after: `L9933-L9934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9933-L9934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9933-L9934) · [Before (L9933-L9934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9933-L9934)

```diff
-                 let Om = null !== (Qm = xm.value) && void 0 !== Qm ? Qm : JSON.parse(JSON.stringify(null !== (am = nK.b[Xm]) && void 0 !== am ? am : null));
-                 if (null !== xm.value && xm.key < vn.zc.Environment && "string" === typeof Om) try {
+                 let kD = null !== (aD = ED.value) && void 0 !== aD ? aD : JSON.parse(JSON.stringify(null !== (cD = Iu.b[mD]) && void 0 !== cD ? cD : null));
+                 if (null !== ED.value && ED.key < IT.Gc.Environment && "string" === typeof kD) try {
```

#### 1032. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9937` → after: `L9937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9937) · [Before (L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9937)

```diff
-                   return void console.warn(`${YK} a replay's ${Xm} isn't JSON`, nm)
+                   return void console.warn(`${yu} a replay's ${mD} isn't JSON`, TD)
```

#### 1033. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9946` → after: `L9946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9946) · [Before (L9946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9946)

```diff
-               this.entityHooks.opened((0, nm.qb)(xm)), mm.replayShaderPack(xm)
+               this.entityHooks.opened((0, TD.Gb)(ED)), DD.replayShaderPack(ED)
```

#### 1034. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9950` → after: `L9950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9950) · [Before (L9950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9950)

```diff
-               return null !== (mm = null === (Qm = xm.lastHeader) || void 0 === Qm ? void 0 : Qm.renderPending) && void 0 !== mm ? mm : 0
+               return null !== (DD = null === (aD = ED.lastHeader) || void 0 === aD ? void 0 : aD.renderPending) && void 0 !== DD ? DD : 0
```

#### 1035. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9952` → after: `L9952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9952) · [Before (L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9952)

```diff
-             viewerOpen: mY.b,
+             viewerOpen: Ov.d,
```

#### 1036. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9954` → after: `L9954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9954) · [Before (L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9954)

```diff
-               (0, Cg.n)(mm)
+               (0, pv.o)(DD)
```

#### 1037. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9956` → after: `L9956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9956) · [Before (L9956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9956)

```diff
-             canDownload: Cg.j
+             canDownload: pv.k
```

#### 1038. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9958` → after: `L9958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9958) · [Before (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9958)

```diff
-         this.runtime = Dm, am.replay = Dm.sink, (0, aY.s)(Dm, {
+         this.runtime = jD, cD.replay = jD.sink, (0, En.z)(jD, {
```

#### 1039. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9971-L9972` → after: `L9971-L9972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9971-L9972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9971-L9972) · [Before (L9971-L9972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9971-L9972)

```diff
-         this.freecam = um, (0, aY.r)(um), this.recordedOptions = function(mm, xm) {
-           const Qm = vn.ac,
+         this.freecam = VD, (0, En.y)(VD), this.recordedOptions = function(DD, ED) {
+           const aD = IT.gc,
```

#### 1040. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9984` → after: `L9984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9984) · [Before (L9984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9984)

```diff
-         }(Dm.recorder, mm.options), this.stops = [(0, tn.j)((mm => {
+         }(jD.recorder, DD.options), this.stops = [(0, wT.n)((DD => {
```

#### 1041. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9991` → after: `L9991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9991) · [Before (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9991)

```diff
-         })), (0, tn.r)(((mm, xm) => {
+         })), (0, wT.E)(((DD, ED) => {
```

#### 1042. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10010` → after: `L10010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10010) · [Before (L10010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10010)

```diff
-         }, bK(Dm.recorder), (0, JY.f)((mm => {
+         }, bu(jD.recorder), (0, bn.h)((DD => {
```

#### 1043. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10016` → after: `L10016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10016) · [Before (L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10016)

```diff
-           Qm && (null === (am = (0, aY.k)()) || void 0 === am || am.keyDown(xm))
+           aD && (null === (cD = (0, En.m)()) || void 0 === cD || cD.keyDown(ED))
```

#### 1044. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10020` → after: `L10020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10020) · [Before (L10020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10020)

```diff
-           return !0 === (null === mm || void 0 === mm ? void 0 : mm.isOpen) ? mm : null
+           return !0 === (null === DD || void 0 === DD ? void 0 : DD.isOpen) ? DD : null
```

#### 1045. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10022` → after: `L10022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10022) · [Before (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10022)

```diff
-         (0, Rg.g)({
+         (0, gv.h)({
```

#### 1046. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10026` → after: `L10026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10026) · [Before (L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10026)

```diff
-             return null !== (mm = null === (xm = Am()) || void 0 === xm ? void 0 : xm.id) && void 0 !== mm ? mm : null
+             return null !== (DD = null === (ED = wD()) || void 0 === ED ? void 0 : ED.id) && void 0 !== DD ? DD : null
```

#### 1047. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10031` → after: `L10031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10031) · [Before (L10031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10031)

```diff
-             return null !== (mm = null === (xm = Am()) || void 0 === xm ? void 0 : xm.saveRefusal) && void 0 !== mm ? mm : null
+             return null !== (DD = null === (ED = wD()) || void 0 === ED ? void 0 : ED.saveRefusal) && void 0 !== DD ? DD : null
```

#### 1048. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10035` → after: `L10035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10035) · [Before (L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10035)

```diff
-             return null !== (mm = null === (xm = Am()) || void 0 === xm ? void 0 : xm.save()) && void 0 !== mm ? mm : Promise.resolve(null)
+             return null !== (DD = null === (ED = wD()) || void 0 === ED ? void 0 : ED.save()) && void 0 !== DD ? DD : Promise.resolve(null)
```

#### 1049. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10039` → after: `L10039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10039) · [Before (L10039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10039)

```diff
-             return null !== (mm = null === (xm = Dm.currentViewer) || void 0 === xm ? void 0 : xm.fileHandle) && void 0 !== mm ? mm : null
+             return null !== (DD = null === (ED = jD.currentViewer) || void 0 === ED ? void 0 : ED.fileHandle) && void 0 !== DD ? DD : null
```

#### 1050. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10049` → after: `L10049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10049) · [Before (L10049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10049)

```diff
-           if (mm.phase === Dm.N.Activated) {
+           if (DD.phase === jD.S.Activated) {
```

#### 1051. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10053` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10053) · [Before (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10053)

```diff
-               lobbyType: (0, fm.i)(xm.lobbyName),
+               lobbyType: (0, rD.n)(ED.lobbyName),
```

#### 1052. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10057` → after: `L10057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10057) · [Before (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10057)

```diff
-           } else mm.phase !== Dm.N.Left && mm.phase !== Dm.N.Closed || mm.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else DD.phase !== jD.S.Left && DD.phase !== jD.S.Closed || DD.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 1053. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10063` → after: `L10063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10063) · [Before (L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10063)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, aY.o)() === this.runtime && (0, aY.s)(null), (0, aY.l)() === this.freecam && (0, aY.r)(null), (0, Rg.g)(ZK), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, En.r)() === this.runtime && (0, En.z)(null), (0, En.n)() === this.freecam && (0, En.y)(null), (0, gv.h)(tu), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 1054. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10070-L10071` → after: `L10070-L10071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10070-L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10070-L10071) · [Before (L10070-L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10070-L10071)

```diff
-         if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
-         if (mm.byteLength > JK) throw new Error(Hg.d.cantOpen.text);
+         if (aD.isStopped) throw new Error(Zv.b.coreStopped.text);
+         if (DD.byteLength > Nu) throw new Error(Zv.b.cantOpen.text);
```

#### 1055. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10077` → after: `L10077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10077) · [Before (L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10077)

```diff
-             return xm.inPlayback || (0, tn.z)().leaveGame(null), xm
+             return ED.inPlayback || (0, wT.I)().leaveGame(null), ED
```

#### 1056. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10080` → after: `L10080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10080) · [Before (L10080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10080)

```diff
-           throw console.warn(`${yK} the replay viewer didn't load`, Om), new Error(Hg.d.viewerLoadFailed.text)
+           throw console.warn(`${ju} the replay viewer didn't load`, kD), new Error(Zv.b.viewerLoadFailed.text)
```

#### 1057. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10082-L10083` → after: `L10082-L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10082-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10082-L10083) · [Before (L10082-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10082-L10083)

```diff
-         if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
-         await Xm.open(mm, xm), (0, Lg.S)(performance.now() - am)
+         if (aD.isStopped) throw new Error(Zv.b.coreStopped.text);
+         await mD.open(DD, ED), (0, Uv.U)(performance.now() - cD)
```

#### 1058. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10086-L10091` → after: `L10086-L10091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10086-L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10086-L10091) · [Before (L10086-L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10086-L10091)

```diff
-     var TK = Qm(41997),
-       rK = Qm(42078),
-       dK = Qm(44638),
-       sK = Qm(44734),
-       GK = Qm(4176),
-       fK = Qm(44668);
+     var ru = aD(42386),
+       qu = aD(42456),
+       Bu = aD(45070),
+       Ju = aD(45155),
+       Ru = aD(4148),
+       Xu = aD(45094);
```

#### 1059. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10099` → after: `L10099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10099) · [Before (L10099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10099)

```diff
-         super(`sky image decode abandoned, unsettled after ${dK.e} ms`), this.name = "SkyDecodeAbandoned"
+         super(`sky image decode abandoned, unsettled after ${Bu.c} ms`), this.name = "SkyDecodeAbandoned"
```

#### 1060. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10131` → after: `L10131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10131) · [Before (L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10131)

```diff
-               Xm = null !== (Om = this.running) && void 0 !== Om ? Om : this.started()
+               mD = null !== (kD = this.running) && void 0 !== kD ? kD : this.started()
```

#### 1061. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10161` → after: `L10161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10161) · [Before (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10161)

```diff
-           const xm = null !== mm && void 0 !== mm ? mm : {},
+           const ED = null !== DD && void 0 !== DD ? DD : {},
```

#### 1062. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10181` → after: `L10181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10181) · [Before (L10181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10181)

```diff
-           for (const am of Qm) am.reject(null !== mm && void 0 !== mm ? mm : new Error("the R8 texels worker stopped"));
+           for (const cD of aD) cD.reject(null !== DD && void 0 !== DD ? DD : new Error("the R8 texels worker stopped"));
```

#### 1063. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10194` → after: `L10194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10194) · [Before (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10194)

```diff
-           return (0, dK.x)(xm, Qm, am)
+           return (0, Bu.t)(ED, aD, cD)
```

#### 1064. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10201` → after: `L10201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10201) · [Before (L10201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10201)

```diff
-       !EK.has(Qm) && EK.size < 4 && (EK.add(Qm), console.warn(`skyTexels: ${mm} didn't decode to R8 texels; the stars load as bitmaps`, xm))
+       !fu.has(aD) && fu.size < 4 && (fu.add(aD), console.warn(`skyTexels: ${DD} didn't decode to R8 texels; the stars load as bitmaps`, ED))
```

#### 1065. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10206` → after: `L10206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10206) · [Before (L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10206)

```diff
-         this.host = mm, this.sets = new Map, this.table = [], this.generation = 0, this.UF = !1
+         this.host = DD, this.sets = new Map, this.table = [], this.generation = 0, this.ZC = !1
```

#### 1066. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10210` → after: `L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10210) · [Before (L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10210)

```diff
-           if (mm.byteLength !== Dm.Ad) return null;
+           if (DD.byteLength !== jD.Td) return null;
```

#### 1067. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10217` → after: `L10217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10217) · [Before (L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10217)

```diff
-         xm && !this.UF && (xm.release !== Dm.Ed && this.release(xm.release), xm.want !== Dm.Ed && this.want(xm.want))
+         ED && !this.ZC && (ED.release !== jD.Wd && this.release(ED.release), ED.want !== jD.Wd && this.want(ED.want))
```

#### 1068. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10220` → after: `L10220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10220) · [Before (L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10220)

```diff
-         if (!this.UF) {
+         if (!this.ZC) {
```

#### 1069. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10226-L10227` → after: `L10226-L10227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10226-L10227) · [Before (L10226-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10226-L10227)

```diff
-         if (this.UF) return;
-         this.UF = !0, this.generation++, this.table = [];
+         if (this.ZC) return;
+         this.ZC = !0, this.generation++, this.table = [];
```

#### 1070. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10233` → after: `L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10233) · [Before (L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10233)

```diff
-             this.host.jW(mm)
+             this.host.JY(DD)
```

#### 1071. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10250` → after: `L10250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10250) · [Before (L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10250)

```diff
-         if (!Qm || 1 !== Qm.urls.length && Qm.urls.length !== vn.Rc.CubeFaces) return this.host.sendReady(WK(mm)), void this.host.onLoadFailed(mm, "", new Error(`no image set ${mm}`));
+         if (!aD || 1 !== aD.urls.length && aD.urls.length !== IT.Wc.CubeFaces) return this.host.sendReady(gu(DD)), void this.host.onLoadFailed(DD, "", new Error(`no image set ${DD}`));
```

#### 1072. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10268` → after: `L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10268) · [Before (L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10268)

```diff
-           if (!Ym || !Qm.wanted) return this.UF ? void this.releaseAfterDispose(gm.map(MK)) : (this.releaseAll(gm.map(MK)), void(Ym && this.sets.delete(mm)));
+           if (!nD || !aD.wanted) return this.ZC ? void this.releaseAfterDispose(vD.map(Uu)) : (this.releaseAll(vD.map(Uu)), void(nD && this.sets.delete(DD)));
```

#### 1073. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10275` → after: `L10275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10275) · [Before (L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10275)

```diff
-         const [Xm] = am, Om = [Xm.width, Xm.height], nm = am.every((mm => mm.width === Om[0] && mm.height === Om[1])), gm = xm.urls.length === vn.Rc.CubeFaces;
+         const [mD] = cD, kD = [mD.width, mD.height], TD = cD.every((DD => DD.width === kD[0] && DD.height === kD[1])), vD = ED.urls.length === IT.Wc.CubeFaces;
```

#### 1074. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10278-L10279` → after: `L10278-L10279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10278-L10279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10278-L10279) · [Before (L10278-L10279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10278-L10279)

```diff
-           const Qm = am.map((mm => `${mm.width}x${mm.height}`));
-           return void this.host.onLoadFailed(mm, xm.urls[0], new Error(`set ${mm}'s images can't make its texture: ${Qm.join(", ")}`))
+           const aD = cD.map((DD => `${DD.width}x${DD.height}`));
+           return void this.host.onLoadFailed(DD, ED.urls[0], new Error(`set ${DD}'s images can't make its texture: ${aD.join(", ")}`))
```

#### 1075. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10295` → after: `L10295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10295) · [Before (L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10295)

```diff
-         for (const xm of mm) this.host.jW(xm)
+         for (const ED of DD) this.host.JY(ED)
```

#### 1076. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10299` → after: `L10299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10299) · [Before (L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10299)

```diff
-           this.host.jW(xm)
+           this.host.JY(ED)
```

#### 1077. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10309` → after: `L10309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10309) · [Before (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10309)

```diff
-       const am = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
+       const cD = new Uint8Array(IT.Wc.SkyImagesReadyBytes),
```

#### 1078. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10311` → after: `L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10311) · [Before (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10311)

```diff
-       return Xm.setUint16(0, mm, !0), Xm.setUint16(2, xm.length, !0), Xm.setUint16(4, Qm[0], !0), Xm.setUint16(6, Qm[1], !0), xm.slice(0, vn.Rc.CubeFaces).forEach(((mm, xm) => {
+       return mD.setUint16(0, DD, !0), mD.setUint16(2, ED.length, !0), mD.setUint16(4, aD[0], !0), mD.setUint16(6, aD[1], !0), ED.slice(0, IT.Wc.CubeFaces).forEach(((DD, ED) => {
```

#### 1079. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10317` → after: `L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10317) · [Before (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10317)

```diff
-       const xm = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
+       const ED = new Uint8Array(IT.Wc.SkyImagesReadyBytes),
```

#### 1080. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10319` → after: `L10319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10319) · [Before (L10319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10319)

```diff
-       return Qm.setUint16(0, mm, !0), Qm.setUint16(2, vn.Rc.Failed, !0), xm
+       return aD.setUint16(0, DD, !0), aD.setUint16(2, IT.Wc.Failed, !0), ED
```

#### 1081. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10345` → after: `L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10345) · [Before (L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10345)

```diff
-               am = Qm && (null !== (gm = this.olderByKey.get(mm)) && void 0 !== gm ? gm : 0) >= 1;
+               cD = aD && (null !== (vD = this.olderByKey.get(DD)) && void 0 !== vD ? vD : 0) >= 1;
```

#### 1082. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10368` → after: `L10368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10368) · [Before (L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10368)

```diff
-         }), fK.e), mm.abandonTimer = setTimeout((() => {
+         }), Xu.d), DD.abandonTimer = setTimeout((() => {
```

#### 1083. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10372` → after: `L10372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10372) · [Before (L10372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10372)

```diff
-         }), dK.e);
+         }), Bu.c);
```

#### 1084. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10389` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389) · [Before (L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389)

```diff
-         const am = (null !== (Qm = this.olderByKey.get(mm)) && void 0 !== Qm ? Qm : 0) + xm;
+         const cD = (null !== (aD = this.olderByKey.get(DD)) && void 0 !== aD ? aD : 0) + ED;
```

#### 1085. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10421` → after: `L10421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10421) · [Before (L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10421)

```diff
-         Xm = await (0, GK.C)(mm)
+         mD = await (0, Ru.E)(DD)
```

#### 1086. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10423` → after: `L10423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10423) · [Before (L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10423)

```diff
-         throw new dK.g("fetch", mm, {
+         throw new Bu.f("fetch", DD, {
```

#### 1087. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10447` → after: `L10447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10447) · [Before (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10447)

```diff
-         throw new dK.g("decode", mm, {
+         throw new Bu.f("decode", DD, {
```

#### 1088. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10451` → after: `L10451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10451) · [Before (L10451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10451)

```diff
-       const nm = Xm.byteLength <= Om.width * Om.height * 4 ? Xm : null;
+       const TD = mD.byteLength <= kD.width * kD.height * 4 ? mD : null;
```

#### 1089. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10453` → after: `L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10453) · [Before (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10453)

```diff
-         id: (0, dK.t)(Om, null !== nm && void 0 !== nm ? nm : new Uint8Array(0), zK(nm, mm, am), mm),
+         id: (0, Bu.r)(kD, null !== TD && void 0 !== TD ? TD : new Uint8Array(0), du(TD, DD, cD), DD),
```

#### 1090. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10461` → after: `L10461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10461) · [Before (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10461)

```diff
-       return () => jK.request(am, (async () => LK(null !== mm && void 0 !== mm ? mm : await (0, GK.C)(xm), Qm)), {
+       return () => Zu.request(cD, (async () => Dy(null !== DD && void 0 !== DD ? DD : await (0, Ru.E)(ED), aD)), {
```

#### 1091. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10489-L10491` → after: `L10489-L10491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10489-L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10489-L10491) · [Before (L10489-L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10489-L10491)

```diff
-     var CK = Qm(3154),
-       RK = Qm(39356),
-       HK = (Qm(954), Qm(6670));
+     var Ey = aD(3196),
+       ay = aD(39681),
+       cy = (aD(944), aD(6678));
```

#### 1092. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10497-L10498` → after: `L10497-L10498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10497-L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10497-L10498) · [Before (L10497-L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10497-L10498)

```diff
-     const Qy = CK.i.length,
-       ay = new Set([...CK.i, "earth"]);
+     const Ty = Ey.h.length,
+       vy = new Set([...Ey.h, "earth"]);
```

#### 1093. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10507` → after: `L10507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10507) · [Before (L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10507)

```diff
-               kind: vn.Rc.KindCustom,
+               kind: IT.Wc.KindCustom,
```

#### 1094. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10518` → after: `L10518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10518) · [Before (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10518)

```diff
-             kind: vn.Rc.KindEarth,
+             kind: IT.Wc.KindEarth,
```

#### 1095. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10523` → after: `L10523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10523) · [Before (L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10523)

```diff
-       CK.i.forEach(((xm, Qm) => {
+       Ey.h.forEach(((ED, aD) => {
```

#### 1096. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10525` → after: `L10525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10525) · [Before (L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10525)

```diff
-         am(Qm, null !== (Xm = Oy(mm[xm])) && void 0 !== Xm ? Xm : RK.s[xm])
+         cD(aD, null !== (mD = sy(DD[ED])) && void 0 !== mD ? mD : ay.r[ED])
```

#### 1097. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10536` → after: `L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10536) · [Before (L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10536)

```diff
-         xm.length > 255 ? gm.push(`Ignoring texture pack skybox ${Fm}, whose name is over 255 bytes`) : nm.length === vn.Rc.MaxAdded ? gm.push(`Ignoring texture pack skybox ${Fm}, past the ${vn.Rc.MaxAdded} skies a pack can add`) : (nm.push(xm), am(vn.Rc.AddedId, mm))
+         ED.length > 255 ? vD.push(`Ignoring texture pack skybox ${SD}, whose name is over 255 bytes`) : TD.length === IT.Wc.MaxAdded ? vD.push(`Ignoring texture pack skybox ${SD}, past the ${IT.Wc.MaxAdded} skies a pack can add`) : (TD.push(ED), cD(IT.Wc.AddedId, DD))
```

#### 1098. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10540` → after: `L10540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10540) · [Before (L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10540)

```diff
-         urls: RK.g.map((mm => RK.k + mm)),
+         urls: ay.i.map((DD => ay.m + DD)),
```

#### 1099. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10544` → after: `L10544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10544) · [Before (L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10544)

```diff
-         urls: [RK.o],
+         urls: [ay.q],
```

#### 1100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10547` → after: `L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10547) · [Before (L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10547)

```diff
-         urls: [RK.c],
+         urls: [ay.e],
```

#### 1101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10550` → after: `L10550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10550) · [Before (L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10550)

```diff
-       const cm = vn.Rc.SkyTableHeaderBytes + Qm.length * vn.Rc.SkyTableEntryBytes,
+       const sD = IT.Wc.SkyTableHeaderBytes + aD.length * IT.Wc.SkyTableEntryBytes,
```

#### 1102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10554` → after: `L10554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10554) · [Before (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10554)

```diff
-         const Qm = vn.Rc.SkyTableHeaderBytes + xm * vn.Rc.SkyTableEntryBytes;
+         const aD = IT.Wc.SkyTableHeaderBytes + ED * IT.Wc.SkyTableEntryBytes;
```

#### 1103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10574` → after: `L10574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10574) · [Before (L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10574)

```diff
-             "number" === typeof Ym && Number.isFinite(Ym) && (xm.setFloat32(Qm + vn.P.CameraOffsetAt + 4 * Om, Ym, !0), Xm |= gm)
+             "number" === typeof nD && Number.isFinite(nD) && (ED.setFloat32(aD + IT.N.CameraOffsetAt + 4 * kD, nD, !0), mD |= vD)
```

#### 1104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10580` → after: `L10580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10580) · [Before (L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10580)

```diff
-           xm.setUint32(Qm + vn.P.PresentAt, Xm, !0), xm.setUint8(Qm + vn.P.FlagsAt, Om)
+           ED.setUint32(aD + IT.N.PresentAt, mD, !0), ED.setUint8(aD + IT.N.FlagsAt, kD)
```

#### 1105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10599` → after: `L10599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10599) · [Before (L10599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10599)

```diff
-       })) ? mm : null
+       })) ? DD : null
```

#### 1106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10602-L10609` → after: `L10602-L10609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10602-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10602-L10609) · [Before (L10602-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10602-L10609)

```diff
-         ["inclination", vn.P.Inclination],
-         ["turbidity", vn.P.Turbidity],
-         ["luminance", vn.P.Luminance],
-         ["rayleigh", vn.P.Rayleigh],
-         ["mieCoefficient", vn.P.MieCoefficient],
-         ["mieDirectionalG", vn.P.MieDirectionalG],
-         ["distance", vn.P.Distance],
-         ["azimuth", vn.P.Azimuth]
+         ["inclination", IT.N.Inclination],
+         ["turbidity", IT.N.Turbidity],
+         ["luminance", IT.N.Luminance],
+         ["rayleigh", IT.N.Rayleigh],
+         ["mieCoefficient", IT.N.MieCoefficient],
+         ["mieDirectionalG", IT.N.MieDirectionalG],
+         ["distance", IT.N.Distance],
+         ["azimuth", IT.N.Azimuth]
```

#### 1107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10612-L10614` → after: `L10612-L10614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10612-L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10612-L10614) · [Before (L10612-L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10612-L10614)

```diff
-         ["sunPosition", vn.P.SunPosition, vn.P.SunPositionAt],
-         ["up", vn.P.Up, vn.P.UpAt],
-         ["vertexTint", vn.P.VertexTint, vn.P.VertexTintAt]
+         ["sunPosition", IT.N.SunPosition, IT.N.SunPositionAt],
+         ["up", IT.N.Up, IT.N.UpAt],
+         ["vertexTint", IT.N.VertexTint, IT.N.VertexTintAt]
```

#### 1108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10617-L10619` → after: `L10617-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10617-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10617-L10619) · [Before (L10617-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10617-L10619)

```diff
-         ["xCameraOffset", vn.P.CameraOffsetX],
-         ["yCameraOffset", vn.P.CameraOffsetY],
-         ["zCameraOffset", vn.P.CameraOffsetZ]
+         ["xCameraOffset", IT.N.CameraOffsetX],
+         ["yCameraOffset", IT.N.CameraOffsetY],
+         ["zCameraOffset", IT.N.CameraOffsetZ]
```

#### 1109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10622-L10624` → after: `L10622-L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10622-L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10622-L10624) · [Before (L10622-L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10622-L10624)

```diff
-         ["useSunPosition", vn.P.UseSunPosition],
-         ["dithering", vn.P.Dithering],
-         ["infiniteDistance", vn.P.InfiniteDistance]
+         ["useSunPosition", IT.N.UseSunPosition],
+         ["dithering", IT.N.Dithering],
+         ["infiniteDistance", IT.N.InfiniteDistance]
```

#### 1110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10654` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10654) · [Before (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10654)

```diff
-                       return "string" !== typeof mm ? null : null !== (xm = null === (Qm = ey.exec(mm)) || void 0 === Qm || null === (am = Qm.groups) || void 0 === am ? void 0 : am.base64) && void 0 !== xm ? xm : null
+                       return "string" !== typeof DD ? null : null !== (ED = null === (aD = Vy.exec(DD)) || void 0 === aD || null === (cD = aD.groups) || void 0 === cD ? void 0 : cD.base64) && void 0 !== ED ? ED : null
```

#### 1111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10658` → after: `L10658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10658) · [Before (L10658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10658)

```diff
-                 }(am) || (Qm(`Ignoring texture pack skybox ${xm}, whose faces are not all data URLs`, null), !1)
+                 }(cD) || (aD(`Ignoring texture pack skybox ${ED}, whose faces are not all data URLs`, null), !1)
```

#### 1112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10671` → after: `L10671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10671) · [Before (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10671)

```diff
-         this.host = mm, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.UF = !1, this.wait = null !== (xm = mm.wait) && void 0 !== xm ? xm : (mm, xm) => {
+         this.host = DD, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.ZC = !1, this.wait = null !== (ED = DD.wait) && void 0 !== ED ? ED : (DD, ED) => {
```

#### 1113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10674-L10675` → after: `L10674-L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10674-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10674-L10675) · [Before (L10674-L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10674-L10675)

```diff
-           loadImage: null !== (Qm = mm.loadImage) && void 0 !== Qm ? Qm : qK,
-           jW: null !== (am = mm.jW) && void 0 !== am ? am : dK.A,
+           loadImage: null !== (aD = DD.loadImage) && void 0 !== aD ? aD : Ou,
+           JY: null !== (cD = DD.JY) && void 0 !== cD ? cD : Bu.A,
```

#### 1114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10678` → after: `L10678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10678) · [Before (L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10678)

```diff
-               kind: vn.Rc.SkyImagesReady,
+               kind: IT.Wc.SkyImagesReady,
```

#### 1115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10683` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10683) · [Before (L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10683)

```diff
-             mm.warn(`sky image set ${xm} (${Qm}) didn't load: the last sky stays`, am)
+             DD.warn(`sky image set ${ED} (${aD}) didn't load: the last sky stays`, cD)
```

#### 1116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10689` → after: `L10689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10689) · [Before (L10689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10689)

```diff
-         this.wait(sK.d, (() => {
+         this.wait(Ju.c, (() => {
```

#### 1117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10692` → after: `L10692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10692) · [Before (L10692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10692)

```diff
-           this.write(null !== mm && void 0 !== mm ? mm : {})
+           this.write(null !== DD && void 0 !== DD ? DD : {})
```

#### 1118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10705` → after: `L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10705) · [Before (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10705)

```diff
-         this.UF = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.ZC = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10708` → after: `L10708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10708) · [Before (L10708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10708)

```diff
-         if (this.UF) return;
+         if (this.ZC) return;
```

#### 1120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10716-L10717` → after: `L10716-L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10716-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10716-L10717) · [Before (L10716-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10716-L10717)

```diff
-           this.written = xm, this.loader.reset(xm.sets), this.queue = this.queue.filter((mm => mm.kind !== vn.Rc.SkyImagesReady)), this.queue.push({
-             kind: vn.Rc.SkyTable,
+           this.written = ED, this.loader.reset(ED.sets), this.queue = this.queue.filter((DD => DD.kind !== IT.Wc.SkyImagesReady)), this.queue.push({
+             kind: IT.Wc.SkyTable,
```

#### 1121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10724` → after: `L10724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10724) · [Before (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10724)

```diff
-     var Fy = Qm(4772);
+     var ey = aD(4676);
```

#### 1122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10735` → after: `L10735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10735) · [Before (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10735)

```diff
-       return 1e3 / (Vy(mm) ? mm : 60)
+       return 1e3 / (Wy(DD) ? DD : 60)
```

#### 1123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10775` → after: `L10775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10775) · [Before (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10775)

```diff
-       if (Om && Qm > 60 && by(xm, 60)) return null === Xm ? uy.unclear : uy[null !== (gm = Py(Xm, nm)) && void 0 !== gm ? gm : ty(Xm, nm)];
+       if (kD && aD > 60 && by(ED, 60)) return null === mD ? My.unclear : My[null !== (vD = Ay(mD, TD)) && void 0 !== vD ? vD : Py(mD, TD)];
```

#### 1124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10779` → after: `L10779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10779) · [Before (L10779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10779)

```diff
-       const cm = Om ? null : null !== Qm && void 0 !== Qm ? Qm : am;
+       const sD = kD ? null : null !== aD && void 0 !== aD ? aD : cD;
```

#### 1125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10782-L10784` → after: `L10782-L10784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10782-L10784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10782-L10784) · [Before (L10782-L10784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10782-L10784)

```diff
-     var Ay = Qm(1595),
-       Zy = Qm(2491),
-       ky = Qm(1670);
+     var Gy = aD(1665),
+       ty = aD(2551),
+       Ky = aD(1723);
```

#### 1126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10798` → after: `L10798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10798) · [Before (L10798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10798)

```diff
-         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new Zy.g
+         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new ty.h
```

#### 1127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10801` → after: `L10801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10801) · [Before (L10801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10801)

```diff
-         this.supported && (this.worst = Ay.thisPageLoadSampled ? new ky.f(mm, (mm => {
+         this.supported && (this.worst = Gy.thisPageLoadSampled ? new Ky.e(DD, (DD => {
```

#### 1128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10806` → after: `L10806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10806) · [Before (L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10806)

```diff
-           (0, Ay.logClientMeasurement)(ky.c, xm, Qm)
+           (0, Gy.logClientMeasurement)(Ky.d, ED, aD)
```

#### 1129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10854` → after: `L10854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10854) · [Before (L10854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10854)

```diff
-           return Xm < 5e3 ? oy : {
+           return mD < 5e3 ? Hy : {
```

#### 1130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10869` → after: `L10869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10869) · [Before (L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10869)

```diff
-         const mm = "inGame" === Wa.e.get("gameState");
+         const DD = "inGame" === lc.d.get("gameState");
```

#### 1131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10876` → after: `L10876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10876) · [Before (L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10876)

```diff
-             this.totals.count++, this.totals.durationMs += Qm.duration, this.totals.scriptMs += (0, ky.p)(Qm), null === (xm = this.worst) || void 0 === xm || xm.onEntry(Qm), Qm.startTime + Qm.duration > this.blockingFromMs && (this.blockingMs += Qm.blockingDuration, this.addToSpa … [truncated]
+             this.totals.count++, this.totals.durationMs += aD.duration, this.totals.scriptMs += (0, Ky.n)(aD), null === (ED = this.worst) || void 0 === ED || ED.onEntry(aD), aD.startTime + aD.duration > this.blockingFromMs && (this.blockingMs += aD.blockingDuration, this.addToSpa … [truncated]
```

#### 1132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10883` → after: `L10883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10883) · [Before (L10883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10883)

```diff
-     var Ty = Qm(2528);
+     var ry = aD(2589);
```

#### 1133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10898` → after: `L10898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10898) · [Before (L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10898)

```diff
-           }(mm) && !(0, sY.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
+           }(DD) && !(0, Kn.i)(), this.probedVisit && null === this.stopWorker) this.startWorker();
```

#### 1134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10993` → after: `L10993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10993) · [Before (L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10993)

```diff
-         am = Qm.length >= 20 ? Qm : mm;
+         cD = aD.length >= 20 ? aD : DD;
```

#### 1135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11070` → after: `L11070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11070) · [Before (L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11070)

```diff
-     var Ny = Qm(1189);
+     var xy = aD(1254);
```

#### 1136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11094` → after: `L11094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11094) · [Before (L11094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11094)

```diff
-         this.gpuSource = mm, this.longAnimationFrameTracker.start(xm), this.followVisit((0, Ny.s)()), this.stopFollowingVisits = (0, Ny.o)((mm => {
+         this.gpuSource = DD, this.longAnimationFrameTracker.start(ED), this.followVisit((0, xy.v)()), this.stopFollowingVisits = (0, xy.u)((DD => {
```

#### 1137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11149-L11150` → after: `L11149-L11150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11149-L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11149-L11150) · [Before (L11149-L11150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11149-L11150)

```diff
-             gpuPassMs: null !== (am = null === Km || void 0 === Km ? void 0 : Km.passMs) && void 0 !== am ? am : null,
-             gpuSubmitToDoneMs: null !== (Xm = null === Km || void 0 === Km ? void 0 : Km.submitToDoneMs) && void 0 !== Xm ? Xm : null
+             gpuPassMs: null !== (cD = null === ID || void 0 === ID ? void 0 : ID.passMs) && void 0 !== cD ? cD : null,
+             gpuSubmitToDoneMs: null !== (mD = null === ID || void 0 === ID ? void 0 : ID.submitToDoneMs) && void 0 !== mD ? mD : null
```

#### 1138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11170` → after: `L11170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11170) · [Before (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11170)

```diff
-         } = this, nm = null === Qm ? null : Qm + .5 * (null !== am && void 0 !== am ? am : 0);
+         } = this, TD = null === aD ? null : aD + .5 * (null !== cD && void 0 !== cD ? cD : 0);
```

#### 1139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11182` → after: `L11182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11182) · [Before (L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11182)

```diff
-       Ym.k.LK("refreshRateChange", mm)
+       nD.l.Ou("refreshRateChange", DD)
```

#### 1140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11206` → after: `L11206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11206) · [Before (L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11206)

```diff
-         if (this.limiterTelemetry.onFrameStart(mm, -1 !== this.prevRenderTickBeginMs && xm <= 400 ? xm : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
+         if (this.limiterTelemetry.onFrameStart(DD, -1 !== this.prevRenderTickBeginMs && ED <= 400 ? ED : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
```

#### 1141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11222` → after: `L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11222) · [Before (L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11222)

```diff
-         this.isSampling() && this.limiterTelemetry.qP(mm)
+         this.isSampling() && this.limiterTelemetry.wW(DD)
```

#### 1142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11253` → after: `L11253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11253) · [Before (L11253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11253)

```diff
-           }(mm, Om ? 1e3 / Xm : am) >= .9 ? Xm : Qm
+           }(DD, kD ? 1e3 / mD : cD) >= .9 ? mD : aD
```

#### 1143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11263` → after: `L11263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11263) · [Before (L11263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11263)

```diff
-         null !== Qm && this.refreshRateVoteCounts.set(Qm, (null !== (Om = this.refreshRateVoteCounts.get(Qm)) && void 0 !== Om ? Om : 0) + 1);
+         null !== aD && this.refreshRateVoteCounts.set(aD, (null !== (kD = this.refreshRateVoteCounts.get(aD)) && void 0 !== kD ? kD : 0) + 1);
```

#### 1144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11271` → after: `L11271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11271) · [Before (L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11271)

```diff
-         const Ym = this.limiterTelemetry.snapshotAndReset(null !== (mm = this.latchedRefreshHz) && void 0 !== mm ? mm : this.provisionalRefreshHz(), Qm);
+         const nD = this.limiterTelemetry.snapshotAndReset(null !== (DD = this.latchedRefreshHz) && void 0 !== DD ? DD : this.provisionalRefreshHz(), aD);
```

#### 1145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11311` → after: `L11311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11311) · [Before (L11311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11311)

```diff
-       let xm = Fy.c[0],
+       let ED = ey.e[0],
```

#### 1146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11313` → after: `L11313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11313) · [Before (L11313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11313)

```diff
-       for (const am of Fy.c) {
+       for (const cD of ey.e) {
```

#### 1147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11319-L11320` → after: `L11319-L11320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11319-L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11319-L11320) · [Before (L11319-L11320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11319-L11320)

```diff
-     var My = Qm(6434),
-       iy = Qm(6446);
+     var Uy = aD(6435),
+       py = aD(6455);
```

#### 1148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11323-L11324` → after: `L11323-L11324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11323-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11323-L11324) · [Before (L11323-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11323-L11324)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, tY.k)(En.B, (mm => {
-           this.onReply((0, PY.f)(En.B, mm), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, en.j)(LT.M, (DD => {
+           this.onReply((0, Vn.f)(LT.M, DD), performance.now())
```

#### 1149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11328` → after: `L11328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11328) · [Before (L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11328)

```diff
-         null === this.id ? this.id = mm : mm !== this.id && (this.id = mm, this.sentMs = document.hidden ? null : xm, document.hidden || (this.inFlight.push({
+         null === this.id ? this.id = DD : DD !== this.id && (this.id = DD, this.sentMs = document.hidden ? null : ED, document.hidden || (this.inFlight.push({
```

#### 1150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11338` → after: `L11338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11338) · [Before (L11338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11338)

```diff
-         if ("number" === typeof mm && mm > (null !== (Qm = null === (am = this.answered) || void 0 === am ? void 0 : am.id) && void 0 !== Qm ? Qm : 0)) {
+         if ("number" === typeof DD && DD > (null !== (aD = null === (cD = this.answered) || void 0 === cD ? void 0 : cD.id) && void 0 !== aD ? aD : 0)) {
```

#### 1151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11355` → after: `L11355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11355) · [Before (L11355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11355)

```diff
-         mm === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(xm - this.sentMs), (0, yn.l)(this.roundTripMs, xm), this.sentMs = null)
+         DD === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(ED - this.sentMs), (0, ST.m)(this.roundTripMs, ED), this.sentMs = null)
```

#### 1152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11368` → after: `L11368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11368) · [Before (L11368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11368)

```diff
-     var jy = Qm(39639);
+     var Zy = aD(39960);
```

#### 1153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11378` → after: `L11378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11378) · [Before (L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11378)

```diff
-         return this.sampled = mm, this.timed = xm, this.frameUs = Qm, this.primed = !0, !(!gm || Xm > jy.h || Om > jy.h) && (am && nm <= Om * jy.f && (this.windowTimed += Om, this.windowUs += nm), am && Xm > 0)
+         return this.sampled = DD, this.timed = ED, this.frameUs = aD, this.primed = !0, !(!vD || mD > Zy.j || kD > Zy.j) && (cD && TD <= kD * Zy.f && (this.windowTimed += kD, this.windowUs += TD), cD && mD > 0)
```

#### 1154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11431` → after: `L11431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11431) · [Before (L11431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11431)

```diff
-           xm = mm >= 60 ? this.held / mm : null;
+           ED = DD >= 60 ? this.held / DD : null;
```

#### 1155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11440-L11442` → after: `L11440-L11442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11440-L11442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11440-L11442) · [Before (L11440-L11442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11440-L11442)

```diff
-         const am = mm.headerWord(vn.gb.Pacing),
-           Xm = mm.headerWord(vn.gb.PacingLagUs),
-           Om = (am >>> vn.Db.LagsShift) - (this.word >>> vn.Db.LagsShift) & vn.Db.CountMask,
+         const cD = DD.headerWord(IT.lb.Pacing),
+           mD = DD.headerWord(IT.lb.PacingLagUs),
+           kD = (cD >>> IT.Lb.LagsShift) - (this.word >>> IT.Lb.LagsShift) & IT.Lb.CountMask,
```

#### 1156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11451` → after: `L11451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11451) · [Before (L11451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11451)

```diff
-         return 0 !== (this.word & vn.Db.Defaulted)
+         return 0 !== (this.word & IT.Lb.Defaulted)
```

#### 1157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11463` → after: `L11463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11463) · [Before (L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11463)

```diff
-     var Hy = Qm(54658);
+     var cS = aD(55097);
```

#### 1158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11475` → after: `L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11475) · [Before (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11475)

```diff
-           RK: 0,
+           Dy: 0,
```

#### 1159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11480` → after: `L11480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11480) · [Before (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11480)

```diff
-           RK: 0,
+           Dy: 0,
```

#### 1160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11492-L11493` → after: `L11492-L11493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11492-L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11492-L11493) · [Before (L11492-L11493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11492-L11493)

```diff
-           gm = (0, Hy.c)(Qm.RK, am.RK),
-           Ym = (0, Hy.c)(Qm.replaced, am.replaced),
+           vD = (0, cS.e)(aD.Dy, cD.Dy),
+           nD = (0, cS.e)(aD.replaced, cD.replaced),
```

#### 1161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11496-L11497` → after: `L11496-L11497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11496-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11496-L11497) · [Before (L11496-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11496-L11497)

```diff
-           busyness: Math.min(1, (0, Hy.c)(Qm.workerMs, am.workerMs) / Xm),
-           tasksPerMin: nm((0, Hy.c)(Qm.results, am.results)),
+           busyness: Math.min(1, (0, cS.e)(aD.workerMs, cD.workerMs) / mD),
+           tasksPerMin: TD((0, cS.e)(aD.results, cD.results)),
```

#### 1162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11503` → after: `L11503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11503) · [Before (L11503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11503)

```diff
-     var Qe = Qm(44573);
+     var TS = aD(44994);
```

#### 1163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11508` → after: `L11508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11508) · [Before (L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11508)

```diff
-         this.tracker = mm, this.stalled = xm, this.lastBlockingLinkRead = Qm, this.firstDrawn = am, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new Qe.c
+         this.tracker = DD, this.stalled = ED, this.lastBlockingLinkRead = aD, this.firstDrawn = cD, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new TS.d
```

#### 1164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11545` → after: `L11545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11545) · [Before (L11545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11545)

```diff
-           Om = this.firstDrawnMs >= 0 && mm - this.firstDrawnMs <= Zy.b,
+           kD = this.firstDrawnMs >= 0 && DD - this.firstDrawnMs <= ty.d,
```

#### 1165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11548` → after: `L11548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11548) · [Before (L11548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11548)

```diff
-           Ym = Xm ? (0, Zy.o)(am, this.gap.heldRun) : "",
+           nD = mD ? (0, ty.q)(cD, this.gap.heldRun) : "",
```

#### 1166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11550` → after: `L11550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11550) · [Before (L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11550)

```diff
-           Km = Xm ? (0, Zy.w)(mm - this.firstDrawnMs) : "",
+           ID = mD ? (0, ty.t)(DD - this.firstDrawnMs) : "",
```

#### 1167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11555-L11557` → after: `L11555-L11557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11555-L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11555-L11557) · [Before (L11555-L11557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11555-L11557)

```diff
-             xm = null === mm ? Ym : (0, Zy.l)(am, mm, gm),
-             Xm = `${(0,Zy.s)(am)} ${Km} ${xm}${null===cm?"":` ${cm}`}`;
-           this.stalled(am, Qm.blockingSinceMark(), `${nm} ${Xm}`, ym, mm)
+             ED = null === DD ? nD : (0, ty.j)(cD, DD, vD),
+             mD = `${(0,ty.r)(cD)} ${ID} ${ED}${null===sD?"":` ${sD}`}`;
+           this.stalled(cD, aD.blockingSinceMark(), `${TD} ${mD}`, uD, DD)
```

#### 1168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11564-L11568` → after: `L11564-L11568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11564-L11568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11564-L11568) · [Before (L11564-L11568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11564-L11568)

```diff
-     var Xe = Qm(54662),
-       Oe = Qm(896),
-       ne = Qm(1977),
-       ge = Qm(44754),
-       Ye = Qm(44528);
+     var nS = aD(55102),
+       sS = aD(875),
+       IS = aD(2048),
+       uS = aD(45180),
+       yS = aD(44946);
```

#### 1169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11575` → after: `L11575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11575) · [Before (L11575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11575)

```diff
-         this.ms += mm, this.frames++, mm > Oe.gb && this.long++, mm >= Oe.ib && this.stalls++
+         this.ms += DD, this.frames++, DD > sS.ib && this.long++, DD >= sS.lb && this.stalls++
```

#### 1170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11581` → after: `L11581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11581) · [Before (L11581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11581)

```diff
-         this.isLongEnough && xm((0, Oe.Bc)(mm, {
+         this.isLongEnough && ED((0, sS.Oc)(DD, {
```

#### 1171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11656` → after: `L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11656) · [Before (L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11656)

```diff
-         xm && this.firstStartMs < 0 && (this.firstStartMs = mm), xm && this.lastStartMs >= 0 && this.count(this.lastStartMs, mm), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = xm ? mm : -1
+         ED && this.firstStartMs < 0 && (this.firstStartMs = DD), ED && this.lastStartMs >= 0 && this.count(this.lastStartMs, DD), this.hits.drawn(), this.kills.drawn(), this.lastStartMs = ED ? DD : -1
```

#### 1172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11706` → after: `L11706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11706) · [Before (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11706)

```diff
-             am ??= (0, ne.b)(), Qm[xm](mm.frameNowMs())
+             cD ??= (0, IS.c)(), aD[ED](DD.frameNowMs())
```

#### 1173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11708` → after: `L11708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11708) · [Before (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11708)

```diff
-           nm = (0, Im.m)((() => {
+           TD = (0, XD.k)((() => {
```

#### 1174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11711` → after: `L11711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11711) · [Before (L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11711)

```diff
-           gm = (0, tY.k)(vn.Wc.PlayerKilled, (mm => {
+           vD = (0, en.j)(IT.bd.PlayerKilled, (DD => {
```

#### 1175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11713` → after: `L11713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11713) · [Before (L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11713)

```diff
-             (0, PY.b)(xm) && (0, ge.e)(xm.killerEId) && Om("killed")
+             (0, Vn.d)(ED) && (0, uS.e)(ED.killerEId) && kD("killed")
```

#### 1176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11715` → after: `L11715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11715) · [Before (L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11715)

```diff
-           Ym = (0, tY.k)(vn.Wc.CustomKillfeed, (mm => {
+           nD = (0, en.j)(IT.bd.CustomKillfeed, (DD => {
```

#### 1177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11717` → after: `L11717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11717) · [Before (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11717)

```diff
-             if ((0, PY.b)(xm) && (0, PY.b)(xm.victim) && (0, PY.b)(xm.killer)) {
+             if ((0, Vn.d)(ED) && (0, Vn.d)(ED.victim) && (0, Vn.d)(ED.killer)) {
```

#### 1178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11725` → after: `L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11725) · [Before (L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11725)

```diff
-           cm = Ye.d.events.localPlayerAliveSet.watch((xm => {
+           sD = yS.e.events.localPlayerAliveSet.watch((ED => {
```

#### 1179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11730` → after: `L11730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11730) · [Before (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11730)

```diff
-               null !== Xm && (0, Lg.W)({
+               null !== mD && (0, Uv.X)({
```

#### 1180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11743` → after: `L11743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11743) · [Before (L11743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11743)

```diff
-             Qm.drawn(Om, mm.inGame() && !(0, Im.e)()), Qm.hasFight && null !== am && null === Xm && xm.begun < 8 && (Xm = am, xm.begun++, (0, Lg.W)({
+             aD.drawn(kD, DD.inGame() && !(0, XD.b)()), aD.hasFight && null !== cD && null === mD && ED.begun < 8 && (mD = cD, ED.begun++, (0, Uv.X)({
```

#### 1181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11770` → after: `L11770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11770) · [Before (L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11770)

```diff
-           for (; this.steps.length > 0 && (mm.timeRemaining() >= 4 || !Qm && xm) && (this.runStep(), Qm = !0, (0, OX.c)()););
+           for (; this.steps.length > 0 && (DD.timeRemaining() >= 4 || !aD && ED) && (this.runStep(), aD = !0, (0, mm.b)()););
```

#### 1182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11800` → after: `L11800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11800) · [Before (L11800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11800)

```diff
-             Qm = (0, OX.d)((xm => {
+             aD = (0, mm.f)((ED => {
```

#### 1183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11813-L11816` → after: `L11813-L11816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11813-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11813-L11816) · [Before (L11813-L11816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11813-L11816)

```diff
-     var ue = Qm(43),
-       Pe = Qm(2282),
-       te = Qm(13611),
-       Je = Qm(42728);
+     var MS = aD(61),
+       AS = aD(2345),
+       PS = aD(13739),
+       NS = aD(43089);
```

#### 1184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11821-L11822` → after: `L11821-L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11821-L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11821-L11822) · [Before (L11821-L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11821-L11822)

```diff
-     var Ze = Qm(1361),
-       ke = Qm(44548);
+     var tS = aD(1415),
+       KS = aD(44964);
```

#### 1185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11825` → after: `L11825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11825) · [Before (L11825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11825)

```diff
-       let xm = (0, ke.B)(),
+       let ED = (0, KS.x)(),
```

#### 1186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11827-L11828` → after: `L11827-L11828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11827-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11827-L11828) · [Before (L11827-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11827-L11828)

```diff
-       const am = (0, ke.L)(((am, Xm) => {
-         xm = am, xm ? mm.opened("open_lock") : ((0, ke.l)() && document.hasFocus() && mm.pressed(Xm), null !== Qm && (mm.opened(Qm), Qm = null))
+       const cD = (0, KS.D)(((cD, mD) => {
+         ED = cD, ED ? DD.opened("open_lock") : ((0, KS.i)() && document.hasFocus() && DD.pressed(mD), null !== aD && (DD.opened(aD), aD = null))
```

#### 1187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11830-L11831` → after: `L11830-L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11830-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11830-L11831) · [Before (L11830-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11830-L11831)

```diff
-       let Xm = Wa.e.get("menuStack");
-       const Om = Ym.k.subscribe("appManagerUpdated|menuStack", (am => {
+       let mD = lc.d.get("menuStack");
+       const kD = nD.l.subscribe("appManagerUpdated|menuStack", (cD => {
```
