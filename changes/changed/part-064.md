# Changed — Bundle Modifications Report (Part 064 / 143)

- **Updated at**: `2026-12-15T20:42 JST`
- **Part**: `64 / 143` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 063](part-063.md) · [Part 065 →](part-065.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c · continued)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (2279 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 2153. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28213` → after: `L28213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28213) · [Before (L28213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28213)

```diff
-           bY = QY.Jf(this._unTranslatedPointerX, this._unTranslatedPointerY, QY.pointerMovePredicate, QY.pointerMoveFastCheck, QY.cameraToUseForPointers, QY.pointerMoveTrianglePredicate);
+           EO = yO.nt(this._unTranslatedPointerX, this._unTranslatedPointerY, yO.pointerMovePredicate, yO.pointerMoveFastCheck, yO.cameraToUseForPointers, yO.pointerMoveTrianglePredicate);
```

#### 2154. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28229` → after: `L28229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28229) · [Before (L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28229)

```diff
-         YY.pointerMovePredicate || (YY.pointerMovePredicate = QY => (QY._isPointerMovePickable ?? QY.rT) && QY.isVisible && QY.isReady() && QY.isEnabled() && (QY.enablePointerMoveEvents || YY.constantlyUpdateMeshUnderPointer || null !== QY._getActionManagerForTrigger()) && (!YY.c … [truncated]
+         OO.pointerMovePredicate || (OO.pointerMovePredicate = yO => (yO._isPointerMovePickable ?? yO.oN) && yO.isVisible && yO.isReady() && yO.isEnabled() && (yO.enablePointerMoveEvents || OO.constantlyUpdateMeshUnderPointer || null !== yO._getActionManagerForTrigger()) && (!OO.c … [truncated]
```

#### 2155. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28232` → after: `L28232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28232) · [Before (L28232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28232)

```diff
-         const lY = bY.GK().getInputElement();
+         const kO = EO.IU().getInputElement();
```

#### 2156. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28242` → after: `L28242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28242) · [Before (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28242)

```diff
-         bY.inputIndex = rY.Move, this._checkPrePointerObservable(YY, bY, LY.c.POINTERMOVE) || this._processPointerMove(YY, bY)
+         EO.inputIndex = ZO.Move, this._checkPrePointerObservable(OO, EO, FO.b.POINTERMOVE) || this._processPointerMove(OO, EO)
```

#### 2157. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28246` → after: `L28246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28246) · [Before (L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28246)

```diff
-         bY.inputIndex = bY.button + 2, this._checkPrePointerObservable(YY, bY, LY.c.POINTERDOWN) || this._processPointerDown(YY, bY)
+         EO.inputIndex = EO.button + 2, this._checkPrePointerObservable(OO, EO, FO.b.POINTERDOWN) || this._processPointerDown(OO, EO)
```

#### 2158. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28265` → after: `L28265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28265) · [Before (L28265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28265)

```diff
-               const YY = bY.Jf(this._unTranslatedPointerX, this._unTranslatedPointerY, (YY => YY.rT && YY.isVisible && YY.isReady() && YY.actionManager && YY.actionManager.hasSpecificTrigger(8) && YY === this._pickedDownMesh), !1, bY.cameraToUseForPointers);
+               const OO = EO.nt(this._unTranslatedPointerX, this._unTranslatedPointerY, (OO => OO.oN && OO.isVisible && OO.isReady() && OO.actionManager && OO.actionManager.hasSpecificTrigger(8) && OO === this._pickedDownMesh), !1, EO.cameraToUseForPointers);
```

#### 2159. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28272-L28273` → after: `L28272-L28273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28272-L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28272-L28273) · [Before (L28272-L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28272-L28273)

```diff
-         const HY = LY.c.POINTERDOWN;
-         YY ? (bY.onPointerDown && bY.onPointerDown(QY, YY, HY), lY = new LY.f(HY, QY, YY), this._setRayOnPointerInfo(YY, QY)) : lY = new LY.f(HY, QY, null, this), bY.onPointerObservable.hasObservers() && bY.onPointerObservable.notifyObservers(lY, HY)
+         const LO = FO.b.POINTERDOWN;
+         OO ? (EO.onPointerDown && EO.onPointerDown(yO, OO, LO), kO = new FO.h(LO, yO, OO), this._setRayOnPointerInfo(OO, yO)) : kO = new FO.h(LO, yO, null, this), EO.onPointerObservable.hasObservers() && EO.onPointerObservable.notifyObservers(kO, LO)
```

#### 2160. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28282` → after: `L28282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28282) · [Before (L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28282)

```diff
-         bY ? HY.rB = !0 : HY.singleClick = !0, this._checkPrePointerObservable(YY, lY, LY.c.POINTERUP) || this._processPointerUp(YY, lY, HY)
+         EO ? LO.Yd = !0 : LO.singleClick = !0, this._checkPrePointerObservable(OO, kO, FO.b.POINTERUP) || this._processPointerUp(OO, kO, LO)
```

#### 2161. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28288-L28289` → after: `L28288-L28289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28288-L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28288-L28289) · [Before (L28288-L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28288-L28289)

```diff
-             const bY = LY.c.POINTERPICK,
-               HY = new LY.f(bY, QY, YY);
+             const EO = FO.b.POINTERPICK,
+               LO = new FO.h(EO, yO, OO);
```

#### 2162. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28296` → after: `L28296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28296) · [Before (L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28296)

```diff
-             bY.rB && lY && lY.processTrigger(6, oY.CreateNew(YY.pickedMesh, QY, YY))
+             EO.Yd && kO && kO.processTrigger(6, gO.CreateNew(OO.pickedMesh, yO, OO))
```

#### 2163. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28299` → after: `L28299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28299) · [Before (L28299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28299)

```diff
-           for (const HY of lY._pointerUpStage) YY = HY.action(this._unTranslatedPointerX, this._unTranslatedPointerY, YY, QY, bY.rB);
+           for (const LO of kO._pointerUpStage) OO = LO.action(this._unTranslatedPointerX, this._unTranslatedPointerY, OO, yO, EO.Yd);
```

#### 2164. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28305-L28306` → after: `L28305-L28306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28305-L28306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28305-L28306) · [Before (L28305-L28306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28305-L28306)

```diff
-           const HY = new LY.f(LY.c.POINTERUP, QY, YY);
-           if (this._setRayOnPointerInfo(YY, QY), lY.onPointerObservable.notifyObservers(HY, LY.c.POINTERUP), lY.onPointerUp && lY.onPointerUp(QY, YY, LY.c.POINTERUP), !bY.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
+           const LO = new FO.h(FO.b.POINTERUP, yO, OO);
+           if (this._setRayOnPointerInfo(OO, yO), kO.onPointerObservable.notifyObservers(LO, FO.b.POINTERUP), kO.onPointerUp && kO.onPointerUp(yO, OO, FO.b.POINTERUP), !EO.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
```

#### 2165. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28308-L28309` → after: `L28308-L28309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28308-L28309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28308-L28309) · [Before (L28308-L28309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28308-L28309)

```diff
-             if (bY.singleClick ? HY = LY.c.POINTERTAP : bY.rB && (HY = LY.c.POINTERDOUBLETAP), HY) {
-               const bY = new LY.f(HY, QY, YY);
+             if (EO.singleClick ? LO = FO.b.POINTERTAP : EO.Yd && (LO = FO.b.POINTERDOUBLETAP), LO) {
+               const EO = new FO.h(LO, yO, OO);
```

#### 2166. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28325` → after: `L28325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28325) · [Before (L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28325)

```diff
-           vY = HY.GK();
+           zO = LO.IU();
```

#### 2167. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28328` → after: `L28328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28328) · [Before (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28328)

```diff
-             const QY = HY.skipPointerUpPicking || 0 === HY._registeredActions && !this._checkForPicking() && !HY.onPointerUp ? null : HY.Jf(this._unTranslatedPointerX, this._unTranslatedPointerY, HY.pointerUpPredicate, HY.pointerUpFastCheck, HY.cameraToUseForPointers, HY.pointerU … [truncated]
+             const yO = LO.skipPointerUpPicking || 0 === LO._registeredActions && !this._checkForPicking() && !LO.onPointerUp ? null : LO.nt(this._unTranslatedPointerX, this._unTranslatedPointerY, LO.pointerUpPredicate, LO.pointerUpFastCheck, LO.cameraToUseForPointers, LO.pointerU … [truncated]
```

#### 2168. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28335-L28336` → after: `L28335-L28336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28335-L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28335-L28336) · [Before (L28335-L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28335-L28336)

```diff
-               bY = LY.c.POINTERTAP,
-               lY = new LY.f(bY, QY, this._currentPickResult);
+               EO = FO.b.POINTERTAP,
+               kO = new FO.h(EO, yO, this._currentPickResult);
```

#### 2169. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28343` → after: `L28343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28343) · [Before (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28343)

```diff
-             qY = YY.hasSpecificMask(LY.c.POINTERPICK) || QY.hasSpecificMask(LY.c.POINTERPICK) || YY.hasSpecificMask(LY.c.POINTERTAP) || QY.hasSpecificMask(LY.c.POINTERTAP) || YY.hasSpecificMask(LY.c.POINTERDOUBLETAP) || QY.hasSpecificMask(LY.c.POINTERDOUBLETAP);
+             nO = OO.hasSpecificMask(FO.b.POINTERPICK) || yO.hasSpecificMask(FO.b.POINTERPICK) || OO.hasSpecificMask(FO.b.POINTERTAP) || yO.hasSpecificMask(FO.b.POINTERTAP) || OO.hasSpecificMask(FO.b.POINTERDOUBLETAP) || yO.hasSpecificMask(FO.b.POINTERDOUBLETAP);
```

#### 2170. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28350` → after: `L28350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28350) · [Before (L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28350)

```diff
-               if (VY || (VY = !YY.hasSpecificMask(LY.c.POINTERDOUBLETAP) && !QY.hasSpecificMask(LY.c.POINTERDOUBLETAP), VY && !mY.HasSpecificTrigger(6) && (vY = this._initActionManager(vY, HY), vY && (VY = !vY.hasSpecificTrigger(6)))), VY)(Date.now() - this._previousStartingPoint … [truncated]
+               if (BO || (BO = !OO.hasSpecificMask(FO.b.POINTERDOUBLETAP) && !yO.hasSpecificMask(FO.b.POINTERDOUBLETAP), BO && !fO.HasSpecificTrigger(6) && (zO = this._initActionManager(zO, LO), zO && (BO = !zO.hasSpecificTrigger(6)))), BO)(Date.now() - this._previousStartingPoint … [truncated]
```

#### 2171. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28359-L28360` → after: `L28359-L28360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28359-L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28359-L28360) · [Before (L28359-L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28359-L28360)

```diff
-               let yY = YY.hasSpecificMask(LY.c.POINTERDOUBLETAP) || QY.hasSpecificMask(LY.c.POINTERDOUBLETAP);
-               !yY && mY.HasSpecificTrigger(6) && (vY = this._initActionManager(vY, HY), vY && (yY = vY.hasSpecificTrigger(6))), yY && (qY === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < sY.DoubleClickDelay && !this._doubleClickOccured ? (HY.has … [truncated]
+               let HO = OO.hasSpecificMask(FO.b.POINTERDOUBLETAP) || yO.hasSpecificMask(FO.b.POINTERDOUBLETAP);
+               !HO && fO.HasSpecificTrigger(6) && (zO = this._initActionManager(zO, LO), zO && (HO = zO.hasSpecificTrigger(6))), HO && (nO === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < XO.DoubleClickDelay && !this._doubleClickOccured ? (LO.has … [truncated]
```

#### 2172. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28371` → after: `L28371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28371) · [Before (L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28371)

```diff
-             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > sY.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > sY.DragMovementThreshold), vY.isPointerLo … [truncated]
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > XO.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > XO.DragMovementThreshold), zO.isPointerLo … [truncated]
```

#### 2173. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28373` → after: `L28373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28373) · [Before (L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28373)

```diff
-           if (HY.skipPointerMovePicking) return void this._processPointerMove(new CY.e, YY);
+           if (LO.skipPointerMovePicking) return void this._processPointerMove(new tO.d, OO);
```

#### 2174. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28387-L28388` → after: `L28387-L28388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28387-L28388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28387-L28388) · [Before (L28387-L28388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28387-L28388)

```diff
-                     bY = LY.c.POINTERTAP,
-                     vY = new LY.f(bY, QY, this._currentPickResult);
+                     EO = FO.b.POINTERTAP,
+                     zO = new FO.h(EO, yO, this._currentPickResult);
```

#### 2175. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28390` → after: `L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28390) · [Before (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28390)

```diff
-                 } if (this._updatePointerPosition(YY), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = YY.button), HY.preventDefaultOnPointerDown && lY && (YY.preventDefault(), lY.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosi … [truncated]
+                 } if (this._updatePointerPosition(OO), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = OO.button), LO.preventDefaultOnPointerDown && kO && (OO.preventDefault(), kO.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosi … [truncated]
```

#### 2176. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28393` → after: `L28393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28393) · [Before (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28393)

```diff
-           this._pointerCaptures[YY.pointerId] = !0, HY.pointerDownPredicate || (HY.pointerDownPredicate = YY => YY.rT && YY.isVisible && YY.isReady() && YY.isEnabled() && (!HY.cameraToUseForPointers || 0 !== (HY.cameraToUseForPointers.layerMask & YY.layerMask))), this._pickedDown … [truncated]
+           this._pointerCaptures[OO.pointerId] = !0, LO.pointerDownPredicate || (LO.pointerDownPredicate = OO => OO.oN && OO.isVisible && OO.isReady() && OO.isEnabled() && (!LO.cameraToUseForPointers || 0 !== (LO.cameraToUseForPointers.layerMask & OO.layerMask))), this._pickedDown … [truncated]
```

#### 2177. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28397-L28398` → after: `L28397-L28398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28397-L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28397-L28398) · [Before (L28397-L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28397-L28398)

```diff
-               if (this._checkPrePointerObservable(null, YY, LY.c.POINTERUP)) return this._swipeButtonPressed === YY.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === YY.buttons && (this._pointerCaptures[YY.pointerId] = !1));
-               QY.hasSwiped || (QY.singleClick && HY.onPrePointerObservable.hasSpecificMask(LY.c.POINTERTAP) && this._checkPrePointerObservable(null, YY, LY.c.POINTERTAP) && (this._skipPointerTap = !0), QY.rB && HY.onPrePointerObservable.hasSpecificMask(LY.c.POINTERDOUBLETAP) && t … [truncated]
+               if (this._checkPrePointerObservable(null, OO, FO.b.POINTERUP)) return this._swipeButtonPressed === OO.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === OO.buttons && (this._pointerCaptures[OO.pointerId] = !1));
+               yO.hasSwiped || (yO.singleClick && LO.onPrePointerObservable.hasSpecificMask(FO.b.POINTERTAP) && this._checkPrePointerObservable(null, OO, FO.b.POINTERTAP) && (this._skipPointerTap = !0), yO.Yd && LO.onPrePointerObservable.hasSpecificMask(FO.b.POINTERDOUBLETAP) && t … [truncated]
```

#### 2178. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28400` → after: `L28400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28400) · [Before (L28400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28400)

```diff
-             this._pointerCaptures[YY.pointerId] ? (0 === YY.buttons && (this._pointerCaptures[YY.pointerId] = !1), (HY.cameraToUseForPointers || HY.activeCamera) && (HY.pointerUpPredicate || (HY.pointerUpPredicate = YY => YY.rT && YY.isVisible && YY.isReady() && YY.isEnabled() && … [truncated]
+             this._pointerCaptures[OO.pointerId] ? (0 === OO.buttons && (this._pointerCaptures[OO.pointerId] = !1), (LO.cameraToUseForPointers || LO.activeCamera) && (LO.pointerUpPredicate || (LO.pointerUpPredicate = OO => OO.oN && OO.isVisible && OO.isReady() && OO.isEnabled() && … [truncated]
```

#### 2179. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28463-L28465` → after: `L28463-L28465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28463-L28465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28463-L28465) · [Before (L28463-L28465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28463-L28465)

```diff
-     var nY = bY(42544),
-       MY = bY(42659),
-       aY = bY(42818);
+     var aO = EO(42179),
+       CO = EO(42297),
+       PO = EO(42458);
```

#### 2180. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28473-L28475` → after: `L28473-L28475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28473-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28473-L28475) · [Before (L28473-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28473-L28475)

```diff
-     var TY = bY(42665),
-       RY = bY(42825),
-       SY = bY(42592);
+     var WO = EO(42300),
+       AO = EO(42469),
+       eO = EO(42227);
```

#### 2181. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28481-L28484` → after: `L28481-L28484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28481-L28484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28481-L28484) · [Before (L28481-L28484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28481-L28484)

```diff
-     var kY, YQ, QQ, bQ, lQ, HQ, vQ, qQ, BQ, VQ, yQ, pQ, ZQ, fQ, CQ, oQ, FQ, xQ, KQ, eQ, DQ, GQ, AQ, LQ, mQ, PQ, rQ, jQ, cQ, hQ, wQ, dQ, gQ, zQ, iQ, uQ, OQ, WQ, tQ, EQ, UQ, NQ, IQ, sQ, nQ, MQ, aQ, XQ, TQ, RQ, SQ, JQ, kQ, Yb = bY(42441),
-       Qb = bY(42601);
-     const bb = new pY.o,
-       lb = new pY.o;
+     var MO, Oy, yy, Ey, ky, Ly, zy, ny, dy, By, Hy, Qy, hy, Vy, ty, gy, wy, by, Dy, Uy, Ry, Ky, cy, Fy, fy, Gy, Zy, vy, Jy, py, my, jy, sy, oy, iy, ly, Ty, uy, qy, xy, Ny, Iy, Yy, Xy, ay, Cy, Py, ry, Wy, Ay, ey, Sy, My, OE = EO(42079),
+       yE = EO(42246);
+     const EE = new QO.r,
+       kE = new QO.r;
```

#### 2182. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28491` → after: `L28491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28491) · [Before (L28491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28491)

```diff
-         throw (0, AY.g)("StandardMaterial")
+         throw (0, cO.n)("StandardMaterial")
```

#### 2183. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28494` → after: `L28494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28494) · [Before (L28494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28494)

```diff
-         throw (0, AY.g)("DefaultCollisionCoordinator")
+         throw (0, cO.n)("DefaultCollisionCoordinator")
```

#### 2184. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28560` → after: `L28560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28560) · [Before (L28560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28560)

```diff
-         this._onDisposeObserver && this.h_.remove(this._onDisposeObserver), this._onDisposeObserver = this.h_.add(YY)
+         this._onDisposeObserver && this.T_.remove(this._onDisposeObserver), this._onDisposeObserver = this.T_.add(OO)
```

#### 2185. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28656` → after: `L28656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28656) · [Before (L28656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28656)

```diff
-         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? pY.l.ZeroReadOnly
+         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? QO.p.ZeroReadOnly
```

#### 2186. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28787` → after: `L28787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28787) · [Before (L28787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28787)

```diff
-         this._inputManager = new sY(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new MY.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new qY.d, … [truncated]
+         this._inputManager = new XO(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new CO.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new nO.c, … [truncated]
```

#### 2187. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28793` → after: `L28793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28793) · [Before (L28793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28793)

```diff
-         }, this.onReadyTimeoutObservable = new qY.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         }, this.onReadyTimeoutObservable = new nO.c, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
```

#### 2188. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28803` → after: `L28803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28803) · [Before (L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28803)

```diff
-         this.defaultCameraLayerMask = bY.defaultCameraLayerMask, this.defaultRenderableLayerMask = bY.defaultRenderableLayerMask, YY = this._engine = YY || GY.c.LastCreatedEngine, bY.virtual ? YY._virtualScenes.push(this) : (GY.c._LastCreatedScene = this, YY.scenes.push(this)), ( … [truncated]
+         this.defaultCameraLayerMask = EO.defaultCameraLayerMask, this.defaultRenderableLayerMask = EO.defaultRenderableLayerMask, OO = this._engine = OO || KO.d.LastCreatedEngine, EO.virtual ? OO._virtualScenes.push(this) : (KO.d._LastCreatedScene = this, OO.scenes.push(this)), ( … [truncated]
```

#### 2189. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28812` → after: `L28812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28812) · [Before (L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28812)

```diff
-         return this._defaultSubMeshCandidates.data = YY.Gw, this._defaultSubMeshCandidates.length = YY.Gw.length, this._defaultSubMeshCandidates
+         return this._defaultSubMeshCandidates.data = OO.xG, this._defaultSubMeshCandidates.length = OO.xG.length, this._defaultSubMeshCandidates
```

#### 2190. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28915` → after: `L28915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28915) · [Before (L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28915)

```diff
-         const bY = this.GK(),
+         const EO = this.IU(),
```

#### 2191. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28921` → after: `L28921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28921) · [Before (L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28921)

```diff
-           if (!lY.Gw || 0 === lY.Gw.length) continue;
+           if (!kO.xG || 0 === kO.xG.length) continue;
```

#### 2192. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28934-L28935` → after: `L28934-L28935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28934-L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28934-L28935) · [Before (L28934-L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28934-L28935)

```diff
-               for (const YY of lY.Gw) {
-                 const QY = YY.olY();
+               for (const OO of kO.xG) {
+                 const yO = OO.dkO();
```

#### 2193. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L28953` → after: `L28953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR28953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L28953) · [Before (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L28953)

```diff
-         for (const vY of this.mw) vY.isReady() || (HY = !1);
+         for (const zO of this.IG) zO.isReady() || (LO = !1);
```

#### 2194. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29027-L29028` → after: `L29027-L29028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29027-L29028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29027-L29028) · [Before (L29027-L29028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29027-L29028)

```diff
-         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = vY.e.Now;
-         else if (this.onReadyTimeoutDuration > 0 && vY.e.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
+         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = zO.b.Now;
+         else if (this.onReadyTimeoutDuration > 0 && zO.b.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
```

#### 2195. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29038` → after: `L29038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29038) · [Before (L29038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29038)

```diff
-         this._animationTimeLast = vY.e.Now
+         this._animationTimeLast = zO.b.Now
```

#### 2196. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29053` → after: `L29053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29053) · [Before (L29053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29053)

```diff
-         this._multiviewSceneUboIsActive = !!(bY && lY && this._multiviewSceneUbo), this._viewUpdateFlag === YY.updateFlag && this._projectionUpdateFlag === QY.updateFlag || (this._viewUpdateFlag = YY.updateFlag, this._projectionUpdateFlag = QY.updateFlag, this._viewMatrix = YY, t … [truncated]
+         this._multiviewSceneUboIsActive = !!(EO && kO && this._multiviewSceneUbo), this._viewUpdateFlag === OO.updateFlag && this._projectionUpdateFlag === yO.updateFlag || (this._viewUpdateFlag = OO.updateFlag, this._projectionUpdateFlag = yO.updateFlag, this._viewMatrix = OO, t … [truncated]
```

#### 2197. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29059-L29060` → after: `L29059-L29060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29059-L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29059-L29060) · [Before (L29059-L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29059-L29060)

```diff
-         const bY = "boolean" === typeof QY ? QY : QY?.trackUBOsInFrame,
-           lY = new fY.e(this._engine, void 0, !1, YY ?? "KB", void 0, bY);
+         const EO = "boolean" === typeof yO ? yO : yO?.trackUBOsInFrame,
+           kO = new VO.b(this._engine, void 0, !1, OO ?? "TO", void 0, EO);
```

#### 2198. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29070` → after: `L29070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29070) · [Before (L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29070)

```diff
-         return this.floatingOriginMode ? this._eyePosition : pY.l.ZeroReadOnly
+         return this.floatingOriginMode ? this._eyePosition : QO.p.ZeroReadOnly
```

#### 2199. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29075` → after: `L29075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29075) · [Before (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29075)

```diff
-       llY(YY) {
+       rEO(OO) {
```

#### 2200. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29077` → after: `L29077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29077) · [Before (L29077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29077)

```diff
-         if (!this._blockEntityCollection && (this.meshes.push(YY), YY._resyncLightSources(), YY.parent || YY._addToSceneRootNodes(), HY.c.SetImmediate((() => {
+         if (!this._blockEntityCollection && (this.meshes.push(OO), OO._resyncLightSources(), OO.parent || OO._addToSceneRootNodes(), LO.e.SetImmediate((() => {
```

#### 2201. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29081` → after: `L29081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29081) · [Before (L29081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29081)

```diff
-           for (const YY of QY) this.llY(YY)
+           for (const OO of yO) this.rEO(OO)
```

#### 2202. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29084` → after: `L29084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29084) · [Before (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29084)

```diff
-       glY(YY) {
+       ZkO(OO) {
```

#### 2203. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29089` → after: `L29089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29089) · [Before (L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29089)

```diff
-           for (const YY of QY) this.glY(YY)
+           for (const OO of yO) this.ZkO(OO)
```

#### 2204. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29094` → after: `L29094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29094) · [Before (L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29094)

```diff
-         this._blockEntityCollection || YY.F_() === this && -1 !== YY._indexInSceneTransformNodesArray || (YY._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(YY), YY.parent || YY._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+         this._blockEntityCollection || OO.p_() === this && -1 !== OO._indexInSceneTransformNodesArray || (OO._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(OO), OO.parent || OO._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
```

#### 2205. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29131-L29132` → after: `L29131-L29132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29131-L29132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29131-L29132) · [Before (L29131-L29132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29131-L29132)

```diff
-         const QY = this.mw.indexOf(YY);
-         return -1 !== QY && (this.mw.splice(QY, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(YY), QY
+         const yO = this.IG.indexOf(OO);
+         return -1 !== yO && (this.IG.splice(yO, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(OO), yO
```

#### 2206. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29186` → after: `L29186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29186) · [Before (L29186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29186)

```diff
-           HY.c.SetImmediate((() => {
+           LO.e.SetImmediate((() => {
```

#### 2207. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29192` → after: `L29192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29192) · [Before (L29192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29192)

```diff
-         this.requireLightSorting && this.lights.sort(RY.e.CompareLightsPriority)
+         this.requireLightSorting && this.lights.sort(AO.c.CompareLightsPriority)
```

#### 2208. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29195` → after: `L29195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29195) · [Before (L29195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29195)

```diff
-         this._blockEntityCollection || (this.cameras.push(YY), HY.c.SetImmediate((() => {
+         this._blockEntityCollection || (this.cameras.push(OO), LO.e.SetImmediate((() => {
```

#### 2209. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29200` → after: `L29200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29200) · [Before (L29200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29200)

```diff
-         this._blockEntityCollection || (this.skeletons.push(YY), HY.c.SetImmediate((() => {
+         this._blockEntityCollection || (this.skeletons.push(OO), LO.e.SetImmediate((() => {
```

#### 2210. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29205` → after: `L29205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29205) · [Before (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29205)

```diff
-         this._blockEntityCollection || (this.mw.push(YY), HY.c.SetImmediate((() => {
+         this._blockEntityCollection || (this.IG.push(OO), LO.e.SetImmediate((() => {
```

#### 2211. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29213` → after: `L29213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29213) · [Before (L29213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29213)

```diff
-         this._blockEntityCollection || (this.animationGroups.push(YY), HY.c.SetImmediate((() => {
+         this._blockEntityCollection || (this.animationGroups.push(OO), LO.e.SetImmediate((() => {
```

#### 2212. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29218` → after: `L29218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29218) · [Before (L29218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29218)

```diff
-         this._blockEntityCollection || (this.multiMaterials.push(YY), HY.c.SetImmediate((() => {
+         this._blockEntityCollection || (this.multiMaterials.push(OO), LO.e.SetImmediate((() => {
```

#### 2213. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29223` → after: `L29223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29223) · [Before (L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29223)

```diff
-         this._blockEntityCollection || YY.F_() === this && -1 !== YY._indexInSceneMaterialArray || (YY._indexInSceneMaterialArray = this.materials.length, this.materials.push(YY), HY.c.SetImmediate((() => {
+         this._blockEntityCollection || OO.p_() === this && -1 !== OO._indexInSceneMaterialArray || (OO._indexInSceneMaterialArray = this.materials.length, this.materials.push(OO), LO.e.SetImmediate((() => {
```

#### 2214. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29240` → after: `L29240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29240) · [Before (L29240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29240)

```diff
-         this.frameGraphs.push(YY), HY.c.SetImmediate((() => {
+         this.frameGraphs.push(OO), LO.e.SetImmediate((() => {
```

#### 2215. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29245` → after: `L29245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29245) · [Before (L29245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29245)

```diff
-         this.objectRenderers.push(YY), HY.c.SetImmediate((() => {
+         this.objectRenderers.push(OO), LO.e.SetImmediate((() => {
```

#### 2216. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29250` → after: `L29250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29250) · [Before (L29250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29250)

```diff
-         this._blockEntityCollection || (this.postProcesses.push(YY), HY.c.SetImmediate((() => {
+         this._blockEntityCollection || (this.postProcesses.push(OO), LO.e.SetImmediate((() => {
```

#### 2217. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29255` → after: `L29255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29255) · [Before (L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29255)

```diff
-         this._blockEntityCollection || (this.effectLayers.push(YY), HY.c.SetImmediate((() => {
+         this._blockEntityCollection || (this.effectLayers.push(OO), LO.e.SetImmediate((() => {
```

#### 2218. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29370-L29371` → after: `L29370-L29371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29370-L29371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29370-L29371) · [Before (L29370-L29371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29370-L29371)

```diff
-         for (let QY = 0; QY < this.mw.length; QY++)
-           if (this.mw[QY].id === YY) return this.mw[QY];
+         for (let yO = 0; yO < this.IG.length; yO++)
+           if (this.IG[yO].id === OO) return this.IG[yO];
```

#### 2219. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29394` → after: `L29394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29394) · [Before (L29394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29394)

```diff
-         return !(!QY && this._getGeometryByUniqueId(YY.uniqueId)) && (this.addGeometry(YY), HY.c.SetImmediate((() => {
+         return !(!yO && this._getGeometryByUniqueId(OO.uniqueId)) && (this.addGeometry(OO), LO.e.SetImmediate((() => {
```

#### 2220. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29559` → after: `L29559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29559) · [Before (L29559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29559)

```diff
-         return this._uid || (this._uid = lY.f.RandomId()), this._uid
+         return this._uid || (this._uid = kO.i.RandomId()), this._uid
```

#### 2221. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29578` → after: `L29578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29578) · [Before (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29578)

```diff
-           const bY = YY.olY();
+           const EO = OO.dkO();
```

#### 2222. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29685` → after: `L29685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29685) · [Before (L29685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29685)

```diff
-           bY = nY.c.Enabled,
+           EO = aO.b.Enabled,
```

#### 2223. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29689` → after: `L29689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29689) · [Before (L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29689)

```diff
-             vY = !lY && !QY.SbY && !QY._internalMeshDataInfo?._LODLevels.length;
+             zO = !kO && !yO.IEO && !yO._internalMeshDataInfo?._LODLevels.length;
```

#### 2224. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29691` → after: `L29691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29691) · [Before (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29691)

```diff
-           if ((vY || (qY = QY._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), qY ? qY[1] = -1 : (qY = [QY, -1], QY._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, qY))), !QY.isBlocked) && (bY && this._totalVertices.addCount(QY.getTotalVertices() … [truncated]
+           if ((zO || (nO = yO._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), nO ? nO[1] = -1 : (nO = [yO, -1], yO._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, nO))), !yO.isBlocked) && (EO && this._totalVertices.addCount(yO.getTotalVertices() … [truncated]
```

#### 2225. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29694` → after: `L29694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29694) · [Before (L29694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29694)

```diff
-             if (BY !== QY && 0 !== BY.billboardMode && BY.computeWorldMatrix(), QY._preActivate(), QY.isVisible && QY.visibility > 0 && 0 !== (QY.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || QY.jT || QY.isInFrustum(this._frustumPlanes))) {
+             if (dO !== yO && 0 !== dO.billboardMode && dO.computeWorldMatrix(), yO._preActivate(), yO.isVisible && yO.visibility > 0 && 0 !== (yO.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || yO.iN || yO.isInFrustum(this._frustumPlanes))) {
```

#### 2226. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29699` → after: `L29699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29699) · [Before (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29699)

```diff
-               QY._activate(this._renderId, !1) && (QY.SbY ? QY._internalAbstractMeshDataInfo._actAsRegularMesh && (BY = QY) : BY._internalAbstractMeshDataInfo._onlyForInstances = !1, BY._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(QY, BY)), QY._postActivate()
+               yO._activate(this._renderId, !1) && (yO.IEO ? yO._internalAbstractMeshDataInfo._actAsRegularMesh && (dO = yO) : dO._internalAbstractMeshDataInfo._onlyForInstances = !1, dO._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(yO, dO)), yO._postActivate()
```

#### 2227. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29705-L29706` → after: `L29705-L29706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29705-L29706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29705-L29706) · [Before (L29705-L29706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29705-L29706)

```diff
-           for (let YY = 0; YY < this.mw.length; YY++) {
-             const QY = this.mw[YY];
+           for (let OO = 0; OO < this.IG.length; OO++) {
+             const yO = this.IG[OO];
```

#### 2228. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29719-L29720` → after: `L29719-L29720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29719-L29720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29719-L29720) · [Before (L29719-L29720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29719-L29720)

```diff
-         let bY = YY.kbY || YY.SbY || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || QY.jT;
-         if (QY && QY.Gw && QY.Gw.length > 0) {
+         let EO = OO.XEO || OO.IEO || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || yO.iN;
+         if (yO && yO.xG && yO.xG.length > 0) {
```

#### 2229. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29772` → after: `L29772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29772) · [Before (L29772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29772)

```diff
-             lY.f.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             kO.i.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
```

#### 2230. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29782` → after: `L29782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29782) · [Before (L29782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29782)

```diff
-             QY && YY && (QY.renderList.data = YY, QY.renderList.length = YY.length), lY.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+             yO && OO && (yO.renderList.data = OO, yO.renderList.length = OO.length), kO.i.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
```

#### 2231. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29832` → after: `L29832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29832) · [Before (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29832)

```diff
-                   HY = lY.lHY(QY, YY.usePreciseIntersection),
+                   LO = kO.MkO(yO, OO.usePreciseIntersection),
```

#### 2232. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29852` → after: `L29852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29852) · [Before (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29852)

```diff
-           for (vY = Math.min(vY, HY); YY > 0 && lY < vY;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = QY * bY, this._animate(QY), this.onAfterAnimationsObservable.notifyObservers(this), this.gHY && this._advancePhysicsEngineStep(QY), this.onAfterStep … [truncated]
+           for (zO = Math.min(zO, LO); OO > 0 && kO < zO;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = yO * EO, this._animate(yO), this.onAfterAnimationsObservable.notifyObservers(this), this.JLO && this._advancePhysicsEngineStep(yO), this.onAfterStep … [truncated]
```

#### 2233. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29856` → after: `L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29856) · [Before (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29856)

```diff
-           this._animationRatio = .06 * YY, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.gHY && this._advancePhysicsEngineStep(YY)
+           this._animationRatio = .06 * OO, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.JLO && this._advancePhysicsEngineStep(OO)
```

#### 2234. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29891` → after: `L29891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29891) · [Before (L29891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29891)

```diff
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), lY.f.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), kO.i.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
```

#### 2235. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29897` → after: `L29897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29897) · [Before (L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29897)

```diff
-           lY.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+           kO.i.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
```

#### 2236. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29921` → after: `L29921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29921) · [Before (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29921)

```diff
-               bY._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, bY.isBlocked || (this._totalVertices.addCount(bY.getTotalVertices(), !1), bY.isReady() && bY.isEnabled() && !bY.KZ.hasAZeroComponent && (bY.computeWorldMatrix(YY), bY.actionManager && bY.actionManager.hasSpe … [truncated]
+               EO._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, EO.isBlocked || (this._totalVertices.addCount(EO.getTotalVertices(), !1), EO.isReady() && EO.isEnabled() && !EO.ih.hasAZeroComponent && (EO.computeWorldMatrix(OO), EO.actionManager && EO.actionManager.hasSpe … [truncated]
```

#### 2237. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29924-L29925` → after: `L29924-L29925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29924-L29925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29924-L29925) · [Before (L29924-L29925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29924-L29925)

```diff
-               for (let YY = 0; YY < this.mw.length; YY++) {
-                 const QY = this.mw[YY];
+               for (let OO = 0; OO < this.IG.length; OO++) {
+                 const yO = this.IG[OO];
```

#### 2238. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29946` → after: `L29946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29946) · [Before (L29946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29946)

```diff
-         if (this.E1) return;
+         if (this.YM) return;
```

#### 2239. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29955` → after: `L29955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29955) · [Before (L29955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29955)

```diff
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), xY.d.F_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), bO.c.p_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
```

#### 2240. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29974` → after: `L29974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29974) · [Before (L29974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29974)

```diff
-             lY.f.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
+             kO.i.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
```

#### 2241. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L29980` → after: `L29980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR29980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L29980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L29980) · [Before (L29980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L29980)

```diff
-             lY.f.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
+             kO.i.EndPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0), this._renderId++
```

#### 2242. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30017-L30018` → after: `L30017-L30018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30017-L30018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30017-L30018) · [Before (L30017-L30018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30017-L30018)

```diff
-         if (this.E1) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+         if (this.YM) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
```

#### 2243. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30027` → after: `L30027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30027) · [Before (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30027)

```diff
-           this.h_.notifyObservers(this)
+           this.T_.notifyObservers(this)
```

#### 2244. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30037` → after: `L30037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30037) · [Before (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30037)

```diff
-         this._disposeList(bY), this._disposeList(this.mw), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         this._disposeList(EO), this._disposeList(this.IG), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
```

#### 2245. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30039-L30041` → after: `L30039-L30041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30039-L30041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30039-L30041) · [Before (L30039-L30041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30039-L30041)

```diff
-         if (lY > -1 && this._engine.scenes.splice(lY, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, xY.k)(), GY.c._LastCreatedScene === this) {
-           GY.c._LastCreatedScene = null;
-           let YY = GY.c.Instances.length - 1;
+         if (kO > -1 && this._engine.scenes.splice(kO, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, bO.h)(), KO.d._LastCreatedScene === this) {
+           KO.d._LastCreatedScene = null;
+           let OO = KO.d.Instances.length - 1;
```

#### 2246. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30043` → after: `L30043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30043) · [Before (L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30043)

```diff
-             const QY = GY.c.Instances[YY];
+             const yO = KO.d.Instances[OO];
```

#### 2247. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30045` → after: `L30045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30045) · [Before (L30045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30045)

```diff
-               GY.c._LastCreatedScene = QY.scenes[this._engine.scenes.length - 1];
+               KO.d._LastCreatedScene = yO.scenes[this._engine.scenes.length - 1];
```

#### 2248. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30051` → after: `L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30051) · [Before (L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30051)

```diff
-         lY = this._engine._virtualScenes.indexOf(this), lY > -1 && this._engine._virtualScenes.splice(lY, 1), this._engine.wipeCaches(!0), this.h_.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+         kO = this._engine._virtualScenes.indexOf(this), kO > -1 && this._engine._virtualScenes.splice(kO, 1), this._engine.wipeCaches(!0), this.T_.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
```

#### 2249. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30074-L30075` → after: `L30074-L30075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30074-L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30074-L30075) · [Before (L30074-L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30074-L30075)

```diff
-         const QY = new pY.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           bY = new pY.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         const yO = new QO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           EO = new QO.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
```

#### 2250. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30079-L30080` → after: `L30079-L30080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30079-L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30079-L30080) · [Before (L30079-L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30079-L30080)

```diff
-           if (HY.computeWorldMatrix(!0), !HY.Gw || 0 === HY.Gw.length || HY.infiniteDistance) continue;
-           const YY = HY.x_(),
+           if (LO.computeWorldMatrix(!0), !LO.xG || 0 === LO.xG.length || LO.infiniteDistance) continue;
+           const OO = LO.m_(),
```

#### 2251. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30083` → after: `L30083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30083) · [Before (L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30083)

```diff
-           pY.l.CheckExtends(lY, QY, bY), pY.l.CheckExtends(vY, QY, bY)
+           QO.p.CheckExtends(kO, yO, EO), QO.p.CheckExtends(zO, yO, EO)
```

#### 2252. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30086-L30087` → after: `L30086-L30087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30086-L30087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30086-L30087) · [Before (L30086-L30087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30086-L30087)

```diff
-           min: pY.l.Zero(),
-           max: pY.l.Zero()
+           min: QO.p.Zero(),
+           max: QO.p.Zero()
```

#### 2253. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30094` → after: `L30094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30094) · [Before (L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30094)

```diff
-         throw (0, AY.g)("Ray")
+         throw (0, cO.n)("Ray")
```

#### 2254. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30097` → after: `L30097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30097) · [Before (L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30097)

```diff
-         throw (0, AY.g)("Ray")
+         throw (0, cO.n)("Ray")
```

#### 2255. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30100` → after: `L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30100) · [Before (L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30100)

```diff
-         throw (0, AY.g)("Ray")
+         throw (0, cO.n)("Ray")
```

#### 2256. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30103` → after: `L30103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30103) · [Before (L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30103)

```diff
-         throw (0, AY.g)("Ray")
+         throw (0, cO.n)("Ray")
```

#### 2257. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30106-L30107` → after: `L30106-L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30106-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30106-L30107) · [Before (L30106-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30106-L30107)

```diff
-         const qY = (0, AY.g)("Ray", !0);
-         return qY && Yb.e.Warn(qY), new CY.e
+         const nO = (0, cO.n)("Ray", !0);
+         return nO && OE.e.Warn(nO), new tO.d
```

#### 2258. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30110-L30111` → after: `L30110-L30111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30110-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30110-L30111) · [Before (L30110-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30110-L30111)

```diff
-         const vY = (0, AY.g)("Ray", !0);
-         return vY && Yb.e.Warn(vY), new CY.e
+         const zO = (0, cO.n)("Ray", !0);
+         return zO && OE.e.Warn(zO), new tO.d
```

#### 2259. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30114` → after: `L30114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30114) · [Before (L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30114)

```diff
-         throw (0, AY.g)("Ray")
+         throw (0, cO.n)("Ray")
```

#### 2260. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30117` → after: `L30117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30117) · [Before (L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30117)

```diff
-         throw (0, AY.g)("Ray")
+         throw (0, cO.n)("Ray")
```

#### 2261. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30120` → after: `L30120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30120) · [Before (L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30120)

```diff
-         throw (0, AY.g)("Ray")
+         throw (0, cO.n)("Ray")
```

#### 2262. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30133` → after: `L30133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30133) · [Before (L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30133)

```diff
-         for (const YY of this.mw) YY.rebuild();
+         for (const OO of this.IG) OO.rebuild();
```

#### 2263. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30146` → after: `L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30146) · [Before (L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30146)

```diff
-           yY.c && yY.c.MatchesQuery(vY, QY) && (!bY || bY(vY)) && lY.push(vY)
+           HO.e && HO.e.MatchesQuery(zO, yO) && (!EO || EO(zO)) && kO.push(zO)
```

#### 2264. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30190` → after: `L30190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30190) · [Before (L30190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30190)

```diff
-           for (const bY of this.materials) QY && !QY(bY) || bY.pHY(YY)
+           for (const EO of this.materials) yO && !yO(EO) || EO.nLO(OO)
```

#### 2265. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30193` → after: `L30193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30193) · [Before (L30193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30193)

```diff
-         const BY = (0, TY.h)(YY, QY, bY, lY ? this.offlineProvider : void 0, HY, vY, qY);
+         const dO = (0, WO.n)(OO, yO, EO, kO ? this.offlineProvider : void 0, LO, zO, nO);
```

#### 2266. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30209` → after: `L30209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30209) · [Before (L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30209)

```diff
-         const lY = `${YY}|${QY?"binary":"string"}`;
+         const kO = `${OO}|${yO?"binary":"string"}`;
```

#### 2267. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30224` → after: `L30224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30224) · [Before (L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30224)

```diff
-         const BY = (0, TY.q)(YY, QY, bY, lY ? this.offlineProvider : void 0, HY, vY, qY);
+         const dO = (0, WO.x)(OO, yO, EO, kO ? this.offlineProvider : void 0, LO, zO, nO);
```

#### 2268. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30239` → after: `L30239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30239) · [Before (L30239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30239)

```diff
-         const vY = (0, TY.m)(YY, QY, bY, lY, HY);
+         const zO = (0, WO.s)(OO, yO, EO, kO, LO);
```

#### 2269. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30254` → after: `L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30254) · [Before (L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30254)

```diff
-         throw (0, AY.g)("performanceViewerSceneExtension")
+         throw (0, cO.n)("performanceViewerSceneExtension")
```

#### 2270. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30324-L30325` → after: `L30324-L30325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30324-L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30324-L30325) · [Before (L30324-L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30324-L30325)

```diff
-       qb || (qb = !0, (0, Qb.h)("BABYLON.Scene", vb))
-     }(kY = vb.prototype).sortActiveAnimatables ?? (kY.sortActiveAnimatables = (0, AY.e)("Scene", "sortActiveAnimatables")), (YQ = vb.prototype).beginWeightedAnimation ?? (YQ.beginWeightedAnimation = (0, AY.e)("Scene", "beginWeightedAnimation")), (QQ = vb.prototype).beginAnimation … [truncated]
+       nE || (nE = !0, (0, yE.d)("BABYLON.Scene", zE))
+     }(MO = zE.prototype).sortActiveAnimatables ?? (MO.sortActiveAnimatables = (0, cO.k)("Scene", "sortActiveAnimatables")), (Oy = zE.prototype).beginWeightedAnimation ?? (Oy.beginWeightedAnimation = (0, cO.k)("Scene", "beginWeightedAnimation")), (yy = zE.prototype).beginAnimation … [truncated]
```

#### 2271. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30327` → after: `L30327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30327) · [Before (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30327)

```diff
-   42784: (YY, QY, bY) => {
+   42435: (OO, yO, EO) => {
```

#### 2272. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30330` → after: `L30330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30330) · [Before (L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30330)

```diff
-       g: () => HY
+       f: () => LO
```

#### 2273. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30333` → after: `L30333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30333) · [Before (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30333)

```diff
-     lY.NAME_EFFECTLAYER = "EffectLayer", lY.NAME_LAYER = "Layer", lY.NAME_LENSFLARESYSTEM = "LensFlareSystem", lY.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", lY.NAME_PARTICLESYSTEM = "ParticleSystem", lY.NAME_GAMEPAD = "Gamepad", lY.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     kO.NAME_EFFECTLAYER = "EffectLayer", kO.NAME_LAYER = "Layer", kO.NAME_LENSFLARESYSTEM = "LensFlareSystem", kO.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", kO.NAME_PARTICLESYSTEM = "ParticleSystem", kO.NAME_GAMEPAD = "Gamepad", kO.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
```

#### 2274. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30357` → after: `L30357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30357) · [Before (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30357)

```diff
-   42610: (YY, QY, bY) => {
+   42254: (OO, yO, EO) => {
```

#### 2275. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30359-L30362` → after: `L30359-L30362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30359-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30359-L30362) · [Before (L30359-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30359-L30362)

```diff
-       d: () => vY,
-       g: () => qY,
-       k: () => lY,
-       l: () => HY
+       e: () => zO,
+       i: () => nO,
+       l: () => kO,
+       p: () => LO
```

#### 2276. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30370` → after: `L30370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30370) · [Before (L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30370)

```diff
-       for (var BY, VY = lY.kind, yY = "getter" === VY ? "get" : "setter" === VY ? "set" : "value", pY = !QY && YY ? lY.static ? YY : YY.prototype : null, ZY = QY || (pY ? Object.getOwnPropertyDescriptor(pY, lY.name) : {}), fY = !1, CY = bY.length - 1; CY >= 0; CY--) {
+       for (var dO, BO = kO.kind, HO = "getter" === BO ? "get" : "setter" === BO ? "set" : "value", QO = !yO && OO ? kO.static ? OO : OO.prototype : null, hO = yO || (QO ? Object.getOwnPropertyDescriptor(QO, kO.name) : {}), VO = !1, tO = EO.length - 1; tO >= 0; tO--) {
```

#### 2277. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30393` → after: `L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30393) · [Before (L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30393)

```diff
-       return lY ? bY : void 0
+       return kO ? EO : void 0
```

#### 2278. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30400-L30401` → after: `L30400-L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30400-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30400-L30401) · [Before (L30400-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30400-L30401)

```diff
-       if ("function" === typeof QY ? YY !== QY || !lY : !QY.has(YY)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === bY ? lY : "a" === bY ? lY.call(YY) : lY ? lY.value : QY.get(YY)
+       if ("function" === typeof yO ? OO !== yO || !kO : !yO.has(OO)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === EO ? kO : "a" === EO ? kO.call(OO) : kO ? kO.value : yO.get(OO)
```

#### 2279. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L30407-L30408` → after: `L30407-L30408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR30407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L30407-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/320.js#L30407-L30408) · [Before (L30407-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/320.js#L30407-L30408)

```diff
-       if ("function" === typeof QY ? YY !== QY || !HY : !QY.has(YY)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === lY ? HY.call(YY, bY) : HY ? HY.value = bY : QY.set(YY, bY), bY
+       if ("function" === typeof yO ? OO !== yO || !LO : !yO.has(OO)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === kO ? LO.call(OO, EO) : LO ? LO.value = EO : yO.set(OO, EO), EO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (113 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   42832: (YY, QY, bY) => {
+   42478: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L6)

```diff
-       e: () => jY
+       c: () => vO
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L14` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L8-L14) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L8-L14)

```diff
-     var lY = bY(42610),
-       HY = bY(42618),
-       vY = bY(42582),
-       qY = bY(42839),
-       BY = bY(42871),
-       VY = bY(42801),
-       yY = bY(42706);
+     var kO = EO(42254),
+       LO = EO(42259),
+       zO = EO(42213),
+       nO = EO(42483),
+       dO = EO(42519),
+       BO = EO(42445),
+       HO = EO(42358);
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L41)

```diff
-           this.keysUp = (0, lY.l)(this, KY, [38]), this.keysUpward = ((0, lY.l)(this, eY), (0, lY.l)(this, DY, [33])), this.keysDown = ((0, lY.l)(this, GY), (0, lY.l)(this, AY, [40])), this.keysDownward = ((0, lY.l)(this, LY), (0, lY.l)(this, mY, [34])), this.keysLeft = ((0, lY.l … [truncated]
+           this.keysUp = (0, kO.p)(this, DO, [38]), this.keysUpward = ((0, kO.p)(this, UO), (0, kO.p)(this, RO, [33])), this.keysDown = ((0, kO.p)(this, KO), (0, kO.p)(this, cO, [40])), this.keysDownward = ((0, kO.p)(this, FO), (0, kO.p)(this, fO, [34])), this.keysLeft = ((0, kO.p … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L44)

```diff
-           YY = yY.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.F_(), this._engine = this._scene.GK(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+           OO = HO.i.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.p_(), this._engine = this._scene.IU(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L69)

```diff
-               qY = YY._localDirection.TbY(0, 0, 0);
+               nO = OO._localDirection.xEO(0, 0, 0);
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L75)

```diff
-               qY.normalize().scaleInPlace(QY), YY.F_().useRightHandedSystem && (qY.z *= -1), YY.getViewMatrix().invertToRef(YY._cameraTransformMatrix), vY.l.TransformNormalToRef(qY, YY._cameraTransformMatrix, YY._transformedDirection), YY.cameraDirection.addInPlace(YY._transforme … [truncated]
+               nO.normalize().scaleInPlace(yO), OO.p_().useRightHandedSystem && (nO.z *= -1), OO.getViewMatrix().invertToRef(OO._cameraTransformMatrix), zO.p.TransformNormalToRef(nO, OO._cameraTransformMatrix, OO._transformedDirection), OO.cameraDirection.addInPlace(OO._transforme … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L94)

```diff
-         QY = [(0, HY.F)()], bY = [(0, HY.F)()], qY = [(0, HY.F)()], BY = [(0, HY.F)()], pY = [(0, HY.F)()], ZY = [(0, HY.F)()], fY = [(0, HY.F)()], CY = [(0, HY.F)()], oY = [(0, HY.F)()], FY = [(0, HY.F)()], xY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
+         yO = [(0, LO.O)()], EO = [(0, LO.O)()], nO = [(0, LO.O)()], dO = [(0, LO.O)()], QO = [(0, LO.O)()], hO = [(0, LO.O)()], VO = [(0, LO.O)()], tO = [(0, LO.O)()], gO = [(0, LO.O)()], wO = [(0, LO.O)()], bO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
```

#### 9. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L107)

```diff
-         }, KY, eY), (0, lY.k)(null, null, bY, {
+         }, DO, UO), (0, kO.l)(null, null, EO, {
```

#### 10. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L120)

```diff
-         }, DY, GY), (0, lY.k)(null, null, qY, {
+         }, RO, KO), (0, kO.l)(null, null, nO, {
```

#### 11. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L133)

```diff
-         }, AY, LY), (0, lY.k)(null, null, BY, {
+         }, cO, FO), (0, kO.l)(null, null, dO, {
```

#### 12. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L146)

```diff
-         }, mY, PY), (0, lY.k)(null, null, pY, {
+         }, fO, GO), (0, kO.l)(null, null, QO, {
```

#### 13. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L159)

```diff
-         }, rY, jY), (0, lY.k)(null, null, ZY, {
+         }, ZO, vO), (0, kO.l)(null, null, hO, {
```

#### 14. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L172)

```diff
-         }, cY, hY), (0, lY.k)(null, null, fY, {
+         }, JO, pO), (0, kO.l)(null, null, VO, {
```

#### 15. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L185)

```diff
-         }, wY, dY), (0, lY.k)(null, null, CY, {
+         }, mO, jO), (0, kO.l)(null, null, tO, {
```

#### 16. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L198)

```diff
-         }, gY, zY), (0, lY.k)(null, null, oY, {
+         }, sO, oO), (0, kO.l)(null, null, gO, {
```

#### 17. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L211)

```diff
-         }, iY, uY), (0, lY.k)(null, null, FY, {
+         }, iO, lO), (0, kO.l)(null, null, wO, {
```

#### 18. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L224)

```diff
-         }, OY, WY), (0, lY.k)(null, null, xY, {
+         }, TO, uO), (0, kO.l)(null, null, bO, {
```

#### 19. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L245-L247` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L245-L247) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L245-L247)

```diff
-     BY.b.FreeCameraKeyboardMoveInput = pY;
-     var ZY = bY(42421),
-       fY = bY(42792);
+     dO.e.FreeCameraKeyboardMoveInput = QO;
+     var hO = EO(42057),
+       VO = EO(42443);
```

#### 20. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L259-L260) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L259-L260)

```diff
-           const lY = bY.xJ ?? bY.sensitivity ?? 1 / this.angularSensibility,
-             HY = bY.LJ ?? bY.sensitivity ?? 1 / this.angularSensibility;
+           const kO = EO.nC ?? EO.sensitivity ?? 1 / this.angularSensibility,
+             LO = EO.hC ?? EO.sensitivity ?? 1 / this.angularSensibility;
```

#### 21. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L265)

```diff
-           this.touchEnabled = YY, this.buttons = (0, lY.l)(this, vY, [0, 1, 2]), this.angularSensibility = ((0, lY.l)(this, qY), (0, lY.l)(this, BY, 2e3)), this._pointerInput = (0, lY.l)(this, VY), this._previousPosition = null, this.onPointerMovedObservable = new ZY.d, this._all … [truncated]
+           this.touchEnabled = OO, this.buttons = (0, kO.p)(this, zO, [0, 1, 2]), this.angularSensibility = ((0, kO.p)(this, nO), (0, kO.p)(this, dO, 2e3)), this._pointerInput = (0, kO.p)(this, BO), this._previousPosition = null, this.onPointerMovedObservable = new hO.c, this._all … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L268-L269` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L268-L269) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L268-L269)

```diff
-           YY = yY.f.BackCompatCameraNoPreventDefault(arguments);
-           const QY = this.camera.GK(),
+           OO = HO.i.BackCompatCameraNoPreventDefault(arguments);
+           const yO = this.camera.IU(),
```

#### 23. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L275)

```diff
-             if (lY.type !== fY.c.POINTERMOVE && -1 === this.buttons.indexOf(HY.button)) return;
+             if (kO.type !== VO.b.POINTERMOVE && -1 === this.buttons.indexOf(LO.button)) return;
```

#### 24. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L277)

```diff
-             if (lY.type === fY.c.POINTERDOWN) {
+             if (kO.type === VO.b.POINTERDOWN) {
```

#### 25. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L286)

```diff
-             } else if (lY.type === fY.c.POINTERUP) {
+             } else if (kO.type === VO.b.POINTERUP) {
```

#### 26. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L292)

```diff
-             } else if (lY.type === fY.c.POINTERMOVE && (this._activePointerId === HY.pointerId || !vY))
+             } else if (kO.type === VO.b.POINTERMOVE && (this._activePointerId === LO.pointerId || !zO))
```

#### 27. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L310)

```diff
-           }, this._observer = this.camera.F_()._inputManager._addCameraPointerObserver(this._pointerInput, fY.c.POINTERDOWN | fY.c.POINTERUP | fY.c.POINTERMOVE), bY && (this._contextMenuBind = YY => this.onContextMenu(YY), bY.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
+           }, this._observer = this.camera.p_()._inputManager._addCameraPointerObserver(this._pointerInput, VO.b.POINTERDOWN | VO.b.POINTERUP | VO.b.POINTERMOVE), EO && (this._contextMenuBind = OO => this.onContextMenu(OO), EO.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L317-L318` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L317-L318) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L317-L318)

```diff
-             if (this.camera.F_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
-               const YY = this.camera.GK().getInputElement();
+             if (this.camera.p_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const OO = this.camera.IU().getInputElement();
```

#### 29. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L333)

```diff
-         QY = [(0, HY.F)()], bY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
+         yO = [(0, LO.O)()], EO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
```

#### 30. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L346)

```diff
-         }, vY, qY), (0, lY.k)(null, null, bY, {
+         }, zO, nO), (0, kO.l)(null, null, EO, {
```

#### 31. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L367-L368` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L367-L368) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L367-L368)

```diff
-     BY.b.FreeCameraMouseInput = CY;
-     var oY = bY(42806);
+     dO.e.FreeCameraMouseInput = tO;
+     var gO = EO(42448);
```

#### 32. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L379)

```diff
-           this.wheelPrecisionX = (0, lY.l)(this, qY, 3), this.wheelPrecisionY = ((0, lY.l)(this, BY), (0, lY.l)(this, VY, 3)), this.wheelPrecisionZ = ((0, lY.l)(this, pY), (0, lY.l)(this, CY, 3)), this.onChangedObservable = ((0, lY.l)(this, FY), new ZY.d), this._wheelDeltaX = 0,  … [truncated]
+           this.wheelPrecisionX = (0, kO.p)(this, nO, 3), this.wheelPrecisionY = ((0, kO.p)(this, dO), (0, kO.p)(this, BO, 3)), this.wheelPrecisionZ = ((0, kO.p)(this, QO), (0, kO.p)(this, tO, 3)), this.onChangedObservable = ((0, kO.p)(this, wO), new hO.c), this._wheelDeltaX = 0,  … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L382-L383` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L382-L383) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L382-L383)

```diff
-           YY = yY.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = QY => {
-             if (QY.type !== fY.c.POINTERWHEEL) return;
+           OO = HO.i.BackCompatCameraNoPreventDefault(arguments), this._wheel = yO => {
+             if (yO.type !== VO.b.POINTERWHEEL) return;
```

#### 34. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L385)

```diff
-               lY = bY.deltaMode === oY.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+               kO = EO.deltaMode === gO.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
```

#### 35. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L387)

```diff
-           }, this._observer = this.camera.F_()._inputManager._addCameraPointerObserver(this._wheel, fY.c.POINTERWHEEL)
+           }, this._observer = this.camera.p_()._inputManager._addCameraPointerObserver(this._wheel, VO.b.POINTERWHEEL)
```

#### 36. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L390)

```diff
-           this._observer && (this.camera.F_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
+           this._observer && (this.camera.p_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
```

#### 37. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L407)

```diff
-         QY = [(0, HY.F)()], bY = [(0, HY.F)()], vY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
+         yO = [(0, LO.O)()], EO = [(0, LO.O)()], zO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
```

#### 38. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L420)

```diff
-         }, qY, BY), (0, lY.k)(null, null, bY, {
+         }, nO, dO), (0, kO.l)(null, null, EO, {
```

#### 39. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L433) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L433)

```diff
-         }, VY, pY), (0, lY.k)(null, null, vY, {
+         }, BO, QO), (0, kO.l)(null, null, zO, {
```

#### 40. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L464)

```diff
-           super(...arguments), this.camera = (0, lY.l)(this, oY), this._moveRelative = vY.l.Zero(), this._rotateRelative = vY.l.Zero(), this._moveScene = vY.l.Zero(), this._wheelXAction = xY.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = xY.MoveRelative, thi … [truncated]
+           super(...arguments), this.camera = (0, kO.p)(this, gO), this._moveRelative = zO.p.Zero(), this._rotateRelative = zO.p.Zero(), this._moveScene = zO.p.Zero(), this._wheelXAction = bO.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = bO.MoveRelative, thi … [truncated]
```

#### 41. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L525)

```diff
-           this._moveRelative.W8(0), this._rotateRelative.W8(0), this._moveScene.W8(0), this._updateCamera(), this.camera.F_().useRightHandedSystem && (this._moveRelative.z *= -1);
+           this._moveRelative.H0(0), this._rotateRelative.H0(0), this._moveScene.H0(0), this._updateCamera(), this.camera.p_().useRightHandedSystem && (this._moveRelative.z *= -1);
```

#### 42. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L528-L529` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L528-L529) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L528-L529)

```diff
-           const QY = vY.l.Zero();
-           vY.l.TransformNormalToRef(this._moveRelative, YY, QY), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(QY), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+           const yO = zO.p.Zero();
+           zO.p.TransformNormalToRef(this._moveRelative, OO, yO), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(yO), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L561)

```diff
-         QY = [(0, HY.F)()], bY = [(0, HY.F)()], qY = [(0, HY.F)()], BY = [(0, HY.F)()], VY = [(0, HY.F)()], yY = [(0, HY.F)()], pY = [(0, HY.F)()], ZY = [(0, HY.F)()], fY = [(0, HY.F)()], (0, lY.k)(YY, null, QY, {
+         yO = [(0, LO.O)()], EO = [(0, LO.O)()], nO = [(0, LO.O)()], dO = [(0, LO.O)()], BO = [(0, LO.O)()], HO = [(0, LO.O)()], QO = [(0, LO.O)()], hO = [(0, LO.O)()], VO = [(0, LO.O)()], (0, kO.l)(OO, null, yO, {
```

#### 44. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L573)

```diff
-         }, null, oY), (0, lY.k)(YY, null, bY, {
+         }, null, gO), (0, kO.l)(OO, null, EO, {
```

#### 45. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L585)

```diff
-         }, null, oY), (0, lY.k)(YY, null, qY, {
+         }, null, gO), (0, kO.l)(OO, null, nO, {
```

#### 46. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L597) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L597)

```diff
-         }, null, oY), (0, lY.k)(YY, null, BY, {
+         }, null, gO), (0, kO.l)(OO, null, dO, {
```

#### 47. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L609)

```diff
-         }, null, oY), (0, lY.k)(YY, null, VY, {
+         }, null, gO), (0, kO.l)(OO, null, BO, {
```

#### 48. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L621)

```diff
-         }, null, oY), (0, lY.k)(YY, null, yY, {
+         }, null, gO), (0, kO.l)(OO, null, HO, {
```

#### 49. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L633)

```diff
-         }, null, oY), (0, lY.k)(YY, null, pY, {
+         }, null, gO), (0, kO.l)(OO, null, QO, {
```

#### 50. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L645)

```diff
-         }, null, oY), (0, lY.k)(YY, null, ZY, {
+         }, null, gO), (0, kO.l)(OO, null, hO, {
```

#### 51. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L657)

```diff
-         }, null, oY), (0, lY.k)(YY, null, fY, {
+         }, null, gO), (0, kO.l)(OO, null, VO, {
```

#### 52. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L677)

```diff
-     BY.b.FreeCameraMouseWheelInput = KY;
+     dO.e.FreeCameraMouseWheelInput = DO;
```

#### 53. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L687)

```diff
-           this.allowMouse = YY, this.touchAngularSensibility = (0, lY.l)(this, qY, 2e5), this.touchMoveSensibility = ((0, lY.l)(this, BY), (0, lY.l)(this, VY, 250)), this.singleFingerRotate = ((0, lY.l)(this, pY), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
+           this.allowMouse = OO, this.touchAngularSensibility = (0, kO.p)(this, nO, 2e5), this.touchMoveSensibility = ((0, kO.p)(this, dO), (0, kO.p)(this, BO, 250)), this.singleFingerRotate = ((0, kO.p)(this, QO), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L690)

```diff
-           YY = yY.f.BackCompatCameraNoPreventDefault(arguments);
+           OO = HO.i.BackCompatCameraNoPreventDefault(arguments);
```

#### 55. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L698)

```diff
-                 if (bY.type === fY.c.POINTERDOWN) {
+                 if (EO.type === VO.b.POINTERDOWN) {
```

#### 56. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L704)

```diff
-                 } else if (bY.type === fY.c.POINTERUP) {
+                 } else if (EO.type === VO.b.POINTERUP) {
```

#### 57. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L710)

```diff
-               } else if (bY.type === fY.c.POINTERMOVE) {
+               } else if (EO.type === VO.b.POINTERMOVE) {
```

#### 58. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L715-L716` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L715-L716) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L715-L716)

```diff
-             }), this._observer = this.camera.F_()._inputManager._addCameraPointerObserver(this._pointerInput, fY.c.POINTERDOWN | fY.c.POINTERUP | fY.c.POINTERMOVE), this._onLostFocus) {
-             const YY = this.camera.GK().getInputElement();
+             }), this._observer = this.camera.p_()._inputManager._addCameraPointerObserver(this._pointerInput, VO.b.POINTERDOWN | VO.b.POINTERUP | VO.b.POINTERMOVE), this._onLostFocus) {
+             const OO = this.camera.IU().getInputElement();
```

#### 59. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L722-L723` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L722-L723) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L722-L723)

```diff
-             if (this._observer && (this.camera.F_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const YY = this.camera.GK().getInputElement();
+             if (this._observer && (this.camera.p_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const OO = this.camera.IU().getInputElement();
```

#### 60. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L745-L746` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L745-L746) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L745-L746)

```diff
-               HY = vY.h.Rm[0];
-             HY.TbY(0, 0, QY * this._offsetY * bY), vY.d.RotationYawPitchRollToRef(YY.rotation.y, YY.rotation.x, 0, YY._cameraRotationMatrix), vY.l.TransformCoordinatesToRef(HY, YY._cameraRotationMatrix, HY), YY.cameraDirection.addInPlace(HY)
+               LO = zO.k.mG[0];
+             LO.xEO(0, 0, yO * this._offsetY * EO), zO.d.RotationYawPitchRollToRef(OO.rotation.y, OO.rotation.x, 0, OO._cameraRotationMatrix), zO.p.TransformCoordinatesToRef(LO, OO._cameraRotationMatrix, LO), OO.cameraDirection.addInPlace(LO)
```

#### 61. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L757) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L757)

```diff
-         QY = [(0, HY.F)()], bY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
+         yO = [(0, LO.O)()], EO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
```

#### 62. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L770` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L770) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L770)

```diff
-         }, qY, BY), (0, lY.k)(null, null, bY, {
+         }, nO, dO), (0, kO.l)(null, null, EO, {
```

#### 63. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L791-L793` → after: `L791-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L791-L793) · [Before (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L791-L793)

```diff
-     BY.b.FreeCameraTouchInput = eY;
-     var DY, GY, AY, LY = bY(42479);
-     class mY extends BY.d {
+     dO.e.FreeCameraTouchInput = UO;
+     var RO, KO, cO, FO = EO(42109);
+     class fO extends dO.h {
```

#### 64. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L819-L821` → after: `L819-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L819-L821) · [Before (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L819-L821)

```diff
-     }(DY = mY.prototype).addDeviceOrientation ?? (DY.addDeviceOrientation = (0, LY.e)("FreeCameraInputsManager", "addDeviceOrientation")), (GY = mY.prototype).addVirtualJoystick ?? (GY.addVirtualJoystick = (0, LY.e)("FreeCameraInputsManager", "addVirtualJoystick")), (AY = mY.prot … [truncated]
-     var PY = bY(42493),
-       rY = bY(42601);
+     }(RO = fO.prototype).addDeviceOrientation ?? (RO.addDeviceOrientation = (0, FO.k)("FreeCameraInputsManager", "addDeviceOrientation")), (KO = fO.prototype).addVirtualJoystick ?? (KO.addVirtualJoystick = (0, FO.k)("FreeCameraInputsManager", "addVirtualJoystick")), (cO = fO.prot … [truncated]
+     var GO = EO(42122),
+       ZO = EO(42246);
```

#### 65. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L824)

```diff
-         let QY, bY, BY, VY, pY = qY.c,
+         let yO, EO, dO, BO, QO = nO.e,
```

#### 66. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L924)

```diff
-             super(YY, QY, bY, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), HY = this, this.ellipsoid = (0, lY.l)(this, ZY, new vY.l(.5, 1, .5)), this.ellipsoidOffset = ((0, lY.l)(this, fY), (0, lY.l)(this, CY, new vY.l(0, 0, 0))), this.checkCollisions = (( … [truncated]
+             super(OO, yO, EO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), LO = this, this.ellipsoid = (0, kO.p)(this, hO, new zO.p(.5, 1, .5)), this.ellipsoidOffset = ((0, kO.p)(this, VO), (0, kO.p)(this, tO, new zO.p(0, 0, 0))), this.checkCollisions = (( … [truncated]
```

#### 67. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L926)

```diff
-               HY._newPosition.K3(QY), HY._newPosition.subtractToRef(HY._oldPosition, HY._diffPosition), HY._diffPosition.length() > PY.e.CollisionsEpsilon && (HY.position.addToRef(HY._diffPosition, HY._deferredPositionUpdate), HY._deferOnly ? HY._deferredUpdated = !0 : HY.positio … [truncated]
+               LO._newPosition.bS(yO), LO._newPosition.subtractToRef(LO._oldPosition, LO._diffPosition), LO._diffPosition.length() > GO.e.CollisionsEpsilon && (LO.position.addToRef(LO._diffPosition, LO._deferredPositionUpdate), LO._deferOnly ? LO._deferredUpdated = !0 : LO.positio … [truncated]
```

#### 68. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L930) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L930)

```diff
-             QY = yY.f.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(QY)
+             yO = HO.i.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(yO)
```

#### 69. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L933)

```diff
-             this.inputs.detachElement(), this.cameraDirection = new vY.l(0, 0, 0), this.cameraRotation = new vY.i(0, 0)
+             this.inputs.detachElement(), this.cameraDirection = new zO.p(0, 0, 0), this.cameraRotation = new zO.o(0, 0)
```

#### 70. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L943-L944` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L943-L944) · [Before (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L943-L944)

```diff
-             QY = this.parent ? vY.l.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, QY.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
-             const bY = this.F_().collisionCoordinator;
+             yO = this.parent ? zO.p.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, yO.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
+             const EO = this.p_().collisionCoordinator;
```

#### 71. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L947) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L947)

```diff
-             this.applyGravity && (lY = YY.add(this.F_().gravity)), bY.getNewPosition(this._oldPosition, lY, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+             this.applyGravity && (kO = OO.add(this.p_().gravity)), EO.getNewPosition(this._oldPosition, kO, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
```

#### 72. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L950)

```diff
-             this._localDirection || (this._localDirection = vY.l.Zero(), this._transformedDirection = vY.l.Zero()), this.inputs.checkInputs(), super._checkInputs()
+             this._localDirection || (this._localDirection = zO.p.Zero(), this._transformedDirection = zO.p.Zero()), this.inputs.checkInputs(), super._checkInputs()
```

#### 73. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L962)

```diff
-             this.checkCollisions && this.F_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
+             this.checkCollisions && this.p_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
```

#### 74. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L972)

```diff
-           QY = [(0, HY.C)()], bY = [(0, HY.C)()], BY = [(0, HY.F)()], VY = [(0, HY.F)()], (0, lY.k)(null, null, QY, {
+           yO = [(0, LO.N)()], EO = [(0, LO.N)()], dO = [(0, LO.O)()], BO = [(0, LO.O)()], (0, kO.l)(null, null, yO, {
```

#### 75. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L985)

```diff
-           }, ZY, fY), (0, lY.k)(null, null, bY, {
+           }, hO, VO), (0, kO.l)(null, null, EO, {
```

#### 76. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L998)

```diff
-           }, CY, oY), (0, lY.k)(null, null, BY, {
+           }, tO, gO), (0, kO.l)(null, null, dO, {
```

#### 77. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1011)

```diff
-           }, FY, xY), (0, lY.k)(null, null, VY, {
+           }, wO, bO), (0, kO.l)(null, null, BO, {
```

#### 78. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1033)

```diff
-     cY || (cY = !0, (0, rY.h)("BABYLON.FreeCamera", jY))
+     JO || (JO = !0, (0, ZO.d)("BABYLON.FreeCamera", vO))
```

#### 79. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1035` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1035) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1035)

```diff
-   43045: (YY, QY, bY) => {
+   42696: (OO, yO, EO) => {
```

#### 80. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1037-L1038` → after: `L1037-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1037-L1038) · [Before (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1037-L1038)

```diff
-       e: () => AY,
-       i: () => PY
+       c: () => cO,
+       d: () => GO
```

#### 81. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1040-L1045` → after: `L1040-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1040-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1040-L1042) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1040-L1045)

```diff
-     var lY = bY(42659),
-       HY = bY(42751),
-       vY = bY(43003),
-       qY = bY(43050),
-       BY = bY(42907),
-       VY = bY(42642),
+     var kO = EO(42297),
+       LO = EO(42406),
+       zO = EO(42660),
```

#### 82. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1047-L1052` → after: `L1044-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1044-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1044-L1052) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1047-L1052)

```diff
-       pY = bY(42582),
-       ZY = bY(42963),
-       fY = bY(42961),
-       CY = bY(42952),
-       oY = bY(42948),
-       FY = bY(42973);
+       dO = EO(42549),
+       BO = EO(42284),
+       HO = EO(42353),
+       QO = EO(42213),
+       hO = EO(42623),
+       VO = EO(42615),
+       tO = EO(42601),
+       gO = EO(42592),
+       wO = EO(42633);
```

#### 83. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1057) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1057)

```diff
-     class KY extends fY.b {
+     class DO extends VO.c {
```

#### 84. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1202-L1203` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1202-L1203) · [Before (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1202-L1203)

```diff
-         const vY = this.F_(),
-           qY = vY.GK(),
+         const zO = this.p_(),
+           nO = zO.IU(),
```

#### 85. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1213)

```diff
-           const YY = 0 === this._options.defines[HY].indexOf("#define") ? this._options.defines[HY] : `#define ${this._options.defines[HY]}`;
+           const OO = 0 === this._options.defines[LO].indexOf("#define") ? this._options.defines[LO] : `#define ${this._options.defines[LO]}`;
```

#### 86. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1217-L1218` → after: `L1217-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1217-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1217-L1218) · [Before (L1217-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1217-L1218)

```diff
-         if (YY && YY.isVerticesDataPresent(HY.l.ColorKind) && (-1 === VY.indexOf(HY.l.ColorKind) && VY.push(HY.l.ColorKind), BY.push("#define VERTEXCOLOR")), QY && (BY.push("#define INSTANCES"), (0, oY.pb)(VY, this._materialHelperNeedsPreviousMatrices), YY?.hasThinInstances && (B … [truncated]
-           VY.push(HY.l.MatricesIndicesKind), VY.push(HY.l.MatricesWeightsKind), YY.numBoneInfluencers > 4 && (VY.push(HY.l.MatricesIndicesExtraKind), VY.push(HY.l.MatricesWeightsExtraKind));
+         if (OO && OO.isVerticesDataPresent(LO.h.ColorKind) && (-1 === BO.indexOf(LO.h.ColorKind) && BO.push(LO.h.ColorKind), dO.push("#define VERTEXCOLOR")), yO && (dO.push("#define INSTANCES"), (0, gO.rb)(BO, this._materialHelperNeedsPreviousMatrices), OO?.hasThinInstances && (d … [truncated]
+           BO.push(LO.h.MatricesIndicesKind), BO.push(LO.h.MatricesWeightsKind), OO.numBoneInfluencers > 4 && (BO.push(LO.h.MatricesIndicesExtraKind), BO.push(LO.h.MatricesWeightsExtraKind));
```

#### 87. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1230` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1230) · [Before (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1230)

```diff
-           GY = (0, oY.N)(AY, BY, VY, YY, !0, HY, lY, QY, bY, vY), AY.isUsingTextureForTargets && (-1 === KY.indexOf("morphTargetTextureIndices") && KY.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
+           KO = (0, gO.P)(cO, dO, BO, OO, !0, LO, kO, yO, EO, zO), cO.isUsingTextureForTargets && (-1 === DO.indexOf("morphTargetTextureIndices") && DO.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
```

#### 88. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1240)

```diff
-         YY && this.needAlphaTestingForMesh(YY) && BY.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, CY.e)(KY), (0, CY.j)(this, vY, BY)), vY.fogEnabled && YY?.applyFog && vY.fogMode !== yY.i.FOGMODE_NONE && (BY.push("#define FOG"), -1 === KY.indexOf("view") & … [truncated]
+         OO && this.needAlphaTestingForMesh(OO) && dO.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, tO.d)(DO), (0, tO.n)(this, zO, dO)), zO.fogEnabled && OO?.applyFog && zO.fogMode !== HO.h.FOGMODE_NONE && (dO.push("#define FOG"), -1 === DO.indexOf("view") & … [truncated]
```

#### 89. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1244-L1245` → after: `L1244-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1244-L1245) · [Before (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1244-L1245)

```diff
-           YY && (this._vertexPullingMetadata = (0, FY.e)(YY), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((YY, QY) => {
-             KY.push(`vp_${QY}_info`)
+           OO && (this._vertexPullingMetadata = (0, wO.g)(OO), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((OO, yO) => {
+             DO.push(`vp_${yO}_info`)
```

#### 90. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1270` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1270) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1270)

```diff
-         }, qY), lY ? bY.setEffect(cY, jY, this._materialContext) : mY && mY.setEffect(cY, jY), this._onEffectCreatedObservable && (xY.effect = cY, xY.subMesh = bY ?? YY?.Gw[0] ?? null, this._onEffectCreatedObservable.notifyObservers(xY))), mY._wasPreviouslyUsingInstances = !!QY,  … [truncated]
+         }, nO), kO ? EO.setEffect(JO, vO, this._materialContext) : fO && fO.setEffect(JO, vO), this._onEffectCreatedObservable && (bO.effect = JO, bO.subMesh = EO ?? OO?.xG[0] ?? null, this._onEffectCreatedObservable.notifyObservers(bO))), fO._wasPreviouslyUsingInstances = !!yO,  … [truncated]
```

#### 91. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1276` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1276) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1276)

```diff
-         const HY = this.F_(); - 1 !== lY.indexOf("worldView") && (YY.multiplyToRef(HY.getViewMatrix(), this._cachedWorldViewMatrix), bY.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== lY.indexOf("worldViewProjection") && (YY.multiplyToRef(HY.getTransformMatrix(), thi … [truncated]
+         const LO = this.p_(); - 1 !== kO.indexOf("worldView") && (OO.multiplyToRef(LO.getViewMatrix(), this._cachedWorldViewMatrix), EO.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== kO.indexOf("worldViewProjection") && (OO.multiplyToRef(LO.getTransformMatrix(), thi … [truncated]
```

#### 92. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1285` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1285) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1285)

```diff
-         const qY = this.F_();
+         const nO = this.p_();
```

#### 93. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1289` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1289) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1289)

```diff
-         if (vY && BY && BY.length > 0 && qY.GK().supportsUniformBuffers)
+         if (zO && dO && dO.length > 0 && nO.IU().supportsUniformBuffers)
```

#### 94. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1296)

```diff
-                 (0, oY.x)(vY, qY.getSceneUniformBuffer()), qY.finalizeSceneUbo(), VY = !0
+                 (0, gO.u)(zO, nO.getSceneUniformBuffer()), nO.finalizeSceneUbo(), BO = !0
```

#### 95. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1302)

```diff
-           for (YY in VY || -1 === this._options.uniforms.indexOf("view") || vY.setMatrix("view", qY.getViewMatrix()), VY || -1 === this._options.uniforms.indexOf("projection") || vY.setMatrix("projection", qY.getProjectionMatrix()), VY || -1 === this._options.uniforms.indexOf("vi … [truncated]
+           for (OO in BO || -1 === this._options.uniforms.indexOf("view") || zO.setMatrix("view", nO.getViewMatrix()), BO || -1 === this._options.uniforms.indexOf("projection") || zO.setMatrix("projection", nO.getProjectionMatrix()), BO || -1 === this._options.uniforms.indexOf("vi … [truncated]
```

#### 96. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1332` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1332) · [Before (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1332)

```diff
-           const bY = qY.GK(),
+           const EO = nO.IU(),
```

#### 97. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1344` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1344) · [Before (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1344)

```diff
-           (0, oY.v)(QY, vY), QY.morphTargetManager && QY.morphTargetManager.isUsingTextureForTargets && QY.morphTargetManager._bind(vY);
+           (0, gO.t)(yO, zO), yO.morphTargetManager && yO.morphTargetManager.isUsingTextureForTargets && yO.morphTargetManager._bind(zO);
```

#### 98. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1377` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1377) · [Before (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1377)

```diff
-         const QY = VY.e.Clone((() => new KY(YY, this.F_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         const yO = BO.c.Clone((() => new DO(OO, this.p_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
```

#### 99. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1431` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1431) · [Before (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1431)

```diff
-         const YY = VY.e.Serialize(this);
+         const OO = BO.c.Serialize(this);
```

#### 100. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1465-L1466` → after: `L1465-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1465-L1466) · [Before (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1465-L1466)

```diff
-         for (QY in YY.quaternions = {}, this._quaternions) YY.quaternions[QY] = this._quaternions[QY].nbY();
-         for (QY in YY.matrices = {}, this._matrices) YY.matrices[QY] = this._matrices[QY].nbY();
+         for (yO in OO.quaternions = {}, this._quaternions) OO.quaternions[yO] = this._quaternions[yO].lEO();
+         for (yO in OO.matrices = {}, this._matrices) OO.matrices[yO] = this._matrices[yO].lEO();
```

#### 101. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1478-L1479` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1478-L1479) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1478-L1479)

```diff
-     var eY, DY, GY = bY(42479);
-     class AY extends vY.d {
+     var UO, RO, KO = EO(42109);
+     class cO extends zO.c {
```

#### 102. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1490` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1490) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1490)

```diff
-           attributes: [HY.l.PositionKind],
+           attributes: [LO.h.PositionKind],
```

#### 103. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1497` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1497) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1497)

```diff
-         if (this.useVertexAlpha ? VY.defines.push("#define VERTEXALPHA") : VY.needAlphaBlending = !1, this.useVertexColor ? (VY.defines.push("#define VERTEXCOLOR"), VY.attributes.push(HY.l.ColorKind)) : (VY.uniforms.push("color"), this._color4 = new lY.f), BY) this.material = BY;
+         if (this.useVertexAlpha ? BO.defines.push("#define VERTEXALPHA") : BO.needAlphaBlending = !1, this.useVertexColor ? (BO.defines.push("#define VERTEXCOLOR"), BO.attributes.push(LO.h.ColorKind)) : (BO.uniforms.push("color"), this._color4 = new kO.e), dO) this.material = dO;
```

#### 104. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1499-L1500` → after: `L1499-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1499-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1499-L1500) · [Before (L1499-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1499-L1500)

```diff
-           this.F_().GK().isWebGPU && !AY.ForceGLSL && (this._shaderLanguage = 1), VY.shaderLanguage = this._shaderLanguage, VY.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([bY.e(385).then((() => bY(55727))), bY.e(388).then((() => bY(55736)))]) : await Promise.all([bY.e(375).then((() => bY(55739))), bY.e(378).then((() => bY(55747)))])
+           this.p_().IU().isWebGPU && !cO.ForceGLSL && (this._shaderLanguage = 1), BO.shaderLanguage = this._shaderLanguage, BO.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([EO.e(385).then((() => EO(55393))), EO.e(388).then((() => EO(55400)))]) : await Promise.all([EO.e(375).then((() => EO(55404))), EO.e(378).then((() => EO(55408)))])
```

#### 105. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1502` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1502) · [Before (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1502)

```diff
-           const YY = new KY("colorShader", this.F_(), "color", VY, !1);
+           const OO = new DO("colorShader", this.p_(), "color", BO, !1);
```

#### 106. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1519` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1519) · [Before (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1519)

```diff
-         this._setMaterial(YY), this.material && (this.material.fillMode = BY.e.LineListDrawMode, this.material.disableLighting = !0)
+         this._setMaterial(OO), this.material && (this.material.fillMode = dO.d.LineListDrawMode, this.material.disableLighting = !0)
```

#### 107. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1540-L1541` → after: `L1540-L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1540-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1540-L1541) · [Before (L1540-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1540-L1541)

```diff
-         const lY = this.F_().GK();
-         return this._unIndexed ? lY.drawArraysType(BY.e.LineListDrawMode, YY.verticesStart, YY.verticesCount, bY) : lY.drawElementsType(BY.e.LineListDrawMode, YY.indexStart, YY.indexCount, bY), this
+         const kO = this.p_().IU();
+         return this._unIndexed ? kO.drawArraysType(dO.d.LineListDrawMode, OO.verticesStart, OO.verticesCount, EO) : kO.drawElementsType(dO.d.LineListDrawMode, OO.indexStart, OO.indexCount, EO), this
```

#### 108. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1552` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1552) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1552)

```diff
-           return bY.source = this, new AY(YY, this.F_(), bY.parent, bY.source, bY.doNotCloneChildren)
+           return EO.source = this, new cO(OO, this.p_(), EO.parent, EO.source, EO.doNotCloneChildren)
```

#### 109. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1554)

```diff
-         return new AY(YY, this.F_(), QY, this, bY)
+         return new cO(OO, this.p_(), yO, this, EO)
```

#### 110. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1558-L1560` → after: `L1558-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1558-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1558-L1560) · [Before (L1558-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1558-L1560)

```diff
-         if (this.GHY) {
-           QY.GHY = {};
-           for (const YY in this.GHY) QY.GHY[YY] = this.GHY[YY]
+         if (this.bLO) {
+           yO.bLO = {};
+           for (const OO in this.bLO) yO.bLO[OO] = this.bLO[OO]
```

#### 111. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1565` → after: `L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1565) · [Before (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1565)

```diff
-         super.serialize(YY), YY.color = this.color.nbY(), YY.alpha = this.alpha
+         super.serialize(OO), OO.color = this.color.lEO(), OO.alpha = this.alpha
```

#### 112. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1573` → after: `L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1573) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1573)

```diff
-     class LY extends qY.d {
+     class FO extends nO.b {
```

#### 113. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L1584-L1585` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/321.js#L1584-L1585) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/321.js#L1584-L1585)

```diff
-       mY || (mY = !0, vY.d._LinesMeshParser = (YY, QY) => AY.Parse(YY, QY))
-     }(eY = AY.prototype).enableEdgesRendering ?? (eY.enableEdgesRendering = (0, GY.e)("LinesMesh", "enableEdgesRendering")), (DY = LY.prototype).enableEdgesRendering ?? (DY.enableEdgesRendering = (0, GY.e)("InstancedLinesMesh", "enableEdgesRendering"))
+       fO || (fO = !0, zO.c._LinesMeshParser = (OO, yO) => cO.Parse(OO, yO))
+     }(UO = cO.prototype).enableEdgesRendering ?? (UO.enableEdgesRendering = (0, KO.k)("LinesMesh", "enableEdgesRendering")), (RO = FO.prototype).enableEdgesRendering ?? (RO.enableEdgesRendering = (0, KO.k)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (135 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L4)

```diff
-   43074: (YY, QY, bY) => {
+   42721: (OO, yO, EO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L8-L9)

```diff
-     var lY = bY(64),
-       HY = bY(1391),
+     var kO = EO(58),
+       LO = EO(1230),
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L33)

```diff
-       return `${QY}:${bY}`
+       return `${yO}:${EO}`
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L78-L79) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L78-L79)

```diff
-       const lY = null !== (QY = /^(?:Key|Digit)(.)$/.exec(YY)) && void 0 !== QY ? QY : /^Numpad(.+)$/.exec(YY);
-       return null !== lY ? YY.startsWith("Numpad") ? `Num ${lY[1]}` : lY[1] : YY
+       const kO = null !== (yO = /^(?:Key|Digit)(.)$/.exec(OO)) && void 0 !== yO ? yO : /^Numpad(.+)$/.exec(OO);
+       return null !== kO ? OO.startsWith("Numpad") ? `Num ${kO[1]}` : kO[1] : OO
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L83)

```diff
-     var xY = bY(1418);
+     var bO = EO(1265);
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L91)

```diff
-       return bY > 0 ? `${bY}:${String(lY).padStart(2,"0")}:${HY}` : `${lY}:${HY}`
+       return EO > 0 ? `${EO}:${String(kO).padStart(2,"0")}:${LO}` : `${kO}:${LO}`
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L150-L151` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L150-L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L150-L151)

```diff
-             const BY = (null !== (qY = QY.current) && void 0 !== qY ? qY : YY.getPositionMs()) / Math.max(1, YY.timeline.durationMs) * 100;
-             BY !== HY && (HY = BY, bY.current.style.setProperty("--brv-position", `${BY}%`))
+             const dO = (null !== (nO = yO.current) && void 0 !== nO ? nO : OO.getPositionMs()) / Math.max(1, OO.timeline.durationMs) * 100;
+             dO !== LO && (LO = dO, EO.current.style.setProperty("--brv-position", `${dO}%`))
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L232)

```diff
-             }, QY.push(YY)), YY.endMs = lY.atMs, YY.counts.set(lY.code, (null !== (bY = YY.counts.get(lY.code)) && void 0 !== bY ? bY : 0) + 1)
+             }, yO.push(OO)), OO.endMs = kO.atMs, OO.counts.set(kO.code, (null !== (EO = OO.counts.get(kO.code)) && void 0 !== EO ? EO : 0) + 1)
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L268)

```diff
-           return tY.px >= OY(YY.atMs) - KY && tY.px <= OY(null !== (QY = YY.endMs) && void 0 !== QY ? QY : YY.atMs) + KY
+           return qO.px >= TO(OO.atMs) - DO && qO.px <= TO(null !== (yO = OO.endMs) && void 0 !== yO ? yO : OO.atMs) + DO
```

#### 10. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L302)

```diff
-                 left: `${QY}%`,
+                 left: `${yO}%`,
```

#### 11. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L311)

```diff
-                 left: `${QY}%`,
+                 left: `${yO}%`,
```

#### 12. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L333)

```diff
-               className: `brv-marker brv-marker-${YY.kind}${HY?" brv-marker-range":""}`,
+               className: `brv-marker brv-marker-${OO.kind}${LO?" brv-marker-range":""}`,
```

#### 13. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L335-L336` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L335-L336) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L335-L336)

```diff
-                 left: `${lY}%`,
-                 width: HY ? uY(null !== (bY = YY.endMs) && void 0 !== bY ? bY : YY.atMs) - lY + "%" : void 0
+                 left: `${kO}%`,
+                 width: LO ? lO(null !== (EO = OO.endMs) && void 0 !== EO ? EO : OO.atMs) - kO + "%" : void 0
```

#### 14. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L347)

```diff
-           children: [eY(tY.positionMs), null !== EY && ` \xb7 ${pY.fps(EY)}`, void 0 !== NY && ` \xb7 ${GY(NY,pY)}`, UY && ` \xb7 ${pY.videoGap}`, void 0 !== IY && ` \xb7 ${pY.unboundKeys((sY=IY.keys,sY.map((YY=>{let[QY,bY]=YY;return bY>1?`${CY(QY)} \xd7${bY}`:CY(QY)})).join(", " … [truncated]
+           children: [UO(qO.positionMs), null !== xO && ` \xb7 ${QO.fps(xO)}`, void 0 !== IO && ` \xb7 ${KO(IO,QO)}`, NO && ` \xb7 ${QO.videoGap}`, void 0 !== YO && ` \xb7 ${QO.unboundKeys((XO=YO.keys,XO.map((OO=>{let[yO,EO]=OO;return EO>1?`${tO(yO)} \xd7${EO}`:tO(yO)})).join(", " … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L352-L360` → after: `L352-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L352-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L352-L360) · [Before (L352-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L352-L360)

```diff
-     var mY = bY(6963),
-       PY = bY(1517),
-       rY = bY(6724),
-       jY = bY(1914),
-       cY = bY(1900),
-       hY = bY(1813),
-       wY = bY(9293),
-       dY = bY(7704),
-       gY = bY(7695);
+     var fO = EO(6760),
+       GO = EO(1358),
+       ZO = EO(6539),
+       vO = EO(1772),
+       JO = EO(1768),
+       pO = EO(1674),
+       mO = EO(9e3),
+       jO = EO(7526),
+       sO = EO(7524);
```

#### 16. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L362)

```diff
-     var iY = bY(43082);
+     var iO = EO(42729);
```

#### 17. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L377)

```diff
-         this.TZ = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.TZ = uY(YY), this.positionStarts = [];
+         this.zV = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.zV = lO(OO), this.positionStarts = [];
```

#### 18. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L379)

```diff
-         for (const bY of this.TZ) this.positionStarts.push(QY), QY += bY.endMs - bY.startMs;
+         for (const EO of this.zV) this.positionStarts.push(yO), yO += EO.endMs - EO.startMs;
```

#### 19. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L384)

```diff
-         return null !== (YY = null === (QY = this.TZ[0]) || void 0 === QY ? void 0 : QY.startMs) && void 0 !== YY ? YY : 0
+         return null !== (OO = null === (yO = this.zV[0]) || void 0 === yO ? void 0 : yO.startMs) && void 0 !== OO ? OO : 0
```

#### 20. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L388)

```diff
-         return null !== (YY = null === (QY = this.TZ.at(-1)) || void 0 === QY ? void 0 : QY.endMs) && void 0 !== YY ? YY : 0
+         return null !== (OO = null === (yO = this.zV.at(-1)) || void 0 === yO ? void 0 : yO.endMs) && void 0 !== OO ? OO : 0
```

#### 21. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L391-L392` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L391-L392) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L391-L392)

```diff
-         for (let QY = 0; QY < this.TZ.length; QY++) {
-           const bY = this.TZ[QY];
+         for (let yO = 0; yO < this.zV.length; yO++) {
+           const EO = this.zV[yO];
```

#### 22. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L399-L400` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L399-L400) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L399-L400)

```diff
-         for (let bY = this.TZ.length - 1; bY >= 0; bY--)
-           if (QY >= this.positionStarts[bY]) return this.TZ[bY].startMs + (QY - this.positionStarts[bY]);
+         for (let EO = this.zV.length - 1; EO >= 0; EO--)
+           if (yO >= this.positionStarts[EO]) return this.zV[EO].startMs + (yO - this.positionStarts[EO]);
```

#### 23. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L404)

```diff
-         return this.TZ.some((QY => YY >= QY.startMs && YY < QY.endMs))
+         return this.zV.some((yO => OO >= yO.startMs && OO < yO.endMs))
```

#### 24. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L407)

```diff
-         for (const QY of this.TZ) {
+         for (const yO of this.zV) {
```

#### 25. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L475)

```diff
-           bY.type === iY.b.Custom && (null === YY || void 0 === YY ? void 0 : YY.tag) === UY && "number" === typeof(null === (QY = YY.payload) || void 0 === QY ? void 0 : QY.epochMs) && this.samples.push({
+           EO.type === iO.c.Custom && (null === OO || void 0 === OO ? void 0 : OO.tag) === NO && "number" === typeof(null === (yO = OO.payload) || void 0 === yO ? void 0 : yO.epochMs) && this.samples.push({
```

#### 26. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L494)

```diff
-           this.samples[QY].domMs <= YY ? lY = QY : HY = QY - 1
+           this.samples[yO].domMs <= OO ? kO = yO : LO = yO - 1
```

#### 27. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L496)

```diff
-         return null !== (QY = null === (bY = this.samples[lY]) || void 0 === bY ? void 0 : bY.offsetMs) && void 0 !== QY ? QY : 0
+         return null !== (yO = null === (EO = this.samples[kO]) || void 0 === EO ? void 0 : EO.offsetMs) && void 0 !== yO ? yO : 0
```

#### 28. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L499)

```diff
-     const IY = new Set([iY.f.MouseMove, iY.f.MouseInteraction, iY.f.Scroll, iY.f.Input, iY.f.TouchMove, iY.f.Drag]),
+     const YO = new Set([iO.d.MouseMove, iO.d.MouseInteraction, iO.d.Scroll, iO.d.Input, iO.d.TouchMove, iO.d.Drag]),
```

#### 29. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L540)

```diff
-       return YY.type === iY.b.IncrementalSnapshot ? IY.has(null !== (bY = null === (lY = YY.data) || void 0 === lY ? void 0 : lY.source) && void 0 !== bY ? bY : -1) : YY.type === iY.b.Custom && (null === (QY = YY.data) || void 0 === QY ? void 0 : QY.tag) === sY
+       return OO.type === iO.c.IncrementalSnapshot ? YO.has(null !== (EO = null === (kO = OO.data) || void 0 === kO ? void 0 : kO.source) && void 0 !== EO ? EO : -1) : OO.type === iO.c.Custom && (null === (yO = OO.data) || void 0 === yO ? void 0 : yO.tag) === XO
```

#### 30. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L543-L544` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L543-L544) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L543-L544)

```diff
-         [iY.g.MouseDown]: "mouse",
-         [iY.g.TouchStart]: "touch"
+         [iO.e.MouseDown]: "mouse",
+         [iO.e.TouchStart]: "touch"
```

#### 31. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L547-L549` → after: `L547-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L547-L549) · [Before (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L547-L549)

```diff
-         [iY.g.MouseUp]: "mouse",
-         [iY.g.TouchEnd]: "touch",
-         [iY.g.TouchCancel]: "touch"
+         [iO.e.MouseUp]: "mouse",
+         [iO.e.TouchEnd]: "touch",
+         [iO.e.TouchCancel]: "touch"
```

#### 32. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L555-L557` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L555-L557) · [Before (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L555-L557)

```diff
-       if (YY.type !== iY.b.IncrementalSnapshot || (null === lY || void 0 === lY ? void 0 : lY.source) !== iY.f.MouseInteraction) return null;
-       const HY = RY[null !== (QY = lY.type) && void 0 !== QY ? QY : -1],
-         vY = null !== HY && void 0 !== HY ? HY : SY[null !== (bY = lY.type) && void 0 !== bY ? bY : -1];
+       if (OO.type !== iO.c.IncrementalSnapshot || (null === kO || void 0 === kO ? void 0 : kO.source) !== iO.d.MouseInteraction) return null;
+       const LO = AO[null !== (yO = kO.type) && void 0 !== yO ? yO : -1],
+         zO = null !== LO && void 0 !== LO ? LO : eO[null !== (EO = kO.type) && void 0 !== EO ? EO : -1];
```

#### 33. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L566)

```diff
-       return YY.type === iY.b.IncrementalSnapshot && (null === (QY = YY.data) || void 0 === QY ? void 0 : QY.source) === iY.f.Scroll
+       return OO.type === iO.c.IncrementalSnapshot && (null === (yO = OO.data) || void 0 === yO ? void 0 : yO.source) === iO.d.Scroll
```

#### 34. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L607)

```diff
-         if (qY.type === iY.b.Custom) {
+         if (nO.type === iO.c.Custom) {
```

#### 35. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L615)

```diff
-         } else if (qY.type === iY.b.Plugin) {
+         } else if (nO.type === iO.c.Plugin) {
```

#### 36. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L676` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L676) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L676)

```diff
-         return null !== QY ? QY : null === this.source || this.unavailable.has(YY) || this.failedFetches > 0 ? "failed" : "pending"
+         return null !== yO ? yO : null === this.source || this.unavailable.has(OO) || this.failedFetches > 0 ? "failed" : "pending"
```

#### 37. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L704)

```diff
-           for (const bY of QY) lY.has(bY) || (console.warn(`Replay sequence ${bY} has no ${this.description}.`), this.unavailable.add(bY))
+           for (const EO of yO) kO.has(EO) || (console.warn(`Replay sequence ${EO} has no ${this.description}.`), this.unavailable.add(EO))
```

#### 38. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L745)

```diff
-           return null !== (QY = bY.sequence) && void 0 !== QY ? QY : []
+           return null !== (yO = EO.sequence) && void 0 !== yO ? yO : []
```

#### 39. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L765` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L765) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L765)

```diff
-         if (void 0 === YY.sequence) return null !== (QY = YY.url) && void 0 !== QY ? QY : null;
+         if (void 0 === OO.sequence) return null !== (yO = OO.url) && void 0 !== yO ? yO : null;
```

#### 40. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L773` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L773) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L773)

```diff
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${YY.chunk.startMs}-${YY.chunk.endMs}.`, QY), YY.status = YY.attempts < 2 ? "idle" : "failed", this.onFailed())
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${OO.chunk.startMs}-${OO.chunk.endMs}.`, yO), OO.status = OO.attempts < 2 ? "idle" : "failed", this.onFailed())
```

#### 41. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L806` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L806) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L806)

```diff
-             of YY.events) "hidden" === vY && null === lY ? lY = HY : "visible" === vY && null !== lY && (bY.push({
+             of OO.events) "hidden" === zO && null === kO ? kO = LO : "visible" === zO && null !== kO && (EO.push({
```

#### 42. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L833)

```diff
-       return !YY.inputRecorded || bY.length > 0 && bY[0].atMs <= QY.startMs + 1 ? YY : {
+       return !OO.inputRecorded || EO.length > 0 && EO[0].atMs <= yO.startMs + 1 ? OO : {
```

#### 43. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L844)

```diff
-       return void 0 === bY || 0 === bY.bits ? YY : {
+       return void 0 === EO || 0 === EO.bits ? OO : {
```

#### 44. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L867)

```diff
-       return YY < QY.startMs ? QY.startMs - YY : YY > QY.endMs ? 2 * (YY - QY.endMs) : 0
+       return OO < yO.startMs ? yO.startMs - OO : OO > yO.endMs ? 2 * (OO - yO.endMs) : 0
```

#### 45. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L914) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L914)

```diff
-           TZ: YQ(this.data.domEvents, this.domClock, QY)
+           zV: Oy(this.data.domEvents, this.domClock, yO)
```

#### 46. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L931)

```diff
-         }(this.activity.TZ, QY, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(YY) {
+         }(this.activity.zV, yO, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(OO) {
```

#### 47. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L995-L996` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L995-L996) · [Before (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L995-L996)

```diff
-         if (YY.type === iY.b.FullSnapshot) this.addedAt.clear();
-         else if (YY.type === iY.b.IncrementalSnapshot && YY.data.source === iY.f.Mutation) {
+         if (OO.type === iO.c.FullSnapshot) this.addedAt.clear();
+         else if (OO.type === iO.c.IncrementalSnapshot && OO.data.source === iO.d.Mutation) {
```

#### 48. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1029` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1029) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1029)

```diff
-         vY = new URL(HY.startsWith("//") ? `https:${HY}` : HY)
+         zO = new URL(LO.startsWith("//") ? `https:${LO}` : LO)
```

#### 49. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1033)

```diff
-       return "data:" === vY.protocol ? lY ? "text/css" !== HY.slice(5).split(/[,;]/)[0].trim().toLowerCase() : mQ.test(HY) : "blob:" === vY.protocol || ("http:" === vY.protocol || "https:" === vY.protocol) && bY.some((YY => vY.hostname === YY || vY.hostname.endsWith(`.${YY}`)))
+       return "data:" === zO.protocol ? kO ? "text/css" !== LO.slice(5).split(/[,;]/)[0].trim().toLowerCase() : fy.test(LO) : "blob:" === zO.protocol || ("http:" === zO.protocol || "https:" === zO.protocol) && EO.some((OO => zO.hostname === OO || zO.hostname.endsWith(`.${OO}`)))
```

#### 50. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1041)

```diff
-         return "url(" === vY ? `url("${PQ}")` : "@imp" === vY ? `@import "${PQ}"` : `"${PQ}"`
+         return "url(" === zO ? `url("${Gy}")` : "@imp" === zO ? `@import "${Gy}"` : `"${Gy}"`
```

#### 51. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1070)

```diff
-         return YY.replace(GQ, ((YY, QY, bY) => void 0 !== QY ? String.fromCodePoint(Math.min(parseInt(QY, 16), 1114111)) : null !== bY && void 0 !== bY ? bY : ""))
+         return OO.replace(Ky, ((OO, yO, EO) => void 0 !== yO ? String.fromCodePoint(Math.min(parseInt(yO, 16), 1114111)) : null !== EO && void 0 !== EO ? EO : ""))
```

#### 52. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1077)

```diff
-       return bY.split("/* rr_split */").every((YY => "between" === hQ(YY))) ? bY : ""
+       return EO.split("/* rr_split */").every((OO => "between" === py(OO))) ? EO : ""
```

#### 53. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1089)

```diff
-         }(QY, bY) ? QY : null;
+         }(yO, EO) ? yO : null;
```

#### 54. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1093` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1093) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1093)

```diff
-         return oQ.has(lY) ? rQ(QY, bY) ? QY : null : "_csstext" === lY ? dQ(QY, bY) : DQ.test(QY) ? wQ(QY, bY) : QY
+         return gy.has(kO) ? Zy(yO, EO) ? yO : null : "_csstext" === kO ? jy(yO, EO) : Ry.test(yO) ? my(yO, EO) : yO
```

#### 55. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1122-L1123` → after: `L1122-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1122-L1123) · [Before (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1122-L1123)

```diff
-         if (lY.type === iY.b.FullSnapshot) bY(null === YY || void 0 === YY ? void 0 : YY.node, null);
-         else if (lY.type === iY.b.IncrementalSnapshot && Array.isArray(null === YY || void 0 === YY ? void 0 : YY.adds))
+         if (kO.type === iO.c.FullSnapshot) EO(null === OO || void 0 === OO ? void 0 : OO.node, null);
+         else if (kO.type === iO.c.IncrementalSnapshot && Array.isArray(null === OO || void 0 === OO ? void 0 : OO.adds))
```

#### 56. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1180` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1180) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1180)

```diff
-       return "link" === YY.tagName && "string" === typeof bY && bY.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof lY ? lY : null
+       return "link" === OO.tagName && "string" === typeof EO && EO.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof kO ? kO : null
```

#### 57. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1192-L1193` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1192-L1193) · [Before (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1192-L1193)

```diff
-         if (HY.type === iY.b.IncrementalSnapshot && (null === YY || void 0 === YY ? void 0 : YY.source) === iY.f.Mutation)
-           for (const HY of null !== (lY = YY.attributes) && void 0 !== lY ? lY : []) {
+         if (LO.type === iO.c.IncrementalSnapshot && (null === OO || void 0 === OO ? void 0 : OO.source) === iO.d.Mutation)
+           for (const LO of null !== (kO = OO.attributes) && void 0 !== kO ? kO : []) {
```

#### 58. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1210` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1210) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1210)

```diff
-         return null === bY.pointer ? lY : function(YY, QY) {
+         return null === EO.pointer ? kO : function(OO, yO) {
```

#### 59. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1214` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1214) · [Before (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1214)

```diff
-             if (void 0 === lY) return "none" === vY ? tQ : WQ;
+             if (void 0 === kO) return "none" === zO ? qy : uy;
```

#### 60. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1216)

```diff
-             return OQ[HY].includes(qY) ? qY === vY ? WQ : tQ : YY
+             return Ty[LO].includes(nO) ? nO === zO ? uy : qy : OO
```

#### 61. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1226) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1226)

```diff
-         return QY ? lY : YY
+         return yO ? kO : OO
```

#### 62. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1233` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1233) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1233)

```diff
-           return void 0 === HY ? YY : {
+           return void 0 === LO ? OO : {
```

#### 63. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1252)

```diff
-       return null !== (lY = BY) && void 0 !== lY ? lY : HY
+       return null !== (kO = dO) && void 0 !== kO ? kO : LO
```

#### 64. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1256` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1256) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1256)

```diff
-       TQ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+       Wy = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1259` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1259) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1259)

```diff
-         if (!QY.some((YY => YY.type === iY.b.FullSnapshot))) return null;
+         if (!yO.some((OO => OO.type === iO.c.FullSnapshot))) return null;
```

#### 66. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1267) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1267)

```diff
-             if (YY.type !== iY.b.FullSnapshot && YY.type !== iY.b.IncrementalSnapshot) return YY;
+             if (OO.type !== iO.c.FullSnapshot && OO.type !== iO.c.IncrementalSnapshot) return OO;
```

#### 67. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1269` → after: `L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1269) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1269)

```diff
-             return QY === YY.data ? YY : {
+             return yO === OO.data ? OO : {
```

#### 68. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1279` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1279) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1279)

```diff
-           return YY.map((YY => YY.type === iY.b.Meta ? YY : {
+           return OO.map((OO => OO.type === iO.c.Meta ? OO : {
```

#### 69. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1288` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1288) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1288)

```diff
-         this.domClock = bY, this.canvasSelectors = lY, this.videoLayer = HY, this.replayer = void 0, this.pausedAnimations = new CQ, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (qY = n … [truncated]
+         this.domClock = EO, this.canvasSelectors = kO, this.videoLayer = LO, this.replayer = void 0, this.pausedAnimations = new ty, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (nO = n … [truncated]
```

#### 70. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1346) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1346)

```diff
-         null !== QY ? (bY.previousSibling !== QY && QY.after(bY), bY.style.display = "", bY.style.left = `${QY.offsetLeft}px`, bY.style.top = `${QY.offsetTop}px`, bY.style.width = `${QY.offsetWidth}px`, bY.style.height = `${QY.offsetHeight}px`) : bY.style.display = "none"
+         null !== yO ? (EO.previousSibling !== yO && yO.after(EO), EO.style.display = "", EO.style.left = `${yO.offsetLeft}px`, EO.style.top = `${yO.offsetTop}px`, EO.style.width = `${yO.offsetWidth}px`, EO.style.height = `${yO.offsetHeight}px`) : EO.style.display = "none"
```

#### 71. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1361) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1361)

```diff
-         null === YY || YY.width <= 0 || YY.height <= 0 || YY.width === (null === (QY = this.viewport) || void 0 === QY ? void 0 : QY.width) && YY.height === this.viewport.height || (this.viewport = YY, this.element.style.width = `${YY.width}px`, this.element.style.height = `${YY. … [truncated]
+         null === OO || OO.width <= 0 || OO.height <= 0 || OO.width === (null === (yO = this.viewport) || void 0 === yO ? void 0 : yO.width) && OO.height === this.viewport.height || (this.viewport = OO, this.element.style.width = `${OO.width}px`, this.element.style.height = `${OO. … [truncated]
```

#### 72. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1368)

```diff
-         const QY = null !== (YY = this.viewport) && void 0 !== YY ? YY : SQ,
+         const yO = null !== (OO = this.viewport) && void 0 !== OO ? OO : ey,
```

#### 73. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1373` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1373) · [Before (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1373)

```diff
-         this.element.style.transform = `translate(${HY}px, ${vY}px) scale(${lY})`
+         this.element.style.transform = `translate(${LO}px, ${zO}px) scale(${kO})`
```

#### 74. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1393` → after: `L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1393) · [Before (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1393)

```diff
-           }(YY)) && void 0 !== QY ? QY : []
+           }(OO)) && void 0 !== yO ? yO : []
```

#### 75. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1421` → after: `L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1421) · [Before (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1421)

```diff
-             console.warn(`Replay video part ${BY} failed to load; playing the parts before it.`, qY), HY = Math.min(HY, BY)
+             console.warn(`Replay video part ${dO} failed to load; playing the parts before it.`, nO), LO = Math.min(LO, dO)
```

#### 76. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1452)

```diff
-       return BY && yY > 0 ? yY : null
+       return dO && HO > 0 ? HO : null
```

#### 77. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1458` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1458) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1458)

```diff
-       if (!bY.ok) throw new Error(`HTTP ${bY.status}`);
+       if (!EO.ok) throw new Error(`HTTP ${EO.status}`);
```

#### 78. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1482) · [Before (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1482)

```diff
-                 bY.push(HY.byteLength <= lY ? HY : HY.subarray(0, lY)), lY -= HY.byteLength
+                 EO.push(LO.byteLength <= kO ? LO : LO.subarray(0, kO)), kO -= LO.byteLength
```

#### 79. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1497` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1497) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1497)

```diff
-       return `${YY}/${QY}`
+       return `${OO}/${yO}`
```

#### 80. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1556) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1556)

```diff
-         const lY = null !== (QY = null !== (bY = qb(this.segments, YY)) && void 0 !== bY ? bY : this.segments.find((QY => QY.startMs > YY))) && void 0 !== QY ? QY : this.segments.at(-1);
+         const kO = null !== (yO = null !== (EO = nE(this.segments, OO)) && void 0 !== EO ? EO : this.segments.find((yO => yO.startMs > OO))) && void 0 !== yO ? yO : this.segments.at(-1);
```

#### 81. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1576` → after: `L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1576) · [Before (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1576)

```diff
-             return void 0 === bY ? null : bY.startMs - QY <= ("parts" in bY ? 15e3 : 8e3) ? bY : null
+             return void 0 === EO ? null : EO.startMs - yO <= ("parts" in EO ? 15e3 : 8e3) ? EO : null
```

#### 82. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1578` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1578) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1578)

```diff
-         this.evictExcept([lY, HY, null !== (QY = null === (bY = this.shown) || void 0 === bY ? void 0 : bY.segment) && void 0 !== QY ? QY : null]), null !== HY && this.getSlot(HY), this.showStill(null === lY ? function(YY, QY, bY) {
+         this.evictExcept([kO, LO, null !== (yO = null === (EO = this.shown) || void 0 === EO ? void 0 : EO.segment) && void 0 !== yO ? yO : null]), null !== LO && this.getSlot(LO), this.showStill(null === kO ? function(OO, yO, EO) {
```

#### 83. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1581) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1581)

```diff
-           return void 0 === lY ? bY >= QY.atMs - 1e4 ? QY : null : bY >= lY.endMs && Math.abs(QY.atMs - lY.endMs) <= 1e4 ? QY : null
+           return void 0 === kO ? EO >= yO.atMs - 1e4 ? yO : null : EO >= kO.endMs && Math.abs(yO.atMs - kO.endMs) <= 1e4 ? yO : null
```

#### 84. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1669` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1669) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1669)

```diff
-             BY = lY ? vY ? Math.min(QY, Vb(HY) / 2) : QY : 0;
+             dO = kO ? zO ? Math.min(yO, BE(LO) / 2) : yO : 0;
```

#### 85. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1682` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1682) · [Before (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1682)

```diff
-         if ("failed" === lY) return this.failed.has(YY.sequence) || (console.error(`Replay video segment ${YY.sequence} has no URLs to load.`), this.markFailed(YY)), null;
+         if ("failed" === kO) return this.failed.has(OO.sequence) || (console.error(`Replay video segment ${OO.sequence} has no URLs to load.`), this.markFailed(OO)), null;
```

#### 86. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1700)

```diff
-           this.slots.get(YY.sequence) === vY && (console.error(`Replay video segment ${YY.sequence} failed to load.`, HY.error), this.markFailed(YY))
+           this.slots.get(OO.sequence) === zO && (console.error(`Replay video segment ${OO.sequence} failed to load.`, LO.error), this.markFailed(OO))
```

#### 87. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1705` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1705) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1705)

```diff
-           if (this.slots.get(YY.segment.sequence) === YY) return null === QY ? (console.error(`Replay video segment ${YY.segment.sequence} has no playable parts.`), void this.markFailed(YY.segment)) : void this.playBlob(YY, QY)
+           if (this.slots.get(OO.segment.sequence) === OO) return null === yO ? (console.error(`Replay video segment ${OO.segment.sequence} has no playable parts.`), void this.markFailed(OO.segment)) : void this.playBlob(OO, yO)
```

#### 88. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1707)

```diff
-           this.slots.get(YY.segment.sequence) === YY && (console.error(`Replay video segment ${YY.segment.sequence} failed to load.`, QY), this.markFailed(YY.segment))
+           this.slots.get(OO.segment.sequence) === OO && (console.error(`Replay video segment ${OO.segment.sequence} failed to load.`, yO), this.markFailed(OO.segment))
```

#### 89. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1717` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1717) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1717)

```diff
-         const QY = null !== YY && YY.url !== this.failedStillUrl ? YY : null;
+         const yO = null !== OO && OO.url !== this.failedStillUrl ? OO : null;
```

#### 90. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1765-L1766` → after: `L1765-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1765-L1766) · [Before (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1765-L1766)

```diff
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.AZ);
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.xh);
```

#### 91. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1777` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1777) · [Before (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1777)

```diff
-         this.lowFps = null !== (bY = pY.lowFps) && void 0 !== bY ? bY : 25;
+         this.lowFps = null !== (EO = QO.lowFps) && void 0 !== EO ? EO : 25;
```

#### 92. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1780-L1782` → after: `L1780-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1780-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1780-L1782) · [Before (L1780-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1780-L1782)

```diff
-           inactivityThresholdMs: null !== (lY = pY.inactivityThresholdMs) && void 0 !== lY ? lY : 1e4,
-           loadTelemetryChunk: null !== (HY = pY.loadTelemetryChunk) && void 0 !== HY ? HY : null,
-           telemetryUrls: null !== (vY = pY.telemetryUrls) && void 0 !== vY ? vY : null,
+           inactivityThresholdMs: null !== (kO = QO.inactivityThresholdMs) && void 0 !== kO ? kO : 1e4,
+           loadTelemetryChunk: null !== (LO = QO.loadTelemetryChunk) && void 0 !== LO ? LO : null,
+           telemetryUrls: null !== (zO = QO.telemetryUrls) && void 0 !== zO ? zO : null,
```

#### 93. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1786` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1786) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1786)

```diff
-         }), this.urlRefresher = new lQ(null !== (qY = pY.refreshUrls) && void 0 !== qY ? qY : null, (YY => {
+         }), this.urlRefresher = new ky(null !== (nO = QO.refreshUrls) && void 0 !== nO ? nO : null, (OO => {
```

#### 94. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1791` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1791) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1791)

```diff
-         })), this.videoLayer = new pb(WY(QY.videoSegments), QY.still, this.clock, Zb, ZY, null !== (BY = pY.segmentUrls) && void 0 !== BY ? BY : null, (() => {
+         })), this.videoLayer = new QE(uO(yO.videoSegments), yO.still, this.clock, hE, hO, null !== (dO = QO.segmentUrls) && void 0 !== dO ? dO : null, (() => {
```

#### 95. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1793` → after: `L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1793) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1793)

```diff
-         })), this.domLayer = RQ.create(this.stage.element, QY.domEvents, QY.recordedPointer, fY, null !== (VY = pY.canvasSelectors) && void 0 !== VY ? VY : fb, null !== (yY = pY.resourceHosts) && void 0 !== yY ? yY : [], this.videoLayer, (YY => {
+         })), this.domLayer = Ay.create(this.stage.element, yO.domEvents, yO.recordedPointer, VO, null !== (BO = QO.canvasSelectors) && void 0 !== BO ? BO : VE, null !== (HO = QO.resourceHosts) && void 0 !== HO ? HO : [], this.videoLayer, (OO => {
```

#### 96. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1795` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1795) · [Before (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1795)

```diff
-         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.AZ()
+         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.xh()
```

#### 97. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1883` → after: `L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1883) · [Before (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1883)

```diff
-           HY = null !== (YY = null === lY || void 0 === lY ? void 0 : lY.endMs) && void 0 !== YY ? YY : bY;
+           LO = null !== (OO = null === kO || void 0 === kO ? void 0 : kO.endMs) && void 0 !== OO ? OO : EO;
```

#### 98. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1911` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1911) · [Before (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1911)

```diff
-         className: `brv-key${bY?" brv-key-held":""}${lY?" brv-key-wide":""}`,
+         className: `brv-key${EO?" brv-key-held":""}${kO?" brv-key-wide":""}`,
```

#### 99. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1969` → after: `L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L1969) · [Before (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L1969)

```diff
-             oY = `${fY};${CY.map((YY=>pY(YY))).join(",")}`;
+             gO = `${VO};${tO.map((OO=>QO(OO))).join(",")}`;
```

#### 100. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2048` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2048) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2048)

```diff
-                 className: `${bY}${vY(QY)?" brv-key-held":""}`
+                 className: `${EO}${zO(yO)?" brv-key-held":""}`
```

#### 101. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2068` → after: `L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2068) · [Before (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2068)

```diff
-       fps: YY => `${YY} FPS`,
+       fps: OO => `${OO} FPS`,
```

#### 102. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2070-L2071` → after: `L2070-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2070-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2070-L2071) · [Before (L2070-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2070-L2071)

```diff
-       unboundKey: YY => `${YY} does nothing here`,
-       unboundKeys: YY => `${YY} did nothing`
+       unboundKey: OO => `${OO} does nothing here`,
+       unboundKeys: OO => `${OO} did nothing`
```

#### 103. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2155` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2155) · [Before (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2155)

```diff
-         className: void 0 === bY ? "brv-player" : `brv-player ${bY}`,
+         className: void 0 === EO ? "brv-player" : `brv-player ${EO}`,
```

#### 104. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2303` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2303) · [Before (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2303)

```diff
-               title: `${qY.speed} (1-${zY.length})`,
+               title: `${nO.speed} (1-${oO.length})`,
```

#### 105. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2317` → after: `L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2317) · [Before (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2317)

```diff
-               title: `${qY.skipInactive} (S)`,
+               title: `${nO.skipInactive} (S)`,
```

#### 106. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2330` → after: `L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2330) · [Before (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2330)

```diff
-               title: `${qY.keys} (I)`,
+               title: `${nO.keys} (I)`,
```

#### 107. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2349` → after: `L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2349) · [Before (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2349)

```diff
-     var jb = bY(7692);
+     var vE = EO(7518);
```

#### 108. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2390-L2391` → after: `L2390-L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2390-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2390-L2391) · [Before (L2390-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2390-L2391)

```diff
-         loadTelemetryChunk: wY.v,
-         refreshUrls: async () => (0, wY.r)(await jb.d.getReplay(HY, QY, bY)),
+         loadTelemetryChunk: mO.D,
+         refreshUrls: async () => (0, mO.s)(await vE.d.getReplay(LO, yO, EO)),
```

#### 109. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2394` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2394) · [Before (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2394)

```diff
-           maxSequences: gY.e
+           maxSequences: sO.c
```

#### 110. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2398` → after: `L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2398) · [Before (L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2398)

```diff
-           maxSequences: gY.k
+           maxSequences: sO.i
```

#### 111. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2405` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2405) · [Before (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2405)

```diff
-         }), (0, wY.y)({
+         }), (0, mO.E)({
```

#### 112. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2407` → after: `L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2407) · [Before (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2407)

```diff
-           loadDomEvents: wY.u,
+           loadDomEvents: mO.z,
```

#### 113. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2419` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2419) · [Before (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2419)

```diff
-             const YY = (0, wY.t)(QY.replay, QY.domEvents, (YY => qY("studio:replayVisit", {
+             const OO = (0, mO.w)(yO.replay, yO.domEvents, (OO => nO("studio:replayVisit", {
```

#### 114. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2430` → after: `L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2430) · [Before (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2430)

```diff
-             message: (0, wY.n)(QY, qY("studio:replayLoadFailed"))
+             message: (0, mO.k)(yO, nO("studio:replayLoadFailed"))
```

#### 115. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2443` → after: `L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2443) · [Before (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2443)

```diff
-         children: [BY.message, (0, xY.jsx)(cY.Y, {
+         children: [dO.message, (0, bO.jsx)(JO.X, {
```

#### 116. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2472) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2472)

```diff
-           children: (0, xY.jsx)(hY.e, {
+           children: (0, bO.jsx)(pO.c, {
```

#### 117. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2478-L2481` → after: `L2478-L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2478-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2478-L2481) · [Before (L2478-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2478-L2481)

```diff
-     var db = bY(1587);
-     const gb = wY.N.replay,
-       zb = wY.N.filters,
-       ib = wY.N.endedAt,
+     var jE = EO(1431);
+     const sE = mO.Q.replay,
+       oE = mO.Q.filters,
+       iE = mO.Q.endedAt,
```

#### 118. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2514` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2514) · [Before (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2514)

```diff
-       } = (0, PY.B)(), qY = (0, wY.q)(QY);
+       } = (0, GO.B)(), nO = (0, mO.o)(yO);
```

#### 119. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2524` → after: `L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2524) · [Before (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2524)

```diff
-             children: (0, wY.m)(QY.startedAtMs)
+             children: (0, mO.j)(yO.startedAtMs)
```

#### 120. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2532` → after: `L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2532) · [Before (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2532)

```diff
-             className: vY()("StudioReplayTag", `StudioReplayTag-${YY}`),
+             className: zO()("StudioReplayTag", `StudioReplayTag-${OO}`),
```

#### 121. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2553` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2553) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2553)

```diff
-         children: [(0, xY.jsx)(hY.e, {
+         children: [(0, bO.jsx)(pO.c, {
```

#### 122. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2555` → after: `L2555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2555) · [Before (L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2555)

```diff
-         }), HY("studio:replaysStartFailed"), (0, xY.jsx)(cY.Y, {
+         }), LO("studio:replaysStartFailed"), (0, bO.jsx)(JO.X, {
```

#### 123. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2557)

```diff
-             mY.d.startNow()
+             fO.c.startNow()
```

#### 124. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2593` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2593) · [Before (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2593)

```diff
-               message: (0, wY.n)(YY, bY("studio:replaysLoadFailed"))
+               message: (0, mO.k)(OO, EO("studio:replaysLoadFailed"))
```

#### 125. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2599) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2599)

```diff
-       }(HY, qY), [yY, pY] = (0, rY.n)(), ZY = (0, wY.I)(yY.get(zb)), fY = (0, wY.E)(yY.get(ib)), CY = yY.get(gb), oY = "loaded" === VY.status ? (0, wY.e)(VY.value.recordings, ZY, fY) : [], FY = "loaded" === VY.status ? (0, wY.Q)(VY.value.recordings, oY, CY) : [], KY = null !== (Q … [truncated]
+       }(LO, nO), [HO, QO] = (0, ZO.n)(), hO = (0, mO.M)(HO.get(oE)), VO = (0, mO.I)(HO.get(iE)), tO = HO.get(sE), gO = "loaded" === BO.status ? (0, mO.b)(BO.value.recordings, hO, VO) : [], wO = "loaded" === BO.status ? (0, mO.T)(BO.value.recordings, gO, tO) : [], DO = null !== (y … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2603` → after: `L2603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2603) · [Before (L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2603)

```diff
-           (0, rY.i)(QY, gb, YY)
+           (0, ZO.h)(yO, sE, OO)
```

#### 127. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2612` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2612) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2612)

```diff
-           (0, rY.i)(bY, gb, KY), (0, rY.i)(bY, zb, (0, wY.j)(YY)), QY && (0, rY.i)(bY, ib, null)
+           (0, ZO.h)(EO, sE, DO), (0, ZO.h)(EO, oE, (0, mO.f)(OO)), yO && (0, ZO.h)(EO, iE, null)
```

#### 128. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2628` → after: `L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2628) · [Before (L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2628)

```diff
-         children: [(0, xY.jsx)(hY.e, {
+         children: [(0, bO.jsx)(pO.c, {
```

#### 129. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2638` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2638) · [Before (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2638)

```diff
-         children: [(0, xY.jsx)(hY.e, {
+         children: [(0, bO.jsx)(pO.c, {
```

#### 130. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2642)

```diff
-       const WY = wY.L.filter((YY => uY.some((QY => (0, wY.A)(QY, YY))))),
+       const uO = mO.O.filter((OO => lO.some((yO => (0, mO.H)(yO, OO))))),
```

#### 131. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2648` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2648) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2648)

```diff
-           children: [null !== fY && (0, xY.jsxs)(cY.Y, {
+           children: [null !== VO && (0, bO.jsxs)(JO.X, {
```

#### 132. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2654-L2655` → after: `L2654-L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2654-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2654-L2655) · [Before (L2654-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2654-L2655)

```diff
-               minutes: (0, dY.B)(fY.minute, fY.orLonger ? fY.minute : 1 / 0)
-             }), (0, xY.jsx)(hY.e, {
+               minutes: (0, jO.A)(VO.minute, VO.orLonger ? VO.minute : 1 / 0)
+             }), (0, bO.jsx)(pO.c, {
```

#### 133. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2658` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2658) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2658)

```diff
-           }), WY.map((YY => (0, xY.jsx)(cY.Y, {
+           }), uO.map((OO => (0, bO.jsx)(JO.X, {
```

#### 134. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2678` → after: `L2678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2678) · [Before (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2678)

```diff
-               children: [BY("studio:replaysNoMatch"), (0, xY.jsx)(cY.Y, {
+               children: [dO("studio:replaysNoMatch"), (0, bO.jsx)(JO.X, {
```

#### 135. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2691` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/322.js#L2691) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/322.js#L2691)

```diff
-           }), null !== KY && (0, xY.jsxs)(db.c, {
+           }), null !== DO && (0, bO.jsxs)(jE.b, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (138 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L1)

```diff
- /*! For license information please see v5qzeo.323.6f22805b.chunk.js.LICENSE.txt */
+ /*! For license information please see bgtm8b.323.1cdc5d04.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L5)

```diff
-   43082: (YY, QY, bY) => {
+   42729: (OO, yO, EO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L7-L10` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L7-L10) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L7-L10)

```diff
-       b: () => cq,
-       f: () => hq,
-       g: () => wq,
-       i: () => BV
+       c: () => pn,
+       d: () => mn,
+       e: () => jn,
+       h: () => tB
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L83)

```diff
-       const lY = `${YY}.${String(bY)}`;
+       const kO = `${OO}.${String(EO)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L200-L201) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L200-L201)

```diff
-             const bY = ["@import", `url(${JSON.stringify(YY.href)})`];
-             return "" === YY.layerName ? bY.push("layer") : YY.layerName && bY.push(`layer(${YY.layerName})`), YY.supportsText && bY.push(`supports(${YY.supportsText})`), YY.media.length && bY.push(YY.media.mediaText), bY.join(" ") + ";"
+             const EO = ["@import", `url(${JSON.stringify(OO.href)})`];
+             return "" === OO.layerName ? EO.push("layer") : OO.layerName && EO.push(`layer(${OO.layerName})`), OO.supportsText && EO.push(`supports(${OO.supportsText})`), OO.media.length && EO.push(OO.media.mediaText), EO.join(" ") + ";"
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L250)

```diff
-         const bY = this.eT(YY);
+         const EO = this.mN(OO);
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L309-L311` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L309-L311) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L309-L311)

```diff
-         if (iY.test(BY) || uY.test(BY)) return `url(${VY}${BY}${VY})`;
-         if (OY.test(BY)) return `url(${VY}${BY}${VY})`;
-         if ("/" === BY[0]) return `url(${VY}${function(YY){let QY="";return QY=YY.indexOf("//")>-1?YY.split("/").slice(0,3).join("/"):YY.split("/")[0],QY=QY.split("?")[0],QY}(QY)+BY}${VY})`;
+         if (iO.test(dO) || lO.test(dO)) return `url(${BO}${dO}${BO})`;
+         if (TO.test(dO)) return `url(${BO}${dO}${BO})`;
+         if ("/" === dO[0]) return `url(${BO}${function(OO){let yO="";return yO=OO.indexOf("//")>-1?OO.split("/").slice(0,3).join("/"):OO.split("/")[0],yO=yO.split("?")[0],yO}(yO)+dO}${BO})`;
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L318)

```diff
-         return `url(${VY}${ZY.join("/")}${pY}${VY})`
+         return `url(${BO}${hO.join("/")}${QO}${BO})`
```

#### 9. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L322)

```diff
-       EY = new RegExp(`${tY}|\\b(0)px?`, "g"),
+       xO = new RegExp(`${qO}|\\b(0)px?`, "g"),
```

#### 10. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L444)

```diff
-       }(YY, lY) : "style" === bY ? WY(lY, YQ(YY)) : "object" === QY && "data" === bY ? JY(YY, lY) : lY : lY
+       }(OO, kO) : "style" === EO ? uO(kO, Oy(OO)) : "object" === yO && "data" === EO ? SO(OO, kO) : kO : kO
```

#### 11. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L472)

```diff
-             if (HY.closest(`.${QY}`)) return !0
+             if (LO.closest(`.${yO}`)) return !0
```

#### 12. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L609)

```diff
-                     console.warn(`Cannot inline img src=${lY}! Error: ${YY}`)
+                     console.warn(`Cannot inline img src=${kO}! Error: ${OO}`)
```

#### 13. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L611)

```diff
-                   "anonymous" === QY.crossOrigin && (HY ? KY.crossOrigin = HY : QY.removeAttribute("crossorigin"))
+                   "anonymous" === yO.crossOrigin && (LO ? DO.crossOrigin = LO : yO.removeAttribute("crossorigin"))
```

#### 14. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L627-L628` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L627-L628) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L627-L628)

```diff
-                 rr_width: `${QY}px`,
-                 rr_height: `${bY}px`
+                 rr_width: `${yO}px`,
+                 rr_height: `${EO}px`
```

#### 15. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L978)

```diff
-         Object.defineProperty(bY, QY, lY.get ? lY : {
+         Object.defineProperty(EO, yO, kO.get ? kO : {
```

#### 16. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1280` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L1280) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L1280)

```diff
-           "parent" === lY && "object" === qY ? QY && (bY[lY] = QY) : "source" === lY ? bY[lY] = HY : Array.isArray(HY) ? bY[lY] = HY.map((YY => vY(YY, bY))) : ("object" === qY && null !== HY && (HY = vY(HY)), bY[lY] = HY)
+           "parent" === kO && "object" === nO ? yO && (EO[kO] = yO) : "source" === kO ? EO[kO] = LO : Array.isArray(LO) ? EO[kO] = LO.map((OO => zO(OO, EO))) : ("object" === nO && null !== LO && (LO = zO(LO)), EO[kO] = LO)
```

#### 17. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1297` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L1297) · [Before (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L1297)

```diff
-             YY.stack = YY.stack.replace(/\n\s{4}at /, `$&${QY.input.from}:${QY.start.line}:${QY.start.column}$&`)
+             OO.stack = OO.stack.replace(/\n\s{4}at /, `$&${yO.input.from}:${yO.start.line}:${yO.start.column}$&`)
```

#### 18. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L1350)

```diff
-             get: (YY, QY) => "proxyOf" === QY ? YY : "root" === QY ? () => YY.root().toProxy() : YY[QY],
+             get: (OO, yO) => "proxyOf" === yO ? OO : "root" === yO ? () => OO.root().toProxy() : OO[yO],
```

#### 19. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L1627) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L1627)

```diff
-           if (null === YY || "undefined" === typeof YY || "object" === typeof YY && !YY.toString) throw new Error(`PostCSS received ${YY} instead of CSS string`);
+           if (null === OO || "undefined" === typeof OO || "object" === typeof OO && !OO.toString) throw new Error(`PostCSS received ${OO} instead of CSS string`);
```

#### 20. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L1662) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L1662)

```diff
-           }, yY.source, yY.file, BY.plugin) : new VY(YY, void 0 === vY ? QY : {
+           }, HO.source, HO.file, dO.plugin) : new BO(OO, void 0 === zO ? yO : {
```

#### 21. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1665` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L1665) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L1665)

```diff
-           }, void 0 === vY ? bY : {
+           }, void 0 === zO ? EO : {
```

#### 22. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L1707)

```diff
-           return /^\w+:\/\//.test(YY) ? YY : vY(this.map.consumer().sourceRoot || this.map.root || ".", YY)
+           return /^\w+:\/\//.test(OO) ? OO : zO(this.map.consumer().sourceRoot || this.map.root || ".", OO)
```

#### 23. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L1990) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L1990)

```diff
-             get: (YY, QY) => "proxyOf" === QY ? YY : YY[QY] ? "each" === QY || "string" === typeof QY && QY.startsWith("walk") ? function() {
+             get: (OO, yO) => "proxyOf" === yO ? OO : OO[yO] ? "each" === yO || "string" === typeof yO && yO.startsWith("walk") ? function() {
```

#### 24. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2001` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2001) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2001)

```diff
-           return "number" === typeof YY ? YY : (YY.proxyOf && (YY = YY.proxyOf), this.proxyOf.nodes.indexOf(YY))
+           return "number" === typeof OO ? OO : (OO.proxyOf && (OO = OO.proxyOf), this.proxyOf.nodes.indexOf(OO))
```

#### 25. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2365-L2369` → after: `L2365-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2365-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2365-L2369) · [Before (L2365-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2365-L2369)

```diff
-                   case HY:
-                   case vY:
-                   case BY:
-                   case VY:
-                   case qY:
+                   case LO:
+                   case zO:
+                   case dO:
+                   case BO:
+                   case nO:
```

#### 26. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2376-L2382` → after: `L2376-L2382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2376-L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2376-L2382) · [Before (L2376-L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2376-L2382)

```diff
-                   case yY:
-                   case pY:
-                   case CY:
-                   case oY:
-                   case KY:
-                   case FY:
-                   case fY: {
+                   case HO:
+                   case QO:
+                   case tO:
+                   case gO:
+                   case DO:
+                   case wO:
+                   case VO: {
```

#### 27. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2387)

```diff
-                   case ZY:
+                   case hO:
```

#### 28. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2403-L2404` → after: `L2403-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2403-L2404) · [Before (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2403-L2404)

```diff
-                   case YY:
-                   case QY:
+                   case OO:
+                   case yO:
```

#### 29. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2418` → after: `L2418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2418) · [Before (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2418)

```diff
-                   case eY:
+                   case UO:
```

#### 30. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2421` → after: `L2421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2421) · [Before (L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2421)

```diff
-                   case bY:
+                   case EO:
```

#### 31. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2469) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2469)

```diff
-                 vY.source.end = this.PD(YY[2]), vY.source.end.offset++, this.semicolon = !0;
+                 zO.source.end = this.oR(OO[2]), zO.source.end.offset++, this.semicolon = !0;
```

#### 32. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2479` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2479) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2479)

```diff
-                   bY && (vY.source.end = this.PD(bY[3] || bY[2]), vY.source.end.offset++)
+                   EO && (zO.source.end = this.oR(EO[3] || EO[2]), zO.source.end.offset++)
```

#### 33. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2491` → after: `L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/323.js#L2491) · [Before (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/323.js#L2491)

```diff
-           vY.raws.between = this.spacesAndCommentsFromEnd(VY), VY.length ? (vY.raws.afterName = this.spacesAndCommentsFromStart(VY), this.raw(vY, "params", VY), qY && (YY = VY[VY.length - 1], vY.source.end = this.PD(YY[3] || YY[2]), vY.source.end.offset++, this.spaces = vY.raws.b … [truncated]
+           zO.raws.between = this.spacesAndCommentsFromEnd(BO), BO.length ? (zO.raws.afterName = this.spacesAndCommentsFromStart(BO), this.raw(zO, "params", BO), nO && (OO = BO[BO.length - 1], zO.source.end = this.oR(OO[3] || OO[2]), zO.source.end.offset++, this.spaces = zO.raws.b … [truncated]
```
