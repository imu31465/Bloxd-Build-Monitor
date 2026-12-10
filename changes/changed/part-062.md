# Changed — Bundle Modifications Report (Part 062 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `62 / 76` (**394** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 061](part-061.md) · [Part 063 →](part-063.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3)

#### 13. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L106-L107` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107)

```diff
-         this.output = new qt.d({
-           format: new ot.k({
+         this.output = new Dr.c({
+           format: new pr.f({
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118)

```diff
-           target: new It.d
-         }), this.source = new Qt.j(tt), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new Kr.f
+         }), this.source = new Lr.k(rr), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (tt = this.addingTimestampUs) && void 0 !== tt ? tt : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (rr = this.addingTimestampUs) && void 0 !== rr ? rr : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     ht(44270);
+     or(40862);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== Rt && (null === ht || Rt.partsLanded > ht.partsLanded) ? Rt : ht
+       return void 0 !== xr && (null === or || xr.partsLanded > or.partsLanded) ? xr : or
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${et} in time; uploading it from the journal.`, Ut), pt = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${gr} in time; uploading it from the journal.`, dr), Wr = null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${pt.recordingId}; trying again later.`, Qt), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${Wr.recordingId}; trying again later.`, Lr), {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === ht ? tt : Math.max(tt, ht + 1)
+             return null === or ? rr : Math.max(rr, or + 1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 rt = null !== (At = null !== (bt = null === Tt || void 0 === Tt ? void 0 : Tt.completeUntilUs) && void 0 !== bt ? bt : null === mt || void 0 === mt ? void 0 : mt.completeUntilUs) && void 0 !== At ? At : null,
+                 Br = null !== (Vr = null !== (Zr = null === Sr || void 0 === Sr ? void 0 : Sr.completeUntilUs) && void 0 !== Zr ? Zr : null === nr || void 0 === nr ? void 0 : nr.completeUntilUs) && void 0 !== Vr ? Vr : null,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === rt ? kt : kt.filter((tt => tt.timestampUs >= rt))),
+                 }(null === Br ? Xr : Xr.filter((rr => rr.timestampUs >= Br))),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (ht = pt.nextDomSequence) && void 0 !== ht ? ht : 0);
+           }), null !== (or = Wr.nextDomSequence) && void 0 !== or ? or : 0);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${pt.recordingId} from its journal.`, Qt)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${Wr.recordingId} from its journal.`, Lr)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 Lt = null !== (mt = null === ht || void 0 === ht ? void 0 : ht.sequence) && void 0 !== mt ? mt : et.nextSequence;
+                 mr = null !== (nr = null === or || void 0 === or ? void 0 : or.sequence) && void 0 !== nr ? nr : gr.nextSequence;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${pt.recordingId} from its journal.`, Qt)
+               console.warn(`Session replay couldn't drop what it sent of ${Wr.recordingId} from its journal.`, Lr)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501)

```diff
-           Gt = (0, rt.f)(pt.uploadToken, Ut, At, tt.nowMs());
+           Rr = (0, Br.j)(Wr.uploadToken, dr, Vr, rr.nowMs());
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var ut = ht(44321),
-       Pt = ht(44328);
+     var cr = or(40902),
+       br = or(40913);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L554-L556` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L555) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L556)

```diff
-       if (!Tt.b.supported || void 0 === tt) return;
-       const pt = new Tt.b,
-         ht = new ut.b,
+       if (!Sr.e.supported || void 0 === rr) return;
+       const Wr = new Sr.e,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${Lt.recordingId}; forgetting it.`, ht), Rt = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${mr.recordingId}; forgetting it.`, or), xr = {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${Lt.recordingId}'s journal.`, ht)
+               console.warn(`Session replay couldn't forget ${mr.recordingId}'s journal.`, or)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new Pt.f((null !== (pt = tt.endpoints) && void 0 !== pt ? pt : (0, Ut.d)()).segmentUploadUrl, {
+             return new br.e((null !== (Wr = rr.endpoints) && void 0 !== Wr ? Wr : (0, dr.b)()).segmentUploadUrl, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, mt.b)((null !== (ht = tt.endpoints) && void 0 !== ht ? ht : (0, Ut.d)()).manifestUrl, pt)
+             return (0, nr.b)((null !== (or = rr.endpoints) && void 0 !== or ? or : (0, dr.b)()).manifestUrl, Wr)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611)

```diff
-             await tt.request((0, Ot.s)(pt), {
+             await rr.request((0, Er.y)(Wr), {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617)

```diff
-           postTimeline: rt.b,
+           postTimeline: Br.d,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619)

```diff
-           packDom: tt => Gt.pack(tt).catch((() => (0, bt.b)(tt))),
+           packDom: rr => Rr.pack(rr).catch((() => (0, Zr.c)(rr))),
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (pt = tt.lateUploadUntilMs) && void 0 !== pt ? pt : tt.expiresAtMs + Lt.h
+             return null !== (Wr = rr.lateUploadUntilMs) && void 0 !== Wr ? Wr : rr.expiresAtMs + mr.e
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630)

```diff
-       for (const Lt of et) "live" !== Lt.outcome && console.info(`Session replay: ${Lt.outcome} what an earlier page load left of ${Lt.recordingId} (${Lt.videoSegments} video, ${Lt.telemetrySegments} telemetry, ${Lt.domSegments} page recording, ${Lt.timelineEvents} timeline event … [truncated]
+       for (const mr of gr) "live" !== mr.outcome && console.info(`Session replay: ${mr.outcome} what an earlier page load left of ${mr.recordingId} (${mr.videoSegments} video, ${mr.telemetrySegments} telemetry, ${mr.domSegments} page recording, ${mr.timelineEvents} timeline event … [truncated]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634)

```diff
-   44373: (tt, pt, ht) => {
+   40972: (rr, Wr, or) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L636-L638` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638) · [Before (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638)

```diff
-       b: () => Gt,
-       e: () => Ut,
-       f: () => bt
+       d: () => Rr,
+       f: () => dr,
+       j: () => Zr
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641)

```diff
-     var Lt = ht(44301),
-       Rt = ht(1434);
+     var mr = or(40887),
+       xr = or(1354);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645)

```diff
-       const At = (0, Lt.i)(JSON.stringify({
+       const Vr = (0, mr.k)(JSON.stringify({
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654)

```diff
-         const pt = (0, Lt.i)(JSON.stringify(et)) + 1;
+         const Wr = (0, mr.k)(JSON.stringify(gr)) + 1;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680)

```diff
-       const Lt = (0, Rt.t)(At);
+       const mr = (0, xr.u)(Vr);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688)

```diff
-             signal: void 0 === ht ? Lt : (0, Rt.j)([Lt, ht])
+             signal: void 0 === or ? mr : (0, xr.j)([mr, or])
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694)

```diff
-         return "refused" === bt || "dropped" === bt ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gt&&void 0!==Gt?Gt:At.status}`), bt) : "sent" === bt ? "uploaded" : "retryLater"
+         return "refused" === Zr || "dropped" === Zr ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Rr&&void 0!==Rr?Rr:Vr.status}`), Zr) : "sent" === Zr ? "uploaded" : "retryLater"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700)

```diff
-   44463: () => {}
+   41069: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258)

#### 1. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L1-L2)

```diff
- export const id = 72;
- export const ids = [72];
+ export const id = 73;
+ export const ids = [73];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L4-L8)

```diff
-   57917: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       POLL_MS: () => Rt,
-       SpawnDebug: () => Gt,
-       WATCH_MS: () => At
+   54230: (rr, Wr, or) => {
+     or.d(Wr, {
+       SpawnDebug: () => dr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L10-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L8-L9) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L10-L12)

```diff
-     var Lt = ht(2792);
-     const Rt = 250,
-       At = 6e4;
+     var mr = or(2763);
+     const xr = 6e4;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L15` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L12) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L15)

```diff
-       return `${tt[0].toFixed(1)}, ${tt[1].toFixed(1)}, ${tt[2].toFixed(1)}`
+       return `${rr[0].toFixed(1)}, ${rr[1].toFixed(1)}, ${rr[2].toFixed(1)}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L30` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L27) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L30)

```diff
-         }), Rt)
+         }), 250)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L33` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L30) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L33)

```diff
-         null !== this.timer && this.spawnMs >= 0 && (0, Lt.j)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
+         null !== this.timer && this.spawnMs >= 0 && (0, mr.k)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L49-L50` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L46-L47) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L49-L50)

```diff
-             (0, Lt.j)("spawn", `spawn at ${bt(pt)}, ${Math.round(tt-this.joinedMs)} ms after join: chunk ${Ut(ht)}, chunk under ${Ut(Rt)}`), ht && Rt && this.stop()
-           } else tt - this.joinedMs >= At && ((0, Lt.j)("spawn", `no spawn position ${At/1e3} s after join`), this.stop());
+             (0, mr.k)("spawn", `spawn at ${Vr(Wr)}, ${Math.round(rr-this.joinedMs)} ms after join: chunk ${Zr(or)}, chunk under ${Zr(xr)}`), or && xr && this.stop()
+           } else rr - this.joinedMs >= xr && ((0, mr.k)("spawn", "no spawn position 60 s after join"), this.stop());
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L54` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L51) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L54)

```diff
-         if (Rt && Gt)(0, Lt.j)("spawn", `chunk and chunk under stored ${Math.round(tt-this.spawnMs)} ms after spawn, at ${bt(pt)}`), this.stop();
+         if (dr && Rr)(0, mr.k)("spawn", `chunk and chunk under stored ${Math.round(rr-this.spawnMs)} ms after spawn, at ${Vr(Wr)}`), this.stop();
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L56-L57` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L53-L54) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L56-L57)

```diff
-           const tt = ht ? `at ${bt(pt)}: chunk ${Ut(Rt)}, chunk under ${Ut(Gt)}` : "position unknown";
-           (0, Lt.j)("spawn", `chunks still not both stored ${At/1e3} s after spawn, ${tt}`), this.stop()
+           const rr = or ? `at ${Vr(Wr)}: chunk ${Zr(dr)}, chunk under ${Zr(Rr)}` : "position unknown";
+           (0, mr.k)("spawn", `chunks still not both stored 60 s after spawn, ${rr}`), this.stop()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L1-L2)

```diff
- export const id = 73;
- export const ids = [73];
+ export const id = 74;
+ export const ids = [74];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   6961: (tt, pt, ht) => {
+   6808: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L6-L7)

```diff
-       A: () => Rt,
-       E: () => Ot,
+       B: () => Br,
+       F: () => Kr,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L11` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L12) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L11)

```diff
-       N: () => It,
+       O: () => zr,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L13-L16` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L14-L15) · [Before (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L13-L16)

```diff
-       V: () => Dt,
-       Y: () => qt,
-       _: () => At,
-       bb: () => it,
+       b: () => Rr,
+       d: () => gr,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L18-L20` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L17-L20) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L18-L20)

```diff
-       eb: () => ot,
-       i: () => et,
-       m: () => kt,
+       g: () => mr,
+       k: () => Nr,
+       l: () => dr,
+       n: () => nr,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L23-L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L23-L24)

```diff
-       s: () => Ut,
-       u: () => mt,
+       v: () => Ur,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return tt.replace(`\nvec3 ${Rt} = vec3(0);\n`, `\nout vec3 ${Rt};\n`)
+       return rr.replace(`\nvec3 ${xr} = vec3(0);\n`, `\nout vec3 ${xr};\n`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
+       return null === rr.name ? `#${rr.id}` : `#${rr.id} ${rr.name}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   6967: (tt, pt, ht) => {
+   6817: (rr, Wr, or) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L148-L149` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L148) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L148-L149)

```diff
-       b: () => Rt,
-       f: () => At,
+       e: () => xr,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L151` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L150-L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L151)

```diff
-       i: () => Ut
+       i: () => Zr,
+       j: () => dr
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var Lt = ht(6975);
+     var mr = or(6820);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L163)

```diff
-         tt[pt] = At, (0, Lt.v)(At, Rt)
+         rr[Wr] = Vr, (0, mr.k)(Vr, xr)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   58749: (tt, pt, ht) => {
+   54222: (rr, Wr, or) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var Lt = ht(7145),
-       Rt = ht(2792),
-       At = ht(6417),
-       bt = ht(6961),
-       Ut = ht(6967);
+     var mr = or(7003),
+       xr = or(2763),
+       Vr = or(6254),
+       Zr = or(6808),
+       dr = or(6817);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case Ot:
-         case rt:
-         case ft:
+         case Er:
+         case Br:
+         case Nr:
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case Kt:
-         case it:
-         case qt:
-         case ot:
+         case Ur:
+         case zr:
+         case Dr:
+         case pr:
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case It:
+         case Kr:
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case Qt:
-           case Yt:
-           case Bt:
+           case Lr:
+           case lr:
+           case Qr:
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case Dt:
-           case Mt:
+           case Fr:
+           case ar:
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case Ct:
-           case jt:
+           case Cr:
+           case Ar:
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (pt = lt.get(tt)) && void 0 !== pt ? pt : 4
+       return null !== (Wr = fr.get(rr)) && void 0 !== Wr ? Wr : 4
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         At = ht > 0 ? ht : Rt - pt;
+         Vr = or > 0 ? or : xr - Wr;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof tt ? tt : 0
+       return "number" === typeof rr ? rr : 0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const et = null !== (pt = null === (ht = tt.constructor) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : "image",
+           const gr = null !== (Wr = null === (or = rr.constructor) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : "image",
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             mt = null !== (Lt = null !== (Rt = null !== (At = kt.naturalWidth) && void 0 !== At ? At : kt.videoWidth) && void 0 !== Rt ? Rt : kt.displayWidth) && void 0 !== Lt ? Lt : kt.width,
-             Tt = null !== (bt = null !== (Ut = null !== (Gt = kt.naturalHeight) && void 0 !== Gt ? Gt : kt.videoHeight) && void 0 !== Ut ? Ut : kt.displayHeight) && void 0 !== bt ? bt : kt.height;
+             nr = null !== (mr = null !== (xr = null !== (Vr = Xr.naturalWidth) && void 0 !== Vr ? Vr : Xr.videoWidth) && void 0 !== xr ? xr : Xr.displayWidth) && void 0 !== mr ? mr : Xr.width,
+             Sr = null !== (Zr = null !== (dr = null !== (Rr = Xr.naturalHeight) && void 0 !== Rr ? Rr : Xr.videoHeight) && void 0 !== dr ? dr : Xr.displayHeight) && void 0 !== Zr ? Zr : Xr.height;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         et = "number" === typeof Lt ? Lt : null !== (At = null === Gt || void 0 === Gt ? void 0 : Gt.width) && void 0 !== At ? At : 0,
-         kt = "number" === typeof Rt ? Rt : null !== (bt = null === Gt || void 0 === Gt ? void 0 : Gt.height) && void 0 !== bt ? bt : 0;
+         gr = "number" === typeof mr ? mr : null !== (Vr = null === Rr || void 0 === Rr ? void 0 : Rr.width) && void 0 !== Vr ? Vr : 0,
+         Xr = "number" === typeof xr ? xr : null !== (Zr = null === Rr || void 0 === Rr ? void 0 : Rr.height) && void 0 !== Zr ? Zr : 0;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (Ut = null === Gt || void 0 === Gt ? void 0 : Gt.kind) && void 0 !== Ut ? Ut : "image"
+         kind: null !== (dr = null === Rr || void 0 === Rr ? void 0 : Rr.kind) && void 0 !== dr ? dr : "image"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof tt ? tt : Wt(tt),
+         bytes: "number" === typeof rr ? rr : hr(rr),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L383)

```diff
-       wt = ["at", "tag", "fm", "w", "h", "bytes", "callMs"],
+       qr = ["at", "tag", "Fn", "w", "h", "bytes", "callMs"],
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L447)

```diff
-           Jt(tt, pt, ((tt, pt, Lt) => (this.counted(tt) && ht(tt, pt), (0, Ut.g)(Lt, tt, pt))))
+           Pr(rr, Wr, ((rr, Wr, mr) => (this.counted(rr) && or(rr, Wr), (0, dr.i)(mr, rr, Wr))))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L449)

```diff
-         Jt(tt, "fenceSync", ((tt, pt, ht) => (this.main = tt, (0, Ut.g)(ht, tt, pt))));
+         Pr(rr, "fenceSync", ((rr, Wr, or) => (this.main = rr, (0, dr.i)(or, rr, Wr))));
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L452)

```diff
-           const Rt = (0, Ut.g)(ht, tt, pt),
+           const xr = (0, dr.i)(or, rr, Wr),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L458)

```diff
-           this.unit = ht - bt.p.TEXTURE0
+           this.unit = or - Zr.g.TEXTURE0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           pt[0] === bt.p.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Lt : this.elements.set(this.vao, Lt) : this.buffers.set(pt[0], Lt)
+           Wr[0] === Zr.g.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = mr : this.elements.set(this.vao, mr) : this.buffers.set(Wr[0], mr)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== ht && void 0 !== ht ? ht : null
+           this.frame.binds++, this.vao = null !== or && void 0 !== or ? or : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== ht && void 0 !== ht ? ht : null
+           this.frame.binds++, this.program = null !== or && void 0 !== or ? or : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L478-L479)

```diff
-           if (this.frame.binds++, ht !== bt.p.FRAMEBUFFER && ht !== bt.p.DRAW_FRAMEBUFFER) return;
-           const Rt = null !== Lt && void 0 !== Lt ? Lt : null;
+           if (this.frame.binds++, or !== Zr.g.FRAMEBUFFER && or !== Zr.g.DRAW_FRAMEBUFFER) return;
+           const xr = null !== mr && void 0 !== mr ? mr : null;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L497)

```diff
-           const Lt = (0, Ut.g)(ht, tt, pt);
+           const mr = (0, dr.i)(or, rr, Wr);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== Rt && void 0 !== Rt && Rt.link && null === Rt.link[Et] && (Rt.link[Et] = Lt), this.pipes.push([Lt, null !== (tt = null === Rt || void 0 === Rt ? void 0 : Rt.name) && void 0 !== tt ? tt : "?", null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.id) && void 0 … [truncated]
+         null !== xr && void 0 !== xr && xr.link && null === xr.link[yr] && (xr.link[yr] = mr), this.pipes.push([mr, null !== (rr = null === xr || void 0 === xr ? void 0 : xr.name) && void 0 !== rr ? rr : "?", null !== (Wr = null === xr || void 0 === xr ? void 0 : xr.id) && void 0 … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L521)

```diff
-               return (0, Ut.g)(At, pt, Rt)
+               return (0, dr.i)(Vr, Wr, xr)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L544)

```diff
-             if (!this.counted(tt)) return (0, Ut.g)(Rt, tt, Lt);
+             if (!this.counted(rr)) return (0, dr.i)(xr, rr, mr);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L546)

```diff
-               bt = (0, Ut.g)(Rt, tt, Lt);
+               Zr = (0, dr.i)(xr, rr, mr);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([yt(Lt), At, ht.kind ? `${tt}:${ht.kind}` : tt, ht.w, ht.h, ht.bytes, yt(Rt)])
+             this.ups.push([Mr(mr), Vr, or.kind ? `${rr}:${or.kind}` : rr, or.w, or.h, or.bytes, Mr(xr)])
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L564)

```diff
-         if (tt.startsWith("buffer")) ht = pt !== bt.p.ELEMENT_ARRAY_BUFFER ? this.buffers.get(pt) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
+         if (rr.startsWith("buffer")) or = Wr !== Zr.g.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Wr) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L566)

```diff
-           const tt = pt > bt.p.TEXTURE_CUBE_MAP && pt <= bt.p.TEXTURE_CUBE_MAP + 7 ? bt.p.TEXTURE_CUBE_MAP : pt;
+           const rr = Wr > Zr.g.TEXTURE_CUBE_MAP && Wr <= Zr.g.TEXTURE_CUBE_MAP + 7 ? Zr.g.TEXTURE_CUBE_MAP : Wr;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const At = null !== (ht = this.attached.get(Lt)) && void 0 !== ht ? ht : [];
+           const Vr = null !== (or = this.attached.get(mr)) && void 0 !== or ? or : [];
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const Rt = null !== (ht = this.programs.get(Lt)) && void 0 !== ht ? ht : {
+           const xr = null !== (or = this.programs.get(mr)) && void 0 !== or ? or : {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L591-L592) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L591-L592)

```diff
-           const Rt = pt[1] === bt.p.LINK_STATUS && this.counted(tt) ? this.programs.get(pt[0]) : void 0;
-           if (null !== (null === Rt || void 0 === Rt || null === (Lt = Rt.link) || void 0 === Lt ? void 0 : Lt[Vt])) return (0, Ut.g)(ht, tt, pt);
+           const xr = Wr[1] === Zr.g.LINK_STATUS && this.counted(rr) ? this.programs.get(Wr[0]) : void 0;
+           if (null !== (null === xr || void 0 === xr || null === (mr = xr.link) || void 0 === mr ? void 0 : mr[Tr])) return (0, dr.i)(or, rr, Wr);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L594)

```diff
-             Gt = (0, Ut.g)(ht, tt, pt),
+             Rr = (0, dr.i)(or, rr, Wr),
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const Rt of null !== (pt = this.attached.get(tt)) && void 0 !== pt ? pt : []) {
+         for (const xr of null !== (Wr = this.attached.get(rr)) && void 0 !== Wr ? Wr : []) {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const tt = null === (ht = bt.G.exec(null !== (Lt = this.sources.get(Rt)) && void 0 !== Lt ? Lt : "")) || void 0 === ht ? void 0 : ht[1];
+           const rr = null === (or = Zr.v.exec(null !== (mr = this.sources.get(xr)) && void 0 !== mr ? mr : "")) || void 0 === or ? void 0 : or[1];
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L611)

```diff
-       (0, Ut.i)(tt, pt, (tt => function() {
+       (0, dr.j)(rr, Wr, (rr => function() {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = tt, this.ZY = pt, this.rows = new vt(Lp, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Pm = () => {
+         this.clock = rr, this.hK = Wr, this.rows = new Ir(oW, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.yn = () => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L665)

```diff
-           this.lastRan = tt, this.ZY(tt, pt), tt >= this.stopAtMs ? this.timer = null : this.schedule()
+           this.lastRan = rr, this.hK(rr, Wr), rr >= this.stopAtMs ? this.timer = null : this.schedule()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Pm, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.yn, 4)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(Lt) && ht ? Lt : null
+         this.run = this.rows.push(mr) && or ? mr : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var Ap = ht(1589);
+     var xW = or(1552);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const pt = String(null !== tt && void 0 !== tt ? tt : ""),
+       const Wr = String(null !== rr && void 0 !== rr ? rr : ""),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (ht < 0 ? pt : pt.slice(0, ht)).slice(0, 300)
+       return (or < 0 ? Wr : Wr.slice(0, or)).slice(0, 300)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const pt = String(null !== tt && void 0 !== tt ? tt : "");
+       const Wr = String(null !== rr && void 0 !== rr ? rr : "");
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L721)

```diff
-       return tt.supported = null !== (0, Ap.b)("long-animation-frame", (pt => {
+       return rr.supported = null !== (0, xW.c)("long-animation-frame", (Wr => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (pt = tt.name) && void 0 !== pt ? pt : "").slice(0, 80), mp(tt.invoker), String(null !== (ht = tt.invokerType) && void 0 !== ht ? ht : ""), kp(tt.sourceURL), String(null !== (Lt = tt.sourceFunctionName) && void 0 !== Lt ? Lt : "").slice(0, 120) … [truncated]
+             return [String(null !== (Wr = rr.name) && void 0 !== Wr ? Wr : "").slice(0, 80), XW(rr.invoker), String(null !== (or = rr.invokerType) && void 0 !== or ? or : ""), gW(rr.sourceURL), String(null !== (mr = rr.sourceFunctionName) && void 0 !== mr ? mr : "").slice(0, 120) … [truncated]
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = tt, this.clock = ht, this.options = Rt, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Pm =  … [truncated]
+         this.gl = rr, this.clock = or, this.options = xr, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.yn =  … [truncated]
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new pp(pt), this.heartbeat = new Rp(ht, this.Pm), tt.onTargetSwitch = this.targetSwitch, tt.onBigUpload = this.bigUpload;
+         }, this.fences = new rW(Wr), this.heartbeat = new mW(or, this.yn), rr.onTargetSwitch = this.targetSwitch, rr.onBigUpload = this.bigUpload;
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const bt = tt.headerWord(Lt.K.FrameIndex);
+         const Zr = rr.headerWord(mr.H.FrameIndex);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L799)

```diff
-         const Ut = tt.headerWord(Lt.K.Pacing) & Lt.gb.AheadMask,
+         const dr = rr.headerWord(mr.H.Pacing) & mr.ab.AheadMask,
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L830)

```diff
-       (0, At.f)().stallLabels = "1";
+       (0, Vr.e)().stallLabels = "1";
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L836)

```diff
-           segFences: "0" !== (0, Rt.k)("stallSegs")
+           segFences: "0" !== (0, xr.n)("stallSegs")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905bR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905b) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L1-L2)

```diff
- export const id = 74;
- export const ids = [74];
+ export const id = 75;
+ export const ids = [75];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   58818: (tt, pt, ht) => {
+   54297: (rr, Wr, or) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L1-L2)

```diff
- export const id = 75;
- export const ids = [75];
+ export const id = 76;
+ export const ids = [76];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   58796: (tt, pt, ht) => {
+   54268: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var Lt = ht(1429),
-       Rt = ht(39),
-       At = ht(58780);
+     var mr = or(1343),
+       xr = or(37),
+       Vr = or(54251);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L13)

```diff
-       const ht = new At.d({
+       const or = new Vr.c({
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const pt = await fetch(`${Lt.clientSideServerUrls.texturePackUrl}/${tt}.json`, {
+           const Wr = await fetch(`${mr.clientSideServerUrls.texturePackUrl}/${rr}.json`, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!pt.ok) throw new Error(`fetching texture pack ${tt} answered HTTP ${pt.status}`);
+           if (!Wr.ok) throw new Error(`fetching texture pack ${rr} answered HTTP ${Wr.status}`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, At.g)(ht), ht
+       return (0, Vr.e)(or), or
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L1-L2)

```diff
- export const id = 76;
- export const ids = [76];
+ export const id = 77;
+ export const ids = [77];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   37625: (tt, pt, ht) => {
+   37604: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L6-L7)

```diff
-       announceStoredTexturePack: () => Rt.c,
-       takeOneShotTexturePack: () => Lt.h
+       announceStoredTexturePack: () => xr.b,
+       takeOneShotTexturePack: () => mr.g
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var Lt = ht(37629),
-       Rt = ht(37634)
+     var mr = or(37607),
+       xr = or(37609)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   37634: (tt, pt, ht) => {
+   37609: (rr, Wr, or) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L14-L15)

```diff
-       c: () => Rt,
-       f: () => At
+       b: () => xr,
+       e: () => Vr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var Lt = ht(5653);
+     var mr = or(5606);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L23)

```diff
-         const pt = new BroadcastChannel(Lt.l);
+         const Wr = new BroadcastChannel(mr.j);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof pt ? pt : null
+       return "string" === typeof Wr ? Wr : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   37629: (tt, pt, ht) => {
+   37607: (rr, Wr, or) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L40-L42` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L40-L42) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L40-L42)

```diff
-       c: () => bt,
-       g: () => Rt,
-       h: () => At
+       d: () => Zr,
+       f: () => xr,
+       g: () => Vr
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var Lt = ht(5653);
+     var mr = or(5606);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const At = bt(await tt.getItem(Lt.f, pt));
+       const Vr = Zr(await rr.getItem(mr.c, Wr));
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const Ut = await tt.getItem(Lt.h, pt);
+       const dr = await rr.getItem(mr.g, Wr);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([tt.removeItem(Lt.f), tt.removeItem(Lt.h)])
+         await Promise.all([rr.removeItem(mr.c), rr.removeItem(mr.g)])
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof Ut ? Ut : null
+         source: "string" === typeof dr ? dr : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L59)

```diff
-       return (0, Lt.s)() ? Promise.resolve(null) : Rt(tt, !1, (tt => {
+       return (0, mr.q)() ? Promise.resolve(null) : xr(rr, !1, (rr => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L61)

```diff
-       }), Lt.s)
+       }), mr.q)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L1-L2)

```diff
- export const id = 77;
- export const ids = [77];
+ export const id = 78;
+ export const ids = [78];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L4)

```diff
-   7032: (tt, pt, ht) => {
+   6855: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L8-L9)

```diff
-     var Lt = ht(22),
-       Rt = ht(1516);
+     var mr = or(20),
+       xr = or(1432);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L36)

```diff
-       return ht > 0 && Lt > 0 ? ht * Lt : 0
+       return or > 0 && mr > 0 ? or * mr : 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L47)

```diff
-     var kt = ht(2518);
+     var Xr = or(2460);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L52)

```diff
-       ft = `#${rt}, .HudPreviewInGameUi`;
+       Nr = `#${Br}, .HudPreviewInGameUi`;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L56-L58)

```diff
-       const Lt = [...tt.classList].slice(0, 2).map((tt => `.${tt}`)).join(""),
-         Rt = (null !== (pt = null !== (ht = tt.getAttribute("aria-label")) && void 0 !== ht ? ht : tt.textContent) && void 0 !== pt ? pt : "").trim().replace(/\s+/g, " ").slice(0, 24);
-       return `${tt.tagName.toLowerCase()}${Lt}${Rt?` "${Rt}"`:""}`
+       const mr = [...rr.classList].slice(0, 2).map((rr => `.${rr}`)).join(""),
+         xr = (null !== (Wr = null !== (or = rr.getAttribute("aria-label")) && void 0 !== or ? or : rr.textContent) && void 0 !== Wr ? Wr : "").trim().replace(/\s+/g, " ").slice(0, 24);
+       return `${rr.tagName.toLowerCase()}${mr}${xr?` "${xr}"`:""}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L73)

```diff
-       if (!(0, kt.b)(tt)) return null;
+       if (!(0, Xr.e)(rr)) return null;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L120)

```diff
-     var Yt = ht(2792);
+     var lr = or(2763);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L134)

```diff
-       (0, Yt.g)("touch", (() => ht.textContent));
+       (0, lr.i)("touch", (() => or.textContent));
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L136)

```diff
-         const tt = !(0, Rt.A)(),
+         const rr = !(0, xr.x)(),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L171)

```diff
-                   Ut.push(`${Kt(mt)} under ${Kt(kt)}`);
+                   dr.push(`${Ur(nr)} under ${Ur(Xr)}`);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L174)

```diff
-                 rt = Kt(null !== Lt && void 0 !== Lt ? Lt : kt)
+                 Br = Ur(null !== mr && void 0 !== mr ? mr : Xr)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L226)

```diff
-           jt = "inGame" === Lt.b.get("gameState") && !tt && Dt > Mt,
+           Ar = "inGame" === mr.d.get("gameState") && !rr && Fr > ar,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L247)

```diff
-               if ((bt.x < -1 || bt.y < -1 || bt.x + bt.w > ht + 1 || bt.y + bt.h > Lt + 1) && mt("off-screen", "error", bt, `${bt.w}\xd7${bt.h} at ${bt.x},${bt.y} runs off the ${ht}\xd7${Lt} screen`), null !== bt.coveredBy && mt("covered", "error", bt, `a tap on its centre lands  … [truncated]
+               if ((Zr.x < -1 || Zr.y < -1 || Zr.x + Zr.w > or + 1 || Zr.y + Zr.h > mr + 1) && nr("off-screen", "error", Zr, `${Zr.w}\xd7${Zr.h} at ${Zr.x},${Zr.y} runs off the ${or}\xd7${mr} screen`), null !== Zr.coveredBy && nr("covered", "error", Zr, `a tap on its centre lands  … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L251) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L251)

```diff
-                 Rt > At.reachPx && mt("out-of-reach", "warn", bt, `centre ${Math.round(Rt)} px from the nearer thumb, beyond ${At.reachPx} px`)
+                 xr > Vr.reachPx && nr("out-of-reach", "warn", Zr, `centre ${Math.round(xr)} px from the nearer thumb, beyond ${Vr.reachPx} px`)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L262)

```diff
-                 Gt(pt, ht) > 1 ? (mt("overlap", "error", pt, `overlaps ${ht.label}: a tap there is ambiguous`), mt("overlap", "error", ht, `overlaps ${pt.label}: a tap there is ambiguous`)) : !et && Lt < At.minGap && (mt("crowded", "warn", pt, `${Lt} px from ${ht.label}, under ${ … [truncated]
+                 Rr(Wr, or) > 1 ? (nr("overlap", "error", Wr, `overlaps ${or.label}: a tap there is ambiguous`), nr("overlap", "error", or, `overlaps ${Wr.label}: a tap there is ambiguous`)) : !gr && mr < Vr.minGap && (nr("crowded", "warn", Wr, `${mr} px from ${or.label}, under ${ … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L270)

```diff
-                 detail: `${bt.size} px text, under ${At.minText} px`
+                 detail: `${Zr.size} px text, under ${Vr.minText} px`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L274)

```diff
-                 !bt.within.includes(tt.id) && pt && mt("text-over-target", "warn", tt, `${bt.label} lies over it: a tap there may miss, and the text hides the control`)
+                 !Zr.within.includes(rr.id) && Wr && nr("text-over-target", "warn", rr, `${Zr.label} lies over it: a tap there may miss, and the text hides the control`)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L279)

```diff
-         let Xt = `<svg width="${Dt}" height="${Mt}" style="position:absolute;inset:0">`;
+         let wr = `<svg width="${Fr}" height="${ar}" style="position:absolute;inset:0">`;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L281)

```diff
-           for (const pt of [0, Dt]) Xt += `<circle cx="${pt}" cy="${Mt}" r="${At.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
+           for (const Wr of [0, Fr]) wr += `<circle cx="${Wr}" cy="${ar}" r="${Vr.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L283)

```diff
-           Xt += `<rect x="${tt.x}" y="${tt.y}" width="${tt.w}" height="${tt.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
+           wr += `<rect x="${rr.x}" y="${rr.y}" width="${rr.w}" height="${rr.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L285)

```diff
-         pt.innerHTML = `${Xt}</svg>`;
+         Wr.innerHTML = `${wr}</svg>`;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L289)

```diff
-           Lt.style.cssText = `position:absolute;left:${ht.x}px;top:${ht.y}px;width:${ht.w}px;height:${ht.h}px;box-sizing:border-box;border:2px solid ${tt}`;
+           mr.style.cssText = `position:absolute;left:${or.x}px;top:${or.y}px;width:${or.w}px;height:${or.h}px;box-sizing:border-box;border:2px solid ${rr}`;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L291)

```diff
-           Rt.textContent = `${ht.w}\xd7${ht.h}`, Rt.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${tt};color:#000`, Lt.append(Rt), pt.append(Lt)
+           xr.textContent = `${or.w}\xd7${or.h}`, xr.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${rr};color:#000`, mr.append(xr), Wr.append(mr)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L296-L297)

```diff
-           ut = `touch audit ${Dt}\xd7${Mt}${jt?", game HUD":""}: ${Ct.length} targets${Wt.length>0?`, smallest ${Math.min(...Wt)} px`:""}, ${st.length} errors, ${dt.length} warnings`;
-         ht.textContent = [ut, ...[...st, ...dt].map((tt => `${tt.severity} ${tt.rule}: ${tt.label}: ${tt.detail}`)), ...rt.underOverlay.map((tt => `left out: ${tt}`)), "targets:", ...Ct.map((tt => `${tt.label} ${tt.w}\xd7${tt.h} at ${tt.x},${tt.y}${tt.frequent?" (frequent)":""}`) … [truncated]
+           cr = `touch audit ${Fr}\xd7${ar}${Ar?", game HUD":""}: ${Cr.length} targets${hr.length>0?`, smallest ${Math.min(...hr)} px`:""}, ${Or.length} errors, ${kr.length} warnings`;
+         or.textContent = [cr, ...[...Or, ...kr].map((rr => `${rr.severity} ${rr.rule}: ${rr.label}: ${rr.detail}`)), ...Br.underOverlay.map((rr => `left out: ${rr}`)), "targets:", ...Cr.map((rr => `${rr.label} ${rr.w}\xd7${rr.h} at ${rr.x},${rr.y}${rr.frequent?" (frequent)":""}`) … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (952 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1-L2)

```diff
- export const id = 78;
- export const ids = [78];
+ export const id = 79;
+ export const ids = [79];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4)

```diff
-   55338: (tt, pt, ht) => {
+   52843: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6-L31` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6-L31) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6-L31)

```diff
-       "./bedwars/bedwarsClient": [43632, 196, 192, 10],
-       "./bridgeBattle/bridgeBattleClient": [43734, 11],
-       "./buildAFactory2/buildAFactory2Client": [42691, 98, 95, 99, 96, 314, 12],
-       "./carDash/carDashClient": [43740, 99, 13],
-       "./classic/classicClient": [43744, 14],
-       "./classic/smp2/smp2Client": [43752, 15],
-       "./clutch/clutchClient": [43766, 16],
-       "./containmentBreach/containmentBreachClient": [43773, 252, 17],
-       "./cooking/cookingClient": [43900, 18],
-       "./defusal/defusalClient": [43903, 19],
-       "./frontline/frontlineClient": [43905, 98, 95, 99, 96, 20],
-       "./goalRush/goalRushClient": [43926, 21],
-       "./greenville/greenvilleClient": [43931, 186, 253, 22],
-       "./hideseek/hideseekClient": [43982, 23],
-       "./luckyBedwars/luckyBedwarsClient": [43990, 24],
-       "./murderMystery/murderMysteryClient": [43993, 25],
- ... (10 more removed lines; see GitHub link above)
+       "./bedwars/bedwarsClient": [63931, 201, 135, 11],
+       "./bridgeBattle/bridgeBattleClient": [64048, 12],
+       "./buildAFactory2/buildAFactory2Client": [64054, 101, 98, 100, 102, 99, 194, 13],
+       "./carDash/carDashClient": [64081, 102, 14],
+       "./classic/classicClient": [64088, 15],
+       "./classic/smp2/smp2Client": [64095, 16],
+       "./clutch/clutchClient": [64112, 17],
+       "./containmentBreach/containmentBreachClient": [64120, 18],
+       "./cooking/cookingClient": [64270, 19],
+       "./defusal/defusalClient": [64279, 20],
+       "./frontline/frontlineClient": [64283, 101, 98, 100, 102, 99, 252, 21],
+       "./goalRush/goalRushClient": [64305, 22],
+       "./greenville/greenvilleClient": [64309, 193, 237, 23],
+       "./hideseek/hideseekClient": [64417, 24],
+       "./luckyBedwars/luckyBedwarsClient": [64421, 25],
+       "./murderMystery/murderMysteryClient": [64423, 26],
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L43)

```diff
-     Rt.keys = () => Object.keys(Lt), Rt.id = 55338, tt.exports = Rt
+     xr.keys = () => Object.keys(mr), xr.id = 52843, rr.exports = xr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L45` → after: `L45-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L45-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L45-L56) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L45)

```diff
-   40282: (tt, pt, ht) => {
+   40527: (rr, Wr, or) => {
+     function mr(rr, Wr, or, mr) {
+       return !(or && !rr.aimable) && (!Wr || rr.gun && "head" !== mr)
+     }
+ 
+     function xr(rr) {
+       return Math.max(.1 * rr, 1)
+     }
+ 
+     function Vr(rr, Wr) {
+       return !rr && Wr
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L48-L50` → after: `L60-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L60-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L60-L142) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L48-L50)

```diff
-       g: () => Ut,
-       k: () => et,
-       l: () => Gt,
+       g: () => mr
+     })
+   },
+   40530: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => dr,
+       f: () => Zr
+     });
+     let mr = null;
+     const xr = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       Vr = {
+         crosshairAccuracy: rr => {
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L53-L55` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L145-L147) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L53-L55)

```diff
-     var Lt = ht(732),
-       Rt = ht(2187),
-       At = ht(7145);
+     var mr = or(705),
+       xr = or(2106),
+       Vr = or(7003);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L85-L88` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L177-L180) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L85-L88)

```diff
-         km: 1,
-         uE: 2,
-         bS: 3,
-         WK: 4
+         pn: 1,
+         ror: 2,
+         Wor: 3,
+         LE: 4
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L143` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L235) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L143)

```diff
-         tt[pt + 6] !== Gt.WK && (null === (ht = this.rings) || void 0 === ht || ht.steps.push(tt, pt))
+         rr[Wr + 6] !== Rr.LE && (null === (or = this.rings) || void 0 === or || or.steps.push(rr, Wr))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L174` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L266) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L174)

```diff
-         return [`look records (${this.startedClient}): ${Tt.join(",")}`, ...null !== (tt = null === ht || void 0 === ht ? void 0 : ht.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${Ot.join(",")}`, ...null !== (pt = null === ht || void 0 === ht ? void 0 : ht.event … [truncated]
+         return [`look records (${this.startedClient}): ${Sr.join(",")}`, ...null !== (rr = null === or || void 0 === or ? void 0 : or.steps.lines()) && void 0 !== rr ? rr : [], `mousemove events: ${Er.join(",")}`, ...null !== (Wr = null === or || void 0 === or ? void 0 : or.event … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L183` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L275) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L183)

```diff
-             const At = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.rows(Lt, Rt)) && void 0 !== ht ? ht : [];
+             const Vr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.rows(mr, xr)) && void 0 !== or ? or : [];
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L192` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L284) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L192)

```diff
-           client: null !== (ht = this.startedClient) && void 0 !== ht ? ht : "not started",
+           client: null !== (or = this.startedClient) && void 0 !== or ? or : "not started",
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L203` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L295) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L203)

```diff
-           oi: null !== document.pointerLockElement,
+           nE: null !== document.pointerLockElement,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L218` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L310) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L218)

```diff
-         (0, Rt.b)(new Blob([pt], {
+         (0, xr.d)(new Blob([Wr], {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L224` → after: `L316-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L316-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L316-L326) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L224)

```diff
-   11653: (tt, pt, ht) => {
+   44179: (rr, Wr, or) => {
+     function mr(rr) {
+       switch (rr.kind) {
+         case void 0:
+         case "flatEmissive":
+           return !1;
+         case "chevronPath":
+         case "furnaceFire":
+           return !0
+       }
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L226` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L328-L330) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L226)

```diff
-       c: () => bt
+       e: () => xr,
+       i: () => Vr,
+       k: () => mr
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L228-L235` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L332-L333) · [Before (L228-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L228-L235)

```diff
-     var Lt = ht(22),
-       Rt = ht(1180),
-       At = ht(97);
- 
-     function bt() {
-       const tt = Lt.b.get("clientEscMenuOptions");
-       return Lt.b.get("isTouchScreen") || (0, At.isMobile)() ? (0, Rt.G)(tt) : tt.mouseSensitivity
-     }
+     const xr = 4,
+       Vr = 3
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L237` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L335) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L237)

```diff
-   11523: (tt, pt, ht) => {
+   11574: (rr, Wr, or) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L239-L242` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L337) · [Before (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L239-L242)

```diff
-       e: () => Rt,
-       f: () => bt,
-       g: () => Ut,
-       i: () => Gt
+       e: () => Zr
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L244-L246` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L339-L341) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L244-L246)

```diff
-     var Lt = ht(26);
-     const Rt = "touchSprintChanged";
-     let At = !0;
+     var mr = or(20),
+       xr = or(1087),
+       Vr = or(103);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L249-L257` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L344-L345) · [Before (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L249-L257)

```diff
-       return At
-     }
- 
-     function Ut(tt) {
-       tt !== At && (At = tt, Lt.m.bm(Rt, tt))
-     }
- 
-     function Gt(tt, pt) {
-       return null !== tt && null !== pt && tt > pt
+       const rr = mr.d.get("clientEscMenuOptions");
+       return mr.d.get("isTouchScreen") || (0, Vr.isMobile)() ? (0, xr.s)(rr) : rr.mouseSensitivity
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L260` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L348) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L260)

```diff
-   55336: (tt, pt, ht) => {
+   52831: (rr, Wr, or) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L262-L263` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L350-L351) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L262-L263)

```diff
-       d: () => Lt,
-       e: () => Rt
+       e: () => mr,
+       f: () => xr
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L272` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L360) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L272)

```diff
-   37363: (tt, pt, ht) => {
+   37305: (rr, Wr, or) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L274-L275` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L362-L363) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L274-L275)

```diff
-       c: () => Ut,
-       e: () => Gt
+       e: () => dr,
+       g: () => Rr
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L277` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L365) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L277)

```diff
-     var Lt = ht(22);
+     var mr = or(20);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L284` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L372) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L284)

```diff
-       return null === (tt = Lt.b.get("showDistantNametags")) || void 0 === tt || tt
+       return null === (rr = mr.d.get("showDistantNametags")) || void 0 === rr || rr
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L293` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L381) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L293)

```diff
-       }()) && void 0 !== tt ? tt : Ut() ? 0 : Rt
+       }()) && void 0 !== rr ? rr : dr() ? 0 : xr
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L296` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L384) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L296)

```diff
-   46674: (tt, pt, ht) => {
+   44174: (rr, Wr, or) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L298` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L386) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L298)

```diff
-       blockIdOf: () => re.c,
+       blockIdOf: () => On,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L302` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L390) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L302)

```diff
-       drainTextRerasters: () => LG.b,
+       drainTextRerasters: () => rX.d,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L309` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L397) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L309)

```diff
-       loadTextIcons: () => LG.d,
+       loadTextIcons: () => rX.f,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L312-L314` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L400-L402) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L312-L314)

```diff
-       readDrawCensus: () => qe.g,
-       setTextHost: () => LG.k,
-       setTextLocalPlayer: () => LG.l,
+       readDrawCensus: () => bn.e,
+       setTextHost: () => rX.o,
+       setTextLocalPlayer: () => rX.r,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L319` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L407) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L319)

```diff
-       textChanged: () => LG.p,
+       textChanged: () => rX.w,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L321` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L409-L410) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L321)

```diff
-       wasmCameraScreen: () => CR
+       wasmCameraScreen: () => LZ,
+       watchTouchWalkKeys: () => An
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L323-L340` → after: `L412-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L412-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L412-L430) · [Before (L323-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L323-L340)

```diff
-     ht(40548);
-     var Lt = ht(22),
-       Rt = ht(40921),
-       At = ht(43534),
-       bt = ht(26),
-       Ut = ht(5787),
-       Gt = ht(40917),
-       et = ht(1516),
-       kt = ht(709),
-       mt = ht(42438),
-       Tt = ht(7139),
-       Ot = ht(40049),
-       rt = ht(45426);
-     const ft = rt.Sb / 4,
-       Kt = rt.r.PlaySound,
-       it = rt.r.SoundReset,
- ... (2 more removed lines; see GitHub link above)
+     or(40287);
+     var mr = or(20),
+       xr = or(40613),
+       Vr = or(423);
+     const Zr = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", " … [truncated]
+     var dr = or(25),
+       Rr = or(5724),
+       gr = or(40608),
+       Xr = or(1432),
+       nr = or(691),
+       Sr = or(43143),
+       Er = or(6995),
+       Br = or(39841),
+       Nr = or(41910);
+     const Ur = Nr.Nb / 4,
+       zr = Nr.l.PlaySound,
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L344` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L434) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L344)

```diff
-         this.core = tt, this.memory = pt, this.audio = ht, this.serverIds = new Int32Array(256).fill(rt.jd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = rr, this.memory = Wr, this.audio = or, this.serverIds = new Int32Array(256).fill(Nr.ld), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L349` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L439) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L349)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.qGt(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.mWr(), this.ensureViews()), this.scratchPtr
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L362` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L452) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L362)

```diff
-         return rt.y.localId(this.apiView, 0)
+         return Nr.q.localId(this.apiView, 0)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L365` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L455) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L365)

```diff
-         return rt.y.localDeaths(this.apiView, 0)
+         return Nr.q.localDeaths(this.apiView, 0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L369-L371` → after: `L459-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L459-L461) · [Before (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L369-L371)

```diff
-           pt = rt.y.entRenderPtr(tt, 0),
-           ht = rt.y.entVisPtr(tt, 0),
-           Lt = rt.y.entCapacity(tt, 0);
+           Wr = Nr.q.entRenderPtr(rr, 0),
+           or = Nr.q.entVisPtr(rr, 0),
+           mr = Nr.q.entCapacity(rr, 0);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L376` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L466) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L376)

```diff
-           this.renderCapacity = tt && Rt ? Lt : 0, this.render = tt && Rt ? tt : new Float32Array(0), this.vis = tt && Rt ? Rt : new Uint8Array(0)
+           this.renderCapacity = rr && xr ? mr : 0, this.render = rr && xr ? rr : new Float32Array(0), this.vis = rr && xr ? xr : new Uint8Array(0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L381` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L471) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L381)

```diff
-           return (0, Ot.q)(tt, this.memory().buffer, pt, ht, Lt)
+           return (0, Br.o)(rr, this.memory().buffer, Wr, or, mr)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L388` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L478) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L388)

```diff
-           return (0, Ot.d)(this.memory().buffer, tt, pt, ht, Lt)
+           return (0, Br.g)(this.memory().buffer, rr, Wr, or, mr)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L396` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L486) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L396)

```diff
-         return (null === Lt || void 0 === Lt ? void 0 : Lt.buffer) === this.memory().buffer && Lt.byteOffset === ht && Lt.byteLength >= tt ? Lt : (this.scratchView = this.memoryData(ht, tt, 8, pt), this.scratchView)
+         return (null === mr || void 0 === mr ? void 0 : mr.buffer) === this.memory().buffer && mr.byteOffset === or && mr.byteLength >= rr ? mr : (this.scratchView = this.memoryData(or, rr, 8, Wr), this.scratchView)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L399` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L489) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L399)

```diff
-         this.keepCorruption(new Ot.c(tt))
+         this.keepCorruption(new Br.e(rr))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L402` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L492) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L402)

```diff
-         if (!(tt instanceof Ot.c)) throw tt;
+         if (!(rr instanceof Br.e)) throw rr;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L420-L421` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L510-L511) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L420-L421)

```diff
-             Rt = et + Tt.R;
-           if (ht === rt.r.EntitySpawned) {
+             xr = gr + Er.bb;
+           if (or === Nr.l.EntitySpawned) {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L423-L427` → after: `L513-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L513-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L513-L517) · [Before (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L423-L427)

```diff
-             if (Lt !== rt.Yb.BYTES) throw Mt(ht, et, Lt);
-             const tt = rt.Yb.serverId(At, Rt);
-             this.spawned(tt, rt.Yb.index(At, Rt), rt.Yb.kind(At, Rt)), null === (bt = pt.entityAdded) || void 0 === bt || bt.call(pt, tt)
-           } else if ((ht === rt.r.ChunkSlot || ht === rt.r.EntityInfoChanged) && !(0, rt.se)(ht, At, Rt, Lt, pt)) throw Mt(ht, et, Lt);
-           et = Rt + (0, Tt.oe)(Lt)
+             if (mr !== Nr.Rb.BYTES) throw Cr(or, gr, mr);
+             const rr = Nr.Rb.serverId(Vr, xr);
+             this.spawned(rr, Nr.Rb.index(Vr, xr), Nr.Rb.kind(Vr, xr)), null === (Zr = Wr.entityAdded) || void 0 === Zr || Zr.call(Wr, rr)
+           } else if ((or === Nr.l.ChunkSlot || or === Nr.l.EntityInfoChanged) && !(0, Nr.re)(or, Vr, xr, mr, Wr)) throw Cr(or, gr, mr);
+           gr = xr + (0, Er.Je)(mr)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L433` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L523) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L433)

```diff
-           throw Gt instanceof Ot.c && (this.corruption ??= Gt), Gt
+           throw Rr instanceof Br.e && (this.corruption ??= Rr), Rr
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L442-L444` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L532-L534) · [Before (L442-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L442-L444)

```diff
-             At = Rt + Tt.R;
-           if ((65535 & tt) === rt.r.EntityDespawned && tt >>> 16 === rt.Yb.BYTES) {
-             const tt = rt.Yb.serverId(ht, At);
+             Vr = xr + Er.bb;
+           if ((65535 & rr) === Nr.l.EntityDespawned && rr >>> 16 === Nr.Rb.BYTES) {
+             const rr = Nr.Rb.serverId(or, Vr);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L446` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L536) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L446)

```diff
-             if (this.despawned(tt, rt.Yb.index(ht, At))) null === (Lt = pt.entityRemoved) || void 0 === Lt || Lt.call(pt, tt)
+             if (this.despawned(rr, Nr.Rb.index(or, Vr))) null === (mr = Wr.entityRemoved) || void 0 === mr || mr.call(Wr, rr)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L448` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L538) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L448)

```diff
-           Rt = At + (0, Tt.oe)(tt >>> 16)
+           xr = Vr + (0, Er.Je)(rr >>> 16)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L464` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L554) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L464)

```diff
-             jt = Bt + Tt.R;
+             Ar = Qr + Er.bb;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L467` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L557) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L467)

```diff
-           else if (Lt === Tt.V.LocalPlayerBound) {
+           else if (mr === Er.cb.LocalPlayerBound) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L469` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L559) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L469)

```diff
-             if (Ct !== Tt.Kb) throw Mt(Lt, Bt, Ct);
+             if (Fr !== Er.Zb) throw Cr(mr, Qr, Fr);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L471` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L561) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L471)

```diff
-           } else if (Lt === Tt.V.LocalHurt) {
+           } else if (mr === Er.cb.LocalHurt) {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L473` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L563) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L473)

```diff
-             if (Ct !== Tt.Gb) throw Mt(Lt, Bt, Ct);
+             if (Fr !== Er.Xb) throw Cr(mr, Qr, Fr);
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L475` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L565) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L475)

```diff
-           } else if (Lt === Tt.V.AttackHit) {
+           } else if (mr === Er.cb.AttackHit) {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L477` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L567) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L477)

```diff
-             if (Ct !== Tt.e) throw Mt(Lt, Bt, Ct);
+             if (Fr !== Er.d) throw Cr(mr, Qr, Fr);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L482-L483` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L572-L573) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L482-L483)

```diff
-             null === (kt = pt.attackHit) || void 0 === kt || kt.call(pt, tt, ht, Rt, 0 !== (At & Tt.k.Crit), 0 !== (At & Tt.k.HitSelf))
-           } else if (Lt === Tt.V.PhysicsType) {
+             null === (Xr = Wr.attackHit) || void 0 === Xr || Xr.call(Wr, rr, or, xr, 0 !== (Vr & Er.l.Crit), 0 !== (Vr & Er.l.HitSelf))
+           } else if (mr === Er.cb.PhysicsType) {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L485` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L575) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L485)

```diff
-             if (Ct !== Tt.gc) throw Mt(Lt, Bt, Ct);
+             if (Fr !== Er.uc) throw Cr(mr, Qr, Fr);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L487` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L577) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L487)

```diff
-           } else if (Lt === Tt.V.VehicleEffect) {
+           } else if (mr === Er.cb.VehicleEffect) {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L492` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L582) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L492)

```diff
-           } else if (Lt === Tt.V.ZoomChanged) {
+           } else if (mr === Er.cb.ZoomChanged) {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L494` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L584) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L494)

```diff
-             if (Ct !== Tt.Vd) throw Mt(Lt, Bt, Ct);
+             if (Fr !== Er.ke) throw Cr(mr, Qr, Fr);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L496` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L586) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L496)

```diff
-           } else if (Lt === Tt.V.ZoomDisabled) {
+           } else if (mr === Er.cb.ZoomDisabled) {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L500` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L590) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L500)

```diff
-           } else if (Lt === Tt.V.BhopDisabled) {
+           } else if (mr === Er.cb.BhopDisabled) {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L504` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L594) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L504)

```diff
-           } else if (Lt === Tt.V.GameCamera) {
+           } else if (mr === Er.cb.GameCamera) {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L507` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L597) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L507)

```diff
-           } else if (Lt === rt.r.ChunkSlot || Lt === rt.r.EntityInfoChanged);
+           } else if (mr === Nr.l.ChunkSlot || mr === Nr.l.EntityInfoChanged);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L515-L516` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L605-L606) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L515-L516)

```diff
-           } else if (Lt >= rt.vd && Lt <= rt.zd && Lt !== Tt.V.EnvLighting) {
-             if (!(0, rt.se)(Lt, bt, jt, Ct, pt)) throw Mt(Lt, Bt, Ct);
+           } else if (mr >= Nr.Cd && mr <= Nr.Dd && mr !== Er.cb.EnvLighting) {
+             if (!(0, Nr.re)(mr, Zr, Ar, Fr, Wr)) throw Cr(mr, Qr, Fr);
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L523` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L613) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L523)

```diff
-           Bt = jt + (0, Tt.oe)(Ct)
+           Qr = Ar + (0, Er.Je)(Fr)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L530` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L620) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L530)

```diff
-         const pt = rt.y.audioViewPtr(this.apiView, 0),
+         const Wr = Nr.q.audioViewPtr(this.apiView, 0),
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L533` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L623) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L533)

```diff
-         (null === (tt = Lt) || void 0 === tt ? void 0 : tt.buffer) === ht && Lt.byteOffset === pt || (Lt = (0, Ot.d)(ht, pt, rt.C.BYTES, 8, "the audio view"), this.audioView = Lt), Lt && this.audio.applyListener(Lt)
+         (null === (rr = mr) || void 0 === rr ? void 0 : rr.buffer) === or && mr.byteOffset === Wr || (mr = (0, Br.g)(or, Wr, Nr.u.BYTES, 8, "the audio view"), this.audioView = mr), mr && this.audio.applyListener(mr)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L536` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L626) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L536)

```diff
-         return this.indexById.get("number" === typeof tt ? tt : +tt)
+         return this.indexById.get("number" === typeof rr ? rr : +rr)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L539` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L629) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L539)

```diff
-         return tt !== rt.jd && tt === rt.y.localId(this.apiView, 0)
+         return rr !== Nr.ld && rr === Nr.q.localId(this.apiView, 0)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L543` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L633) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L543)

```diff
-         return this.readPosition("number" === typeof tt ? tt : +tt, pt) ? pt : null
+         return this.readPosition("number" === typeof rr ? rr : +rr, Wr) ? Wr : null
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L548` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L638) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L548)

```diff
-           for (let tt = 0; tt < 3; tt++) pt[tt] = rt.y.localPos(ht, 0, tt);
+           for (let rr = 0; rr < 3; rr++) Wr[rr] = Nr.q.localPos(or, 0, rr);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L558` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L648) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L558)

```diff
-         for (let At = 0; At < 3; At++) pt[At] = this.render[Rt + At] + rt.y.origin(ht, 0, At);
+         for (let Vr = 0; Vr < 3; Vr++) Wr[Vr] = this.render[xr + Vr] + Nr.q.origin(or, 0, Vr);
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L573` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L663) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L573)

```diff
-         return void 0 === pt ? this.isLocal("number" === typeof tt ? tt : +tt) ? "Player" : null : Yt(this.kinds[pt])
+         return void 0 === Wr ? this.isLocal("number" === typeof rr ? rr : +rr) ? "Player" : null : Qr(this.kinds[Wr])
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L576` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L666) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L576)

```diff
-         if (pt >= 1048576) throw new Ot.c(`entity ${tt} spawned at index ${pt}`);
+         if (Wr >= 1048576) throw new Br.e(`entity ${rr} spawned at index ${Wr}`);
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L579-L581` → after: `L669-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L669-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L669-L1561) · [Before (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L579-L581)

```diff
-       despawned(tt, pt) {
-         let ht = !1;
-         return this.indexById.get(tt) === pt && (this.indexById.delete(tt), ht = !0), pt < this.serverIds.length && this.serverIds[pt] === tt && (this.serverIds[pt] = rt.jd, this.kinds[pt] = 0, this.idStr[pt] = null), ht
+       despawned(rr, Wr) {
+         let or = !1;
+         return this.indexById.get(rr) === Wr && (this.indexById.delete(rr), or = !0), Wr < this.serverIds.length && this.serverIds[Wr] === rr && (this.serverIds[Wr] = Nr.ld, this.kinds[Wr] = 0, this.idStr[Wr] = null), or
+       }
+       ensureIndex(rr) {
+         const Wr = this.serverIds.length;
+         if (rr < Wr) return;
+         let or = 2 * Wr;
+         for (; or <= rr;) or *= 2;
+         const mr = new Int32Array(or).fill(Nr.ld);
+         mr.set(this.serverIds), this.serverIds = mr;
+         const xr = new Uint16Array(or);
+         xr.set(this.kinds), this.kinds = xr;
+         for (let Vr = Wr; Vr < or; Vr++) this.idStr.push(null)
+       }
+       eventView() {
+ ... (877 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L583-L592` → after: `L1563-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1563-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1563-L1566) · [Before (L583-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L583-L592)

```diff
-       ensureIndex(tt) {
-         const pt = this.serverIds.length;
-         if (tt < pt) return;
-         let ht = 2 * pt;
-         for (; ht <= tt;) ht *= 2;
-         const Lt = new Int32Array(ht).fill(rt.jd);
-         Lt.set(this.serverIds), this.serverIds = Lt;
-         const Rt = new Uint16Array(ht);
-         Rt.set(this.kinds), this.kinds = Rt;
-         for (let At = pt; At < ht; At++) this.idStr.push(null)
+       update(rr, Wr, or) {
+         this.elapsedMs += rr;
+         const mr = IW(this.settings, this.WS);
+         this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, mr, this.base) : this.base.fov = mr, SW(this.base.position, or.position), or.fov = this.base.fov, Wr.apply(this.base, or)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L594-L596` → after: `L1568-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1568-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1568-L1569) · [Before (L594-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L594-L596)

```diff
-       eventView() {
-         const tt = this.memory().buffer;
-         return tt !== this.eventsBuffer && (this.eventsBuffer = tt, this.events = new DataView(tt, this.eventsPtr, this.eventsLen)), this.events
+       continueFrom(rr) {
+         rr instanceof No && Ir(rr.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = rr.elapsedMs, EW(rr.base, this.base))
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L598-L600` → after: `L1571-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1571-L1572) · [Before (L598-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L598-L600)

```diff
-       reView() {
-         const tt = this.memory().buffer;
-         this.buffer = tt, this.viewPtr < 0 && (this.viewPtr = this.core.IUt()), this.view = new DataView(tt, this.viewPtr, rt.y.BYTES), this.rereadDirectory()
+       reset(rr) {
+         no(this.base, rr), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L604-L605` → after: `L1576-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1576-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1576-L1579) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L604-L605)

```diff
-     function Qt(tt) {
-       return tt >>> rt.e === rt.v.Item
+     function Uo(rr, Wr) {
+       return function(rr, Wr) {
+         return Ir(rr, Wr, er)
+       }(rr, Wr)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L607-L623` → after: `L1581-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1581-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1581-L1615) · [Before (L607-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L607-L623)

```diff
- 
-     function Yt(tt) {
-       var pt, ht;
-       const Lt = tt & rt.h;
-       switch (tt >>> rt.e) {
-         case rt.v.Lifeform:
-           return null !== (pt = kt.h[Lt]) && void 0 !== pt ? pt : null;
-         case rt.v.Throwable:
-           return null !== (ht = mt.i[Lt]) && void 0 !== ht ? ht : null;
-         case rt.v.Mesh:
-           return "Mesh";
-         case rt.v.Audio:
-           return "AudioEntity";
-         case rt.v.Item:
-           return "Item";
-         default:
- ... (1 more removed lines; see GitHub link above)
+     class zo {
+       constructor(rr, Wr, or) {
+         var mr;
+         this.settings = rr, this.WS = Wr, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         const xr = null !== or && or.settings.mode === rr.mode,
+           Vr = xr ? or.pose : Wr.getDefaultPose();
+         this.pose = EW(Vr, {
+           position: [0, 0, 0],
+           heading: 0,
+           pitch: 0,
+           fov: 0
+         }), this.lastGoodPose = EW(xr ? or.lastGoodPose : Vr, {
+           position: [0, 0, 0],
+           heading: 0,
+           pitch: 0,
+           fov: 0
+ ... (19 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L625-L642` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1617-L1618) · [Before (L625-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L625-L642)

```diff
-     }
-     const Bt = new TextDecoder;
- 
-     function Dt(tt, pt, ht) {
-       if (ht < Tt.Bd.HEAD_BYTES) return null;
-       const Lt = tt.getUint32(pt, !0),
-         Rt = tt.getUint32(pt + 20, !0),
-         At = tt.getUint32(pt + 24, !0),
-         bt = Tt.Bd.HEAD_BYTES + (0, Tt.oe)(Rt);
-       if (Lt !== Tt.Bd.UPDATE && Lt !== Tt.Bd.REMOVE || Rt > ht || bt + At > ht) return null;
-       const Ut = (ht, Lt) => Bt.decode(new Uint8Array(tt.buffer, tt.byteOffset + pt + ht, Lt)),
-         Gt = tt.getFloat64(pt + 12, !0);
-       return {
-         op: Lt,
-         level: tt.getFloat64(pt + 4, !0),
-         durationMs: Number.isNaN(Gt) ? null : Gt,
- ... (2 more removed lines; see GitHub link above)
+       update(rr, Wr) {
+         return this.look.update(rr, Wr), this.mode.update(rr, this.look, this.pose, Wr), NW(this.pose) ? EW(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L646-L664` → after: `L1622-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1622-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1622-L1780) · [Before (L646-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L646-L664)

```diff
-     function Mt(tt, pt, ht) {
-       return new Ot.c(`event ${tt} at ${pt} of ${ht} bytes`)
-     }
-     var Ct = ht(8831),
-       jt = ht(432),
-       lt = ht(417),
-       Xt = ht(43525),
-       st = ht(40953),
-       dt = ht(2405),
-       Wt = ht(45670),
-       ut = ht(2345),
-       Pt = ht(40837),
-       gt = ht(43571),
-       Ft = ht(43553),
-       nt = ht(41125),
-       vt = ht(43547),
- ... (3 more removed lines; see GitHub link above)
+     function Do(rr) {
+       return [0, 0, rr[2], rr[3]]
+     }
+     class po {
+       constructor(rr) {
+         this.WS = rr, this.settings = {
+           mode: "default"
+         }, this.pending = null, this.fade = new XW, this.shot = null, this.blend = null, this.mixed = {
+           position: [0, 0, 0],
+           heading: 0,
+           pitch: 0,
+           fov: 0
+         }, this.output = {
+           position: [0, 0, 0],
+           heading: 0,
+           pitch: 0,
+ ... (143 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L667` → after: `L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1783) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L667)

```diff
-       if (!(0, Nt.c)(tt)) return null;
+       if (!FW(rr)) return null;
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L669` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1785) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L669)

```diff
-       return (0 | pt) === pt ? pt : null
+       return (0 | Wr) === Wr ? Wr : null
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L673` → after: `L1789-L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1789-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1789-L1794) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L673)

```diff
-         this.api = tt, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, vt.i)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.wh = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], thi … [truncated]
+         this.api = rr, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = {
+           position: [0, 0, 0],
+           heading: 0,
+           pitch: 0,
+           fov: 0
+         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.WZ = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L676-L678` → after: `L1797-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1797-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1797-L1799) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L676-L678)

```diff
-         this.defaultPoseRead = !1, this.wh = null;
-         const tt = this.api.queries.directorView() >= rt.Lb.BYTES ? this.api.scratchData(rt.Lb.BYTES, "the director's view") : null;
-         null !== tt && (this.defaultFov = (0, ut.u)(rt.Lb.fov(tt, 0)), this.baseFov = (0, ut.u)(rt.Lb.baseFov(tt, 0)), this.aspect = rt.Lb.aspect(tt, 0), this.bodyHeading = rt.Lb.bodyHeading(tt, 0))
+         this.defaultPoseRead = !1, this.WZ = null;
+         const rr = this.api.queries.directorView() >= Nr.Bb.BYTES ? this.api.scratchData(Nr.Bb.BYTES, "the director's view") : null;
+         null !== rr && (this.defaultFov = (0, hr.z)(Nr.Bb.fov(rr, 0)), this.baseFov = (0, hr.z)(Nr.Bb.baseFov(rr, 0)), this.aspect = Nr.Bb.aspect(rr, 0), this.bodyHeading = Nr.Bb.bodyHeading(rr, 0))
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L687` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1808) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L687)

```diff
-         const tt = rt.y.localId(this.api.apiView, 0);
+         const rr = Nr.q.localId(this.api.apiView, 0);
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L699-L700` → after: `L1820-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1820-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1820-L1821) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L699-L700)

```diff
-         const ht = rt.y.localId(this.api.apiView, 0);
-         return pt === ht && ht !== rt.jd ? this.viewHeading : this.readEntity(tt) ? this.entityHeading : null
+         const or = Nr.q.localId(this.api.apiView, 0);
+         return Wr === or && or !== Nr.ld ? this.viewHeading : this.readEntity(rr) ? this.entityHeading : null
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L710` → after: `L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1831) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L710)

```diff
-         return Lt < ht - 1e-6 ? Lt : null
+         return mr < or - 1e-6 ? mr : null
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L717` → after: `L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1838) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L717)

```diff
-         const pt = this.api.queries.directorDefaultPose() >= rt.Eb.BYTES ? this.api.scratchData(rt.Eb.BYTES, "the director's default pose") : null;
+         const Wr = this.api.queries.directorDefaultPose() >= Nr.rb.BYTES ? this.api.scratchData(Nr.rb.BYTES, "the director's default pose") : null;
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L719-L720` → after: `L1840-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1840-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1840-L1841) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L719-L720)

```diff
-         for (let ht = 0; ht < 3; ht++) tt.position[ht] = rt.Eb.eye(pt, 0, ht);
-         return tt.heading = rt.Eb.heading(pt, 0), tt.pitch = rt.Eb.pitch(pt, 0), tt
+         for (let or = 0; or < 3; or++) rr.position[or] = Nr.rb.eye(Wr, 0, or);
+         return rr.heading = Nr.rb.heading(Wr, 0), rr.pitch = Nr.rb.pitch(Wr, 0), rr
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L734-L736` → after: `L1855-L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1855-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1855-L1857) · [Before (L734-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L734-L736)

```diff
-         if (pt === this.wh) return this.entityLive;
-         this.wh = pt;
-         const ht = this.api.queries.directorEntity(pt) >= rt.Fb.BYTES ? this.api.scratchData(rt.Fb.BYTES, "the director's entity") : null;
+         if (Wr === this.WZ) return this.entityLive;
+         this.WZ = Wr;
+         const or = this.api.queries.directorEntity(Wr) >= Nr.tb.BYTES ? this.api.scratchData(Nr.tb.BYTES, "the director's entity") : null;
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L738-L740` → after: `L1859-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1859-L1861) · [Before (L738-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L738-L740)

```diff
-         for (let At = 0; At < 3; At++) this.entityFeet[At] = rt.Fb.feet(ht, 0, At), this.entityAim[At] = this.entityFeet[At];
-         this.entityAim[1] += rt.Fb.eyeHeight(ht, 0), this.entityHeading = rt.Fb.heading(ht, 0);
-         const Lt = rt.Fb.pitch(ht, 0);
+         for (let Vr = 0; Vr < 3; Vr++) this.entityFeet[Vr] = Nr.tb.feet(or, 0, Vr), this.entityAim[Vr] = this.entityFeet[Vr];
+         this.entityAim[1] += Nr.tb.eyeHeight(or, 0), this.entityHeading = Nr.tb.heading(or, 0);
+         const mr = Nr.tb.pitch(or, 0);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L742` → after: `L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1863) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L742)

```diff
-         const Rt = rt.Fb.lookHeading(ht, 0);
+         const xr = Nr.tb.lookHeading(or, 0);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L759-L761` → after: `L1880-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1880-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1880-L1882) · [Before (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L759-L761)

```diff
-         this.options = tt, this.Zm = void 0, this.director = void 0, this.latest = Ht, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           rV: 0,
-           KV: 0
+         this.options = rr, this.WS = void 0, this.director = void 0, this.latest = ao, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           mJ: 0,
+           RJ: 0
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L770` → after: `L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1891) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L770)

```diff
-         }, this.lastAnswer = rt.Bb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.IK = new Int32Array(3 * rt.ae), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * rt.ae), this.Zm = new xt(tt.api), this.director = new Ft.c(this … [truncated]
+         }, this.lastAnswer = Nr.pb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.KE = new Int32Array(3 * Nr.Zd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Nr.Zd), this.WS = new Fo(rr.api), this.director = new po(this.W … [truncated]
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L775` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1896) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L775)

```diff
-           pt = (0, Zt.c)(tt)
+           Wr = (0, Ko.d)(rr)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L782` → after: `L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1903) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L782)

```diff
-         const Gt = this.answeredPose && 0 === (Lt & rt.Jb.Held);
+         const Rr = this.answeredPose && 0 === (mr & Nr.xb.Held);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L788` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1909) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L788)

```diff
-           et = !this.threw && this.answeredPose && !Gt ? this.sendLastPose() : rt.Bb.None, this.threw = !0
+           gr = !this.threw && this.answeredPose && !Rr ? this.sendLastPose() : Nr.pb.None, this.threw = !0
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L790` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1911) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L790)

```diff
-         return this.answeredPose = et !== rt.Bb.None, this.holding = this.answeredPose && !Gt, null === (bt = (Ut = this.options).showFacing) || void 0 === bt || bt.call(Ut, this.holding ? this.facing : null), et
+         return this.answeredPose = gr !== Nr.pb.None, this.holding = this.answeredPose && !Rr, null === (Zr = (dr = this.options).showFacing) || void 0 === Zr || Zr.call(dr, this.holding ? this.facing : null), gr
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L798` → after: `L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1919) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L798)

```diff
-           Zm: bt
+           WS: Zr
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L801` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1922) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L801)

```diff
-         if (0 !== (Lt & rt.Jb.Held) || bt.setViewHeading((0, Pt.y)(bt.bodyHeading)), void 0 !== this.pending) {
+         if (0 !== (mr & Nr.xb.Held) || Zr.setViewHeading((0, cr.u)(Zr.bodyHeading)), void 0 !== this.pending) {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L805` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1926) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L805)

```diff
-         this.readLook((0, yt.f)(pt), (0, yt.f)(ht), Lt, (0, yt.f)(Rt), (0, yt.f)(At));
+         this.readLook((0, Lo.b)(Wr), (0, Lo.b)(or), mr, (0, Lo.b)(xr), (0, Lo.b)(Vr));
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L807` → after: `L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1928) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L807)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Ut) return rt.Bb.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !dr) return Nr.pb.None;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L809` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1930) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L809)

```diff
-         return (0, vt.e)(Ut.position, Gt.position), Gt.heading = (0, Pt.y)(Ut.heading), Gt.pitch = (0, Pt.j)(Ut.pitch), Gt.fovRadians = (0, ut.f)(Ut.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return SW(dr.position, Rr.position), Rr.heading = (0, cr.u)(dr.heading), Rr.pitch = (0, cr.k)(dr.pitch), Rr.fovRadians = (0, hr.n)(dr.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L812` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1933) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L812)

```diff
-         if ("default" === this.director.getSettings().mode) return rt.Bb.Pose;
+         if ("default" === this.director.getSettings().mode) return Nr.pb.Pose;
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L815` → after: `L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1936) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L815)

```diff
-             return rt.Bb.FaceCamera;
+             return Nr.pb.FaceCamera;
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L817` → after: `L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1938) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L817)

```diff
-             return rt.Bb.FaceCursor;
+             return Nr.pb.FaceCursor;
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L819` → after: `L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1940) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L819)

```diff
-             return rt.Bb.FaceMovement
+             return Nr.pb.FaceMovement
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L829` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1950) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L829)

```diff
-         return 0 === this.options.api.queries.directorPose(tt[0], tt[1], tt[2], pt, ht, Lt) ? rt.Bb.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(rr[0], rr[1], rr[2], Wr, or, mr) ? Nr.pb.None : this.lastAnswer
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L843` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1964) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L843)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new Ft.c(this.Zm), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (tt … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new po(this.WS), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (rr = … [truncated]
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L849` → after: `L1970-L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1970-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1970-L1980) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L849)

```diff
-         const pt = (0, gt.i)(tt);
+         const Wr = function(rr) {
+           var Wr;
+           const or = "default" === rr.mode ? "movement" : null !== (Wr = rr.playerFacing) && void 0 !== Wr ? Wr : "movement";
+           return "cursor" === or ? {
+             facing: or,
+             mouseTurns: null
+           } : {
+             facing: or,
+             mouseTurns: "default" !== rr.mode && void 0 !== rr.playerLook ? "look" : "view"
+           }
+         }(rr);
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L854-L856` → after: `L1985-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1985-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1985-L1987) · [Before (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L854-L856)

```diff
-         (0, nt.j)(At);
-         const bt = 0 !== (ht & rt.Jb.LookPointed);
-         if (null === this.mouseTurns && !bt) return At.rV = 0, At.KV = 0, void(At.pointedAt = void 0);
+         (0, GW.n)(Vr);
+         const Zr = 0 !== (or & Nr.xb.LookPointed);
+         if (null === this.mouseTurns && !Zr) return Vr.mJ = 0, Vr.RJ = 0, void(Vr.pointedAt = void 0);
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L860` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1991) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L860)

```diff
-           Zm: Gt
+           WS: Rr
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L862` → after: `L1993-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1993-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1993-L1995) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L862)

```diff
-         Gt.setViewHeading((0, gt.e)(Gt.getViewHeading(), tt, pt, Ut, "look" === this.mouseTurns, At))
+         Rr.setViewHeading(function(rr, Wr, or, mr, xr, Vr) {
+           return Vr.mJ = 0, Vr.RJ = 0, Vr.pointedAt = void 0, void 0 !== mr ? xr ? (Vr.pointedAt = mr, rr) : (0, cr.u)(mr.heading) : xr ? (Vr.mJ = Wr, Vr.RJ = or, rr) : (0, cr.u)(rr + Wr)
+         }(Rr.getViewHeading(), rr, Wr, dr, "look" === this.mouseTurns, Vr))
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L866` → after: `L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1999) · [Before (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L866)

```diff
-           ht = Math.min(tt.length, rt.ae);
+           or = Math.min(rr.length, Nr.Zd);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L868` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2001) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L868)

```diff
-           for (let ht = 0; ht < 3; ht++) pt[3 * Lt + ht] = Math.floor(tt[Lt][ht] / rt.L);
+           for (let or = 0; or < 3; or++) Wr[3 * mr + or] = Math.floor(rr[mr][or] / Nr.B);
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L873` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2006) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L873)

```diff
-           IK: pt,
+           KE: Wr,
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L882` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2015) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L882)

```diff
-         null !== tt && (0, rt.Pf)(tt, 0, this.IK, this.centresLen) && (this.centresUnsent = !1)
+         null !== rr && (0, Nr.Sf)(rr, 0, this.KE, this.centresLen) && (this.centresUnsent = !1)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L886` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2019) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L886)

```diff
-         return null !== (tt = null === (pt = (ht = this.options).screen) || void 0 === pt ? void 0 : pt.call(ht)) && void 0 !== tt ? tt : Vt
+         return null !== (rr = null === (Wr = (or = this.options).screen) || void 0 === Wr ? void 0 : Wr.call(or)) && void 0 !== rr ? rr : Co
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L890` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2023) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L890)

```diff
-         return (null !== (tt = this.options.isPageHidden) && void 0 !== tt ? tt : ct)()
+         return (null !== (rr = this.options.isPageHidden) && void 0 !== rr ? rr : Ao)()
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L894` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2027) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L894)

```diff
-         return null !== (tt = null === (pt = (ht = this.options).now) || void 0 === pt ? void 0 : pt.call(ht)) && void 0 !== tt ? tt : performance.now()
+         return null !== (rr = null === (Wr = (or = this.options).now) || void 0 === Wr ? void 0 : Wr.call(or)) && void 0 !== rr ? rr : performance.now()
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L897-L901` → after: `L2030-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2030-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2030-L2034) · [Before (L897-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L897-L901)

```diff
-     var Et = ht(43460),
-       St = ht(40058);
-     const Jt = rt.L * rt.L * rt.L,
-       tp = Math.log2(rt.L),
-       pp = rt.L - 1,
+     var wo = or(860);
+     var Oo = or(39851);
+     const ko = Nr.B * Nr.B * Nr.B,
+       ho = Math.log2(Nr.B),
+       co = Nr.B - 1,
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L903` → after: `L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2036) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L903)

```diff
-       Lp = rt.$.BYTES / 4,
+       Go = Nr.O.BYTES / 4,
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L907` → after: `L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2040) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L907)

```diff
-       return tt * rt.L * rt.L + pt * rt.L + ht
+       return rr * Nr.B * Nr.B + Wr * Nr.B + or
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L927` → after: `L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2060) · [Before (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L927)

```diff
-         this.table = tt, this.slot = pt, this.generation = ht, this.epoch = Lt, this.bO = new bp(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = Rp, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = rr, this.slot = Wr, this.generation = or, this.epoch = mr, this.HS = new Io(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = to, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L929` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2062) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L929)

```diff
-       get kf() {
+       get mor() {
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L934` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2067) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L934)

```diff
-           pt = this.layers ??= new Uint16Array(rt.L);
+           Wr = this.layers ??= new Uint16Array(Nr.B);
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L991-L992` → after: `L2124-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2124-L2125) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L991-L992)

```diff
-       const ht = tt[pt * rt.L];
-       for (let Lt = 0; Lt < rt.L; Lt++) {
+       const or = rr[Wr * Nr.B];
+       for (let mr = 0; mr < Nr.B; mr++) {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L994` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2127) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L994)

```diff
-         for (let pt = 0; pt < rt.L; pt++)
+         for (let Wr = 0; Wr < Nr.B; Wr++)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1009-L1011` → after: `L2142-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2142-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2142-L2144) · [Before (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1009-L1011)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, At === rt.cb.ResetAll) return this.chunks.clear(), void this.epoch++;
-         if (At !== rt.cb.Stored && At !== rt.cb.Unloaded) throw new Ot.c(`ChunkSlot flags ${At}`);
-         const bt = (0, St.e)(tt, pt, ht);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Vr === Nr.S.ResetAll) return this.chunks.clear(), void this.epoch++;
+         if (Vr !== Nr.S.Stored && Vr !== Nr.S.Unloaded) throw new Br.e(`ChunkSlot flags ${Vr}`);
+         const Zr = (0, Oo.b)(rr, Wr, or);
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1013` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2146) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1013)

```diff
-         if (At === rt.cb.Unloaded) return void this.chunks.delete(bt);
+         if (Vr === Nr.S.Unloaded) return void this.chunks.delete(Zr);
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1023-L1024` → after: `L2156-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2156-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2156-L2157) · [Before (L1023-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1023-L1024)

```diff
-           pt = rt.y.chunkSlotsPtr(tt, 0),
-           ht = rt.y.chunkSlotsLen(tt, 0);
+           Wr = Nr.q.chunkSlotsPtr(rr, 0),
+           or = Nr.q.chunkSlotsLen(rr, 0);
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1029-L1030` → after: `L2162-L2163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2162-L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2162-L2163) · [Before (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1029-L1030)

```diff
-           pt = rt.y.walkThroughPtr(tt, 0),
-           ht = rt.y.walkThroughLen(tt, 0);
+           Wr = Nr.q.walkThroughPtr(rr, 0),
+           or = Nr.q.walkThroughLen(rr, 0);
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1043` → after: `L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2176) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1043)

```diff
-         tt !== this.slotsBuffer && (this.slotsBuffer = tt, this.slots = null !== (pt = (0, Ot.q)(Uint32Array, tt, this.slotsPtr, this.slotsLen * Lp, "the chunk directory")) && void 0 !== pt ? pt : kp);
+         rr !== this.slotsBuffer && (this.slotsBuffer = rr, this.slots = null !== (Wr = (0, Br.o)(Uint32Array, rr, this.slotsPtr, this.slotsLen * Go, "the chunk directory")) && void 0 !== Wr ? Wr : qo);
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1049` → after: `L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2182) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1049)

```diff
-           return null !== (ht = (0, Ot.q)(Uint16Array, tt, pt, Jt, "a chunk's voxels")) && void 0 !== ht ? ht : Rp
+           return null !== (or = (0, Br.o)(Uint16Array, rr, Wr, ko, "a chunk's voxels")) && void 0 !== or ? or : to
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1051` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2184) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1051)

```diff
-           if (!(Lt instanceof Ot.c)) throw Lt;
+           if (!(mr instanceof Br.e)) throw mr;
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1057` → after: `L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2190) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1057)

```diff
-         return null !== (Lt = this.chunks.get((0, St.e)(tt, pt, ht))) && void 0 !== Lt ? Lt : null
+         return null !== (mr = this.chunks.get((0, Oo.b)(rr, Wr, or))) && void 0 !== mr ? mr : null
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1070` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2203) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1070)

```diff
-         return null !== (Lt = Ut.written(Gt)) && void 0 !== Lt ? Lt : Ut.voxelData()[Gt]
+         return null !== (mr = dr.written(Rr)) && void 0 !== mr ? mr : dr.voxelData()[Rr]
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1079` → after: `L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2212) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1079)

```diff
-         return null !== (Lt = null === (Rt = this.chunks.get((0, St.e)(tt, pt, ht))) || void 0 === Rt ? void 0 : Rt.kf) && void 0 !== Lt ? Lt : null
+         return null !== (mr = null === (xr = this.chunks.get((0, Oo.b)(rr, Wr, or))) || void 0 === xr ? void 0 : xr.mor) && void 0 !== mr ? mr : null
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1082` → after: `L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2215) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1082)

```diff
-         const Gt = rt.L;
+         const Rr = Nr.B;
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1091` → after: `L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2224) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1091)

```diff
-               const ft = this.chunks.get((0, St.e)(Rt, kt, Lt));
+               const Nr = this.chunks.get((0, Oo.b)(xr, Xr, mr));
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1096` → after: `L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2229) · [Before (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1096)

```diff
-                 ot = ft.tr,
+                 pr = Nr.eN,
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1117` → after: `L2250-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2250-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2250-L2288) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1117)

```diff
-         (0, Et.c)(((tt, pt, ht) => {
+         ! function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr) {
+           const nr = wo.c.Gn,
+             Sr = xr - or;
+           let Er = Sr * (Vr - mr);
+           gr.fill(0, 0, Er);
+           for (let Br = Math.floor((dr - 1) / nr);
+             (Br + 1) * nr > Zr; Br--) {
+             const Nr = Br * nr;
+             for (let Ur = Math.floor(or / nr); Ur * nr < xr; Ur++) {
+               const zr = Ur * nr,
+                 Dr = Math.max(or - zr, 0),
+                 pr = Math.min(xr - zr, nr);
+               for (let xr = Math.floor(mr / nr); xr * nr < Vr; xr++) {
+                 const Kr = rr(Ur, Br, xr);
+                 if (!Kr) continue;
+                 const Lr = xr * nr,
+ ... (23 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1119` → after: `L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2290) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1119)

```diff
-           return null !== (Lt = this.chunks.get((0, St.e)(tt, pt, ht))) && void 0 !== Lt ? Lt : null
+           return null !== (mr = this.chunks.get((0, Oo.b)(rr, Wr, or))) && void 0 !== mr ? mr : null
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1138` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2309) · [Before (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1138)

```diff
-         tt !== this.walkBuffer && (this.walkBuffer = tt, this.walk = null !== (pt = (0, Ot.q)(Uint32Array, tt, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== pt ? pt : kp);
+         rr !== this.walkBuffer && (this.walkBuffer = rr, this.walk = null !== (Wr = (0, Br.o)(Uint32Array, rr, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Wr ? Wr : qo);
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1143` → after: `L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2314) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1143)

```diff
-         const Lt = (0, St.e)(tt >> tp, pt >> tp, ht >> tp);
+         const mr = (0, Oo.b)(rr >> ho, Wr >> ho, or >> ho);
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1147-L1156` → after: `L2318-L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2318-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2318-L2390) · [Before (L1147-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1147-L1156)

```diff
-     var Op = ht(42727),
-       rp = ht(42006),
-       fp = ht(42415),
-       Kp = ht(40363),
-       ip = ht(40813),
-       qp = ht(37375),
-       op = ht(43467),
-       Ip = ht(43473),
-       Qp = ht(40360),
-       Yp = ht(864);
+     var To = or(44179),
+       Yo = or(42997),
+       so = or(43125),
+       yo = or(40151),
+       io = or(40527),
+       Po = or(37320),
+       jo = or(44183);
+     const rm = {
+         now: () => performance.now(),
+         after: (rr, Wr) => {
+           const or = setTimeout(Wr, rr);
+           return () => {
+             clearTimeout(or)
+           }
+         }
+       },
+ ... (57 more added lines; see GitHub link above)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1685-L1691` → after: `L2919-L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2919-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2919-L2932) · [Before (L1685-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1685-L1691)

```diff
-     var sp = ht(40312),
-       dp = ht(40332),
-       Wp = ht(2792),
-       Pp = ht(40354),
-       gp = ht(43302),
-       Fp = ht(40327),
-       np = ht(886);
+     var Nm = or(40100),
+       Um = or(40123),
+       zm = or(2763),
+       Dm = or(40141);
+     const pm = "waterEnter",
+       Km = "waterDive",
+       Lm = "waterSwim",
+       lm = "waterUnder",
+       Qm = "waterMove",
+       Fm = "waterBubble",
+       am = [lm, Qm],
+       Cm = [pm, Km, Lm, Fm, ...am];
+     var Am = or(40118),
+       fm = or(881);
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1737` → after: `L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2978) · [Before (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1737)

```diff
-     var Zp = ht(45560);
+     var Om = or(42097);
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1759` → after: `L3000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3000) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1759)

```diff
-       return 1 === ht ? pt : pt + Math.floor(Lt() * ht)
+       return 1 === or ? Wr : Wr + Math.floor(mr() * or)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1792` → after: `L3033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3033) · [Before (L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1792)

```diff
-       cp = Yp.e.Di * Yp.e.playerEyeToHeightRatio,
+       em = wo.c.QE * wo.c.playerEyeToHeightRatio,
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1821` → after: `L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3062) · [Before (L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1821)

```diff
-         this.createHowl = tt, this.listener = pt, this.now = ht, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
+         this.createHowl = rr, this.listener = Wr, this.now = or, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1831-L1832` → after: `L3072-L3073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3072-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3072-L3073) · [Before (L1831-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1831-L1832)

```diff
-             const et = 0 !== (Rt & rt.me.Loop);
-             (0, Wp.m)("audio") && Mp[Lt].startsWith("water") && (0, Wp.j)("audio", `water: play ${Mp[Lt]} volume ${bt.toFixed(2)}${et?" loop":""}${Rt&rt.me.TwoD?"":" spatial (not the local player's)"}`), Rt & rt.me.TwoD ? this.start(Lt, !1, bt, At, Ut, et, wp(Lt)) : this.startSpa … [truncated]
+             const gr = 0 !== (xr & Nr.ie.Loop);
+             (0, zm.q)("audio") && Xm[mr].startsWith("water") && (0, zm.k)("audio", `water: play ${Xm[mr]} volume ${Zr.toFixed(2)}${gr?" loop":""}${xr&Nr.ie.TwoD?"":" spatial (not the local player's)"}`), xr & Nr.ie.TwoD ? this.start(mr, !1, Zr, Vr, dr, gr, cm(mr)) : this.startSpa … [truncated]
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1848` → after: `L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3089) · [Before (L1848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1848)

```diff
-             void 0 !== Rt && this.fade(Rt, pt, ht, 0 !== (Lt & rt.ie.StopAfter))
+             void 0 !== xr && this.fade(xr, Wr, or, 0 !== (mr & Nr.fe.StopAfter))
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1870` → after: `L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3111) · [Before (L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1870)

```diff
-           if (dp.b.has(Bp[Cp[tt]])) continue;
+           if (Um.c.has(Rm[nm[rr]])) continue;
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1894` → after: `L3135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3135) · [Before (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1894)

```diff
-         if (tt < rt.r.PlaySound || tt > rt.r.SoundReset) return !1;
+         if (rr < Nr.l.PlaySound || rr > Nr.l.SoundReset) return !1;
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1896` → after: `L3137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3137) · [Before (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1896)

```diff
-           return (0, rt.se)(tt, pt, ht, Lt, this.handlers)
+           return (0, Nr.re)(rr, Wr, or, mr, this.handlers)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1902` → after: `L3143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3143) · [Before (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1902)

```diff
-         const pt = 0 !== rt.C.underwater(tt, 0);
+         const Wr = 0 !== Nr.u.underwater(rr, 0);
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1904` → after: `L3145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3145) · [Before (L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1904)

```diff
-         const ht = 0 !== rt.C.waterNear(tt, 0);
+         const or = 0 !== Nr.u.waterNear(rr, 0);
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1906` → after: `L3147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3147) · [Before (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1906)

```diff
-           for (const tt of xp(gp.e)) {
+           for (const rr of bm(am)) {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1914` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3155) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1914)

```diff
-         for (let bt = 0; bt < 3; bt++) Lt[2 - bt] = rt.C.listener(tt, 0, bt), Lt[5 - bt] = rt.C.forward(tt, 0, bt), Lt[8 - bt] = rt.C.up(tt, 0, bt);
+         for (let Zr = 0; Zr < 3; Zr++) mr[2 - Zr] = Nr.u.listener(rr, 0, Zr), mr[5 - Zr] = Nr.u.forward(rr, 0, Zr), mr[8 - Zr] = Nr.u.up(rr, 0, Zr);
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1928` → after: `L3169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3169) · [Before (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1928)

```diff
-         if (null === Ut) return Zp.d;
+         if (null === dr) return Om.c;
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1930` → after: `L3171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3171) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1930)

```diff
-           et = Ut[1] > 1 ? Ut : null;
+           gr = dr[1] > 1 ? dr : null;
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1941` → after: `L3182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3182) · [Before (L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1941)

```diff
-         if (!Number.isFinite(kt) || !Number.isFinite(mt) || !Number.isFinite(Tt)) return Zp.d;
+         if (!Number.isFinite(Xr) || !Number.isFinite(nr) || !Number.isFinite(Sr)) return Om.c;
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1947` → after: `L3188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3188) · [Before (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1947)

```diff
-           if (Ot = tt * tt + pt * pt + ht * ht, Ot > Rt * Rt) return Zp.d
+           if (Er = rr * rr + Wr * Wr + or * or, Er > xr * xr) return Om.c
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1950` → after: `L3191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3191) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1950)

```diff
-         return rt ? this.gameSound(rt.howl, rt.id, !0) : Zp.d
+         return Br ? this.gameSound(Br.howl, Br.id, !0) : Om.c
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1980` → after: `L3221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3221) · [Before (L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1980)

```diff
-             const Ut = this.level > 0 ? ht / this.level : ht > 0 && null !== (At = null === (bt = this.live.get(pt)) || void 0 === bt ? void 0 : bt.rel) && void 0 !== At ? At : 0;
+             const dr = this.level > 0 ? or / this.level : or > 0 && null !== (Vr = null === (Zr = this.live.get(Wr)) || void 0 === Zr ? void 0 : Zr.rel) && void 0 !== Vr ? Vr : 0;
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1986` → after: `L3227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3227) · [Before (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1986)

```diff
-               return tt > 0 && tt < 1 / 0 ? tt : 1
+               return rr > 0 && rr < 1 / 0 ? rr : 1
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1991` → after: `L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3232) · [Before (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1991)

```diff
-             return (null !== (tt = null === (ht = this.live.get(pt)) || void 0 === ht ? void 0 : ht.rel) && void 0 !== tt ? tt : 0) * this.level
+             return (null !== (rr = null === (or = this.live.get(Wr)) || void 0 === or ? void 0 : or.rel) && void 0 !== rr ? rr : 0) * this.level
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1995` → after: `L3236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3236) · [Before (L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1995)

```diff
-             return null !== (tt = null === (ht = this.live.get(pt)) || void 0 === ht ? void 0 : ht.rel) && void 0 !== tt ? tt : 0
+             return null !== (rr = null === (or = this.live.get(Wr)) || void 0 === or ? void 0 : or.rel) && void 0 !== rr ? rr : 0
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2002` → after: `L3243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3243) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2002)

```diff
-                 refDistance: Kp.k
+                 refDistance: yo.i
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2021-L2022` → after: `L3262-L3263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3262-L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3262-L3263) · [Before (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2021-L2022)

```diff
-           const ht = Cp[tt] === ap ? null : (0, Fp.d)(Mp[tt]),
-             Lt = (0, Fp.c)(Ep(pt), Math.sqrt(et), Gt);
+           const or = nm[rr] === Mm ? null : (0, Am.h)(Xm[rr]),
+             mr = (0, Am.g)(Jm(Wr), Math.sqrt(gr), Rr);
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2040` → after: `L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3281) · [Before (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2040)

```diff
-         }, Ot.id), mt.pos(Ut, bt, At, Ot.id), !Rt && this.posed && (0, Pp.i)() && (0, Pp.f)(Bp[Cp[tt]], Mp[tt], At - this.pose[2], Ut - this.pose[0]), Ot
+         }, Er.id), nr.pos(dr, Zr, Vr, Er.id), !xr && this.posed && (0, Dm.k)() && (0, Dm.i)(Rm[nm[rr]], Xm[rr], Vr - this.pose[2], dr - this.pose[0]), Er
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2150-L2151` → after: `L3391-L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3391-L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3391-L3395) · [Before (L2150-L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2150-L2151)

```diff
-     var hh = ht(45442),
-       Lh = ht(43482);
+     var Ym = or(41939);
+ 
+     function sm(rr, Wr) {
+       return Wr.set(rr), Wr
+     }
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2154` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3398) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2154)

```diff
-         this.key = tt, this.model = pt, this.host = Lt, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.OE = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
+         this.key = rr, this.model = Wr, this.host = mr, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Qq = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2160` → after: `L3404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3404) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2160)

```diff
-         !this.Wr && tt >= 0 && tt < this.capacity && tt < rt.Cc.Max && this.pf(tt, tt + 1)
+         !this.wE && rr >= 0 && rr < this.capacity && rr < Nr.yc.Max && this.YG(rr, rr + 1)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2163-L2164` → after: `L3407-L3408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3407-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3407-L3408) · [Before (L2163-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2163-L2164)

```diff
-         if (this.Wr) return;
-         (tt = Math.min(Math.max(Math.floor(tt), 0), this.capacity, rt.Cc.Max)) > this.count && this.pf(this.count, tt), this.count = tt;
+         if (this.wE) return;
+         (rr = Math.min(Math.max(Math.floor(rr), 0), this.capacity, Nr.yc.Max)) > this.count && this.YG(this.count, rr), this.count = rr;
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2169` → after: `L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3413) · [Before (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2169)

```diff
-         } = this, Rt = this.OE !== tt, At = ht[0] !== pt[0] || ht[1] !== pt[1] || ht[2] !== pt[2];
+         } = this, xr = this.Qq !== rr, Vr = or[0] !== Wr[0] || or[1] !== Wr[1] || or[2] !== Wr[2];
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2181-L2182` → after: `L3425-L3426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3425-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3425-L3426) · [Before (L2181-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2181-L2182)

```diff
-             ht = kt * rt.Cc.Bytes,
-             Rt = 0 !== Gt[pt + Op.g] ? rt.Cc.Hidden : 0;
+             or = Xr * Nr.yc.Bytes,
+             xr = 0 !== Rr[Wr + To.i] ? Nr.yc.Hidden : 0;
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2185` → after: `L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3429) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2185)

```diff
-         if ((0, rt.We)(bt, 0, this.key, tt, pt, Ut, this.tailOf(Ut))) {
+         if ((0, Nr.Ze)(Zr, 0, this.key, rr, Wr, dr, this.tailOf(dr))) {
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2187` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3431) · [Before (L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2187)

```diff
-           Lt.length = 0, this.OE = tt, ht[0] = pt[0], ht[1] = pt[1], ht[2] = pt[2]
+           mr.length = 0, this.Qq = rr, or[0] = Wr[0], or[1] = Wr[1], or[2] = Wr[2]
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2191` → after: `L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3435) · [Before (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2191)

```diff
-         (tt = Math.ceil(tt)) <= this.capacity || this.Wr || (this.records = (0, Lh.b)(this.records, new Float32Array(tt * Op.e)), this.isDirty = (0, Lh.b)(this.isDirty, new Uint8Array(tt)), this.tail = new Uint8Array(tt * rt.Cc.Bytes), this.tailView = new DataView(this.tail.buffe … [truncated]
+         (rr = Math.ceil(rr)) <= this.capacity || this.wE || (this.records = sm(this.records, new Float32Array(rr * To.e)), this.isDirty = sm(this.isDirty, new Uint8Array(rr)), this.tail = new Uint8Array(rr * Nr.yc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2194` → after: `L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3438) · [Before (L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2194)

```diff
-         this.Wr || (this.Wr = !0, this.host.Wr(this, this.made ? this.key : null))
+         this.wE || (this.wE = !0, this.host.wE(this, this.made ? this.key : null))
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2203` → after: `L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3447) · [Before (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2203)

```diff
-           this.made = (0, rt._e)(tt, 0, this.key, pt, ht, Lt)
+           this.made = (0, Nr.af)(rr, 0, this.key, Wr, or, mr)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2208` → after: `L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3452) · [Before (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2208)

```diff
-         const pt = tt * rt.Cc.Bytes;
+         const Wr = rr * Nr.yc.Bytes;
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2219-L2220` → after: `L3463-L3464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3463-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3463-L3464) · [Before (L2219-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2219-L2220)

```diff
-     var Ah = ht(716),
-       bh = ht(46676);
+     var im = or(697),
+       Pm = or(44189);
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2238-L2239` → after: `L3482-L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3482-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3482-L3483) · [Before (L2238-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2238-L2239)

```diff
-         return ht = tt, Ah.l.includes(ht) ? this.add({
-           lifeform: kt.h.indexOf(tt)
+         return or = rr, im.m.includes(or) ? this.add({
+           lifeform: nr.e.indexOf(rr)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2265` → after: `L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3509) · [Before (L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2265)

```diff
-         this.key = tt, this.source = pt, this.scale = ht, this.host = Lt, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Gh, this.perch = null, this.owed = 1, this.Wr = !1, this.sync()
+         this.key = rr, this.source = Wr, this.scale = or, this.host = mr, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = rx, this.perch = null, this.owed = 1, this.wE = !1, this.sync()
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2268` → after: `L3512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3512) · [Before (L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2268)

```diff
-         this.Wr || (this.feet[0] = tt[0], this.feet[1] = tt[1], this.feet[2] = tt[2], this.yaw = pt, this.owed |= 2, this.sync())
+         this.wE || (this.feet[0] = rr[0], this.feet[1] = rr[1], this.feet[2] = rr[2], this.yaw = Wr, this.owed |= 2, this.sync())
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2271` → after: `L3515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3515) · [Before (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2271)

```diff
-         this.Wr || tt === this.visible || (this.visible = tt, this.owed |= 4, this.sync())
+         this.wE || rr === this.visible || (this.visible = rr, this.owed |= 4, this.sync())
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2274` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3518) · [Before (L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2274)

```diff
-         this.Wr || tt === this.clip || (this.clip = tt, this.clipBytes = null === tt ? Gh : Uh.encode(tt), this.owed |= 16, this.sync())
+         this.wE || rr === this.clip || (this.clip = rr, this.clipBytes = null === rr ? rx : jm.encode(rr), this.owed |= 16, this.sync())
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2277` → after: `L3521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3521) · [Before (L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2277)

```diff
-         this.Wr || (this.perch = tt, this.owed |= 32, this.sync())
+         this.wE || (this.perch = rr, this.owed |= 32, this.sync())
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2280` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3524) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2280)

```diff
-         this.Wr || (this.Wr = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.wE || (this.wE = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2284` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3528) · [Before (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2284)

```diff
-         return this.write(tt) ? (this.host.settled(this, this.Wr), !0) : (this.host.owes(this), !1)
+         return this.write(rr) ? (this.host.settled(this, this.wE), !0) : (this.host.owes(this), !1)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2289` → after: `L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3533) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2289)

```diff
-           if (!("lifeform" in this.source ? (0, rt.ff)(tt, 0, this.key, this.source.lifeform, this.scale) : (0, rt.He)(tt, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, Nr.jf)(rr, 0, this.key, this.source.lifeform, this.scale) : (0, Nr.Be)(rr, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2295` → after: `L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3539) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2295)

```diff
-         } = this, Lt = (2 & pt ? rt.cd.Pose : 0) | (4 & pt ? rt.cd.Visible : 0) | (16 & pt ? rt.cd.Clip : 0) | (32 & pt ? rt.cd.Perch : 0);
+         } = this, mr = (2 & Wr ? Nr.ed.Pose : 0) | (4 & Wr ? Nr.ed.Visible : 0) | (16 & Wr ? Nr.ed.Clip : 0) | (32 & Wr ? Nr.ed.Perch : 0);
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2298` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3542) · [Before (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2298)

```diff
-           if (!(0, rt.bf)(tt, 0, this.key, Lt, this.visible ? 1 : 0, ht ? 1 : 0, this.feet, this.yaw, ht ? this.host.serverId(ht.wh) : 0, null !== (Rt = null === ht || void 0 === ht ? void 0 : ht.offset) && void 0 !== Rt ? Rt : eh, null !== (At = null === ht || void 0 === ht ? vo … [truncated]
+           if (!(0, Nr.gf)(rr, 0, this.key, mr, this.visible ? 1 : 0, or ? 1 : 0, this.feet, this.yaw, or ? this.host.serverId(or.WZ) : 0, null !== (xr = null === or || void 0 === or ? void 0 : or.offset) && void 0 !== xr ? xr : Wx, null !== (Vr = null === or || void 0 === or ? vo … [truncated]
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2302` → after: `L3546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3546) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2302)

```diff
-           if (!(0, rt.af)(tt, 0, this.key)) return !1;
+           if (!(0, Nr.cf)(rr, 0, this.key)) return !1;
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2308` → after: `L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3552) · [Before (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2308)

```diff
-     var Th = ht(45655);
+     var xx = or(42223);
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2311` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3555) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2311)

```diff
-       return (0, Th.c)(), (0, rt.Rf)(tt, pt, ht, Lt)
+       return (0, xx.c)(), (0, Nr.Wf)(rr, Wr, or, mr)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2313-L2314` → after: `L3557-L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3557-L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3557-L3558) · [Before (L2313-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2313-L2314)

```diff
-     var rh = ht(45432),
-       fh = ht(45667);
+     var Zx = or(41926),
+       dx = or(42243);
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2327` → after: `L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3571) · [Before (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2327)

```diff
-     const Mh = rp.h;
+     const zx = Yo.e;
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2330-L2331` → after: `L3574-L3575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3574-L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3574-L3575) · [Before (L2330-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2330-L2331)

```diff
-       const pt = rp.d[tt],
-         ht = pt && rp.h[pt.mainMultiblock];
+       const Wr = Yo.b[rr],
+         or = Wr && Yo.e[Wr.mainMultiblock];
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2341` → after: `L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3585) · [Before (L2341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2341)

```diff
-       if (null === tt || void 0 === tt) return rt.jd;
+       if (null === rr || void 0 === rr) return Nr.ld;
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2343` → after: `L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3587) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2343)

```diff
-       return Number.isInteger(pt) && pt >= -2147483648 && pt <= 2147483647 && String(pt) === String(tt) ? pt : rt.jd
+       return Number.isInteger(Wr) && Wr >= -2147483648 && Wr <= 2147483647 && String(Wr) === String(rr) ? Wr : Nr.ld
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2347` → after: `L3591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3591) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2347)

```diff
-       return (0, rt.Vf)(tt, 0, pt, null !== ht && void 0 !== ht ? ht : Number.NaN)
+       return (0, Nr.cg)(rr, 0, Wr, null !== or && void 0 !== or ? or : Number.NaN)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2353` → after: `L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3597) · [Before (L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2353)

```diff
-         }, this.gameMessages = new op.e((tt => {
+         }, this.gameMessages = new om((rr => {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2355-L2356` → after: `L3599-L3600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3599-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3599-L3600) · [Before (L2355-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2355-L2356)

```diff
-           null !== pt && Oh(pt, 0, rh.c.GameCodeMessage, (0, Zt.g)((0, rh.t)(tt)))
-         }), (() => this.deps.connectionSuspended()), op.f), this.poolHost = {
+           null !== Wr && Vx(Wr, 0, Zx.d.GameCodeMessage, (0, Ko.e)((0, Zx.v)(rr)))
+         }), (() => this.deps.connectionSuspended()), rm), this.poolHost = {
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2358` → after: `L3602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3602) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2358)

```diff
-           Wr: (tt, pt) => {
+           wE: (rr, Wr) => {
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2367` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3611) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2367)

```diff
-         if (!this.isLocal(tt)) throw new Error(`Attempted to ${pt} for a player that is not the local player`)
+         if (!this.isLocal(rr)) throw new Error(`Attempted to ${Wr} for a player that is not the local player`)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2370-L2371` → after: `L3614-L3615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3614-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3614-L3615) · [Before (L2370-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2370-L2371)

```diff
-         const pt = this.api.EY(tt);
-         if (!pt) throw new Error(`Entity ${tt} has no replicated position`);
+         const Wr = this.api.GK(rr);
+         if (!Wr) throw new Error(`Entity ${rr} has no replicated position`);
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2389` → after: `L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3633) · [Before (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2389)

```diff
-         this.assertLocal(tt, "open shop"), bt.m.bm("showShopFromServer", {
+         this.assertLocal(rr, "open shop"), dr.l.Un("showShopFromServer", {
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2391` → after: `L3635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3635) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2391)

```diff
-           yh: ht
+           vr: or
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2400` → after: `L3644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3644) · [Before (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2400)

```diff
-         bt.m.bm("chat", {
+         dr.l.Un("chat", {
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2409` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3653) · [Before (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2409)

```diff
-         return pt === rt.jd ? void 0 : (0, hh.h)(this.api, pt)
+         return Wr === Nr.ld ? void 0 : (0, Ym.g)(this.api, Wr)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2413` → after: `L3657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3657) · [Before (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2413)

```diff
-         return ht !== rt.jd && (0, hh.f)(this.api, ht, pt)
+         return or !== Nr.ld && (0, Ym.e)(this.api, or, Wr)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2422` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3666) · [Before (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2422)

```diff
-         if (!this.chunks.dataCleared(tt, pt, ht)) return (0, hh.e)(this.api, tt, pt, ht)
+         if (!this.chunks.dataCleared(rr, Wr, or)) return (0, Ym.c)(this.api, rr, Wr, or)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2429-L2430` → after: `L3673-L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3673-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3673-L3674) · [Before (L2429-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2429-L2430)

```diff
-         if (!Object.hasOwn(rt.rd, ht)) throw new Error(`Unknown other-entity setting ${ht}`);
-         const Rt = rt.rd[ht],
+         if (!Object.hasOwn(Nr.Ad, or)) throw new Error(`Unknown other-entity setting ${or}`);
+         const xr = Nr.Ad[or],
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2432-L2434` → after: `L3676-L3678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3676-L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3676-L3678) · [Before (L2432-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2432-L2434)

```diff
-         if (At === rt.jd || !this.deps.beforeWrite()) return;
-         const bt = (0, Zt.g)(Lt);
-         if (bt.length > 16384) throw new Error(`The other-entity setting ${ht}'s value is over 16384 bytes`);
+         if (Vr === Nr.ld || !this.deps.beforeWrite()) return;
+         const Zr = (0, Ko.e)(mr);
+         if (Zr.length > 16384) throw new Error(`The other-entity setting ${or}'s value is over 16384 bytes`);
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2447` → after: `L3691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3691) · [Before (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2447)

```diff
-         if (1 === rt.Fb.headingIsDrawn(pt, 0)) return rt.Fb.heading(pt, 0);
+         if (1 === Nr.tb.headingIsDrawn(Wr, 0)) return Nr.tb.heading(Wr, 0);
```
