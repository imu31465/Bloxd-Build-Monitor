# Changed — Bundle Modifications Report (Part 025 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `25 / 134` (**430** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (3997 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1678. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12938-L12939` → after: `L12839-L12840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12839-L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12839-L12840) · [Before (L12938-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L12938-L12939)

```diff
-         if (ee && "recording" === this.cameraMode) return this.cameraMode = "freecam", void Oe.i.cU("replayViewer|uiRefresh");
-         ee || "freecam" !== this.cameraMode || (this.cameraMode = "recording", this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), Oe.i.cU("replayViewer|uiRefresh"))
+         if (rr && "recording" === this.cameraMode) return this.cameraMode = "freecam", void er.l.qN("replayViewer|uiRefresh");
+         rr || "freecam" !== this.cameraMode || (this.cameraMode = "recording", this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), er.l.qN("replayViewer|uiRefresh"))
```

#### 1679. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12953` → after: `L12854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12854) · [Before (L12953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L12953)

```diff
-         }, this.seekToTick(ee - 1), Be = Qd(md(this.Ik)));
+         }, this.seekToTick(rr - 1), pr = bB(BB(this.My)));
```

#### 1680. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12973-L12974` → after: `L12874-L12875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12874-L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12874-L12875) · [Before (L12973-L12974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L12973-L12974)

```diff
-                 entities: Ue ? Fe.entities : yi(Fe.entities, Ne.entities, tk.l),
-                 items: Ue ? Fe.items : yi(Fe.items, Ne.items, tk.o),
+                 entities: Rr ? kr.entities : oq(kr.entities, Cr.entities, Lq.o),
+                 items: Rr ? kr.items : oq(kr.items, Cr.items, Lq.r),
```

#### 1681. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12976-L12977` → after: `L12877-L12878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12877-L12878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12877-L12878) · [Before (L12976-L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L12976-L12977)

```diff
-                 uiElements: Ue ? Fe.uiElements : Vi(Fe.uiElements, Ne.uiElements, tk.x),
-                 environment: Ue ? Fe.environment : Vi(Fe.environment, Ne.environment, tk.s),
+                 uiElements: Rr ? kr.uiElements : Pq(kr.uiElements, Cr.uiElements, Lq.D),
+                 environment: Rr ? kr.environment : Pq(kr.environment, Cr.environment, Lq.z),
```

#### 1682. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12981` → after: `L12882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12882) · [Before (L12981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L12981)

```diff
-             if (Ue) Fe.hotbar && (Ke.hotbar = Fe.hotbar), Fe.playerHud && (Ke.playerHud = Fe.playerHud), Ke.effects = (0, Xi.k)(Fe.effects, Me);
+             if (Rr) kr.hotbar && (Nr.hotbar = kr.hotbar), kr.playerHud && (Nr.playerHud = kr.playerHud), Nr.effects = (0, Tq.q)(kr.effects, Lr);
```

#### 1683. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12988-L12989` → after: `L12889-L12890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12889-L12890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12889-L12890) · [Before (L12988-L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L12988-L12989)

```diff
-                 const ee = Vi(Fe.playerHud, Ne.playerHud, tk.p);
-                 (0, Qe.Ac)(ee) || (Ke.playerHud = ee)
+                 const rr = Pq(kr.playerHud, Cr.playerHud, Lq.v);
+                 (0, br.Sc)(rr) || (Nr.playerHud = rr)
```

#### 1684. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12991-L12993` → after: `L12892-L12894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12892-L12894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12892-L12894) · [Before (L12991-L12993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L12991-L12993)

```diff
-               const ee = (0, Xi.k)(Fe.effects, Me),
-                 Pe = (0, Xi.k)(Ne.effects, Me);
-               (0, Xi.h)(ee, Pe) || (Ke.effects = ee)
+               const rr = (0, Tq.q)(kr.effects, Lr),
+                 tr = (0, Tq.q)(Cr.effects, Lr);
+               (0, Tq.k)(rr, tr) || (Nr.effects = rr)
```

#### 1685. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13019` → after: `L12920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12920) · [Before (L13019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13019)

```diff
-         this.client.gameRecorder.stopCapture(), this.recording && this.cleanupScene(), this.stopPlayback(), this.fileHandle = null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.fileHandle) && void 0 !== Pe ? Pe : null, this.fileName = null !== (Be = null !== (fe = null === … [truncated]
+         this.client.gameRecorder.stopCapture(), this.recording && this.cleanupScene(), this.stopPlayback(), this.fileHandle = null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.fileHandle) && void 0 !== tr ? tr : null, this.fileName = null !== (pr = null !== (sr = null === … [truncated]
```

#### 1686. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13022` → after: `L12923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12923) · [Before (L13022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13022)

```diff
-         Fe && (Fe.style.display = "block"), this.recording = ee, (0, Vg.q)({
+         kr && (kr.style.display = "block"), this.recording = rr, (0, oS.o)({
```

#### 1687. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13034-L13035` → after: `L12935-L12936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12935-L12936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12935-L12936) · [Before (L13034-L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13034-L13035)

```diff
-         }, Kd(this.client, this.Ik), kd(this.Ik, this.recording), Oe.i.cU("replayViewer|replayLoaded"), this.recording.ticks.length > 0 && (this.applyTickAtIndex(0, "seek"), this.currentTickIndex = 1), this.isPlaying = !1, ge = this.Ik, Ue = ee.meta.gameNameWithVariation, Ke = () … [truncated]
-           Ke() || "Le" === ee.status || ("failed" !== ee.status ? ge.Wy(!1) : Oe.i.cU(mK.d, ee.messageKey))
+         }, NB(this.client, this.My), yB(this.My, this.recording), er.l.qN("replayViewer|replayLoaded"), this.recording.ticks.length > 0 && (this.applyTickAtIndex(0, "seek"), this.currentTickIndex = 1), this.isPlaying = !1, Sr = this.My, Rr = rr.meta.gameNameWithVariation, Nr = () … [truncated]
+           Nr() || "Dr" === rr.status || ("failed" !== rr.status ? Sr.MJ(!1) : er.l.qN(vN.d, rr.messageKey))
```

#### 1688. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13037-L13038` → after: `L12938-L12939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12938-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12938-L12939) · [Before (L13037-L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13037-L13038)

```diff
-           console.error("Shader pack check failed for a replay", ee), Ke() || Oe.i.cU(mK.d, "shaderPack:failedToCompile")
-         }))), Oe.i.cU("replayViewer|uiRefresh")
+           console.error("Shader pack check failed for a replay", rr), Nr() || er.l.qN(vN.d, "shaderPack:failedToCompile")
+         }))), er.l.qN("replayViewer|uiRefresh")
```

#### 1689. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13047` → after: `L12948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12948) · [Before (L13047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13047)

```diff
-         this.isPlaying = !0, Oe.i.cU("replayViewer|uiRefresh")
+         this.isPlaying = !0, er.l.qN("replayViewer|uiRefresh")
```

#### 1690. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13050` → after: `L12951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12951) · [Before (L13050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13050)

```diff
-         this.isPlaying = !1, this.tickAccumulator = 0, Oe.i.cU("replayViewer|uiRefresh")
+         this.isPlaying = !1, this.tickAccumulator = 0, er.l.qN("replayViewer|uiRefresh")
```

#### 1691. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13053` → after: `L12954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12954) · [Before (L13053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13053)

```diff
-         this.playbackSpeed = (0, Fm.i)(this.playbackSpeed, ee), Oe.i.cU("replayViewer|uiRefresh")
+         this.playbackSpeed = (0, Ca.f)(this.playbackSpeed, rr), er.l.qN("replayViewer|uiRefresh")
```

#### 1692. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13057` → after: `L12958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12958) · [Before (L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13057)

```diff
-         const Me = Math.round(ee * this.recording.meta.qO);
+         const Lr = Math.round(rr * this.recording.meta.LZ);
```

#### 1693. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13068` → after: `L12969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12969) · [Before (L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13068)

```diff
-         if (this.tickAccumulator = 0, Ne === Qe) return this.currentTickIndex = Ne + 1, void Oe.i.cU("replayViewer|uiRefresh");
+         if (this.tickAccumulator = 0, Cr === br) return this.currentTickIndex = Cr + 1, void er.l.qN("replayViewer|uiRefresh");
```

#### 1694. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13075` → after: `L12976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12976) · [Before (L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13075)

```diff
-         Oe.i.cU("replayViewer|uiRefresh")
+         er.l.qN("replayViewer|uiRefresh")
```

#### 1695. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13078-L13079` → after: `L12979-L12980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12979-L12980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12979-L12980) · [Before (L13078-L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13078-L13079)

```diff
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Um.e)();
-         (0, RU.e)() || (0, Um.b)(this.hasUnsavedChanges, ee)
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ka.c)();
+         (0, xR.d)() || (0, ka.b)(this.hasUnsavedChanges, rr)
```

#### 1696. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13083-L13084` → after: `L12984-L12985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12984-L12985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12984-L12985) · [Before (L13083-L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13083-L13084)

```diff
-           ee.Wy(!0), bK.failForPage(Me)
-         }(this.Ik, ee)
+           rr.MJ(!0), HN.failForPage(Lr)
+         }(this.My, rr)
```

#### 1697. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13087` → after: `L12988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12988) · [Before (L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13087)

```diff
-         if (!(0, RU.e)()) switch (ee) {
+         if (!(0, xR.d)()) switch (rr) {
```

#### 1698. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13093` → after: `L12994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L12994) · [Before (L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13093)

```diff
-             Oe.i.cU("replayViewer|uiActionRequested", ee);
+             er.l.qN("replayViewer|uiActionRequested", rr);
```

#### 1699. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13122` → after: `L13023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13023) · [Before (L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13122)

```diff
-               await (0, Km.e)(km)
+               await (0, Sa.d)(Ra)
```

#### 1700. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13129` → after: `L13030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13030) · [Before (L13129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13129)

```diff
-         }), this.Ik.nK.nfe.clear(), this.Ik.nK.Afe.clear(), this.Ik.nK.afe.length = 0, this.Ik.nK.ofe.clear(), this.Ik.nK.wfe.clear(), this.Ik.nK.Jfe.length = 0
+         }), this.My.hN.msr.clear(), this.My.hN.Gsr.clear(), this.My.hN.Qsr.length = 0, this.My.hN.Vsr.clear(), this.My.hN.zsr.clear(), this.My.hN.rKr.length = 0
```

#### 1701. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13144` → after: `L13045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13045) · [Before (L13144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13144)

```diff
-         (0, rd.h)(this.Ik, null !== (ee = null === (Me = this.recording) || void 0 === Me ? void 0 : Me.meta.localPlayerEntityId) && void 0 !== ee ? ee : null),
+         (0, xB.i)(this.My, null !== (rr = null === (Lr = this.recording) || void 0 === Lr ? void 0 : Lr.meta.localPlayerEntityId) && void 0 !== rr ? rr : null),
```

#### 1702. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13150` → after: `L13051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13051) · [Before (L13150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13150)

```diff
-         }(this.Ik, Object.keys(this.lastFullData.items)), this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
+         }(this.My, Object.keys(this.lastFullData.items)), this.recording = null, this.fileHandle = null, this.fileName = null, this.hasUnsavedChanges = !1, this.suggestSaveAs = !1, this.cameraMode = "recording", this.lastFullData = {
```

#### 1703. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13165-L13166` → after: `L13066-L13067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13066-L13067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13066-L13067) · [Before (L13165-L13166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13165-L13166)

```diff
-         for (this.tickAccumulator += this.playbackSpeed; this.tickAccumulator >= 1 && this.currentTickIndex < Me;) this.tickAccumulator -= 1, this.applyTickAtIndex(this.currentTickIndex, "playback"), this.currentTickIndex++, Oe.i.cU("replayViewer|uiRefresh");
-         this.currentTickIndex >= Me && (this.isPlaying = !1, Oe.i.cU("replayViewer|uiRefresh"))
+         for (this.tickAccumulator += this.playbackSpeed; this.tickAccumulator >= 1 && this.currentTickIndex < Lr;) this.tickAccumulator -= 1, this.applyTickAtIndex(this.currentTickIndex, "playback"), this.currentTickIndex++, er.l.qN("replayViewer|uiRefresh");
+         this.currentTickIndex >= Lr && (this.isPlaying = !1, er.l.qN("replayViewer|uiRefresh"))
```

#### 1704. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13170-L13171` → after: `L13071-L13072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13071-L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13071-L13072) · [Before (L13170-L13171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13170-L13171)

```diff
-         Kd(this.client, this.Ik), kd(this.Ik, this.recording);
-         for (let Pe = 0; Pe <= ee; Pe++) Wd(this.Ik, this.recording.ticks[Pe].structuralEvents);
+         NB(this.client, this.My), yB(this.My, this.recording);
+         for (let tr = 0; tr <= rr; tr++) PB(this.My, this.recording.ticks[tr].structuralEvents);
```

#### 1705. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13177-L13178` → after: `L13078-L13079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13078-L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13078-L13079) · [Before (L13177-L13178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13177-L13178)

```diff
-         for (let Be = Me; Be > ee; Be--) Yd(this.Ik, this.recording.ticks[Be].structuralEvents);
-         Kd(this.client, this.Ik),
+         for (let pr = Lr; pr > rr; pr--) oB(this.My, this.recording.ticks[pr].structuralEvents);
+         NB(this.client, this.My),
```

#### 1706. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13180-L13181` → after: `L13081-L13082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13081-L13082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13081-L13082) · [Before (L13180-L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13180-L13181)

```diff
-             for (const Me of Object.keys(ee.nK.Jm.hash)) {
-               const Pe = ee.nK.Jm.hash[Number(Me)];
+             for (const Lr of Object.keys(rr.hN.oa.hash)) {
+               const tr = rr.hN.oa.hash[Number(Lr)];
```

#### 1707. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13189` → after: `L13090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13090) · [Before (L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13189)

```diff
-                 ee.bloxd.blockAdded(Be, fe, Ee, ee.bloxd.bI(Be, fe, Ee))
+                 rr.bloxd.blockAdded(pr, sr, Kr, rr.bloxd.Xx(pr, sr, Kr))
```

#### 1708. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13192` → after: `L13093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13093) · [Before (L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13192)

```diff
-           }(this.Ik);
+           }(this.My);
```

#### 1709. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13198` → after: `L13099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13099) · [Before (L13198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13198)

```diff
-         Dd(ee.uiElements), Id(ee.environment), od(this.client, this.Ik, {}, ee.entities), td(this.Ik, {}, ee.items), ee.hotbar && ai(this.Ik, ee.hotbar), ee.playerHud && Ji(ee.playerHud), (0, Xi.d)(this.client, ee.effects, this.lastFullData.effects, null !== (Pe = null === (Be =  … [truncated]
+         gB(rr.uiElements), jB(rr.environment), HB(this.client, this.My, {}, rr.entities), VB(this.My, {}, rr.items), rr.hotbar && Fq(this.My, rr.hotbar), rr.playerHud && Dq(rr.playerHud), (0, Tq.f)(this.client, rr.effects, this.lastFullData.effects, null !== (tr = null === (pr =  … [truncated]
```

#### 1710. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13202` → after: `L13103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13103) · [Before (L13202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13202)

```diff
-         const Be = null !== (Me = null === (Pe = this.recording) || void 0 === Pe ? void 0 : Pe.meta.localPlayerEntityId) && void 0 !== Me ? Me : null;
+         const pr = null !== (Lr = null === (tr = this.recording) || void 0 === tr ? void 0 : tr.meta.localPlayerEntityId) && void 0 !== Lr ? Lr : null;
```

#### 1711. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13205` → after: `L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13106) · [Before (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13205)

```diff
-         fe && this.Ik.KJ.setPosition(this.Ik.rW, fe.position)
+         sr && this.My.vY.setPosition(this.My.EX, sr.position)
```

#### 1712. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13235` → after: `L13136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13136) · [Before (L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13235)

```diff
-               IK: 0,
+               ON: 0,
```

#### 1713. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13238` → after: `L13139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13139) · [Before (L13238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13238)

```diff
-               easing: Sd.k
+               easing: wB.n
```

#### 1714. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13240` → after: `L13141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13141) · [Before (L13240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13240)

```diff
-               IK: 1,
+               ON: 1,
```

#### 1715. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13243` → after: `L13144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13144) · [Before (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13243)

```diff
-               easing: Sd.k
+               easing: wB.n
```

#### 1716. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13254` → after: `L13155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13155) · [Before (L13254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13254)

```diff
-         const Be = null !== (Me = null === (Pe = this.recording) || void 0 === Pe ? void 0 : Pe.meta.localPlayerEntityId) && void 0 !== Me ? Me : null;
+         const pr = null !== (Lr = null === (tr = this.recording) || void 0 === tr ? void 0 : tr.meta.localPlayerEntityId) && void 0 !== Lr ? Lr : null;
```

#### 1717. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13257-L13258` → after: `L13158-L13159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13158-L13159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13158-L13159) · [Before (L13257-L13258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13257-L13258)

```diff
-           const fe = null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.recordedLocalPlayerEId) && void 0 !== Be ? Be : null;
-           null !== Pe && void 0 !== Pe && Pe.applyRecordedViewState && fe ? (0, rd.d)(ee, fe, Me) : (0, rd.h)(ee, fe);
+           const sr = null !== (pr = null === tr || void 0 === tr ? void 0 : tr.recordedLocalPlayerEId) && void 0 !== pr ? pr : null;
+           null !== tr && void 0 !== tr && tr.applyRecordedViewState && sr ? (0, xB.e)(rr, sr, Lr) : (0, xB.i)(rr, sr);
```

#### 1718. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13263-L13267` → after: `L13164-L13168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13164-L13168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13164-L13168) · [Before (L13263-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13263-L13267)

```diff
-             eK: Qe,
-             dfe: Fe
-           } = (0, qf.e)([Ne[0], Ne[1], Ne[2]]);
-           lg.e.applyReplayView(ee, [Ee[0], Ee[1], Ee[2]], Qe, Fe)
-         }(this.Ik, ee, {
+             vN: br,
+             Tsr: kr
+           } = (0, Gs.c)([Cr[0], Cr[1], Cr[2]]);
+           WS.d.applyReplayView(rr, [Kr[0], Kr[1], Kr[2]], br, kr)
+         }(this.My, rr, {
```

#### 1719. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13270` → after: `L13171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13171) · [Before (L13270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13270)

```diff
-         }) : "freecam" !== this.cameraMode && "keyframe" !== this.cameraMode || (0, rd.h)(this.Ik, Be)
+         }) : "freecam" !== this.cameraMode && "keyframe" !== this.cameraMode || (0, xB.i)(this.My, pr)
```

#### 1720. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13276` → after: `L13177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13177) · [Before (L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13276)

```diff
-         }, this.hasUnsavedChanges = !0, "keyframe" === this.cameraMode && this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), Oe.i.cU("replayViewer|uiRefresh"))
+         }, this.hasUnsavedChanges = !0, "keyframe" === this.cameraMode && this.resolveAndApplyCamera(this.getLastAppliedTickIndex()), er.l.qN("replayViewer|uiRefresh"))
```

#### 1721. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13285` → after: `L13186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13186) · [Before (L13285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13285)

```diff
-         return Math.min(ee, Me + this.tickAccumulator + this.Ik.nPe * this.playbackSpeed)
+         return Math.min(rr, Lr + this.tickAccumulator + this.My.dtr * this.playbackSpeed)
```

#### 1722. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13310-L13313` → after: `L13211-L13214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13211-L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13211-L13214) · [Before (L13310-L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13310-L13313)

```diff
-               uiElements: Vi(Be.uiElements, ee.uiElements, tk.x),
-               environment: Vi(Be.environment, ee.environment, tk.s),
-               entities: yi(Be.entities, ee.entities, tk.l),
-               items: yi(Be.items, ee.items, tk.o),
+               uiElements: Pq(pr.uiElements, rr.uiElements, Lq.D),
+               environment: Pq(pr.environment, rr.environment, Lq.z),
+               entities: oq(pr.entities, rr.entities, Lq.o),
+               items: oq(pr.items, rr.items, Lq.r),
```

#### 1723. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13316` → after: `L13217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13217) · [Before (L13316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13316)

```diff
-               playerHud: Be.playerHud ? Vi(Be.playerHud, ee.playerHud, tk.p) : void 0,
+               playerHud: pr.playerHud ? Pq(pr.playerHud, rr.playerHud, Lq.v) : void 0,
```

#### 1724. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13325` → after: `L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13226) · [Before (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13325)

```diff
-         this.lastFullData = fe ? Ti(Be) : xi(this.lastFullData, Be), (0, Qe.Ac)(Ee.uiElements) || Dd(Ee.uiElements), (0, Qe.Ac)(Ee.environment) || Id(Ee.environment), od(this.client, this.Ik, Ne, Ee.entities), td(this.Ik, Fe, Ee.items), ni(Ee.hotbar) && this.lastFullData.hotbar & … [truncated]
+         this.lastFullData = sr ? Xq(pr) : Mq(this.lastFullData, pr), (0, br.Sc)(Kr.uiElements) || gB(Kr.uiElements), (0, br.Sc)(Kr.environment) || jB(Kr.environment), HB(this.client, this.My, Cr, Kr.entities), VB(this.My, kr, Kr.items), Eq(Kr.hotbar) && this.lastFullData.hotbar & … [truncated]
```

#### 1725. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13327` → after: `L13228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13228) · [Before (L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13327)

```diff
-         }(this.Ik, Ee.ephemeralEvents), "seek" === Me && this.resolveAndApplyCamera(ee), this.moveLocalPlayer(this.lastFullData)
+         }(this.My, Kr.ephemeralEvents), "seek" === Lr && this.resolveAndApplyCamera(rr), this.moveLocalPlayer(this.lastFullData)
```

#### 1726. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13332` → after: `L13233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13233) · [Before (L13332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13332)

```diff
-         this.VBe = ee, this.onAcknowledged = Me, this.requestSnapshot = Pe, this.onForgotten = Be, this.lastSeq = 0, this.pending = [], this.lastSnapshotRequestAt = Number.NEGATIVE_INFINITY, this.snapshotDue = !1
+         this.ssr = rr, this.onAcknowledged = Lr, this.requestSnapshot = tr, this.onForgotten = pr, this.lastSeq = 0, this.pending = [], this.lastSnapshotRequestAt = Number.NEGATIVE_INFINITY, this.snapshotDue = !1
```

#### 1727. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13341` → after: `L13242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13242) · [Before (L13341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13341)

```diff
-         return ee && !ee(this.VBe()) && console.warn("A predicted inventory action did not apply to the inventory it was predicted on"), this.record(ee)
+         return rr && !rr(this.ssr()) && console.warn("A predicted inventory action did not apply to the inventory it was predicted on"), this.record(rr)
```

#### 1728. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13368` → after: `L13269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13269) · [Before (L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13368)

```diff
-       QPe(ee, Me) {
+       xtr(rr, Lr) {
```

#### 1729. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13370-L13371` → after: `L13271-L13272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13271-L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13271-L13272) · [Before (L13370-L13371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13370-L13371)

```diff
-         const Pe = this.VBe(),
-           Be = null !== Pe.QP;
+         const tr = this.ssr(),
+           pr = null !== tr.Ct;
```

#### 1730. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13378-L13379` → after: `L13279-L13280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13279-L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13279-L13280) · [Before (L13378-L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13378-L13379)

```diff
-             of this.pending) Me(Pe) || console.warn(`Predicted inventory action ${ee} no longer applies after a server snapshot`)
-         })), Be && null === Pe.QP
+             of this.pending) Lr(tr) || console.warn(`Predicted inventory action ${rr} no longer applies after a server snapshot`)
+         })), pr && null === tr.Ct
```

#### 1731. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13382` → after: `L13283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13283) · [Before (L13382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13382)

```diff
-     var mm = Pe(40512);
+     var qa = tr(40237);
```

#### 1732. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13385` → after: `L13286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13286) · [Before (L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13385)

```diff
-         this.nK = ee, this.pickups = []
+         this.hN = rr, this.pickups = []
```

#### 1733. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13391` → after: `L13292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13292) · [Before (L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13391)

```diff
-           drop: null === Me ? Pe : null,
+           drop: null === Lr ? tr : null,
```

#### 1734. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13399-L13400` → after: `L13300-L13301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13300-L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13300-L13301) · [Before (L13399-L13400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13399-L13400)

```diff
-           if ((null === (Ee = Ne.drop) || void 0 === Ee ? void 0 : Ee.dU) !== ee) continue;
-           const Qe = (0, QF.x)(Pe, Ne.drop.mU, Ne.drop.OU),
+           if ((null === (Kr = Cr.drop) || void 0 === Kr ? void 0 : Kr.FR) !== rr) continue;
+           const br = (0, Sk.v)(tr, Cr.drop.iR, Cr.drop.nR),
```

#### 1735. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13402` → after: `L13303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13303) · [Before (L13402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13402)

```diff
-           Ne.serverEId = Fe, Ne.drop = null, null !== Fe && this.nK.hasItem(Fe) && (this.hidden(Fe) ? Ne.hidden = !0 : Be && !fe(Fe) && (this.nK.hide(Fe), Ne.hidden = !0))
+           Cr.serverEId = kr, Cr.drop = null, null !== kr && this.hN.hasItem(kr) && (this.hidden(kr) ? Cr.hidden = !0 : pr && !sr(kr) && (this.hN.hide(kr), Cr.hidden = !0))
```

#### 1736. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13434` → after: `L13335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13335) · [Before (L13434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13434)

```diff
-         this.nK.hasItem(ee) && this.nK.show(ee)
+         this.hN.hasItem(rr) && this.hN.show(rr)
```

#### 1737. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13449` → after: `L13350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13350) · [Before (L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13449)

```diff
-         this.nK = ee, this.unmatched = new Map, this.byServerEId = new Map, this.checks = null, this.suspended = !1, this.inResumeListing = !1, this.offlinePickups = void 0, this.offlinePickups = new Om(ee)
+         this.hN = rr, this.unmatched = new Map, this.byServerEId = new Map, this.checks = null, this.suspended = !1, this.inResumeListing = !1, this.offlinePickups = void 0, this.offlinePickups = new Ba(rr)
```

#### 1738. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13464` → after: `L13365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13365) · [Before (L13464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13464)

```diff
-           const ee = this.nK.pI(Be.serverEId);
+           const rr = this.hN.ZH(pr.serverEId);
```

#### 1739. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13466-L13467` → after: `L13367-L13368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13367-L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13367-L13368) · [Before (L13466-L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13466-L13467)

```diff
-             UU: Be.serverEId,
-             iU: null
+             uR: pr.serverEId,
+             YR: null
```

#### 1740. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13471-L13475` → after: `L13372-L13376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13372-L13376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13372-L13376) · [Before (L13471-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13471-L13475)

```diff
-           UU: ee,
-           iU: {
-             dU: Be.seq,
-             mU: Be.itemId,
-             OU: Be.index
+           uR: rr,
+           YR: {
+             FR: pr.seq,
+             iR: pr.itemId,
+             nR: pr.index
```

#### 1741. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13483` → after: `L13384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13384) · [Before (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13483)

```diff
-         fe && this.remove(fe), this.offlinePickups.note(Me, null !== (Be = null === fe || void 0 === fe ? void 0 : fe.serverEId) && void 0 !== Be ? Be : null, Pe)
+         sr && this.remove(sr), this.offlinePickups.note(Lr, null !== (pr = null === sr || void 0 === sr ? void 0 : sr.serverEId) && void 0 !== pr ? pr : null, tr)
```

#### 1742. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13486` → after: `L13387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13387) · [Before (L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13486)

```diff
-         this.predict(ee, Me, Pe, Be, (0, mm.u)(fe, Ee), (0, mm.r)(Ee))
+         this.predict(rr, Lr, tr, pr, (0, qa.p)(sr, Kr), (0, qa.o)(Kr))
```

#### 1743. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13489` → after: `L13390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13390) · [Before (L13489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13489)

```diff
-         const fe = (0, mm.x)(ee);
+         const sr = (0, qa.q)(rr);
```

#### 1744. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13494` → after: `L13395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13395) · [Before (L13494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13494)

```diff
-         const Qe = null !== (Ne = this.unmatched.get(ee)) && void 0 !== Ne ? Ne : [],
+         const br = null !== (Cr = this.unmatched.get(rr)) && void 0 !== Cr ? Cr : [],
```

#### 1745. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13496` → after: `L13397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13397) · [Before (L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13496)

```diff
-             eId: this.nK.spawn(Me, Pe, Be, fe, Ee),
+             eId: this.hN.spawn(Lr, tr, pr, sr, Kr),
```

#### 1746. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13499` → after: `L13400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13400) · [Before (L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13499)

```diff
-             index: (0, QF.t)(Qe.map((ee => ee.itemId)), Me),
+             index: (0, Sk.s)(br.map((rr => rr.itemId)), Lr),
```

#### 1747. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13519` → after: `L13420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13420) · [Before (L13519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13519)

```diff
-         return null !== (Me = this.all().find((Me => Me.eId === ee))) && void 0 !== Me ? Me : null
+         return null !== (Lr = this.all().find((Lr => Lr.eId === rr))) && void 0 !== Lr ? Lr : null
```

#### 1748. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13522` → after: `L13423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13423) · [Before (L13522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13522)

```diff
-         if (ee === QF.A) return void(this.inResumeListing = !1);
+         if (rr === Sk.z) return void(this.inResumeListing = !1);
```

#### 1749. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13555` → after: `L13456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13456) · [Before (L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13555)

```diff
-         else if (this.nK.hasItem(Me)) return void this.discard(ee);
+         else if (this.hN.hasItem(Lr)) return void this.discard(rr);
```

#### 1750. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13560` → after: `L13461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13461) · [Before (L13560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13560)

```diff
-         return Me ? null === this.nK.pI(Me.eId) ? (this.byServerEId.delete(ee), this.discard(Me), null) : (Me.serverItemArrived = !0, Me.serverMovedAt = Date.now(), this.checks ??= setInterval((() => {
+         return Lr ? null === this.hN.ZH(Lr.eId) ? (this.byServerEId.delete(rr), this.discard(Lr), null) : (Lr.serverItemArrived = !0, Lr.serverMovedAt = Date.now(), this.checks ??= setInterval((() => {
```

#### 1751. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13590-L13591` → after: `L13491-L13492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13491-L13492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13491-L13492) · [Before (L13590-L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13590-L13591)

```diff
-           const Be = this.nK.pI(Pe.eId),
-             fe = this.nK.pI(Pe.serverEId),
+           const pr = this.hN.ZH(tr.eId),
+             sr = this.hN.ZH(tr.serverEId),
```

#### 1752. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13598` → after: `L13499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13499) · [Before (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13598)

```diff
-         this.byServerEId.delete(ee.serverEId), clearTimeout(ee.timeout), null !== this.nK.pI(ee.serverEId) && this.nK.reveal(ee.serverEId, ee.eId), this.nK.remove(ee.eId)
+         this.byServerEId.delete(rr.serverEId), clearTimeout(rr.timeout), null !== this.hN.ZH(rr.serverEId) && this.hN.reveal(rr.serverEId, rr.eId), this.hN.remove(rr.eId)
```

#### 1753. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13615` → after: `L13516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13516) · [Before (L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13615)

```diff
-         clearTimeout(ee.timeout), this.nK.remove(ee.eId)
+         clearTimeout(rr.timeout), this.hN.remove(rr.eId)
```

#### 1754. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13620` → after: `L13521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13521) · [Before (L13620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13620)

```diff
-         this.Ik = ee
+         this.My = rr
```

#### 1755. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13623` → after: `L13524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13524) · [Before (L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13623)

```diff
-         return (0, KF.m)(this.Ik, null, Be, ee, {
+         return (0, qk.m)(this.My, null, pr, rr, {
```

#### 1756. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13626` → after: `L13527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13527) · [Before (L13626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13626)

```diff
-           Yf: !0,
+           rK: !0,
```

#### 1757. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13631` → after: `L13532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13532) · [Before (L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13631)

```diff
-         this.Ik.KJ.deleteEntity(ee)
+         this.My.vY.deleteEntity(rr)
```

#### 1758. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13634` → after: `L13535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13535) · [Before (L13634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13634)

```diff
-         return this.Ik.KJ.hPe(ee, "position") ? this.Ik.KJ.pI(ee) : null
+         return this.My.vY.qpr(rr, "position") ? this.My.vY.ZH(rr) : null
```

#### 1759. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13637` → after: `L13538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13538) · [Before (L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13637)

```diff
-         return this.Ik.KJ.hPe(ee, "itemState")
+         return this.My.vY.qpr(rr, "itemState")
```

#### 1760. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13640` → after: `L13541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13541) · [Before (L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13640)

```diff
-         const Pe = this.pI(Me);
+         const tr = this.ZH(Lr);
```

#### 1761. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13642-L13643` → after: `L13543-L13544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13543-L13544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13543-L13544) · [Before (L13642-L13643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13642-L13643)

```diff
-           this.Ik.KJ.setPosition(ee, Pe);
-           const Me = this.Ik.KJ.getState(ee, "smoothToServerPos"),
+           this.My.vY.setPosition(rr, tr);
+           const Lr = this.My.vY.getState(rr, "smoothToServerPos"),
```

#### 1762. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13646` → after: `L13547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13547) · [Before (L13646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13646)

```diff
-         }(0, KF.I)(this.Ik, ee, (0, KF.r)(this.Ik, Me), !0)
+         }(0, qk.M)(this.My, rr, (0, qk.t)(this.My, Lr), !0)
```

#### 1763. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13649` → after: `L13550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13550) · [Before (L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13649)

```diff
-         this.Ik.KJ.hPe(ee, "hidingMeshManager") || (0, KF.I)(this.Ik, ee, null, !0)
+         this.My.vY.qpr(rr, "hidingMeshManager") || (0, qk.M)(this.My, rr, null, !0)
```

#### 1764. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13652` → after: `L13553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13553) · [Before (L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13652)

```diff
-         this.Ik.KJ.bY(ee, "hidingMeshManager")
+         this.My.vY.rG(rr, "hidingMeshManager")
```

#### 1765. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13655-L13662` → after: `L13556-L13563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13556-L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13556-L13563) · [Before (L13655-L13662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13655-L13662)

```diff
-     var Sm = Pe(41843),
-       rm = Pe(4079),
-       Im = Pe(4086),
-       Dm = Pe(36023),
-       bm = Pe(5421),
-       nm = Pe(2134);
-     (0, VN.w)(LN);
-     const Am = new uF.c((() => Pe.e(255).then((() => Pe(55209))).then((ee => () => new ee.default))));
+     var va = tr(41630),
+       wa = tr(4180),
+       xa = tr(4186),
+       ja = tr(35851),
+       ga = tr(5565),
+       ca = tr(2100);
+     (0, PC.y)(OC);
+     const la = new xk.c((() => tr.e(256).then((() => tr(54836))).then((rr => () => new rr.default))));
```

#### 1766. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13664` → after: `L13565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13565) · [Before (L13664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13664)

```diff
-     const am = new hg.h((ee => Pe(41848)(`./${ee}/${ee}Client`)));
+     const fa = new LR.g((rr => tr(41638)(`./${rr}/${rr}Client`)));
```

#### 1767. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13666` → after: `L13567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13567) · [Before (L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13666)

```diff
-       (0, yN.e)(`${lm}'s client code failed to evaluate`, ee)
+       (0, oC.c)(`${Fa}'s client code failed to evaluate`, rr)
```

#### 1768. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13670` → after: `L13571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13571) · [Before (L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13670)

```diff
-         this.Ik = ee, this.meshCreator = Me, this.entities = {}, this.ironChestPasskeyCache = new cg, this.cameraController = void 0, this.freeCameraController = void 0, this.scriptedCameraController = void 0, this.environmentController = void 0, this.groundArrowPathController =  … [truncated]
+         this.My = rr, this.meshCreator = Lr, this.entities = {}, this.ironChestPasskeyCache = new zS, this.cameraController = void 0, this.freeCameraController = void 0, this.scriptedCameraController = void 0, this.environmentController = void 0, this.groundArrowPathController =  … [truncated]
```

#### 1769. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13673-L13674` → after: `L13574-L13575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13574-L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13574-L13575) · [Before (L13673-L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13673-L13674)

```diff
-               const ee = this.Ik.camera.pI();
-               return (0, Ve.X)(ee)
+               const rr = this.My.camera.ZH();
+               return (0, Jr.jb)(rr)
```

#### 1770. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13680` → after: `L13581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13581) · [Before (L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13680)

```diff
-         }), this.gameRecorder = new Zd(this, this.Ik), this.gameReplayer = new im(this, this.Ik), this.itemDropPrediction = new um(new Zm(ee)), (0, ye.onGameResetOnce)((() => {
+         }), this.gameRecorder = new vB(this, this.My), this.gameReplayer = new Na(this, this.My), this.itemDropPrediction = new ea(new Za(rr)), (0, Wr.onGameResetOnce)((() => {
```

#### 1771. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13682` → after: `L13583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13583) · [Before (L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13682)

```diff
-         })), this.inventoryPrediction = new dm((() => ee.KJ.VBe(ee.rW)), (ee => {
+         })), this.inventoryPrediction = new ya((() => rr.vY.ssr(rr.EX)), (rr => {
```

#### 1772. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13685` → after: `L13586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13586) · [Before (L13685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13685)

```diff
-           (0, ye.sendColyMessage)(QF.bj, null)
+           (0, Wr.sendColyMessage)(Sk.Fj, null)
```

#### 1773. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13695-L13696` → after: `L13596-L13597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13596-L13597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13596-L13597) · [Before (L13695-L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13695-L13696)

```diff
-         (0, MM.k)(), (0, RF.j)();
-         const Me = Promise.all([Am.load(), ZF.i.load()]);
+         (0, LL.k)(), (0, wk.i)();
+         const Lr = Promise.all([la.load(), jk.g.load()]);
```

#### 1774. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13698-L13699` → after: `L13599-L13600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13599-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13599-L13600) · [Before (L13698-L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13698-L13699)

```diff
-         const Pe = (0, aN.g)(),
-           [Be, fe] = (0, tg.e)(),
+         const tr = (0, FC.k)(),
+           [pr, sr] = (0, tR.g)(),
```

#### 1775. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13704` → after: `L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13605) · [Before (L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13704)

```diff
-         (0, eU.k)(null);
+         (0, pR.h)(null);
```

#### 1776. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13707` → after: `L13608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13608) · [Before (L13707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13707)

```diff
-         HN.d.reprobeOldIntelDriver(), (0, rm.noteShaderPackPresetRenderer)((async () => Qe.useWebGpu && await (0, le.hasUsableWebGpuAdapter)())), await (0, RF.s)("shader pack");
+         hC.d.reprobeOldIntelDriver(), (0, wa.noteShaderPackPresetRenderer)((async () => br.useWebGpu && await (0, Dr.hasUsableWebGpuAdapter)())), await (0, wk.u)("shader pack");
```

#### 1777. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13711` → after: `L13612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13612) · [Before (L13711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13711)

```diff
-           Ke = (0, Dm.c)(Ue, ge),
+           Nr = (0, ja.d)(Rr, Sr),
```

#### 1778. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13714` → after: `L13615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13615) · [Before (L13714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13714)

```diff
-         (0, GN.h)(ke);
+         (0, WC.j)(yr);
```

#### 1779. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13718` → after: `L13619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13619) · [Before (L13718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13718)

```diff
-           await (0, RF.s)("renderer");
+           await (0, wk.u)("renderer");
```

#### 1780. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13724` → after: `L13625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13625) · [Before (L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13724)

```diff
-           } = await (0, GN.b)(Be, {
+           } = await (0, WC.d)(pr, {
```

#### 1781. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13731` → after: `L13632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13632) · [Before (L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13731)

```diff
-           if ((0, iQ.o)("webgpuloss")) {
+           if ((0, ab.t)("webgpuloss")) {
```

#### 1782. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13738` → after: `L13639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13639) · [Before (L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13738)

```diff
-             (0, dQ.c)((Me => {
+             (0, eb.e)((Lr => {
```

#### 1783. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13743-L13747` → after: `L13644-L13648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13644-L13648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13644-L13648) · [Before (L13743-L13747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13743-L13747)

```diff
-           const Ee = await Pe() ? uN.x() : null;
-           if (null === Ee || !rF.g.provideWasmModule(Ee)) {
-             (0, VN.i)();
-             const ee = (0, wN.e)();
-             return uM.e.errorWithCode("timeout" === ee || "fetch_failed" === ee ? "Bloxd couldn't finish loading. Check your connection and refresh the page." : "Bloxd couldn't start in this browser. Try another browser, or turn off blockers for this site.", ZM.m.INITIALISE_NOA,  … [truncated]
+           const Kr = await tr() ? xC.A() : null;
+           if (null === Kr || !ck.f.provideWasmModule(Kr)) {
+             (0, PC.h)();
+             const rr = (0, nC.g)();
+             return vL.b.errorWithCode("timeout" === rr || "fetch_failed" === rr ? "Bloxd couldn't finish loading. Check your connection and refresh the page." : "Bloxd couldn't start in this browser. Try another browser, or turn off blockers for this site.", wL.n.INITIALISE_NOA,  … [truncated]
```

#### 1784. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13751-L13752` → after: `L13652-L13653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13652-L13653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13652-L13653) · [Before (L13751-L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13751-L13752)

```diff
-           const me = null !== (ue = null === fe || void 0 === fe ? void 0 : fe.sZ) && void 0 !== ue ? ue : await (0, GN.d)();
-           await (0, RF.s)("engine");
+           const ar = null !== (vr = null === sr || void 0 === sr ? void 0 : sr.mw) && void 0 !== vr ? vr : await (0, WC.e)();
+           await (0, wk.u)("engine");
```

#### 1785. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13755-L13759` → after: `L13656-L13660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13656-L13660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13656-L13660) · [Before (L13755-L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13755-L13759)

```diff
-               ZH: ee,
-               sZ: me,
-               km: null !== (Ze = null === fe || void 0 === fe ? void 0 : fe.km) && void 0 !== Ze ? Ze : null,
-               qO: de.e.clientTicksPerSecond,
-               pT: (0, nF.d)(navigator.userAgent),
+               mV: rr,
+               mw: ar,
+               ja: null !== (wr = null === sr || void 0 === sr ? void 0 : sr.ja) && void 0 !== wr ? wr : null,
+               LZ: Br.i.clientTicksPerSecond,
+               tV: (0, Ek.f)(navigator.userAgent),
```

#### 1786. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13762-L13769` → after: `L13663-L13670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13663-L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13663-L13670) · [Before (L13762-L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13762-L13769)

```diff
-               l_: !1,
-               J_: !1,
-               UK: de.e.UK,
-               kR: de.e.kR,
-               SPe: [0, 5, 0],
-               UR: de.e.UR,
-               gR: de.e.gR,
-               KR: de.e.KR,
+               I6: !1,
+               w6: !1,
+               EN: Br.i.EN,
+               gZ: Br.i.gZ,
+               Ttr: [0, 5, 0],
+               xZ: Br.i.xZ,
+               wZ: Br.i.wZ,
+               jZ: Br.i.jZ,
```

#### 1787. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13771-L13777` → after: `L13672-L13678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13672-L13678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13672-L13678) · [Before (L13771-L13777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13771-L13777)

```diff
-               im: !Qe.disableAmbientOcclusion,
-               Xfe: [.92, .8, .5],
-               lfe: 1,
-               uD: [Ne.horizontal, Ne.vertical],
-               uL: (0, eU.f)(Ne),
-               qL: [SM.b.xz, SM.b.y],
-               U_: !1,
+               ga: !br.disableAmbientOcclusion,
+               LKr: [.92, .8, .5],
+               tKr: 1,
+               iH: [Cr.horizontal, Cr.vertical],
+               pW: (0, pR.e)(Cr),
+               jW: [xL.b.xz, xL.b.y],
+               Q_: !1,
```

#### 1788. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13779-L13781` → after: `L13680-L13682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13680-L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13680-L13682) · [Before (L13779-L13781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13779-L13781)

```diff
-               Lk: de.e.Lk,
-               YC: re,
-               Jk: (0, rM.c)((() => ie), (() => pe.l.bloxd)),
+               bq: Br.i.bq,
+               HA: jr,
+               rq: (0, jL.d)((() => qr), (() => mr.k.bloxd)),
```

#### 1789. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13796` → after: `L13697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13697) · [Before (L13796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13796)

```diff
-                 (0, qN.e)("Bloxd stopped drawing the world. Refresh the page to keep playing.")
+                 (0, mC.d)("Bloxd stopped drawing the world. Refresh the page to keep playing.")
```

#### 1790. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13801` → after: `L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13702) · [Before (L13801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13801)

```diff
-               Gfe: (ee, Me) => {
+               pKr: (rr, Lr) => {
```

#### 1791. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13805-L13806` → after: `L13706-L13707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13706-L13707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13706-L13707) · [Before (L13805-L13806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13805-L13806)

```diff
-               fluidMeshColumn: (0, IM.q)().map((ee => ee & IM.d)),
-               Gd: {
+               fluidMeshColumn: (0, gL.j)().map((rr => rr & gL.b)),
+               dB: {
```

#### 1792. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13812` → after: `L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13713) · [Before (L13812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13812)

```diff
-                   return !0 === (null === ee || void 0 === ee ? void 0 : ee.getClientPredictedOption(ie.rW, "fluidFlow")) ? (0, IM.h)() : null
+                   return !0 === (null === rr || void 0 === rr ? void 0 : rr.getClientPredictedOption(qr.EX, "fluidFlow")) ? (0, gL.f)() : null
```

#### 1793. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13815` → after: `L13716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13716) · [Before (L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13815)

```diff
-               wPe: {
+               Mtr: {
```

#### 1794. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13818` → after: `L13719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13719) · [Before (L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13818)

```diff
-               rd: Fe && null !== fe ? {
+               FB: kr && null !== sr ? {
```

#### 1795. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13824-L13825` → after: `L13725-L13726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13725-L13726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13725-L13726) · [Before (L13824-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13824-L13825)

```diff
-               Oe.i.subscribe("appManagerUpdated|gameState", (Me => {
-                 "landingPage" === Me ? ee.OJ.stopWorkers() : (0, HN.f)(Me) && ee.OJ.restartWorkers()
+               er.l.subscribe("appManagerUpdated|gameState", (Lr => {
+                 "landingPage" === Lr ? rr.FY.stopWorkers() : (0, hC.g)(Lr) && rr.FY.restartWorkers()
```

#### 1796. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13827-L13829` → after: `L13728-L13730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13728-L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13728-L13730) · [Before (L13827-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13827-L13829)

```diff
-             }(ie), (0, aF.j)("js", (0, vF.f)(ie, ZN.c()), (() => {
-               AF.b.freeSounds()
-             })), (0, RF.g)() && (ie.Wy(!0), Re = !0), function(ee) {
+             }(qr), (0, Fk.j)("js", (0, Hk.g)(qr, jC.c()), (() => {
+               Yk.c.freeSounds()
+             })), (0, wk.f)() && (qr.MJ(!0), Zr = !0), function(rr) {
```

#### 1797. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13831` → after: `L13732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13732) · [Before (L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13831)

```diff
-               Me && ((0, pN.l)(), (0, iQ.o)("webgpuloss") && (0, iQ.b)("loseWebGpuDevice", (() => {
+               Lr && ((0, QC.g)(), (0, ab.t)("webgpuloss") && (0, ab.e)("loseWebGpuDevice", (() => {
```

#### 1798. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13838-L13839` → after: `L13739-L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13739-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13739-L13740) · [Before (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13838-L13839)

```diff
-               (0, pN.l)();
-               const Me = new KQ(ee._gl.getExtension("WEBGL_lose_context"), ee.Sm, new gQ),
+               (0, QC.g)();
+               const Lr = new qb(rr._gl.getExtension("WEBGL_lose_context"), rr.Ea, new Nb),
```

#### 1799. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13842` → after: `L13743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13743) · [Before (L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13842)

```diff
-                 (0, cN.h)(), Me.lost(ee.statusMessage || "no status message")
+                 (0, VC.g)(), Lr.lost(rr.statusMessage || "no status message")
```

#### 1800. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13850` → after: `L13751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13751) · [Before (L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13850)

```diff
-             }(ie.SK.engine), null !== fe && void 0 !== fe && fe.gpuDevice && ie.rd) {
+             }(qr.PN.engine), null !== sr && void 0 !== sr && sr.gpuDevice && qr.FB) {
```

#### 1801. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13852` → after: `L13753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13753) · [Before (L13852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13852)

```diff
-             const ee = ie.rd;
+             const rr = qr.FB;
```

#### 1802. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13858` → after: `L13759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13759) · [Before (L13858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13858)

```diff
-           ie.nK.on("Tm", (() => {
+           qr.hN.on("Qa", (() => {
```

#### 1803. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13860` → after: `L13761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13761) · [Before (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13860)

```diff
-               ie.nK.Tm && (0, Wg.h)()
+               qr.hN.Qa && (0, IS.n)()
```

#### 1804. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13862` → after: `L13763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13763) · [Before (L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13862)

```diff
-           })), Cg.e.markGameEngineConstructed()
+           })), dS.d.markGameEngineConstructed()
```

#### 1805. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13864` → after: `L13765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13765) · [Before (L13864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13864)

```diff
-           return (0, VN.i)(), De instanceof Error && De.message.startsWith("WebGL not supported") ? uM.e.errorWithCode("An issue with your browser is preventing the game from loading. It will work after you have fully closed and re-opened your browser.", ZM.m.INITIALISE_WEBGL, {
+           return (0, PC.h)(), cr instanceof Error && cr.message.startsWith("WebGL not supported") ? vL.b.errorWithCode("An issue with your browser is preventing the game from loading. It will work after you have fully closed and re-opened your browser.", wL.n.INITIALISE_WEBGL, {
```

#### 1806. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13867` → after: `L13768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13768) · [Before (L13867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13867)

```diff
-           }) : uM.e.errorWithCode(De.toString(), ZM.m.INITIALISE_NOA, {
+           }) : vL.b.errorWithCode(cr.toString(), wL.n.INITIALISE_NOA, {
```

#### 1807. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13872-L13873` → after: `L13773-L13774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13773-L13774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13773-L13774) · [Before (L13872-L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13872-L13873)

```diff
-         Oe.i.cU("matchmakeAndPlayStepCompleted", {
-           step: ZM.m.INITIALISE_NOA,
+         er.l.qN("matchmakeAndPlayStepCompleted", {
+           step: wL.n.INITIALISE_NOA,
```

#### 1808. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13875-L13878` → after: `L13776-L13779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13776-L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13776-L13779) · [Before (L13875-L13878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13875-L13878)

```diff
-         }), await (0, RF.s)("world gen"), (0, rF.e)(ie), (0, IF.c)(ie), await (0, RF.s)("particles"), (0, Je.v)(ie), await (0, RF.s)("gameplay"), om.setupBloxdForGameplay(ie, ee);
-         pe.l.bloxd, pe.l.Ik = ie, yg.d.initNoa(ie), (0, bm.b)(ie), await (0, RF.s)("registration");
-         const re = (0, We.h)(ie).catch((ee => {
-             console.error(ee.stack), (0, jk.ym)(ee);
+         }), await (0, wk.u)("world gen"), (0, ck.c)(qr), (0, lk.d)(qr), await (0, wk.u)("particles"), (0, ir.u)(qr), await (0, wk.u)("gameplay"), ua.setupBloxdForGameplay(qr, rr);
+         mr.k.bloxd, mr.k.My = qr, OS.c.initNoa(qr), (0, ga.b)(qr), await (0, wk.u)("registration");
+         const jr = (0, Or.j)(qr).catch((rr => {
+             console.error(rr.stack), (0, zy.Xa)(rr);
```

#### 1809. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13880` → after: `L13781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13781) · [Before (L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13880)

```diff
-             return me.e.getId() !== ce.d && (Me += ' - try switching to the "Default 2" texture pack in settings.'), {
+             return ar.c.getId() !== Gr.c && (Lr += ' - try switching to the "Default 2" texture pack in settings.'), {
```

#### 1810. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13897-L13899` → after: `L13798-L13800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13798-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13798-L13800) · [Before (L13897-L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13897-L13899)

```diff
-         return om.initialAssetLoadedProm = Promise.all([re, Ie]), Re && (0, RF.v)((() => {
-           ie.Wy(!1)
-         })), uM.e.value({
+         return ua.initialAssetLoadedProm = Promise.all([jr, gr]), Zr && (0, wk.y)((() => {
+           qr.MJ(!1)
+         })), vL.b.value({
```

#### 1811. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13908` → after: `L13809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13809) · [Before (L13908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13908)

```diff
-         return pe.l.bloxd = fe, ee.bloxd = pe.l.bloxd, Pe.init(fe), OM.c.init(), Oe.i.cU("newBloxdSetup", fe), {
+         return mr.k.bloxd = sr, rr.bloxd = mr.k.bloxd, tr.init(sr), eL.b.init(), er.l.qN("newBloxdSetup", sr), {
```

#### 1812. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13914` → after: `L13815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13815) · [Before (L13914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13914)

```diff
-         if (Be.aborted) return uM.e.errorWithCode("Left the game while it loaded", ZM.m.CONNECT_TO_GAME_SERVER, {
+         if (pr.aborted) return vL.b.errorWithCode("Left the game while it loaded", wL.n.CONNECT_TO_GAME_SERVER, {
```

#### 1813. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13916` → after: `L13817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13817) · [Before (L13916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13916)

```diff
-           Le: !0
+           Dr: !0
```

#### 1814. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13920` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13821) · [Before (L13920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13920)

```diff
-             (0, ck.j)(fe, (0, ck.f)(Be))
+             (0, Vy.l)(sr, (0, Vy.g)(pr))
```

#### 1815. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13926` → after: `L13827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13827) · [Before (L13926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13926)

```diff
-           Qe = am.load(Me.gameNameWithVariation).then((() => null), (ee => null !== ee && void 0 !== ee ? ee : new Error("the game's code did not load")));
+           br = fa.load(Lr.gameNameWithVariation).then((() => null), (rr => null !== rr && void 0 !== rr ? rr : new Error("the game's code did not load")));
```

#### 1816. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13931` → after: `L13832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13832) · [Before (L13931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13931)

```diff
-         const ge = Oe.i.subscribe("leaveGame", (() => {
+         const Sr = er.l.subscribe("leaveGame", (() => {
```

#### 1817. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13937` → after: `L13838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13838) · [Before (L13937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13937)

```diff
-           Oe.i.unsubscribe(ge), Be.removeEventListener("abort", Ee)
+           er.l.unsubscribe(Sr), pr.removeEventListener("abort", Kr)
```

#### 1818. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13942` → after: `L13843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13843) · [Before (L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13942)

```diff
-         Oe.i.cU("onStartAssetLoading");
+         er.l.qN("onStartAssetLoading");
```

#### 1819. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13944` → after: `L13845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13845) · [Before (L13944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13944)

```diff
-         if (!1 === Fe.success) return uM.e.errorWithCode(Fe.failDetails.reason, ZM.m.CONNECT_TO_GAME_SERVER, {
+         if (!1 === kr.success) return vL.b.errorWithCode(kr.failDetails.reason, wL.n.CONNECT_TO_GAME_SERVER, {
```

#### 1820. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13946` → after: `L13847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13847) · [Before (L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13946)

```diff
-           Le: !0 === Fe.failDetails.goesToUpdateWaiting || Ne(),
+           Dr: !0 === kr.failDetails.goesToUpdateWaiting || Cr(),
```

#### 1821. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13952-L13953` → after: `L13853-L13854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13853-L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13853-L13854) · [Before (L13952-L13953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13952-L13953)

```diff
-         Oe.i.cU("matchmakeAndPlayStepCompleted", {
-           step: ZM.m.CONNECT_TO_GAME_SERVER,
+         er.l.qN("matchmakeAndPlayStepCompleted", {
+           step: wL.n.CONNECT_TO_GAME_SERVER,
```

#### 1822. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13961-L13962` → after: `L13862-L13863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13862-L13863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13862-L13863) · [Before (L13961-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13961-L13962)

```diff
-           ke = Me => (Ke.dispose(), Ue.YO(), Ue.leave(), ee.msgHandler === Ue && (ee.msgHandler = null), Me),
-           ie = ee => ke(uM.e.errorWithCode("Left the game while it loaded", ee, {
+           yr = Lr => (Nr.dispose(), Rr.ze(), Rr.leave(), rr.msgHandler === Rr && (rr.msgHandler = null), Lr),
+           qr = rr => yr(vL.b.errorWithCode("Left the game while it loaded", rr, {
```

#### 1823. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13964` → after: `L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13865) · [Before (L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13964)

```diff
-             Le: !0
+             Dr: !0
```

#### 1824. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13966-L13968` → after: `L13867-L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13867-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13867-L13869) · [Before (L13966-L13968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13966-L13968)

```diff
-         if (Ne()) return ie(ZM.m.CONNECT_TO_GAME_SERVER);
-         const [de, Re] = await om.initialAssetLoadedProm, ue = me.e.getGenerationFailure();
-         if (null !== ue) return Ne() ? ie(ZM.m.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES) : ke(uM.e.errorWithCode(ue.message, ZM.m.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES, {
+         if (Cr()) return qr(wL.n.CONNECT_TO_GAME_SERVER);
+         const [Br, Zr] = await ua.initialAssetLoadedProm, vr = ar.c.getGenerationFailure();
+         if (null !== vr) return Cr() ? qr(wL.n.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES) : yr(vL.b.errorWithCode(vr.message, wL.n.TEXTURE_PACK_GENERATE_ROTATED_TEXTURES, {
```

#### 1825. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13972` → after: `L13873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13873) · [Before (L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13972)

```diff
-         if (!1 === de.success) return uM.e.errorWithCode(de.failDetails.reason, ZM.m.REGISTRATION, {
+         if (!1 === Br.success) return vL.b.errorWithCode(Br.failDetails.reason, wL.n.REGISTRATION, {
```

#### 1826. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13975` → after: `L13876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13876) · [Before (L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13975)

```diff
-         if (!1 === Re.success) return uM.e.errorWithCode(Re.failDetails.reason, ZM.m.SETUP_LIFEFORMS, {
+         if (!1 === Zr.success) return vL.b.errorWithCode(Zr.failDetails.reason, wL.n.SETUP_LIFEFORMS, {
```

#### 1827. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13978` → after: `L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13879) · [Before (L13978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13978)

```diff
-         if (Ne()) return ie(ZM.m.REGISTRATION);
+         if (Cr()) return qr(wL.n.REGISTRATION);
```

#### 1828. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13980` → after: `L13881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13881) · [Before (L13980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13980)

```diff
-         if (null !== Ze) return ke(uM.e.errorWithCode(String(Ze), ZM.m.REGISTRATION, {
+         if (null !== wr) return yr(vL.b.errorWithCode(String(wr), wL.n.REGISTRATION, {
```

#### 1829. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13984-L13986` → after: `L13885-L13887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13885-L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13885-L13887) · [Before (L13984-L13986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13984-L13986)

```diff
-         const Se = ee.Ik,
-           re = await bK.applyForGame(Se.rd, Me.gameNameWithVariation, (() => Ne() || Ee()));
-         return iF.d.beforeServerListeners && await iF.d.beforeServerListeners(), Ne() || "Le" === re.status && !Ee() ? ie(ZM.m.SHADER_PACK) : "failed" === re.status ? ke(uM.e.errorWithCode(re.messageKey, ZM.m.SHADER_PACK, {
+         const xr = rr.My,
+           jr = await HN.applyForGame(xr.FB, Lr.gameNameWithVariation, (() => Cr() || Kr()));
+         return ak.c.beforeServerListeners && await ak.c.beforeServerListeners(), Cr() || "Dr" === jr.status && !Kr() ? qr(wL.n.SHADER_PACK) : "failed" === jr.status ? yr(vL.b.errorWithCode(jr.messageKey, wL.n.SHADER_PACK, {
```

#### 1830. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13988` → after: `L13889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13889) · [Before (L13988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13988)

```diff
-         })) : Ee() ? ke(uM.e.ok()) : Ue.mG() ? ke(uM.e.errorWithCode("You have disconnected from the server.", ZM.m.CONNECT_TO_GAME_SERVER, {
+         })) : Kr() ? yr(vL.b.ok()) : Rr.fn() ? yr(vL.b.errorWithCode("You have disconnected from the server.", wL.n.CONNECT_TO_GAME_SERVER, {
```

#### 1831. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13990` → after: `L13891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13891) · [Before (L13990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13990)

```diff
-         })) : (null !== (Qe = Se.rd) && void 0 !== Qe && Qe.isRunning() && (0, Sm.h)(Me.userContext, Me.gameNameWithVariation).catch((ee => {
+         })) : (null !== (br = xr.FB) && void 0 !== br && br.isRunning() && (0, va.h)(Lr.userContext, Lr.gameNameWithVariation).catch((rr => {
```

#### 1832. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13992` → after: `L13893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13893) · [Before (L13992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13992)

```diff
-         })), "ok" === re.status && void 0 !== re.couldntRun && (0, Sm.e)(re.couldntRun), ee.handleServerConnectionInitialised(Pe, Me.userContext, Ue, Ke), uM.e.ok())
+         })), "ok" === jr.status && void 0 !== jr.couldntRun && (0, va.d)(jr.couldntRun), rr.handleServerConnectionInitialised(tr, Lr.userContext, Rr, Nr), vL.b.ok())
```

#### 1833. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13996` → after: `L13897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13897) · [Before (L13996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L13996)

```diff
-         (0, RF.c)();
+         (0, wk.b)();
```

#### 1834. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14005-L14006` → after: `L13906-L13907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13906-L13907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13906-L13907) · [Before (L14005-L14006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14005-L14006)

```diff
-         } = om.setupBloxdForGameplay((0, pe.h)(), ee)));
-         const Ee = (0, pe.h)(),
+         } = ua.setupBloxdForGameplay((0, mr.g)(), rr)));
+         const Kr = (0, mr.g)(),
```

#### 1835. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14008` → after: `L13909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13909) · [Before (L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14008)

```diff
-         return Ne.isError() ? Ne.asError().forward() : (Ee.Wy(!1), fe.gameRecorder.onGameSessionStarted(), (0, DF.l)(Ee), (0, PU.b)(), om.hasPlayedFirstGame = !0, uM.e.ok())
+         return Cr.isError() ? Cr.asError().forward() : (Kr.MJ(!1), sr.gameRecorder.onGameSessionStarted(), (0, fk.g)(Kr), (0, KR.e)(), ua.hasPlayedFirstGame = !0, vL.b.ok())
```

#### 1836. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14011-L14012` → after: `L13912-L13913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13912-L13913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13912-L13913) · [Before (L14011-L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14011-L14012)

```diff
-         pe.l.bloxd.client.closeClientGameSession(), (0, ye.resetUtil)();
-         const Pe = (0, pe.h)(),
+         mr.k.bloxd.client.closeClientGameSession(), (0, Wr.resetUtil)();
+         const tr = (0, mr.g)(),
```

#### 1837. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14018` → after: `L13919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13919) · [Before (L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14018)

```diff
-         return Ee.isError() ? Ee.asError().forward() : (Pe.Wy(!1), fe.gameRecorder.onGameSessionStarted(), uM.e.ok())
+         return Kr.isError() ? Kr.asError().forward() : (tr.MJ(!1), sr.gameRecorder.onGameSessionStarted(), vL.b.ok())
```

#### 1838. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14021-L14022` → after: `L13922-L13923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13922-L13923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13922-L13923) · [Before (L14021-L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14021-L14022)

```diff
-         const fe = new LF(this.Ik, ee, Me, new Gg(this.Ik), AF.b);
-         this.clientApi = fe, this.clientConnection = Be, Be.setupServerListeners(this.Ik, Pe, fe)
+         const sr = new Ak(this.My, rr, Lr, new PS(this.My), Yk.c);
+         this.clientApi = sr, this.clientConnection = pr, pr.setupServerListeners(this.My, tr, sr)
```

#### 1839. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14029-L14032` → after: `L13930-L13933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13930-L13933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13930-L13933) · [Before (L14029-L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14029-L14032)

```diff
-           Ee = (0, Qe.Sb)(Be),
-           Ne = (0, Qe.Mb)(Be),
-           Fe = (0, DM.s)(fe),
-           ge = (0, DM.C)(fe),
+           Kr = (0, br.ic)(pr),
+           Cr = (0, br.dc)(pr),
+           kr = (0, cL.q)(sr),
+           Sr = (0, cL.J)(sr),
```

#### 1840. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14034` → after: `L13935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13935) · [Before (L14034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14034)

```diff
-             localPlayerId: this.Ik.rW
+             localPlayerId: this.My.EX
```

#### 1841. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14040` → after: `L13941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13941) · [Before (L14040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14040)

```diff
-           (0, yN.e)("No client code for the joined game", de)
+           (0, oC.c)("No client code for the joined game", Br)
```

#### 1842. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14042-L14043` → after: `L13943-L13944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13943-L13944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13943-L13944) · [Before (L14042-L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14042-L14043)

```diff
-         const ke = null !== (ee = null === (Me = Ke) || void 0 === Me ? void 0 : Me(ge, Fe, Ne, Ue)) && void 0 !== ee ? ee : {};
-         this.clientGame = ke, this.clientPlugins = (0, sg.e)((0, jg.createDefaultClientPlugins)(ge, Fe, Ne, Ue), ke.plugins), null === (Pe = ke.onCreate) || void 0 === Pe || Pe.call(ke, this.clientApi);
+         const yr = null !== (rr = null === (Lr = Nr) || void 0 === Lr ? void 0 : Lr(Sr, kr, Cr, Rr)) && void 0 !== rr ? rr : {};
+         this.clientGame = yr, this.clientPlugins = (0, rR.c)((0, US.createDefaultClientPlugins)(Sr, kr, Cr, Rr), yr.plugins), null === (tr = yr.onCreate) || void 0 === tr || tr.call(yr, this.clientApi);
```

#### 1843. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14050` → after: `L13951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13951) · [Before (L14050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14050)

```diff
-         const Pe = new SF.d(ee);
+         const tr = new gk.b(rr);
```

#### 1844. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14058` → after: `L13959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13959) · [Before (L14058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14058)

```diff
-               reason: (0, nm.e)(Ee),
+               reason: (0, ca.g)(Kr),
```

#### 1845. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14064` → after: `L13965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13965) · [Before (L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14064)

```diff
-         return await Pe.connectToServer(this.Ik, fe, Me).then((ee => {
+         return await tr.connectToServer(this.My, sr, Lr).then((rr => {
```

#### 1846. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14084` → after: `L13985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R13985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L13985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L13985) · [Before (L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14084)

```diff
-         return !!(0, Vg.c)().websocketUrl || !!this.msgHandler
+         return !!(0, oS.b)().websocketUrl || !!this.msgHandler
```

#### 1847. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14100` → after: `L14001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14001) · [Before (L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14100)

```diff
-         Oe.i.cU("unwantedLeftGame", {
+         er.l.qN("unwantedLeftGame", {
```

#### 1848. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14109` → after: `L14010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14010) · [Before (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14109)

```diff
-         }), this.leaveGame(Ne ? (0, bM.e)(Qe, Fe) : "/")
+         }), this.leaveGame(Cr ? (0, lL.d)(br, kr) : "/")
```

#### 1849. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14114` → after: `L14015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14015) · [Before (L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14114)

```diff
-         (0, sk.f)(), this.gameRecorder.suspendCaptureForLeave(), console.log("Leaving game"), (0, lN.g)(), this.closeClientGameSession(), bK.endGame(), Oe.i.cU("leaveGame", {
+         (0, Uy.f)(), this.gameRecorder.suspendCaptureForLeave(), console.log("Leaving game"), (0, JC.i)(), this.closeClientGameSession(), HN.endGame(), er.l.qN("leaveGame", {
```

#### 1850. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14116` → after: `L14017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14017) · [Before (L14116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14116)

```diff
-         }), null === (ee = this.msgHandler) || void 0 === ee || ee.YO(), null === (Me = this.msgHandler) || void 0 === Me || Me.leave(), this.msgHandler = null, delete this.Ik.OW, (0, ye.resetUtil)(), (0, rF.i)(this.Ik), (0, Vg.q)({
+         }), null === (rr = this.msgHandler) || void 0 === rr || rr.ze(), null === (Lr = this.msgHandler) || void 0 === Lr || Lr.leave(), this.msgHandler = null, delete this.My.BX, (0, Wr.resetUtil)(), (0, ck.j)(this.My), (0, oS.o)({
```

#### 1851. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14118` → after: `L14019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14019) · [Before (L14118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14118)

```diff
-         }), this.Ik.Wy(!0), AF.b.freeSoundsAfterGame(), (0, MU.M)(), this.clientConnection = null, this.clientApi = null, this.leaveGameReloadsPage() && (0, pk.reloadBloxd)(Pe)
+         }), this.My.MJ(!0), Yk.c.freeSoundsAfterGame(), (0, sR.M)(), this.clientConnection = null, this.clientApi = null, this.leaveGameReloadsPage() && (0, Qy.reloadBloxd)(tr)
```

#### 1852. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14121` → after: `L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14022) · [Before (L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14121)

```diff
-         return me.e.isUsingTemporaryTexturePack() || this.isReplayMode()
+         return ar.c.isUsingTemporaryTexturePack() || this.isReplayMode()
```

#### 1853. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14130` → after: `L14031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14031) · [Before (L14130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14130)

```diff
-         this.clientGame = null, this.clientPlugins = null, (0, jg.closeClientGame)(Me, Pe), (0, qK.q)(), null === (ee = this.clientApi) || void 0 === ee || ee.disposeGameOutput()
+         this.clientGame = null, this.clientPlugins = null, (0, US.closeClientGame)(Lr, tr), (0, GN.s)(), null === (rr = this.clientApi) || void 0 === rr || rr.disposeGameOutput()
```

#### 1854. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14137` → after: `L14038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14038) · [Before (L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14137)

```diff
-         null === (ee = this.clientConnection) || void 0 === ee || ee.dispose(), this.clientConnection = null, null === (Me = this.msgHandler) || void 0 === Me || Me.YO(), null === (Pe = this.msgHandler) || void 0 === Pe || Pe.leave(), this.msgHandler = null, this.currentConnectio … [truncated]
+         null === (rr = this.clientConnection) || void 0 === rr || rr.dispose(), this.clientConnection = null, null === (Lr = this.msgHandler) || void 0 === Lr || Lr.ze(), null === (tr = this.msgHandler) || void 0 === tr || tr.leave(), this.msgHandler = null, this.currentConnectio … [truncated]
```

#### 1855. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14139` → after: `L14040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14040) · [Before (L14139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14139)

```diff
-         }), (0, Lg.m)()
+         }), (0, AS.i)()
```

#### 1856. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14153` → after: `L14054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14054) · [Before (L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14153)

```diff
-             console.error(`Error in client game callback ${ee} with args list ${JSON.stringify(Pe)}`, Qe)
+             console.error(`Error in client game callback ${rr} with args list ${JSON.stringify(tr)}`, br)
```

#### 1857. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14161` → after: `L14062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14062) · [Before (L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14161)

```diff
-               console.error(`Error in client plugin callback ${ee} with args list ${JSON.stringify(Pe)}`, Qe)
+               console.error(`Error in client plugin callback ${rr} with args list ${JSON.stringify(tr)}`, br)
```

#### 1858. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14166` → after: `L14067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14067) · [Before (L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14166)

```diff
-         this.Ik.Vm = yN.e, this.Ik.ym = jk.ym, console.log("Defined noa.logErrorMessage"), pe.l.Ik && console.log("client csv detection");
+         this.My.Ia = oC.c, this.My.Xa = zy.Xa, console.log("Defined noa.logErrorMessage"), mr.k.My && console.log("client csv detection");
```

#### 1859. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14186` → after: `L14087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14087) · [Before (L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14186)

```diff
-             this.Ik.Vm(`Uncaught error in window event listener ${Me}, ${Pe}, ${Be}, ${fe}, ${Ee}`, Ee)
+             this.My.Ia(`Uncaught error in window event listener ${Lr}, ${tr}, ${pr}, ${sr}, ${Kr}`, Kr)
```

#### 1860. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14196` → after: `L14097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14097) · [Before (L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14196)

```diff
-         if (this.entities[ee]) throw new Error(`Entity with id ${ee} already exists`);
+         if (this.entities[rr]) throw new Error(`Entity with id ${rr} already exists`);
```

#### 1861. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14199-L14200` → after: `L14100-L14101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14100-L14101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14100-L14101) · [Before (L14199-L14200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14199-L14200)

```diff
-           Dd: Pe
-         }, (0, Lg.p)(ee), null === Pe || void 0 === Pe || Pe.initClient(Me)
+           nB: tr
+         }, (0, AS.j)(rr), null === tr || void 0 === tr || tr.initClient(Lr)
```

#### 1862. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14204` → after: `L14105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14105) · [Before (L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14204)

```diff
-         null === (Be = this.entities[ee]) || void 0 === Be || null === (fe = Be.Dd) || void 0 === fe || null === (Ee = fe.onChangeClient) || void 0 === Ee || Ee.call(fe, Me, Pe)
+         null === (pr = this.entities[rr]) || void 0 === pr || null === (sr = pr.nB) || void 0 === sr || null === (Kr = sr.onChangeClient) || void 0 === Kr || Kr.call(sr, Lr, tr)
```

#### 1863. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14213-L14214` → after: `L14114-L14115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14114-L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14114-L14115) · [Before (L14213-L14214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14213-L14214)

```diff
-         ((0, Ce.b)(this.Ik).disposeEntity(Be), Be !== this.Ik.rW) && (null === (fe = this.Ik.xO[this.Ik.rW]) || void 0 === fe || delete fe[ee], null === (Ee = this.Ik.xO[this.Ik.OW]) || void 0 === Ee || delete Ee[ee], (0, pe.d)().removeEntityName(ee));
-         null === (Me = this.entities[ee]) || void 0 === Me || null === (Pe = Me.Dd) || void 0 === Pe || Pe.disposeClient(), delete this.entities[ee]
+         ((0, or.b)(this.My).disposeEntity(pr), pr !== this.My.EX) && (null === (sr = this.My.Ue[this.My.EX]) || void 0 === sr || delete sr[rr], null === (Kr = this.My.Ue[this.My.BX]) || void 0 === Kr || delete Kr[rr], (0, mr.d)().removeEntityName(rr));
+         null === (Lr = this.entities[rr]) || void 0 === Lr || null === (tr = Lr.nB) || void 0 === tr || tr.disposeClient(), delete this.entities[rr]
```

#### 1864. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14217-L14218` → after: `L14118-L14119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14118-L14119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14118-L14119) · [Before (L14217-L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14217-L14218)

```diff
-         const Me = (0, Le.e)(ee);
-         return String(Me) === String(this.Ik.rW) ? this.Ik.rW : Me
+         const Lr = (0, Pr.d)(rr);
+         return String(Lr) === String(this.My.EX) ? this.My.EX : Lr
```

#### 1865. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14224` → after: `L14125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14125) · [Before (L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14224)

```diff
-         return null !== (Me = null === (Pe = this.entities[ee]) || void 0 === Pe || null === (Be = Pe.colyseusEntity) || void 0 === Be ? void 0 : Be.type) && void 0 !== Me ? Me : null
+         return null !== (Lr = null === (tr = this.entities[rr]) || void 0 === tr || null === (pr = tr.colyseusEntity) || void 0 === pr ? void 0 : pr.type) && void 0 !== Lr ? Lr : null
```

#### 1866. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14228` → after: `L14129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14129) · [Before (L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14228)

```diff
-         return null !== (ee = null === (Me = this.msgHandler) || void 0 === Me || null === (Pe = Me.yfe) || void 0 === Pe ? void 0 : Pe.sessionId) && void 0 !== ee ? ee : null
+         return null !== (rr = null === (Lr = this.msgHandler) || void 0 === Lr || null === (tr = Lr.KKr) || void 0 === tr ? void 0 : tr.sessionId) && void 0 !== rr ? rr : null
```

#### 1867. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14232-L14233` → after: `L14133-L14134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14133-L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14133-L14134) · [Before (L14232-L14233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14232-L14233)

```diff
-         const Ne = ee === this.Ik.rW ? this.Ik.OW : ee;
-         return null !== (Me = null === (Pe = this.msgHandler) || void 0 === Pe || null === (Be = Pe.yfe) || void 0 === Be || null === (fe = Be.state) || void 0 === fe || null === (Ee = fe.entities) || void 0 === Ee ? void 0 : Ee.get(Ne)) && void 0 !== Me ? Me : null
+         const Cr = rr === this.My.EX ? this.My.BX : rr;
+         return null !== (Lr = null === (tr = this.msgHandler) || void 0 === tr || null === (pr = tr.KKr) || void 0 === pr || null === (sr = pr.state) || void 0 === sr || null === (Kr = sr.entities) || void 0 === Kr ? void 0 : Kr.get(Cr)) && void 0 !== Lr ? Lr : null
```

#### 1868. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14236` → after: `L14137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14137) · [Before (L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14236)

```diff
-         const Be = null === (ee = this.msgHandler) || void 0 === ee || null === (Me = ee.yfe) || void 0 === Me || null === (Pe = Me.state) || void 0 === Pe ? void 0 : Pe.items;
+         const pr = null === (rr = this.msgHandler) || void 0 === rr || null === (Lr = rr.KKr) || void 0 === Lr || null === (tr = Lr.state) || void 0 === tr ? void 0 : tr.items;
```

#### 1869. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14242` → after: `L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14143) · [Before (L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14242)

```diff
-         return null !== (Me = null === (Pe = this.msgHandler) || void 0 === Pe || null === (Be = Pe.yfe) || void 0 === Be || null === (fe = Be.state) || void 0 === fe || null === (Ee = fe.items) || void 0 === Ee ? void 0 : Ee.get(ee)) && void 0 !== Me ? Me : null
+         return null !== (Lr = null === (tr = this.msgHandler) || void 0 === tr || null === (pr = tr.KKr) || void 0 === pr || null === (sr = pr.state) || void 0 === sr || null === (Kr = sr.items) || void 0 === Kr ? void 0 : Kr.get(rr)) && void 0 !== Lr ? Lr : null
```

#### 1870. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14246` → after: `L14147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14147) · [Before (L14246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14246)

```diff
-         return null !== (Me = null === (Pe = this.getColyseusEntity(ee)) || void 0 === Pe ? void 0 : Pe.scale) && void 0 !== Me ? Me : 1
+         return null !== (Lr = null === (tr = this.getColyseusEntity(rr)) || void 0 === tr ? void 0 : tr.scale) && void 0 !== Lr ? Lr : 1
```

#### 1871. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14250` → after: `L14151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14151) · [Before (L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14250)

```diff
-         return null !== (ee = this.currentConnectionInfo) && void 0 !== ee ? ee : null
+         return null !== (rr = this.currentConnectionInfo) && void 0 !== rr ? rr : null
```

#### 1872. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14253-L14254` → after: `L14154-L14155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14154-L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14154-L14155) · [Before (L14253-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14253-L14254)

```diff
-         (0, Ce.b)(this.Ik).setEffect(this.toReplicatedStateEId(ee), Me, Pe), Oe.i.cU("EffectUpdate", {
-           Ue: ee,
+         (0, or.b)(this.My).setEffect(this.toReplicatedStateEId(rr), Lr, tr), er.l.qN("EffectUpdate", {
+           Rr: rr,
```

#### 1873. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14263` → after: `L14164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14164) · [Before (L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14263)

```diff
-         return (0, Ce.b)(this.Ik).getEffects(this.toReplicatedStateEId(ee))
+         return (0, or.b)(this.My).getEffects(this.toReplicatedStateEId(rr))
```

#### 1874. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14267` → after: `L14168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14168) · [Before (L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14267)

```diff
-         return null !== (Pe = null === (Be = this.getEffects(ee)[Me]) || void 0 === Be ? void 0 : Be.level) && void 0 !== Pe ? Pe : 0
+         return null !== (tr = null === (pr = this.getEffects(rr)[Lr]) || void 0 === pr ? void 0 : pr.level) && void 0 !== tr ? tr : 0
```

#### 1875. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14270-L14272` → after: `L14171-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14171-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14171-L14173) · [Before (L14270-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14270-L14272)

```diff
-         const Pe = (0, Ce.b)(this.Ik).removeEffect(this.toReplicatedStateEId(ee), Me);
-         Oe.i.cU("RemoveEffect", {
-           Ue: ee,
+         const tr = (0, or.b)(this.My).removeEffect(this.toReplicatedStateEId(rr), Lr);
+         er.l.qN("RemoveEffect", {
+           Rr: rr,
```

#### 1876. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14281` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14182) · [Before (L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14281)

```diff
-       const Pe = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.variants) && void 0 !== Me ? Me : [],
+       const tr = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.variants) && void 0 !== Lr ? Lr : [],
```

#### 1877. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14301` → after: `L14202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14202) · [Before (L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14301)

```diff
-     om.hasPlayedFirstGame = !1, om.initialAssetLoadedProm = void 0, om.initialSetupProm = null, (0, vM.i)(RM.q)
+     ua.hasPlayedFirstGame = !1, ua.initialAssetLoadedProm = void 0, ua.initialSetupProm = null, (0, fL.i)(ZL.o)
```

#### 1878. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14303` → after: `L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14204) · [Before (L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14303)

```diff
-   41731: (ee, Me, Pe) => {
+   41500: (rr, Lr, tr) => {
```

#### 1879. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14308` → after: `L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14209) · [Before (L14308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14308)

```diff
-     var Be = Pe(349);
+     var pr = tr(388);
```

#### 1880. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14327` → after: `L14228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14228) · [Before (L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14327)

```diff
-               color: Be.D.redUiText
+               color: pr.P.redUiText
```

#### 1881. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14333-L14334` → after: `L14234-L14235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14234-L14235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14234-L14235) · [Before (L14333-L14334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14333-L14334)

```diff
-     var Ee = Pe(3133),
-       Ne = Pe(1408);
+     var Kr = tr(3190),
+       Cr = tr(1378);
```

#### 1882. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14344` → after: `L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14245) · [Before (L14344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14344)

```diff
-         TK: 1,
+         Ky: 1,
```

#### 1883. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14359` → after: `L14260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14260) · [Before (L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14359)

```diff
-         blendMode: Ee.g.Standard
+         blendMode: Kr.f.Standard
```

#### 1884. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14364` → after: `L14265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14265) · [Before (L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14364)

```diff
-         TK: 96,
+         Ky: 96,
```

#### 1885. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14385` → after: `L14286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14286) · [Before (L14385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14385)

```diff
-         blendMode: Ee.g.Standard
+         blendMode: Kr.f.Standard
```

#### 1886. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14446` → after: `L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14347) · [Before (L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14446)

```diff
-           if (ee !== Ne.y) return;
+           if (rr !== Cr.B) return;
```

#### 1887. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14468-L14469` → after: `L14369-L14370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14369-L14370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14369-L14370) · [Before (L14468-L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14468-L14469)

```diff
-     var ue = Pe(6008),
-       Ze = Pe(6e3);
+     var vr = tr(6131),
+       wr = tr(6116);
```

#### 1888. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14490-L14491` → after: `L14391-L14392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14391-L14392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14391-L14392) · [Before (L14490-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14490-L14491)

```diff
-           } = (0, Ze.e)(Ee);
-           Qe && (Be = (0, ue.e)(Qe, Ne.blips))
+           } = (0, wr.g)(Kr);
+           br && (pr = (0, vr.i)(br, Cr.blips))
```

#### 1889. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14496` → after: `L14397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14397) · [Before (L14496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14496)

```diff
-     var re = Pe(41740);
+     var jr = tr(41508);
```

#### 1890. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14510` → after: `L14411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14411) · [Before (L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14510)

```diff
-       const Qe = ((null !== (Be = ee.getMetaInfo(Pe).rot) && void 0 !== Be ? Be : 1) - 1) * Math.PI / 2,
+       const br = ((null !== (pr = rr.getMetaInfo(tr).rot) && void 0 !== pr ? pr : 1) - 1) * Math.PI / 2,
```

#### 1891. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14550` → after: `L14451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14451) · [Before (L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14550)

```diff
-           blendMode: Ee.g.Standard,
+           blendMode: Kr.f.Standard,
```

#### 1892. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14567` → after: `L14468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14468) · [Before (L14567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14567)

```diff
-           blendMode: Ee.g.Add,
+           blendMode: Kr.f.Add,
```

#### 1893. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14580` → after: `L14481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14481) · [Before (L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14580)

```diff
-         let fe = this.smokes.find((ee => ee.pos[0] === Me[0] && ee.pos[1] === Me[1] && ee.pos[2] === Me[2] && ee.bQ === Pe));
+         let sr = this.smokes.find((rr => rr.pos[0] === Lr[0] && rr.pos[1] === Lr[1] && rr.pos[2] === Lr[2] && rr.Jb === tr));
```

#### 1894. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14583` → after: `L14484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14484) · [Before (L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14583)

```diff
-             bQ: Pe,
+             Jb: tr,
```

#### 1895. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14589` → after: `L14490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14490) · [Before (L14589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14589)

```diff
-           const Me = this.smokes.reduce(((ee, Me) => Me.endMs < ee.endMs ? Me : ee));
+           const Lr = this.smokes.reduce(((rr, Lr) => Lr.endMs < rr.endMs ? Lr : rr));
```

#### 1896. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14601` → after: `L14502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14502) · [Before (L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14601)

```diff
-           const [Be, fe, Ee] = Me.pos, Ne = Pe < Me.endMs && ee.getBlockId(Be, fe, Ee) === Me.bQ;
+           const [pr, sr, Kr] = Lr.pos, Cr = tr < Lr.endMs && rr.getBlockId(pr, sr, Kr) === Lr.Jb;
```

#### 1897. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14632` → after: `L14533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14533) · [Before (L14632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14632)

```diff
-         for (const Pe of null !== (Me = this.puffers) && void 0 !== Me ? Me : []) {
+         for (const tr of null !== (Lr = this.puffers) && void 0 !== Lr ? Lr : []) {
```

#### 1898. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14645` → after: `L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14546) · [Before (L14645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14645)

```diff
-           return new re.i(Me, Math.ceil(4 * Be), ae)
+           return new jr.f(Lr, Math.ceil(4 * pr), Er)
```

#### 1899. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14662` → after: `L14563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14563) · [Before (L14662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14662)

```diff
-           Pe === Ne.A && Me.start(ee, Be)
+           tr === Cr.C && Lr.start(rr, pr)
```

#### 1900. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14672-L14675` → after: `L14573-L14576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14573-L14576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14573-L14576) · [Before (L14672-L14675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14672-L14675)

```diff
-     var le = Pe(219),
-       Ge = Pe(41714),
-       Ve = Pe(41743),
-       ye = Pe(41747);
+     var Dr = tr(192),
+       Tr = tr(41480),
+       Jr = tr(41516),
+       Wr = tr(41526);
```

#### 1901. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14682` → after: `L14583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14583) · [Before (L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14682)

```diff
-         const Pe = (0, Ge.j)(this.name);
+         const tr = (0, Tr.h)(this.name);
```

#### 1902. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14694-L14695` → after: `L14595-L14596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14595-L14596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14595-L14596) · [Before (L14694-L14695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14694-L14695)

```diff
-         this.model.setPose(Be.pos, Be.yaw + Math.PI), this.model.setClip(null !== (Me = Be.clip) && void 0 !== Me ? Me : null);
-         const fe = Be.seated ? Pe : null;
+         this.model.setPose(pr.pos, pr.yaw + Math.PI), this.model.setClip(null !== (Lr = pr.clip) && void 0 !== Lr ? Lr : null);
+         const sr = pr.seated ? tr : null;
```

#### 1903. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14721` → after: `L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14622) · [Before (L14721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14721)

```diff
-           WE: this.wearer,
+           VK: this.wearer,
```

#### 1904. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14735` → after: `L14636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14636) · [Before (L14735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14735)

```diff
-         const Me = (0, Ge.h)(this.name);
+         const Lr = (0, Tr.f)(this.name);
```

#### 1905. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14742` → after: `L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14643) · [Before (L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14742)

```diff
-           if ((0, Ve.j)(Pe, ee.feet, Me.offset, Math.sin(ee.heading), Math.cos(ee.heading)), this.particles) this.particles.moveTo(Pe, this.half);
+           if ((0, Jr.o)(tr, rr.feet, Lr.offset, Math.sin(rr.heading), Math.cos(rr.heading)), this.particles) this.particles.moveTo(tr, this.half);
```

#### 1906. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14764` → after: `L14665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14665) · [Before (L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14764)

```diff
-       ze = 1 / le.e.playerEyeToHeightRatio;
+       hr = 1 / Dr.i.playerEyeToHeightRatio;
```

#### 1907. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14815-L14816` → after: `L14716-L14717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14716-L14717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14716-L14717) · [Before (L14815-L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14815-L14816)

```diff
-               const Qe = void 0 !== Ee.pet && (0, Ge.j)(Ee.pet) ? Ee.pet : null,
-                 Fe = void 0 !== Ee.aura && (0, Ge.h)(Ee.aura) ? Ee.aura : null;
+               const br = void 0 !== Kr.pet && (0, Tr.h)(Kr.pet) ? Kr.pet : null,
+                 kr = void 0 !== Kr.aura && (0, Tr.f)(Kr.aura) ? Kr.aura : null;
```

#### 1908. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14824-L14826` → after: `L14725-L14727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14725-L14727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14725-L14727) · [Before (L14824-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14824-L14826)

```diff
-                 rise: null === Qe ? 0 : (0, Ve.e)(Ee, (Me => ee.isArmourPartWorn(Ne, Me))),
-                 petDist: null === Qe ? 1 / 0 : ge - (null !== Ue && void 0 !== Ue && Ue.pet ? Te : 0),
-                 auraDist: null === Fe ? 1 / 0 : ge - (null !== Ue && void 0 !== Ue && Ue.aura ? Te : 0)
+                 rise: null === br ? 0 : (0, Jr.g)(Kr, (Lr => rr.isArmourPartWorn(Cr, Lr))),
+                 petDist: null === br ? 1 / 0 : Sr - (null !== Rr && void 0 !== Rr && Rr.pet ? dr : 0),
+                 auraDist: null === kr ? 1 / 0 : Sr - (null !== Rr && void 0 !== Rr && Rr.aura ? dr : 0)
```

#### 1909. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14840` → after: `L14741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14741) · [Before (L14840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14840)

```diff
-               const Pe = null !== (ge = Me.get(fe)) && void 0 !== ge ? ge : {
+               const tr = null !== (Sr = Lr.get(sr)) && void 0 !== Sr ? Sr : {
```

#### 1910. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14845-L14846` → after: `L14746-L14747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14746-L14747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14746-L14747) · [Before (L14845-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14845-L14846)

```diff
-                 Be = Ee.has(fe) ? Ne : null,
-                 ue = Qe.has(fe) ? Oe : null;
+                 pr = Kr.has(sr) ? Cr : null,
+                 vr = br.has(sr) ? er : null;
```

#### 1911. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14860` → after: `L14761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14761) · [Before (L14860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14860)

```diff
-     var je = Pe(10161);
+     var Qr = tr(10157);
```

#### 1912. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14863` → after: `L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14764) · [Before (L14863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14863)

```diff
-     var te = Pe(1933);
+     var Ur = tr(1905);
```

#### 1913. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14879` → after: `L14780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14780) · [Before (L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14879)

```diff
-         TK: 24,
+         Ky: 24,
```

#### 1914. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14889` → after: `L14790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14790) · [Before (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14889)

```diff
-         blendMode: Ee.g.OneOne
+         blendMode: Kr.f.OneOne
```

#### 1915. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14903` → after: `L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14804) · [Before (L14903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14903)

```diff
-         TK: 24,
+         Ky: 24,
```

#### 1916. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14912` → after: `L14813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14813) · [Before (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14912)

```diff
-         blendMode: Ee.g.OneOne
+         blendMode: Kr.f.OneOne
```

#### 1917. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14954` → after: `L14855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14855) · [Before (L14954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14954)

```diff
-           Ne.seen = !0, Fe[0] = Qe[0], Fe[1] = Qe[1], Fe[2] = Qe[2], ge && (Ne.lastMovingAt = Me), null !== Ne.particles && (!Ue || Me - Ne.lastMovingAt > 500) && (Ne.particles.stop(), Ne.particles = null, Be--), ge && Ue && null === Ne.particles && Be < 32 && (Ne.particles = ee. … [truncated]
+           Cr.seen = !0, kr[0] = br[0], kr[1] = br[1], kr[2] = br[2], Sr && (Cr.lastMovingAt = Lr), null !== Cr.particles && (!Rr || Lr - Cr.lastMovingAt > 500) && (Cr.particles.stop(), Cr.particles = null, pr--), Sr && Rr && null === Cr.particles && pr < 32 && (Cr.particles = rr. … [truncated]
```

#### 1918. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14977` → after: `L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14878) · [Before (L14977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14977)

```diff
-           if (Pe === se) Me.ZK(ee, Be);
+           if (tr === Vr) Lr.WN(rr, pr);
```

#### 1919. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14980-L14981` → after: `L14881-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14881-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14881-L14882) · [Before (L14980-L14981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14980-L14981)

```diff
-               Me = `${ee.id}|${ee.value}`;
-             FM.has(Me) || (FM.add(Me), (0, te.f)({
+               Lr = `${rr.id}|${rr.value}`;
+             kL.has(Lr) || (kL.add(Lr), (0, Ur.e)({
```

#### 1920. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14987-L14988` → after: `L14888-L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14888-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14888-L14889) · [Before (L14987-L14988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L14987-L14988)

```diff
-         IK() {
-           Me.IK(ee)
+         ON() {
+           Lr.ON(rr)
```

#### 1921. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15009` → after: `L14910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14910) · [Before (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15009)

```diff
-       for (const fe of [ee, ...null !== Me && void 0 !== Me ? Me : []]) try {
+       for (const sr of [rr, ...null !== Lr && void 0 !== Lr ? Lr : []]) try {
```

#### 1922. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15017` → after: `L14918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14918) · [Before (L15017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15017)

```diff
-   41855: (ee, Me, Pe) => {
+   41645: (rr, Lr, tr) => {
```

#### 1923. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15021` → after: `L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14922) · [Before (L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15021)

```diff
-     var Be = Pe(59);
+     var pr = tr(72);
```

#### 1924. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15023-L15026` → after: `L14924-L14927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14924-L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14924-L14927) · [Before (L15023-L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15023-L15026)

```diff
-     var Ee = Pe(3547),
-       Ne = Pe(40546),
-       Qe = Pe(41857),
-       Fe = Pe(1251),
+     var Kr = tr(3672),
+       Cr = tr(40261),
+       br = tr(41648),
+       kr = tr(1218),
```

#### 1925. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15028-L15037` → after: `L14929-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14929-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14929-L14938) · [Before (L15028-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15028-L15037)

```diff
-       Ue = Pe(2306),
-       Ke = Pe(1585),
-       ke = Pe(2242),
-       ie = Pe(1355),
-       de = Pe(41871),
-       me = Pe(41879),
-       Oe = Pe(2261),
-       Re = Pe(39165),
-       ue = Pe(41883),
-       Ze = Pe(349);
+       Rr = tr(2282),
+       Nr = tr(1554),
+       yr = tr(2207),
+       qr = tr(1317),
+       Br = tr(41662),
+       ar = tr(41671),
+       er = tr(2227),
+       Zr = tr(38865),
+       vr = tr(41675),
+       wr = tr(388);
```

#### 1926. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15043-L15044` → after: `L14944-L14945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14944-L14945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14944-L14945) · [Before (L15043-L15044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15043-L15044)

```diff
-         "--team": (0, Ze.X)(ee),
-         "--teamText": (0, Ze.Y)(ee)
+         "--team": (0, wr.gb)(rr),
+         "--teamText": (0, wr.hb)(rr)
```

#### 1927. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15049` → after: `L14950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14950) · [Before (L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15049)

```diff
-       return `${(0,Ze.W)(ee)} Bed`
+       return `${(0,wr.cb)(rr)} Bed`
```

#### 1928. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15053` → after: `L14954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14954) · [Before (L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15053)

```diff
-       return ee(`${Se}team_${Me}`)
+       return rr(`${xr}team_${Lr}`)
```

#### 1929. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15067` → after: `L14968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14968) · [Before (L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15067)

```diff
-       return ee(`${Se}phase_${Me}`)
+       return rr(`${xr}phase_${Lr}`)
```

#### 1930. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15085` → after: `L14986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14986) · [Before (L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15085)

```diff
-     var oe = Pe(1456);
+     var Yr = tr(1423);
```

#### 1931. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15090` → after: `L14991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14991) · [Before (L15090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15090)

```diff
-       return "spectated" === Pe ? "" === fe ? ee(`${we}matchOver`) : ee(`${we}teamWins`, {
+       return "spectated" === tr ? "" === sr ? rr(`${Fr}matchOver`) : rr(`${Fr}teamWins`, {
```

#### 1932. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15092` → after: `L14993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R14993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L14993) · [Before (L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15092)

```diff
-       }) : "win" === Pe ? ee(`${we}victory`) : 0 === Be || Ee.length <= 2 ? ee(`${we}defeat`) : ee(`${we}placeTitle`, {
+       }) : "win" === tr ? rr(`${Fr}victory`) : 0 === pr || Kr.length <= 2 ? rr(`${Fr}defeat`) : rr(`${Fr}placeTitle`, {
```

#### 1933. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15099` → after: `L15000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15000) · [Before (L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15099)

```diff
-       const Pe = null === (Me = (0, ue.c)(ee, "hud").wire) || void 0 === Me ? void 0 : Me[0],
+       const tr = null === (Lr = (0, vr.i)(rr, "hud").wire) || void 0 === Lr ? void 0 : Lr[0],
```

#### 1934. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15103-L15105` → after: `L15004-L15006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15004-L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15004-L15006) · [Before (L15103-L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15103-L15105)

```diff
-         } = (0, ue.c)(ee, "roundEnd"),
-         Ee = (0, Re.g)(fe) > 0;
-       return "ended" === Pe && "roundEnd" === Be[0] && "spectated" !== Be[1] && Ee ? Be : null
+         } = (0, vr.i)(rr, "roundEnd"),
+         Kr = (0, Zr.h)(sr) > 0;
+       return "ended" === tr && "roundEnd" === pr[0] && "spectated" !== pr[1] && Kr ? pr : null
```

#### 1935. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15114` → after: `L15015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15015) · [Before (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15114)

```diff
-       } = (0, ie.A)(), Be = Me[3];
+       } = (0, qr.z)(), pr = Lr[3];
```

#### 1936. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15125` → after: `L15026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15026) · [Before (L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15125)

```diff
-           children: Pe(`${we}teamWins`, {
+           children: tr(`${Fr}teamWins`, {
```

#### 1937. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15141` → after: `L15042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15042) · [Before (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15141)

```diff
-         children: (0, oe.jsx)(Oe.d, {
+         children: (0, Yr.jsx)(er.b, {
```

#### 1938. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15156-L15157` → after: `L15057-L15058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15057-L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15057-L15058) · [Before (L15156-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15156-L15157)

```diff
-       } = (0, ie.A)(), Ee = (0, ue.c)(Pe, "leaderboard"), [, Ne = "", Qe = "", Fe = "", , ge = []] = null !== (Me = (0, ue.c)(Pe, "hud").wire) && void 0 !== Me ? Me : [], Ue = ve(ge.filter((ee => ee[3] > 0)), Fe);
-       return (0, oe.jsx)(de.j, {
+       } = (0, qr.z)(), Kr = (0, vr.i)(tr, "leaderboard"), [, Cr = "", br = "", kr = "", , Sr = []] = null !== (Lr = (0, vr.i)(tr, "hud").wire) && void 0 !== Lr ? Lr : [], Rr = fr(Sr.filter((rr => rr[3] > 0)), kr);
+       return (0, Yr.jsx)(Br.i, {
```

#### 1939. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15159-L15160` → after: `L15060-L15061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15060-L15061) · [Before (L15159-L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15159-L15160)

```diff
-         title: fe(`${we}mode_${null!==Be&&void 0!==Be?Be:"4v4v4v4"}`),
-         className: `BedwarsBoard BedwarsBoardCols${Le(Ue.length)}`,
+         title: sr(`${Fr}mode_${null!==pr&&void 0!==pr?pr:"4v4v4v4"}`),
+         className: `BedwarsBoard BedwarsBoardCols${Pr(Rr.length)}`,
```

#### 1940. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15185` → after: `L15086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15086) · [Before (L15185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15185)

```diff
-       } = (0, ie.A)(), Fe = (0, me.s)(), ke = (0, me.n)(), Oe = (0, Ue.h)("lobbyLeaderboardRows"), Re = [{
+       } = (0, qr.z)(), kr = (0, ar.k)(), yr = (0, ar.h)(), er = (0, Rr.i)("lobbyLeaderboardRows"), Zr = [{
```

#### 1941. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15196` → after: `L15097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15097) · [Before (L15196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15196)

```diff
-               children: [" \xb7 ", Qe(`${we}you`)]
+               children: [" \xb7 ", br(`${Fr}you`)]
```

#### 1942. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15201` → after: `L15102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15102) · [Before (L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15201)

```diff
-               children: [(0, oe.jsx)(Ke.c, {
+               children: [(0, Yr.jsx)(Nr.d, {
```

#### 1943. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15203-L15204` → after: `L15104-L15105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15104-L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15104-L15105) · [Before (L15203-L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15203-L15204)

```diff
-               }), " ", Qe(`${we}bed`)]
-             }), "gone" === Pe && !fe && Qe(`${we}alive`, {
+               }), " ", br(`${Fr}bed`)]
+             }), "gone" === tr && !sr && br(`${Fr}alive`, {
```

#### 1944. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15206` → after: `L15107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15107) · [Before (L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15206)

```diff
-             }), "gone" === Pe && fe && Qe(`${we}out`)]
+             }), "gone" === tr && sr && br(`${Fr}out`)]
```

#### 1945. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15212-L15213` → after: `L15113-L15114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15113-L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15113-L15114) · [Before (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15212-L15213)

```diff
-           title: Qe(`${we}kills`),
-           children: Qe(`${we}killsShort`)
+           title: br(`${Fr}kills`),
+           children: br(`${Fr}killsShort`)
```

#### 1946. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15218-L15219` → after: `L15119-L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15119-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15119-L15120) · [Before (L15218-L15219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15218-L15219)

```diff
-           title: Qe(`${we}finalKills`),
-           children: Qe(`${we}finalKillsShort`)
+           title: br(`${Fr}finalKills`),
+           children: br(`${Fr}finalKillsShort`)
```

#### 1947. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15224-L15225` → after: `L15125-L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15125-L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15125-L15126) · [Before (L15224-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15224-L15225)

```diff
-           title: Qe(`${we}bedsBroken`),
-           children: Qe(`${we}bedsShort`)
+           title: br(`${Fr}bedsBroken`),
+           children: br(`${Fr}bedsShort`)
```

#### 1948. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15228` → after: `L15129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15129) · [Before (L15228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15228)

```diff
-       return (0, oe.jsx)(de.g, {
+       return (0, Yr.jsx)(Br.e, {
```

#### 1949. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15238` → after: `L15139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15139) · [Before (L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15238)

```diff
-           return (0, oe.jsx)(de.e, {
+           return (0, Yr.jsx)(Br.c, {
```

#### 1950. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15259` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15160) · [Before (L15259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15259)

```diff
-         children: [(0, oe.jsx)(ke.e, {
+         children: [(0, Yr.jsx)(yr.c, {
```

#### 1951. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15261` → after: `L15162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15162) · [Before (L15261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15261)

```diff
-         }), " \xb7 ", (0, oe.jsx)(ke.e, {
+         }), " \xb7 ", (0, Yr.jsx)(yr.c, {
```

#### 1952. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15266` → after: `L15167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15167) · [Before (L15266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15266)

```diff
-     var We = Pe(41887);
+     var Or = tr(41681);
```

#### 1953. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15270` → after: `L15171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15171) · [Before (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15270)

```diff
-       return `bedwars:${ee}`
+       return `bedwars:${rr}`
```

#### 1954. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15272` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15173) · [Before (L15272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15272)

```diff
-     class xe extends ue.b {
+     class Ir extends vr.e {
```

#### 1955. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15302` → after: `L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15203) · [Before (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15302)

```diff
-           case fe: {
+           case sr: {
```

#### 1956. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15306` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15207) · [Before (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15306)

```diff
-               startsAt: "lobby" === ee[0] ? (0, We.e)(ee[2], this.get("lobby").startsAt) : 0
+               startsAt: "lobby" === rr[0] ? (0, Or.c)(rr[2], this.get("lobby").startsAt) : 0
```

#### 1957. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15342` → after: `L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15243) · [Before (L15342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15342)

```diff
-             return (0, We.e)(Be, null !== (Me = fe.get(Pe)) && void 0 !== Me ? Me : 0)
+             return (0, Or.c)(pr, null !== (Lr = sr.get(tr)) && void 0 !== Lr ? Lr : 0)
```

#### 1958. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15344` → after: `L15245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15245) · [Before (L15344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15344)

```diff
-           shrinkAt: "scheduled" === Ee ? (0, We.e)(Ne, Pe.shrinkAt) : 0
+           shrinkAt: "scheduled" === Kr ? (0, Or.c)(Cr, tr.shrinkAt) : 0
```

#### 1959. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15371-L15373` → after: `L15272-L15274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15272-L15274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15272-L15274) · [Before (L15371-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15371-L15373)

```diff
-     var He = Pe(41892),
-       qe = Pe(41895),
-       ze = Pe(41904);
+     var Xr = tr(41688),
+       Mr = tr(41696),
+       hr = tr(41704);
```

#### 1960. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15380` → after: `L15281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15281) · [Before (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15380)

```diff
-       const Be = (0, ue.c)(Me, "lobby");
+       const pr = (0, vr.i)(Lr, "lobby");
```

#### 1961. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15383` → after: `L15284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15284) · [Before (L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15383)

```diff
-       return (0, oe.jsx)(He.c, {
+       return (0, Yr.jsx)(Xr.b, {
```

#### 1962. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15388` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15289) · [Before (L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15388)

```diff
-         cards: fe[7].length > 0 && (0, oe.jsx)(ze.b, {
+         cards: sr[7].length > 0 && (0, Yr.jsx)(hr.d, {
```

#### 1963. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15405-L15406` → after: `L15306-L15307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15306-L15307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15306-L15307) · [Before (L15405-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15405-L15406)

```diff
-       } = (0, ie.A)();
-       return (0, oe.jsxs)(qe.l, {
+       } = (0, qr.z)();
+       return (0, Yr.jsxs)(Mr.j, {
```

#### 1964. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15425` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15326) · [Before (L15425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15425)

```diff
-           }), (0, oe.jsx)(qe.m, {
+           }), (0, Yr.jsx)(Mr.n, {
```

#### 1965. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15434-L15439` → after: `L15335-L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15335-L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15335-L15340) · [Before (L15434-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15434-L15439)

```diff
-     var je = Pe(1697),
-       se = Pe(39061),
-       he = Pe(24),
-       te = Pe(36302),
-       eM = Pe(41906),
-       MM = Pe(41915);
+     var Qr = tr(1669),
+       Vr = tr(38753),
+       zr = tr(26),
+       Ur = tr(36100),
+       rL = tr(41712),
+       LL = tr(41719);
```

#### 1966. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15447` → after: `L15348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15348) · [Before (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15447)

```diff
-       } = (0, ie.A)(), {
+       } = (0, qr.z)(), {
```

#### 1967. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15449` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15350) · [Before (L15449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15449)

```diff
-       } = (0, he.o)(["isTouchScreen"]), {
+       } = (0, zr.q)(["isTouchScreen"]), {
```

#### 1968. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15456` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15357) · [Before (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15456)

```diff
-         }, fe), null !== Ee && (0, oe.jsx)(MM.b, {
+         }, sr), null !== Kr && (0, Yr.jsx)(LL.d, {
```

#### 1969. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15462` → after: `L15363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15363) · [Before (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15462)

```diff
-               children: [(0, oe.jsx)(Ke.c, {
+               children: [(0, Yr.jsx)(Nr.d, {
```

#### 1970. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15464` → after: `L15365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15365) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15464)

```diff
-               }), Pe(`${Se}finalKill`)]
+               }), tr(`${xr}finalKill`)]
```

#### 1971. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15480` → after: `L15381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15381) · [Before (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15480)

```diff
-       } = (0, ie.A)();
+       } = (0, qr.z)();
```

#### 1972. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15487` → after: `L15388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15388) · [Before (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15487)

```diff
-             children: (0, oe.jsx)(Oe.d, {
+             children: (0, Yr.jsx)(er.b, {
```

#### 1973. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15491` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15392) · [Before (L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15491)

```diff
-           }), Pe(`${Se}yourBedDestroyed`)]
+           }), tr(`${xr}yourBedDestroyed`)]
```

#### 1974. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15494` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15395) · [Before (L15494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15494)

```diff
-           children: Pe(`${Se}noMoreRespawns`)
+           children: tr(`${xr}noMoreRespawns`)
```

#### 1975. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15505-L15506` → after: `L15406-L15407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15406-L15407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15406-L15407) · [Before (L15505-L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15505-L15506)

```diff
-       const [Ee, Ne] = (0, Be.useState)(null), [Qe, Fe] = (0, Be.useState)(null), ge = (0, te.p)(Qe, Ee);
-       (0, eM.c)(Qe, ge);
+       const [Kr, Cr] = (0, pr.useState)(null), [br, kr] = (0, pr.useState)(null), Sr = (0, Ur.o)(br, Kr);
+       (0, rL.e)(br, Sr);
```

#### 1976. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15554` → after: `L15455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15455) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15554)

```diff
-       } = (0, ie.A)(), {
+       } = (0, qr.z)(), {
```

#### 1977. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15556` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15457) · [Before (L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15556)

```diff
-       } = (0, he.o)(["isTouchScreen"]), [Ne, Qe, Fe, Ue, ke] = Me, de = "gone" !== Qe;
+       } = (0, zr.q)(["isTouchScreen"]), [Cr, br, kr, Rr, yr] = Lr, Br = "gone" !== br;
```

#### 1978. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15565` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15466) · [Before (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15565)

```diff
-         children: [ke && (0, oe.jsx)(Ke.c, {
+         children: [yr && (0, Yr.jsx)(Nr.d, {
```

#### 1979. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15570` → after: `L15471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15471) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15570)

```diff
-           children: (0, oe.jsx)(Oe.d, {
+           children: (0, Yr.jsx)(er.b, {
```

#### 1980. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15588` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15489) · [Before (L15588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15588)

```diff
-           children: fe(`${Se}you`)
+           children: sr(`${xr}you`)
```

#### 1981. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15600` → after: `L15501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15501) · [Before (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15600)

```diff
-       } = (0, ie.A)(), fe = (0, Re.g)(Pe), Ee = Ae(Me);
+       } = (0, qr.z)(), sr = (0, Zr.h)(tr), Kr = Hr(Lr);
```

#### 1982. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15608` → after: `L15509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15509) · [Before (L15608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15608)

```diff
-           children: (0, oe.jsx)(Oe.d, {
+           children: (0, Yr.jsx)(er.b, {
```

#### 1983. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15612` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15513) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15612)

```diff
-         }), null === Ee && (0, oe.jsx)(Ke.c, {
+         }), null === Kr && (0, Yr.jsx)(Nr.d, {
```

#### 1984. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15618` → after: `L15519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15519) · [Before (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15618)

```diff
-           children: (0, Re.c)(fe)
+           children: (0, Zr.b)(sr)
```

#### 1985. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15629` → after: `L15530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15530) · [Before (L15629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15629)

```diff
-       } = (0, ie.A)(), Be = (0, Re.g)(Me);
+       } = (0, qr.z)(), pr = (0, Zr.h)(Lr);
```

#### 1986. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15634` → after: `L15535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15535) · [Before (L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15634)

```diff
-         children: [(0, oe.jsx)(Ke.c, {
+         children: [(0, Yr.jsx)(Nr.d, {
```

#### 1987. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15638` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15539) · [Before (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15638)

```diff
-           children: Pe(0 === Me ? `${Se}arenaCollapsing` : `${Se}arenaCollapse`)
+           children: tr(0 === Lr ? `${xr}arenaCollapsing` : `${xr}arenaCollapse`)
```

#### 1988. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15640` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15541) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15640)

```diff
-           children: (0, Re.c)(Be)
+           children: (0, Zr.b)(pr)
```

#### 1989. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15660` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15561) · [Before (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15660)

```diff
-           children: (0, oe.jsx)(Oe.d, {
+           children: (0, Yr.jsx)(er.b, {
```

#### 1990. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15664` → after: `L15565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15565) · [Before (L15664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15664)

```diff
-         }), null === Be && (0, oe.jsx)(Ke.c, {
+         }), null === pr && (0, Yr.jsx)(Nr.d, {
```

#### 1991. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15676-L15679` → after: `L15577-L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15577-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15577-L15580) · [Before (L15676-L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15676-L15679)

```diff
-     var gM = Pe(340),
-       UM = Pe(3529),
-       KM = Pe(39134),
-       kM = Pe(41922);
+     var SL = tr(375),
+       RL = tr(3644),
+       NL = tr(38839),
+       yL = tr(41728);
```

#### 1992. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15684-L15685` → after: `L15585-L15586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15585-L15586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15585-L15586) · [Before (L15684-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15684-L15685)

```diff
-       const ee = (0, UM.k)("currencyAmounts");
-       return ee ? (0, oe.jsx)(KM.i, {
+       const rr = (0, RL.g)("currencyAmounts");
+       return rr ? (0, Yr.jsx)(NL.g, {
```

#### 1993. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15725` → after: `L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15626) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15725)

```diff
-         } = (0, he.o)(["openEverythingMenuName"]), Ee = fe === gM.r.SHOP, [Ne, Qe] = (0, Be.useState)([]), Fe = (0, Be.useRef)({}), ge = (0, Be.useRef)({}), Ue = (0, Be.useRef)(0);
+         } = (0, zr.q)(["openEverythingMenuName"]), Kr = sr === SL.o.SHOP, [Cr, br] = (0, pr.useState)([]), kr = (0, pr.useRef)({}), Sr = (0, pr.useRef)({}), Rr = (0, pr.useRef)(0);
```

#### 1994. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15730` → after: `L15631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15631) · [Before (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15730)

```diff
-             const Qe = null !== (Pe = null === (Be = ee[Ne]) || void 0 === Be ? void 0 : Be.amount) && void 0 !== Pe ? Pe : 0,
+             const br = null !== (tr = null === (pr = rr[Cr]) || void 0 === pr ? void 0 : pr.amount) && void 0 !== tr ? tr : 0,
```

#### 1995. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15733` → after: `L15634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15634) · [Before (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15733)

```diff
-             if (Fe.current[Ne] = Qe, void 0 !== Ue && Qe > Ue && !Ee) ge.current[Ne] = (null !== (fe = ge.current[Ne]) && void 0 !== fe ? fe : 0) + Qe - Ue, Me = !0
+             if (kr.current[Cr] = br, void 0 !== Rr && br > Rr && !Kr) Sr.current[Cr] = (null !== (sr = Sr.current[Cr]) && void 0 !== sr ? sr : 0) + br - Rr, Lr = !0
```

#### 1996. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15739` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15640) · [Before (L15739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15739)

```diff
-                 const Be = null !== (Pe = ge.current[Me]) && void 0 !== Pe ? Pe : 0;
+                 const pr = null !== (tr = Sr.current[Lr]) && void 0 !== tr ? tr : 0;
```

#### 1997. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15764` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15665) · [Before (L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15764)

```diff
-         return (0, kM.e)(null !== (Me = null === (Pe = ke[0]) || void 0 === Pe ? void 0 : Pe.until) && void 0 !== Me ? Me : 0), ke
+         return (0, yL.b)(null !== (Lr = null === (tr = yr[0]) || void 0 === tr ? void 0 : tr.until) && void 0 !== Lr ? Lr : 0), yr
```

#### 1998. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15777` → after: `L15678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15678) · [Before (L15777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15777)

```diff
-             const fe = null !== (Pe = null === (Be = Me[ee]) || void 0 === Be ? void 0 : Be.amount) && void 0 !== Pe ? Pe : 0;
+             const sr = null !== (tr = null === (pr = Lr[rr]) || void 0 === pr ? void 0 : pr.amount) && void 0 !== tr ? tr : 0;
```

#### 1999. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15784` → after: `L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15685) · [Before (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15784)

```diff
-                 children: (0, oe.jsx)(Oe.d, {
+                 children: (0, Yr.jsx)(er.b, {
```

#### 2000. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15793` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15694) · [Before (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15793)

```diff
-                 children: `+${ee.amount}`
+                 children: `+${rr.amount}`
```

#### 2001. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15806` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15707) · [Before (L15806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15806)

```diff
-       } = (0, ie.A)(), Ee = (0, me.s)(), Ne = (0, me.n)(), {
+       } = (0, qr.z)(), Kr = (0, ar.k)(), Cr = (0, ar.h)(), {
```

#### 2002. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15808` → after: `L15709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15709) · [Before (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15808)

```diff
-       } = (0, he.o)(["isTouchScreen"]), [Fe, ge] = (0, Be.useState)([]), [Ue, Ke] = (0, Be.useState)(new Map), [ke, de] = (0, Be.useState)(null), [Oe, Re] = (0, Be.useState)(null), ue = (0, Be.useRef)(null);
+       } = (0, zr.q)(["isTouchScreen"]), [kr, Sr] = (0, pr.useState)([]), [Rr, Nr] = (0, pr.useState)(new Map), [yr, Br] = (0, pr.useState)(null), [er, Zr] = (0, pr.useState)(null), vr = (0, pr.useRef)(null);
```

#### 2003. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15829` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15730) · [Before (L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15829)

```diff
-       (0, je.h)(Te("bedDestroyed"), (ee => {
+       (0, Qr.d)(dr("bedDestroyed"), (rr => {
```

#### 2004. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15840` → after: `L15741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15741) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15840)

```diff
-           title: fe(`${Se}bedDestroyed`, {
+           title: sr(`${xr}bedDestroyed`, {
```

#### 2005. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15843` → after: `L15744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15744) · [Before (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15843)

```diff
-           sub: "" === Be ? "" : fe(`${Se}byPlayer`, {
+           sub: "" === pr ? "" : sr(`${xr}byPlayer`, {
```

#### 2006. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15847` → after: `L15748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15748) · [Before (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15847)

```diff
-       })), (0, je.h)(Te("teamEliminated"), (Me => {
+       })), (0, Qr.d)(dr("teamEliminated"), (Lr => {
```

#### 2007. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15857` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15758) · [Before (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15857)

```diff
-           title: fe(`${Se}teamEliminated`, {
+           title: sr(`${xr}teamEliminated`, {
```

#### 2008. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15862` → after: `L15763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15763) · [Before (L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15862)

```diff
-       })), (0, je.h)(Te("finalKills"), (ee => {
+       })), (0, Qr.d)(dr("finalKills"), (rr => {
```

#### 2009. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15871` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15772) · [Before (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15871)

```diff
-       })), (0, je.h)(Te("upgrade"), (ee => {
+       })), (0, Qr.d)(dr("upgrade"), (rr => {
```

#### 2010. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15876-L15878` → after: `L15777-L15779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15777-L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15777-L15779) · [Before (L15876-L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15876-L15878)

```diff
-           return ae.has(Me) ? ee(`${Se}upgrade_${Me}`, {
-             level: (0, Ze.N)(Pe)
-           }) : ee("alarm" === Me && Pe >= 2 ? `${Se}upgrade_recallAlarm` : `${Se}upgrade_${Me}`)
+           return Er.has(Lr) ? rr(`${xr}upgrade_${Lr}`, {
+             level: (0, wr.X)(tr)
+           }) : rr("alarm" === Lr && tr >= 2 ? `${xr}upgrade_recallAlarm` : `${xr}upgrade_${Lr}`)
```

#### 2011. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15885` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15786) · [Before (L15885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15885)

```diff
-           title: "" === Me ? fe(`${Se}upgradeFree`, {
+           title: "" === Lr ? sr(`${xr}upgradeFree`, {
```

#### 2012. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15887` → after: `L15788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15788) · [Before (L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15887)

```diff
-           }) : fe(`${Se}upgradeBought`, {
+           }) : sr(`${xr}upgradeBought`, {
```

#### 2013. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15893` → after: `L15794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15794) · [Before (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15893)

```diff
-       })), (0, je.h)(Te("hud"), (ee => {
+       })), (0, Qr.d)(dr("hud"), (rr => {
```

#### 2014. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15898` → after: `L15799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15799) · [Before (L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15898)

```diff
-           for (const [Ne, Qe] of null !== (Ee = ue.current) && void 0 !== Ee ? Ee : []) {
+           for (const [Cr, br] of null !== (Kr = vr.current) && void 0 !== Kr ? Kr : []) {
```

#### 2015. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15906` → after: `L15807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15807) · [Before (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15906)

```diff
-               sub: fe(`${Se}phaseReached_${Ne}`)
+               sub: sr(`${xr}phaseReached_${Cr}`)
```

#### 2016. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15927-L15928` → after: `L15828-L15829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15828-L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15828-L15829) · [Before (L15927-L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15927-L15928)

```diff
-         })), ...we.values(), null !== (Me = null === ke || void 0 === ke ? void 0 : ke.until) && void 0 !== Me ? Me : 0, null !== (Pe = null === Oe || void 0 === Oe ? void 0 : Oe.until) && void 0 !== Pe ? Pe : 0].filter((ee => ee > ve));
-       return (0, kM.e)(Je.length > 0 ? Math.min(...Je) : 0), {
+         })), ...Fr.values(), null !== (Lr = null === yr || void 0 === yr ? void 0 : yr.until) && void 0 !== Lr ? Lr : 0, null !== (tr = null === er || void 0 === er ? void 0 : er.until) && void 0 !== tr ? tr : 0].filter((rr => rr > fr));
+       return (0, yL.b)(ir.length > 0 ? Math.min(...ir) : 0), {
```

#### 2017. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15938` → after: `L15839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15839) · [Before (L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15938)

```diff
-       return new Map((null !== (Me = null === (Pe = ee.wire) || void 0 === Pe ? void 0 : Pe[6]) && void 0 !== Me ? Me : []).map(((Me, Pe) => {
+       return new Map((null !== (Lr = null === (tr = rr.wire) || void 0 === tr ? void 0 : tr[6]) && void 0 !== Lr ? Lr : []).map(((Lr, tr) => {
```

#### 2018. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15947` → after: `L15848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15848) · [Before (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15947)

```diff
-         return Me ? (0, Ze.L)(Me[1]) : null
+         return Lr ? (0, wr.V)(Lr[1]) : null
```

#### 2019. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15954` → after: `L15855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15855) · [Before (L15954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15954)

```diff
-           victimName: Be(`${Se}bedRow`, {
+           victimName: pr(`${xr}bedRow`, {
```

#### 2020. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15970` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15871) · [Before (L15970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15970)

```diff
-         tag: Be(`${Se}finalTag`),
+         tag: pr(`${xr}finalTag`),
```

#### 2021. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15980-L15981` → after: `L15881-L15882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15881-L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15881-L15882) · [Before (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15980-L15981)

```diff
-       const Pe = (0, ue.c)(Me, "hud"),
-         fe = (0, me.o)(),
+       const tr = (0, vr.i)(Lr, "hud"),
+         sr = (0, ar.j)(),
```

#### 2022. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15985` → after: `L15886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15886) · [Before (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15985)

```diff
-         } = (0, ie.A)();
+         } = (0, qr.z)();
```

#### 2023. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15987` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15888) · [Before (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15987)

```diff
-         (0, Be.useEffect)((() => (0, se.s)({
+         (0, pr.useEffect)((() => (0, Vr.q)({
```

#### 2024. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15989` → after: `L15890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15890) · [Before (L15989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L15989)

```diff
-         })), [ee, Me]), (0, je.h)(Te("finalKills"), se.n)
+         })), [rr, Lr]), (0, Qr.d)(dr("finalKills"), Vr.m)
```

#### 2025. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16007-L16010` → after: `L15908-L15911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15908-L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15908-L15911) · [Before (L16007-L16010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16007-L16010)

```diff
-     var IM = Pe(41930),
-       DM = Pe(36294),
-       bM = Pe(41933),
-       vM = Pe(41941);
+     var gL = tr(41733),
+       cL = tr(36097),
+       lL = tr(41739),
+       fL = tr(41748);
```

#### 2026. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16012-L16014` → after: `L15913-L15915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15913-L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15913-L15915) · [Before (L16012-L16014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16012-L16014)

```diff
-       void: `${we}diedVoid`,
-       fall: `${we}diedFall`,
-       mob: `${we}diedMob`,
+       void: `${Fr}diedVoid`,
+       fall: `${Fr}diedFall`,
+       mob: `${Fr}diedMob`,
```

#### 2027. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16026-L16028` → after: `L15927-L15929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15927-L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15927-L15929) · [Before (L16026-L16028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16026-L16028)

```diff
-       } = (0, ie.A)(), Ee = (0, me.s)(), Ne = (0, vM.b)((0, ue.c)(Pe, "death"), Be.alive), Qe = (0, ue.c)(Pe, "hud").wire, Fe = Xe(Pe);
-       (0, DM.d)(Be.showing);
-       const [, Ue = "other", Ke = "", ke = "", de = "", Re = "", Ze = []] = null !== Ne && void 0 !== Ne ? Ne : [], Se = "player" === Ue && "" !== Ke, re = null === Qe || void 0 === Qe || null === (Me = Qe[5].find((ee => {
+       } = (0, qr.z)(), Kr = (0, ar.k)(), Cr = (0, fL.b)((0, vr.i)(tr, "death"), pr.alive), br = (0, vr.i)(tr, "hud").wire, kr = nr(tr);
+       (0, cL.e)(pr.showing);
+       const [, Rr = "other", Nr = "", yr = "", Br = "", Zr = "", wr = []] = null !== Cr && void 0 !== Cr ? Cr : [], xr = "player" === Rr && "" !== Nr, jr = null === br || void 0 === br || null === (Lr = br[5].find((rr => {
```

#### 2028. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16035` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15936) · [Before (L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16035)

```diff
-             children: (0, oe.jsx)(Oe.d, {
+             children: (0, Yr.jsx)(er.b, {
```

#### 2029. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16049` → after: `L15950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15950) · [Before (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16049)

```diff
-       }), ve = !Se && "" !== ke && fe(`${we}lastHitBy`, {
+       }), fr = !xr && "" !== yr && sr(`${Fr}lastHitBy`, {
```

#### 2030. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16060-L16062` → after: `L15961-L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15961-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15961-L15963) · [Before (L16060-L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16060-L16062)

```diff
-         }), (0, oe.jsx)(bM.c, {
-           killerId: Se ? Ke : null,
-           eyebrow: Se && fe(`${we}killedBy`),
+         }), (0, Yr.jsx)(lL.b, {
+           killerId: xr ? Nr : null,
+           eyebrow: xr && sr(`${Fr}killedBy`),
```

#### 2031. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16073` → after: `L15974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15974) · [Before (L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16073)

```diff
-             }), fe("gone" === re ? `${we}bedGoneLastLife` : `${we}bedSafe`)]
+             }), sr("gone" === jr ? `${Fr}bedGoneLastLife` : `${Fr}bedSafe`)]
```

#### 2032. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16078` → after: `L15979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15979) · [Before (L16078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16078)

```diff
-             children: fe(`${we}nothingLost`)
+             children: sr(`${Fr}nothingLost`)
```

#### 2033. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16093` → after: `L15994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15994) · [Before (L16093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16093)

```diff
-       } = (0, ie.A)();
+       } = (0, qr.z)();
```

#### 2034. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16098-L16099` → after: `L15999-L16000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R15999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L15999-L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L15999-L16000) · [Before (L16098-L16099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16098-L16099)

```diff
-           children: (0, oe.jsx)(Oe.d, {
-             itemName: `${Be} ${Me}`,
+           children: (0, Yr.jsx)(er.b, {
+             itemName: `${pr} ${Lr}`,
```

#### 2035. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16102` → after: `L16003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16003) · [Before (L16102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16102)

```diff
-         }), fe(`${we}tool_${Me}`), ": ", (0, oe.jsx)("s", {
+         }), sr(`${Fr}tool_${Lr}`), ": ", (0, Yr.jsx)("s", {
```

#### 2036. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16104` → after: `L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16005) · [Before (L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16104)

```diff
-         }), "" !== Be && ` \u2192 ${Be}`]
+         }), "" !== pr && ` \u2192 ${pr}`]
```

#### 2037. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16117-L16118` → after: `L16018-L16019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16018-L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16018-L16019) · [Before (L16117-L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16117-L16118)

```diff
-       } = (0, ie.A)(), Ne = (0, ue.c)(Pe, "hud").wire, Qe = (0, ue.c)(Pe, "eliminations"), Fe = (0, ue.c)(Pe, "leaderboard"), ge = Xe(Pe), Ue = (0, me.n)(), ke = null !== Ne && (null !== ge || "match" === Ne[0] && Ne[4]) && "" !== Ne[3];
-       if ((0, DM.d)(fe && ke), !Ne || !ke) return (0, oe.jsx)(oe.Fragment, {
+       } = (0, qr.z)(), Cr = (0, vr.i)(tr, "hud").wire, br = (0, vr.i)(tr, "eliminations"), kr = (0, vr.i)(tr, "leaderboard"), Sr = nr(tr), Rr = (0, ar.h)(), yr = null !== Cr && (null !== Sr || "match" === Cr[0] && Cr[4]) && "" !== Cr[3];
+       if ((0, cL.e)(sr && yr), !Cr || !yr) return (0, Yr.jsx)(Yr.Fragment, {
```

#### 2038. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16133` → after: `L16034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16034) · [Before (L16133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16133)

```diff
-               children: [(0, oe.jsx)(Ke.c, {
+               children: [(0, Yr.jsx)(Nr.d, {
```

#### 2039. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16135` → after: `L16036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16036) · [Before (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16135)

```diff
-               }), Ee(`${we}eliminated`)]
+               }), Kr(`${Fr}eliminated`)]
```

#### 2040. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16140` → after: `L16041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16041) · [Before (L16140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16140)

```diff
-                   children: Ee(`${we}ofTeams`, {
+                   children: Kr(`${Fr}ofTeams`, {
```

#### 2041. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16145` → after: `L16046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16046) · [Before (L16145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16145)

```diff
-                 children: Ee(`${we}teamPlaysOn`)
+                 children: Kr(`${Fr}teamPlaysOn`)
```

#### 2042. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16150` → after: `L16051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16051) · [Before (L16150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16150)

```diff
-             children: [(0, oe.jsx)(me.j, {
+             children: [(0, Yr.jsx)(ar.d, {
```

#### 2043. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16152-L16153` → after: `L16053-L16054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16053-L16054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16053-L16054) · [Before (L16152-L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16152-L16153)

```diff
-               label: Ee(`${we}finalKills`)
-             }), (0, oe.jsx)(me.j, {
+               label: Kr(`${Fr}finalKills`)
+             }), (0, Yr.jsx)(ar.d, {
```

#### 2044. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16155-L16156` → after: `L16056-L16057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16056-L16057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16056-L16057) · [Before (L16155-L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16155-L16156)

```diff
-               label: Ee(`${we}bedsBroken`)
-             }), (0, oe.jsx)(me.j, {
+               label: Kr(`${Fr}bedsBroken`)
+             }), (0, Yr.jsx)(ar.d, {
```

#### 2045. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16158` → after: `L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16059) · [Before (L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16158)

```diff
-               label: Ee(`${we}kills`)
+               label: Kr(`${Fr}kills`)
```

#### 2046. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16167-L16174` → after: `L16068-L16075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16068-L16075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16068-L16075) · [Before (L16167-L16174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16167-L16174)

```diff
-     var wM = Pe(2516),
-       JM = Pe(36260),
-       XM = Pe(39136),
-       lM = Pe(39142),
-       GM = Pe(1702),
-       VM = Pe(36108),
-       yM = Pe(5522),
-       LM = Pe(41936);
+     var FL = tr(2512),
+       iL = tr(36060),
+       nL = tr(38842),
+       DL = tr(38845),
+       TL = tr(1678),
+       JL = tr(35935),
+       WL = tr(5671),
+       PL = tr(41743);
```

#### 2047. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16181-L16185` → after: `L16082-L16086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16082-L16086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16082-L16086) · [Before (L16181-L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16181-L16185)

```diff
-       const fe = (0, ue.c)(Pe, "roundEnd"),
-         [Ee, , , Ne = ""] = null !== (Me = (0, ue.c)(Pe, "hud").wire) && void 0 !== Me ? Me : [],
-         Qe = (0, Ue.h)("localPlayerAlive"),
-         Fe = (0, Re.g)(fe.lobbyAt),
-         ge = (0, me.o)(),
+       const sr = (0, vr.i)(tr, "roundEnd"),
+         [Kr, , , Cr = ""] = null !== (Lr = (0, vr.i)(tr, "hud").wire) && void 0 !== Lr ? Lr : [],
+         br = (0, Rr.i)("localPlayerAlive"),
+         kr = (0, Zr.h)(sr.lobbyAt),
+         Sr = (0, ar.j)(),
```

#### 2048. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16189` → after: `L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16090) · [Before (L16189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16189)

```diff
-         } = (0, he.o)(["isUiHidden"]),
+         } = (0, zr.q)(["isUiHidden"]),
```

#### 2049. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16192` → after: `L16093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16093) · [Before (L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16192)

```diff
-       return (0, DM.k)(Oe), (0, oe.jsx)(VM.d, {
+       return (0, cL.l)(er), (0, Yr.jsx)(JL.c, {
```

#### 2050. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16215-L16216` → after: `L16116-L16117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16116-L16117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16116-L16117) · [Before (L16215-L16216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16215-L16216)

```diff
-       } = (0, ie.A)(), Qe = (0, lM.c)(), Fe = (0, JM.i)(), [Ue] = (0, Be.useState)((() => performance.now())), ke = (0, DM.j)(Ue), [, de, , Oe, Re, ue, Ze, Se, re, De] = Me;
-       return (0, oe.jsx)(yM.c, {
+       } = (0, qr.z)(), br = (0, DL.c)(), kr = (0, iL.h)(), [Rr] = (0, pr.useState)((() => performance.now())), yr = (0, cL.i)(Rr), [, Br, , er, Zr, vr, wr, xr, jr, cr] = Lr;
+       return (0, Yr.jsx)(WL.d, {
```

#### 2051. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16229` → after: `L16130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16130) · [Before (L16229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16229)

```diff
-             children: [(0, oe.jsx)(me.f, {
+             children: [(0, Yr.jsx)(ar.c, {
```

#### 2052. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16234` → after: `L16135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16135) · [Before (L16234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16234)

```diff
-               children: Ne(`${we}teamWins`, {
+               children: Cr(`${Fr}teamWins`, {
```

#### 2053. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16244` → after: `L16145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16145) · [Before (L16244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16244)

```diff
-               children: [(0, oe.jsx)(me.j, {
+               children: [(0, Yr.jsx)(ar.d, {
```

#### 2054. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16246-L16247` → after: `L16147-L16148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16147-L16148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16147-L16148) · [Before (L16246-L16247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16246-L16247)

```diff
-                 label: Ne(`${we}finalKills`)
-               }), (0, oe.jsx)(me.j, {
+                 label: Cr(`${Fr}finalKills`)
+               }), (0, Yr.jsx)(ar.d, {
```

#### 2055. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16249-L16250` → after: `L16150-L16151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16150-L16151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16150-L16151) · [Before (L16249-L16250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16249-L16250)

```diff
-                 label: Ne(`${we}bedsBroken`)
-               }), (0, oe.jsx)(me.j, {
+                 label: Cr(`${Fr}bedsBroken`)
+               }), (0, Yr.jsx)(ar.d, {
```

#### 2056. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16252` → after: `L16153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16153) · [Before (L16252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16252)

```diff
-                 label: Ne(`${we}kills`)
+                 label: Cr(`${Fr}kills`)
```

#### 2057. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16263-L16264` → after: `L16164-L16165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16164-L16165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16164-L16165) · [Before (L16263-L16264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16263-L16264)

```diff
-             children: [(0, oe.jsxs)(GM.K, {
-               onClick: wM.g,
+             children: [(0, Yr.jsxs)(TL.F, {
+               onClick: FL.f,
```

#### 2058. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16267` → after: `L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16168) · [Before (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16267)

```diff
-               children: [(0, oe.jsx)(Ke.c, {
+               children: [(0, Yr.jsx)(Nr.d, {
```

#### 2059. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16269-L16270` → after: `L16170-L16171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16170-L16171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16170-L16171) · [Before (L16269-L16270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16269-L16270)

```diff
-               }), " ", Ne(`${we}leave`)]
-             }), (0, oe.jsx)(GM.h, {
+               }), " ", Cr(`${Fr}leave`)]
+             }), (0, Yr.jsx)(TL.d, {
```

#### 2060. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16275` → after: `L16176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16176) · [Before (L16275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16275)

```diff
-             }), (0, oe.jsxs)(GM.o, {
+             }), (0, Yr.jsxs)(TL.j, {
```

#### 2061. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16281` → after: `L16182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16182) · [Before (L16281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16281)

```diff
-               children: [(0, oe.jsx)(LM.c, {
+               children: [(0, Yr.jsx)(PL.e, {
```

#### 2062. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16287` → after: `L16188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16188) · [Before (L16287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16287)

```diff
-           }), null !== Fe && (0, oe.jsx)(JM.h, {
+           }), null !== kr && (0, Yr.jsx)(iL.e, {
```

#### 2063. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16300` → after: `L16201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16201) · [Before (L16300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16300)

```diff
-       } = (0, ie.A)(), Qe = (0, me.s)();
+       } = (0, qr.z)(), br = (0, ar.k)();
```

#### 2064. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16306` → after: `L16207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16207) · [Before (L16306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16306)

```diff
-           children: (0, oe.jsx)(Ke.c, {
+           children: (0, Yr.jsx)(Nr.d, {
```

#### 2065. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16311` → after: `L16212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16212) · [Before (L16311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16311)

```diff
-           children: (0, oe.jsx)(me.e, {
+           children: (0, Yr.jsx)(ar.b, {
```

#### 2066. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16316` → after: `L16217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16217) · [Before (L16316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16316)

```diff
-           children: Ne(`${we}mvp`)
+           children: Cr(`${Fr}mvp`)
```

#### 2067. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16322` → after: `L16223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16223) · [Before (L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16322)

```diff
-           children: Ne(`${we}mvpStats`, {
+           children: Cr(`${Fr}mvpStats`, {
```

#### 2068. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16337` → after: `L16238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16238) · [Before (L16337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16337)

```diff
-       } = (0, ie.A)();
+       } = (0, qr.z)();
```

#### 2069. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16360` → after: `L16261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16261) · [Before (L16360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16360)

```diff
-       const Ne = "lobby" !== (null !== (Me = null === (Pe = (0, ue.c)(fe, "hud").wire) || void 0 === Pe ? void 0 : Pe[0]) && void 0 !== Me ? Me : "lobby");
+       const Cr = "lobby" !== (null !== (Lr = null === (tr = (0, vr.i)(sr, "hud").wire) || void 0 === tr ? void 0 : tr[0]) && void 0 !== Lr ? Lr : "lobby");
```

#### 2070. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16362` → after: `L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16263) · [Before (L16362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16362)

```diff
-         const ee = (0, Ee.R)((ee => (0, oe.jsx)(AM, {
+         const rr = (0, Kr.N)((rr => (0, Yr.jsx)(HL, {
```

#### 2071. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16366` → after: `L16267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16267) · [Before (L16366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16366)

```diff
-           Me = (0, Ee.K)(((ee, Me) => (0, oe.jsx)(oM, {
+           Lr = (0, Kr.G)(((rr, Lr) => (0, Yr.jsx)(YL, {
```

#### 2072. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16398` → after: `L16299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16299) · [Before (L16398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16398)

```diff
-             placeAgainstBeds: (0, Ne.b)()
+             placeAgainstBeds: (0, Cr.d)()
```

#### 2073. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16401` → after: `L16302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16302) · [Before (L16401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16401)

```diff
-             Fe = ee, document.body.classList.add(qM), Ke = (0, Qe.d)(Fe), Ue = (0, Ee.S)((0, Be.createElement)(HM, {
+             kr = rr, document.body.classList.add(ML), Nr = (0, br.h)(kr), Rr = (0, Kr.P)((0, pr.createElement)(XL, {
```

#### 2074. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16416` → after: `L16317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16317) · [Before (L16416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16416)

```diff
-             if (ge.ZK(ee, Me), ee === fe) {
+             if (Sr.WN(rr, Lr), rr === sr) {
```

#### 2075. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16432` → after: `L16333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16333) · [Before (L16432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16432)

```diff
-   41943: (ee, Me, Pe) => {
+   41755: (rr, Lr, tr) => {
```

#### 2076. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16448` → after: `L16349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16349) · [Before (L16448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16448)

```diff
-   41945: (ee, Me, Pe) => {
+   41757: (rr, Lr, tr) => {
```

#### 2077. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16455` → after: `L16356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16356) · [Before (L16455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16455)

```diff
-     var Ne = Pe(41061);
+     var Cr = tr(40780);
```

#### 2078. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16458` → after: `L16359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16359) · [Before (L16458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16458)

```diff
-         this.api = ee, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Ne.b(ee, {
+         this.api = rr, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new Cr.d(rr, {
```

#### 2079. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16464` → after: `L16365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16365) · [Before (L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16464)

```diff
-         if (ee.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${ee.id} with < 2 waypoints`);
+         if (rr.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${rr.id} with < 2 waypoints`);
```

#### 2080. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16466` → after: `L16367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16367) · [Before (L16466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16466)

```diff
-         if (!Me) return void(this.unshown.has(ee.itemName) || (this.unshown.add(ee.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${ee.itemName}"`)));
+         if (!Lr) return void(this.unshown.has(rr.itemName) || (this.unshown.add(rr.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${rr.itemName}"`)));
```

#### 2081. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16536` → after: `L16437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16437) · [Before (L16536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16536)

```diff
-         null === (ee = this.pipeVisualizer) || void 0 === ee || ee.JI()
+         null === (rr = this.pipeVisualizer) || void 0 === rr || rr.sH()
```

#### 2082. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16541` → after: `L16442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16442) · [Before (L16541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16541)

```diff
-         const Fe = null === (Qe = this.api.Pfe(ee)) || void 0 === Qe ? void 0 : Qe.name;
+         const kr = null === (br = this.api.csr(rr)) || void 0 === br ? void 0 : br.name;
```

#### 2083. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16545` → after: `L16446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16446) · [Before (L16545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16545)

```diff
-     var Ke = Pe(41948);
+     var Nr = tr(41759);
```

#### 2084. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16562-L16563` → after: `L16463-L16464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16463-L16464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16463-L16464) · [Before (L16562-L16563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16562-L16563)

```diff
-         IK: () => {
-           Be.JI()
+         ON: () => {
+           pr.sH()
```

#### 2085. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16570` → after: `L16471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16471) · [Before (L16570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16570)

```diff
-   41951: (ee, Me, Pe) => {
+   41765: (rr, Lr, tr) => {
```

#### 2086. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16573-L16574` → after: `L16474-L16475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16474-L16475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16474-L16475) · [Before (L16573-L16574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16573-L16574)

```diff
-       g: () => Ne,
-       i: () => Qe
+       e: () => Cr,
+       g: () => br
```

#### 2087. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16576-L16577` → after: `L16477-L16478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16477-L16478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16477-L16478) · [Before (L16576-L16577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16576-L16577)

```diff
-     var Be = Pe(41953),
-       fe = Pe(26);
+     var pr = tr(41774),
+       sr = tr(33);
```

#### 2088. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16592` → after: `L16493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16493) · [Before (L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16592)

```diff
-         const Ee = Be.f[Me];
+         const Kr = pr.g[Lr];
```

#### 2089. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16598` → after: `L16499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16499) · [Before (L16598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16598)

```diff
-         this.cU({
+         this.qN({
```

#### 2090. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16610` → after: `L16511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16511) · [Before (L16610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16610)

```diff
-         const fe = Be.j[Me];
+         const sr = pr.k[Lr];
```

#### 2091. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16616` → after: `L16517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16517) · [Before (L16616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16616)

```diff
-             }), null === this.view.reward) this.cU({
+             }), null === this.view.reward) this.qN({
```

#### 2092. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16618` → after: `L16519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16519) · [Before (L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16618)

```diff
-             reward: null !== (Ee = this.queued.shift()) && void 0 !== Ee ? Ee : null
+             reward: null !== (Kr = this.queued.shift()) && void 0 !== Kr ? Kr : null
```

#### 2093. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16632` → after: `L16533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16533) · [Before (L16632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16632)

```diff
-           this.rewardTimer = null, this.cU({
+           this.rewardTimer = null, this.qN({
```

#### 2094. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16634` → after: `L16535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16535) · [Before (L16634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16634)

```diff
-             reward: null !== (ee = this.queued.shift()) && void 0 !== ee ? ee : null
+             reward: null !== (rr = this.queued.shift()) && void 0 !== rr ? rr : null
```

#### 2095. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16642` → after: `L16543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16543) · [Before (L16642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16642)

```diff
-         this.view = ee, fe.i.cU(Ee, ee)
+         this.view = rr, sr.l.qN(Kr, rr)
```

#### 2096. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16646` → after: `L16547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16547) · [Before (L16646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16646)

```diff
-   41948: (ee, Me, Pe) => {
+   41759: (rr, Lr, tr) => {
```

#### 2097. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16650` → after: `L16551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16551) · [Before (L16650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16650)

```diff
-     var Be = Pe(59);
+     var pr = tr(72);
```

#### 2098. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16654-L16657` → after: `L16555-L16558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16555-L16558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16555-L16558) · [Before (L16654-L16657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16654-L16657)

```diff
-     var Qe = Pe(1933),
-       Fe = Pe(3847),
-       ge = Pe(3547),
-       Ue = Pe(41951);
+     var br = tr(1905),
+       kr = tr(3966),
+       Sr = tr(3672),
+       Rr = tr(41765);
```

#### 2099. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16665` → after: `L16566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16566) · [Before (L16665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16665)

```diff
-           !ee || Me || ke || "loading" === Ke || (Me = !0, (0, Qe.f)({
+           !rr || Lr || yr || "loading" === Nr || (Lr = !0, (0, br.e)({
```

#### 2100. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16670` → after: `L16571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16571) · [Before (L16670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16670)

```diff
-         de = new Ue.i;
+         Br = new Rr.g;
```

#### 2101. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16674` → after: `L16575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16575) · [Before (L16674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16674)

```diff
-           Pe.e(183).then((() => Pe(55414))).then((ee => {
+           tr.e(183).then((() => tr(55024))).then((rr => {
```

#### 2102. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16678` → after: `L16579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16579) · [Before (L16678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16678)

```diff
-             ke || (me = (0, ge.S)((0, Be.createElement)(Me, {
+             yr || (ar = (0, Sr.P)((0, pr.createElement)(Lr, {
```

#### 2103. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16682` → after: `L16583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16583) · [Before (L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16682)

```diff
-             ke || (Ke = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, Fe.i)(ee) ? " (chunk load failed)" : ""), ee))
+             yr || (Nr = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, kr.f)(rr) ? " (chunk load failed)" : ""), rr))
```

#### 2104. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16695` → after: `L16596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16596) · [Before (L16695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16695)

```diff
-   41961: (ee, Me, Pe) => {
+   41778: (rr, Lr, tr) => {
```

#### 2105. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16711` → after: `L16612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16612) · [Before (L16711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16711)

```diff
-   42100: (ee, Me, Pe) => {
+   41923: (rr, Lr, tr) => {
```

#### 2106. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16731` → after: `L16632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16632) · [Before (L16731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16731)

```diff
-   42104: (ee, Me, Pe) => {
+   41929: (rr, Lr, tr) => {
```

#### 2107. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16747` → after: `L16648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16648) · [Before (L16747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16747)

```diff
-   42113: (ee, Me, Pe) => {
+   41932: (rr, Lr, tr) => {
```
