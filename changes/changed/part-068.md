# Changed — Bundle Modifications Report (Part 068 / 145)

- **Updated at**: `2026-12-18T04:27 JST`
- **Part**: `68 / 145` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 067](part-067.md) · [Part 069 →](part-069.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (kq0h7.48001e13 → a7xjci.ad8fa6df · continued)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (2212 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 2102. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28272-L28273` → after: `L28272-L28273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28272-L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28272-L28273) · [Before (L28272-L28273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28272-L28273)

```diff
-         const SO = KO.e.POINTERDOWN;
-         OO ? (MO.onPointerDown && MO.onPointerDown(DO, OO, SO), TO = new KO.m(SO, DO, OO), this._setRayOnPointerInfo(OO, DO)) : TO = new KO.m(SO, DO, null, this), MO.onPointerObservable.hasObservers() && MO.onPointerObservable.notifyObservers(TO, SO)
+         const FU = RU.c.POINTERDOWN;
+         UU ? (eU.onPointerDown && eU.onPointerDown(jU, UU, FU), nU = new RU.h(FU, jU, UU), this._setRayOnPointerInfo(UU, jU)) : nU = new RU.h(FU, jU, null, this), eU.onPointerObservable.hasObservers() && eU.onPointerObservable.notifyObservers(nU, FU)
```

#### 2103. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28282` → after: `L28282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28282) · [Before (L28282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28282)

```diff
-         MO ? SO.NQ = !0 : SO.singleClick = !0, this._checkPrePointerObservable(OO, TO, KO.e.POINTERUP) || this._processPointerUp(OO, TO, SO)
+         eU ? FU.iq = !0 : FU.singleClick = !0, this._checkPrePointerObservable(UU, nU, RU.c.POINTERUP) || this._processPointerUp(UU, nU, FU)
```

#### 2104. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28288-L28289` → after: `L28288-L28289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28288-L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28288-L28289) · [Before (L28288-L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28288-L28289)

```diff
-             const MO = KO.e.POINTERPICK,
-               SO = new KO.m(MO, DO, OO);
+             const eU = RU.c.POINTERPICK,
+               FU = new RU.h(eU, jU, UU);
```

#### 2105. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28296` → after: `L28296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28296) · [Before (L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28296)

```diff
-             MO.NQ && TO && TO.processTrigger(6, EO.CreateNew(OO.pickedMesh, DO, OO))
+             eU.iq && nU && nU.processTrigger(6, JU.CreateNew(UU.pickedMesh, jU, UU))
```

#### 2106. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28299` → after: `L28299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28299) · [Before (L28299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28299)

```diff
-           for (const SO of TO._pointerUpStage) OO = SO.action(this._unTranslatedPointerX, this._unTranslatedPointerY, OO, DO, MO.NQ);
+           for (const FU of nU._pointerUpStage) UU = FU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, jU, eU.iq);
```

#### 2107. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28305-L28306` → after: `L28305-L28306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28305-L28306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28305-L28306) · [Before (L28305-L28306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28305-L28306)

```diff
-           const SO = new KO.m(KO.e.POINTERUP, DO, OO);
-           if (this._setRayOnPointerInfo(OO, DO), TO.onPointerObservable.notifyObservers(SO, KO.e.POINTERUP), TO.onPointerUp && TO.onPointerUp(DO, OO, KO.e.POINTERUP), !MO.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
+           const FU = new RU.h(RU.c.POINTERUP, jU, UU);
+           if (this._setRayOnPointerInfo(UU, jU), nU.onPointerObservable.notifyObservers(FU, RU.c.POINTERUP), nU.onPointerUp && nU.onPointerUp(jU, UU, RU.c.POINTERUP), !eU.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
```

#### 2108. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28308-L28309` → after: `L28308-L28309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28308-L28309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28308-L28309) · [Before (L28308-L28309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28308-L28309)

```diff
-             if (MO.singleClick ? SO = KO.e.POINTERTAP : MO.NQ && (SO = KO.e.POINTERDOUBLETAP), SO) {
-               const MO = new KO.m(SO, DO, OO);
+             if (eU.singleClick ? FU = RU.c.POINTERTAP : eU.iq && (FU = RU.c.POINTERDOUBLETAP), FU) {
+               const eU = new RU.h(FU, jU, UU);
```

#### 2109. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28325` → after: `L28325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28325) · [Before (L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28325)

```diff
-           HO = SO.Dp();
+           OU = FU.ZH();
```

#### 2110. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28328` → after: `L28328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28328) · [Before (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28328)

```diff
-             const DO = SO.skipPointerUpPicking || 0 === SO._registeredActions && !this._checkForPicking() && !SO.onPointerUp ? null : SO.bg(this._unTranslatedPointerX, this._unTranslatedPointerY, SO.pointerUpPredicate, SO.pointerUpFastCheck, SO.cameraToUseForPointers, SO.pointerU … [truncated]
+             const jU = FU.skipPointerUpPicking || 0 === FU._registeredActions && !this._checkForPicking() && !FU.onPointerUp ? null : FU.Jl(this._unTranslatedPointerX, this._unTranslatedPointerY, FU.pointerUpPredicate, FU.pointerUpFastCheck, FU.cameraToUseForPointers, FU.pointerU … [truncated]
```

#### 2111. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28335-L28336` → after: `L28335-L28336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28335-L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28335-L28336) · [Before (L28335-L28336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28335-L28336)

```diff
-               MO = KO.e.POINTERTAP,
-               TO = new KO.m(MO, DO, this._currentPickResult);
+               eU = RU.c.POINTERTAP,
+               nU = new RU.h(eU, jU, this._currentPickResult);
```

#### 2112. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28343` → after: `L28343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28343) · [Before (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28343)

```diff
-             IO = OO.hasSpecificMask(KO.e.POINTERPICK) || DO.hasSpecificMask(KO.e.POINTERPICK) || OO.hasSpecificMask(KO.e.POINTERTAP) || DO.hasSpecificMask(KO.e.POINTERTAP) || OO.hasSpecificMask(KO.e.POINTERDOUBLETAP) || DO.hasSpecificMask(KO.e.POINTERDOUBLETAP);
+             pU = UU.hasSpecificMask(RU.c.POINTERPICK) || jU.hasSpecificMask(RU.c.POINTERPICK) || UU.hasSpecificMask(RU.c.POINTERTAP) || jU.hasSpecificMask(RU.c.POINTERTAP) || UU.hasSpecificMask(RU.c.POINTERDOUBLETAP) || jU.hasSpecificMask(RU.c.POINTERDOUBLETAP);
```

#### 2113. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28350` → after: `L28350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28350) · [Before (L28350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28350)

```diff
-               if (kO || (kO = !OO.hasSpecificMask(KO.e.POINTERDOUBLETAP) && !DO.hasSpecificMask(KO.e.POINTERDOUBLETAP), kO && !UO.HasSpecificTrigger(6) && (HO = this._initActionManager(HO, SO), HO && (kO = !HO.hasSpecificTrigger(6)))), kO)(Date.now() - this._previousStartingPoint … [truncated]
+               if (TU || (TU = !UU.hasSpecificMask(RU.c.POINTERDOUBLETAP) && !jU.hasSpecificMask(RU.c.POINTERDOUBLETAP), TU && !LU.HasSpecificTrigger(6) && (OU = this._initActionManager(OU, FU), OU && (TU = !OU.hasSpecificTrigger(6)))), TU)(Date.now() - this._previousStartingPoint … [truncated]
```

#### 2114. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28359-L28360` → after: `L28359-L28360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28359-L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28359-L28360) · [Before (L28359-L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28359-L28360)

```diff
-               let aO = OO.hasSpecificMask(KO.e.POINTERDOUBLETAP) || DO.hasSpecificMask(KO.e.POINTERDOUBLETAP);
-               !aO && UO.HasSpecificTrigger(6) && (HO = this._initActionManager(HO, SO), HO && (aO = HO.hasSpecificTrigger(6))), aO && (IO === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < BO.DoubleClickDelay && !this._doubleClickOccured ? (SO.has … [truncated]
+               let wU = UU.hasSpecificMask(RU.c.POINTERDOUBLETAP) || jU.hasSpecificMask(RU.c.POINTERDOUBLETAP);
+               !wU && LU.HasSpecificTrigger(6) && (OU = this._initActionManager(OU, FU), OU && (wU = OU.hasSpecificTrigger(6))), wU && (pU === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < CU.DoubleClickDelay && !this._doubleClickOccured ? (FU.has … [truncated]
```

#### 2115. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28371` → after: `L28371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28371) · [Before (L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28371)

```diff
-             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > BO.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > BO.DragMovementThreshold), HO.isPointerLo … [truncated]
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > CU.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > CU.DragMovementThreshold), OU.isPointerLo … [truncated]
```

#### 2116. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28373` → after: `L28373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28373) · [Before (L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28373)

```diff
-           if (SO.skipPointerMovePicking) return void this._processPointerMove(new zO.d, OO);
+           if (FU.skipPointerMovePicking) return void this._processPointerMove(new lU.c, UU);
```

#### 2117. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28387-L28388` → after: `L28387-L28388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28387-L28388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28387-L28388) · [Before (L28387-L28388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28387-L28388)

```diff
-                     MO = KO.e.POINTERTAP,
-                     HO = new KO.m(MO, DO, this._currentPickResult);
+                     eU = RU.c.POINTERTAP,
+                     OU = new RU.h(eU, jU, this._currentPickResult);
```

#### 2118. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28390` → after: `L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28390) · [Before (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28390)

```diff
-                 } if (this._updatePointerPosition(OO), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = OO.button), SO.preventDefaultOnPointerDown && TO && (OO.preventDefault(), TO.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosi … [truncated]
+                 } if (this._updatePointerPosition(UU), -1 === this._swipeButtonPressed && (this._swipeButtonPressed = UU.button), FU.preventDefaultOnPointerDown && nU && (UU.preventDefault(), nU.focus()), this._startingPointerPosition.x = this._pointerX, this._startingPointerPosi … [truncated]
```

#### 2119. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28393` → after: `L28393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28393) · [Before (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28393)

```diff
-           this._pointerCaptures[OO.pointerId] = !0, SO.pointerDownPredicate || (SO.pointerDownPredicate = OO => OO.dW && OO.isVisible && OO.isReady() && OO.isEnabled() && (!SO.cameraToUseForPointers || 0 !== (SO.cameraToUseForPointers.layerMask & OO.layerMask))), this._pickedDown … [truncated]
+           this._pointerCaptures[UU.pointerId] = !0, FU.pointerDownPredicate || (FU.pointerDownPredicate = UU => UU.xG && UU.isVisible && UU.isReady() && UU.isEnabled() && (!FU.cameraToUseForPointers || 0 !== (FU.cameraToUseForPointers.layerMask & UU.layerMask))), this._pickedDown … [truncated]
```

#### 2120. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28397-L28398` → after: `L28397-L28398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28397-L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28397-L28398) · [Before (L28397-L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28397-L28398)

```diff
-               if (this._checkPrePointerObservable(null, OO, KO.e.POINTERUP)) return this._swipeButtonPressed === OO.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === OO.buttons && (this._pointerCaptures[OO.pointerId] = !1));
-               DO.hasSwiped || (DO.singleClick && SO.onPrePointerObservable.hasSpecificMask(KO.e.POINTERTAP) && this._checkPrePointerObservable(null, OO, KO.e.POINTERTAP) && (this._skipPointerTap = !0), DO.NQ && SO.onPrePointerObservable.hasSpecificMask(KO.e.POINTERDOUBLETAP) && t … [truncated]
+               if (this._checkPrePointerObservable(null, UU, RU.c.POINTERUP)) return this._swipeButtonPressed === UU.button && (this._isSwiping = !1, this._swipeButtonPressed = -1), void(0 === UU.buttons && (this._pointerCaptures[UU.pointerId] = !1));
+               jU.hasSwiped || (jU.singleClick && FU.onPrePointerObservable.hasSpecificMask(RU.c.POINTERTAP) && this._checkPrePointerObservable(null, UU, RU.c.POINTERTAP) && (this._skipPointerTap = !0), jU.iq && FU.onPrePointerObservable.hasSpecificMask(RU.c.POINTERDOUBLETAP) && t … [truncated]
```

#### 2121. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28400` → after: `L28400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28400) · [Before (L28400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28400)

```diff
-             this._pointerCaptures[OO.pointerId] ? (0 === OO.buttons && (this._pointerCaptures[OO.pointerId] = !1), (SO.cameraToUseForPointers || SO.activeCamera) && (SO.pointerUpPredicate || (SO.pointerUpPredicate = OO => OO.dW && OO.isVisible && OO.isReady() && OO.isEnabled() && … [truncated]
+             this._pointerCaptures[UU.pointerId] ? (0 === UU.buttons && (this._pointerCaptures[UU.pointerId] = !1), (FU.cameraToUseForPointers || FU.activeCamera) && (FU.pointerUpPredicate || (FU.pointerUpPredicate = UU => UU.xG && UU.isVisible && UU.isReady() && UU.isEnabled() && … [truncated]
```

#### 2122. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28403` → after: `L28403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28403) · [Before (L28403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28403)

```diff
-           const DO = YO.d.KEYDOWN;
+           const jU = ZU.b.KEYDOWN;
```

#### 2123. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28405` → after: `L28405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28405) · [Before (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28405)

```diff
-             const MO = new YO.g(DO, OO);
+             const eU = new ZU.f(jU, UU);
```

#### 2124. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28409` → after: `L28409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28409) · [Before (L28409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28409)

```diff
-             const MO = new YO.k(DO, OO);
+             const eU = new ZU.g(jU, UU);
```

#### 2125. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28414` → after: `L28414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28414) · [Before (L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28414)

```diff
-           const DO = YO.d.KEYUP;
+           const jU = ZU.b.KEYUP;
```

#### 2126. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28416` → after: `L28416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28416) · [Before (L28416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28416)

```diff
-             const MO = new YO.g(DO, OO);
+             const eU = new ZU.f(jU, UU);
```

#### 2127. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28420` → after: `L28420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28420) · [Before (L28420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28420)

```diff
-             const MO = new YO.k(DO, OO);
+             const eU = new ZU.g(jU, UU);
```

#### 2128. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28463-L28465` → after: `L28463-L28465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28463-L28465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28463-L28465) · [Before (L28463-L28465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28463-L28465)

```diff
-     var mO = MO(43141),
-       FO = MO(43256),
-       tO = MO(43427);
+     var mU = eU(43505),
+       kU = eU(43614),
+       sU = eU(43782);
```

#### 2129. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28473-L28475` → after: `L28473-L28475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28473-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28473-L28475) · [Before (L28473-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28473-L28475)

```diff
-     var vO = MO(43263),
-       VO = MO(43441),
-       bO = MO(43198);
+     var MU = eU(43622),
+       xU = eU(43788),
+       vU = eU(43560);
```

#### 2130. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28481-L28484` → after: `L28481-L28484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28481-L28484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28481-L28484) · [Before (L28481-L28484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28481-L28484)

```diff
-     var nO, OD, DD, MD, TD, SD, HD, ID, uD, kD, aD, QD, LD, gD, zD, ED, PD, xD, XD, pD, wD, CD, ZD, KD, UD, sD, AD, RD, jD, eD, yD, iD, YD, WD, fD, ND, lD, dD, qD, hD, rD, cD, JD, BD, mD, FD, tD, oD, vD, VD, bD, GD, nD, OM = MO(43048),
-       DM = MO(43214);
-     const MM = new QO.q,
-       TM = new QO.q;
+     var dU, Uj, jj, ej, nj, Fj, Oj, pj, Kj, Tj, wj, qj, uj, Aj, lj, Jj, Wj, aj, zj, fj, tj, Hj, Dj, Rj, Lj, Sj, cj, Nj, Xj, oj, Ej, Bj, Zj, rj, Yj, Ij, Gj, hj, Vj, yj, ij, gj, Qj, Cj, mj, kj, sj, bj, Mj, xj, vj, Pj, dj, Ue = eU(43397),
+       je = eU(43576);
+     const ee = new qU.t,
+       ne = new qU.t;
```

#### 2131. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28491` → after: `L28491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28491) · [Before (L28491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28491)

```diff
-         throw (0, ZO.j)("StandardMaterial")
+         throw (0, DU.k)("StandardMaterial")
```

#### 2132. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28494` → after: `L28494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28494) · [Before (L28494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28494)

```diff
-         throw (0, ZO.j)("DefaultCollisionCoordinator")
+         throw (0, DU.k)("DefaultCollisionCoordinator")
```

#### 2133. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28560` → after: `L28560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28560) · [Before (L28560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28560)

```diff
-         this._onDisposeObserver && this.mG.remove(this._onDisposeObserver), this._onDisposeObserver = this.mG.add(OO)
+         this._onDisposeObserver && this.l_.remove(this._onDisposeObserver), this._onDisposeObserver = this.l_.add(UU)
```

#### 2134. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28656` → after: `L28656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28656) · [Before (L28656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28656)

```diff
-         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? QO.p.ZeroReadOnly
+         return this._forcedViewPosition ?? this.activeCamera?.globalPosition ?? qU.s.ZeroReadOnly
```

#### 2135. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28720` → after: `L28720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28720) · [Before (L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28720)

```diff
-         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), OO && (this._unObserveActiveCameras = (0, bO.f)(OO, (() => {
+         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), UU && (this._unObserveActiveCameras = (0, vU.e)(UU, (() => {
```

#### 2136. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28787` → after: `L28787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28787) · [Before (L28787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28787)

```diff
-         this._inputManager = new BO(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new FO.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new IO.b, … [truncated]
+         this._inputManager = new CU(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new kU.g(.2, .2, .3, 1), this.onClearColorChangedObservable = new pU.e, … [truncated]
```

#### 2137. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28793` → after: `L28793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28793) · [Before (L28793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28793)

```diff
-         }, this.onReadyTimeoutObservable = new IO.b, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         }, this.onReadyTimeoutObservable = new pU.e, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
```

#### 2138. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28803` → after: `L28803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28803) · [Before (L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28803)

```diff
-         this.defaultCameraLayerMask = MO.defaultCameraLayerMask, this.defaultRenderableLayerMask = MO.defaultRenderableLayerMask, OO = this._engine = OO || CO.b.LastCreatedEngine, MO.virtual ? OO._virtualScenes.push(this) : (CO.b._LastCreatedScene = this, OO.scenes.push(this)), ( … [truncated]
+         this.defaultCameraLayerMask = eU.defaultCameraLayerMask, this.defaultRenderableLayerMask = eU.defaultRenderableLayerMask, UU = this._engine = UU || HU.b.LastCreatedEngine, eU.virtual ? UU._virtualScenes.push(this) : (HU.b._LastCreatedScene = this, UU.scenes.push(this)), ( … [truncated]
```

#### 2139. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28812` → after: `L28812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28812) · [Before (L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28812)

```diff
-         return this._defaultSubMeshCandidates.data = OO.IU, this._defaultSubMeshCandidates.length = OO.IU.length, this._defaultSubMeshCandidates
+         return this._defaultSubMeshCandidates.data = UU.FX, this._defaultSubMeshCandidates.length = UU.FX.length, this._defaultSubMeshCandidates
```

#### 2140. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28915` → after: `L28915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28915) · [Before (L28915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28915)

```diff
-         const MO = this.Dp(),
+         const eU = this.ZH(),
```

#### 2141. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28921` → after: `L28921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28921) · [Before (L28921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28921)

```diff
-           if (!TO.IU || 0 === TO.IU.length) continue;
+           if (!nU.FX || 0 === nU.FX.length) continue;
```

#### 2142. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28934-L28935` → after: `L28934-L28935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28934-L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28934-L28935) · [Before (L28934-L28935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28934-L28935)

```diff
-               for (const OO of TO.IU) {
-                 const DO = OO.WMO();
+               for (const UU of nU.FX) {
+                 const jU = UU.meU();
```

#### 2143. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L28953` → after: `L28953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R28953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L28953) · [Before (L28953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L28953)

```diff
-         for (const HO of this.kU) HO.isReady() || (SO = !1);
+         for (const OU of this.cX) OU.isReady() || (FU = !1);
```

#### 2144. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29027-L29028` → after: `L29027-L29028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29027-L29028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29027-L29028) · [Before (L29027-L29028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29027-L29028)

```diff
-         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = HO.d.Now;
-         else if (this.onReadyTimeoutDuration > 0 && HO.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
+         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = OU.c.Now;
+         else if (this.onReadyTimeoutDuration > 0 && OU.c.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
```

#### 2145. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29038` → after: `L29038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29038) · [Before (L29038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29038)

```diff
-         this._animationTimeLast = HO.d.Now
+         this._animationTimeLast = OU.c.Now
```

#### 2146. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29053` → after: `L29053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29053) · [Before (L29053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29053)

```diff
-         this._multiviewSceneUboIsActive = !!(MO && TO && this._multiviewSceneUbo), this._viewUpdateFlag === OO.updateFlag && this._projectionUpdateFlag === DO.updateFlag || (this._viewUpdateFlag = OO.updateFlag, this._projectionUpdateFlag = DO.updateFlag, this._viewMatrix = OO, t … [truncated]
+         this._multiviewSceneUboIsActive = !!(eU && nU && this._multiviewSceneUbo), this._viewUpdateFlag === UU.updateFlag && this._projectionUpdateFlag === jU.updateFlag || (this._viewUpdateFlag = UU.updateFlag, this._projectionUpdateFlag = jU.updateFlag, this._viewMatrix = UU, t … [truncated]
```

#### 2147. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29059-L29060` → after: `L29059-L29060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29059-L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29059-L29060) · [Before (L29059-L29060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29059-L29060)

```diff
-         const MO = "boolean" === typeof DO ? DO : DO?.trackUBOsInFrame,
-           TO = new gO.c(this._engine, void 0, !1, OO ?? "TO", void 0, MO);
+         const eU = "boolean" === typeof jU ? jU : jU?.trackUBOsInFrame,
+           nU = new AU.c(this._engine, void 0, !1, UU ?? "OF", void 0, eU);
```

#### 2148. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29070` → after: `L29070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29070) · [Before (L29070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29070)

```diff
-         return this.floatingOriginMode ? this._eyePosition : QO.p.ZeroReadOnly
+         return this.floatingOriginMode ? this._eyePosition : qU.s.ZeroReadOnly
```

#### 2149. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29075` → after: `L29075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29075) · [Before (L29075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29075)

```diff
-       KMO(OO) {
+       YeU(UU) {
```

#### 2150. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29081` → after: `L29081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29081) · [Before (L29081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29081)

```diff
-           for (const OO of DO) this.KMO(OO)
+           for (const UU of jU) this.YeU(UU)
```

#### 2151. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29084` → after: `L29084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29084) · [Before (L29084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29084)

```diff
-       VMO(OO) {
+       TnU(UU) {
```

#### 2152. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29089` → after: `L29089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29089) · [Before (L29089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29089)

```diff
-           for (const OO of DO) this.VMO(OO)
+           for (const UU of jU) this.TnU(UU)
```

#### 2153. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29094` → after: `L29094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29094) · [Before (L29094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29094)

```diff
-         this._blockEntityCollection || OO.iG() === this && -1 !== OO._indexInSceneTransformNodesArray || (OO._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(OO), OO.parent || OO._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+         this._blockEntityCollection || UU.j_() === this && -1 !== UU._indexInSceneTransformNodesArray || (UU._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(UU), UU.parent || UU._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
```

#### 2154. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29131-L29132` → after: `L29131-L29132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29131-L29132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29131-L29132) · [Before (L29131-L29132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29131-L29132)

```diff
-         const DO = this.kU.indexOf(OO);
-         return -1 !== DO && (this.kU.splice(DO, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(OO), DO
+         const jU = this.cX.indexOf(UU);
+         return -1 !== jU && (this.cX.splice(jU, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(UU), jU
```

#### 2155. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29192` → after: `L29192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29192) · [Before (L29192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29192)

```diff
-         this.requireLightSorting && this.lights.sort(VO.e.CompareLightsPriority)
+         this.requireLightSorting && this.lights.sort(xU.b.CompareLightsPriority)
```

#### 2156. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29205` → after: `L29205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29205) · [Before (L29205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29205)

```diff
-         this._blockEntityCollection || (this.kU.push(OO), SO.e.SetImmediate((() => {
+         this._blockEntityCollection || (this.cX.push(UU), FU.e.SetImmediate((() => {
```

#### 2157. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29223` → after: `L29223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29223) · [Before (L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29223)

```diff
-         this._blockEntityCollection || OO.iG() === this && -1 !== OO._indexInSceneMaterialArray || (OO._indexInSceneMaterialArray = this.materials.length, this.materials.push(OO), SO.e.SetImmediate((() => {
+         this._blockEntityCollection || UU.j_() === this && -1 !== UU._indexInSceneMaterialArray || (UU._indexInSceneMaterialArray = this.materials.length, this.materials.push(UU), FU.e.SetImmediate((() => {
```

#### 2158. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29370-L29371` → after: `L29370-L29371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29370-L29371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29370-L29371) · [Before (L29370-L29371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29370-L29371)

```diff
-         for (let DO = 0; DO < this.kU.length; DO++)
-           if (this.kU[DO].id === OO) return this.kU[DO];
+         for (let jU = 0; jU < this.cX.length; jU++)
+           if (this.cX[jU].id === UU) return this.cX[jU];
```

#### 2159. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29578` → after: `L29578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29578) · [Before (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29578)

```diff
-           const MO = OO.WMO();
+           const eU = UU.meU();
```

#### 2160. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29621` → after: `L29621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29621) · [Before (L29621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29621)

```diff
-           return this._freezeActiveMeshesCancel = (0, SO.h)((() => {
+           return this._freezeActiveMeshesCancel = (0, FU.g)((() => {
```

#### 2161. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29633` → after: `L29633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29633) · [Before (L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29633)

```diff
-               MO ? MO(DO) : (OM.e.Error(DO), OO && OM.e.Error(OO))
+               eU ? eU(jU) : (Ue.d.Error(jU), UU && Ue.d.Error(UU))
```

#### 2162. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29636` → after: `L29636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29636) · [Before (L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29636)

```diff
-               MO ? MO(DO) : (OM.e.Error(DO), OO && (OM.e.Error(OO), OO.stack && OM.e.Error(OO.stack)))
+               eU ? eU(jU) : (Ue.d.Error(jU), UU && (Ue.d.Error(UU), UU.stack && Ue.d.Error(UU.stack)))
```

#### 2163. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29685` → after: `L29685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29685) · [Before (L29685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29685)

```diff
-           MO = mO.e.Enabled,
+           eU = mU.d.Enabled,
```

#### 2164. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29689` → after: `L29689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29689) · [Before (L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29689)

```diff
-             HO = !TO && !DO.xMO && !DO._internalMeshDataInfo?._LODLevels.length;
+             OU = !nU && !jU.XeU && !jU._internalMeshDataInfo?._LODLevels.length;
```

#### 2165. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29691` → after: `L29691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29691) · [Before (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29691)

```diff
-           if ((HO || (IO = DO._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), IO ? IO[1] = -1 : (IO = [DO, -1], DO._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, IO))), !DO.isBlocked) && (MO && this._totalVertices.addCount(DO.getTotalVertices() … [truncated]
+           if ((OU || (pU = jU._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), pU ? pU[1] = -1 : (pU = [jU, -1], jU._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, pU))), !jU.isBlocked) && (eU && this._totalVertices.addCount(jU.getTotalVertices() … [truncated]
```

#### 2166. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29694` → after: `L29694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29694) · [Before (L29694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29694)

```diff
-             if (uO !== DO && 0 !== uO.billboardMode && uO.computeWorldMatrix(), DO._preActivate(), DO.isVisible && DO.visibility > 0 && 0 !== (DO.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || DO.FW || DO.isInFrustum(this._frustumPlanes))) {
+             if (KU !== jU && 0 !== KU.billboardMode && KU.computeWorldMatrix(), jU._preActivate(), jU.isVisible && jU.visibility > 0 && 0 !== (jU.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || jU.vG || jU.isInFrustum(this._frustumPlanes))) {
```

#### 2167. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29699` → after: `L29699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29699) · [Before (L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29699)

```diff
-               DO._activate(this._renderId, !1) && (DO.xMO ? DO._internalAbstractMeshDataInfo._actAsRegularMesh && (uO = DO) : uO._internalAbstractMeshDataInfo._onlyForInstances = !1, uO._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(DO, uO)), DO._postActivate()
+               jU._activate(this._renderId, !1) && (jU.XeU ? jU._internalAbstractMeshDataInfo._actAsRegularMesh && (KU = jU) : KU._internalAbstractMeshDataInfo._onlyForInstances = !1, KU._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(jU, KU)), jU._postActivate()
```

#### 2168. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29705-L29706` → after: `L29705-L29706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29705-L29706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29705-L29706) · [Before (L29705-L29706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29705-L29706)

```diff
-           for (let OO = 0; OO < this.kU.length; OO++) {
-             const DO = this.kU[OO];
+           for (let UU = 0; UU < this.cX.length; UU++) {
+             const jU = this.cX[UU];
```

#### 2169. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29719-L29720` → after: `L29719-L29720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29719-L29720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29719-L29720) · [Before (L29719-L29720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29719-L29720)

```diff
-         let MO = OO.pMO || OO.xMO || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || DO.FW;
-         if (DO && DO.IU && DO.IU.length > 0) {
+         let eU = UU.EeU || UU.XeU || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || jU.vG;
+         if (jU && jU.FX && jU.FX.length > 0) {
```

#### 2170. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29832` → after: `L29832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29832) · [Before (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29832)

```diff
-                   SO = TO.ZTO(DO, OO.usePreciseIntersection),
+                   FU = nU.ZnU(jU, UU.usePreciseIntersection),
```

#### 2171. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29852` → after: `L29852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29852) · [Before (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29852)

```diff
-           for (HO = Math.min(HO, SO); OO > 0 && TO < HO;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = DO * MO, this._animate(DO), this.onAfterAnimationsObservable.notifyObservers(this), this.SSO && this._advancePhysicsEngineStep(DO), this.onAfterStep … [truncated]
+           for (OU = Math.min(OU, FU); UU > 0 && nU < OU;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = jU * eU, this._animate(jU), this.onAfterAnimationsObservable.notifyObservers(this), this.wFU && this._advancePhysicsEngineStep(jU), this.onAfterStep … [truncated]
```

#### 2172. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29856` → after: `L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29856) · [Before (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29856)

```diff
-           this._animationRatio = .06 * OO, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.SSO && this._advancePhysicsEngineStep(OO)
+           this._animationRatio = .06 * UU, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.wFU && this._advancePhysicsEngineStep(UU)
```

#### 2173. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29921` → after: `L29921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29921) · [Before (L29921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29921)

```diff
-               MO._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, MO.isBlocked || (this._totalVertices.addCount(MO.getTotalVertices(), !1), MO.isReady() && MO.isEnabled() && !MO.yL.hasAZeroComponent && (MO.computeWorldMatrix(OO), MO.actionManager && MO.actionManager.hasSpe … [truncated]
+               eU._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, eU.isBlocked || (this._totalVertices.addCount(eU.getTotalVertices(), !1), eU.isReady() && eU.isEnabled() && !eU.Iu.hasAZeroComponent && (eU.computeWorldMatrix(UU), eU.actionManager && eU.actionManager.hasSpe … [truncated]
```

#### 2174. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29924-L29925` → after: `L29924-L29925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29924-L29925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29924-L29925) · [Before (L29924-L29925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29924-L29925)

```diff
-               for (let OO = 0; OO < this.kU.length; OO++) {
-                 const DO = this.kU[OO];
+               for (let UU = 0; UU < this.cX.length; UU++) {
+                 const jU = this.cX[UU];
```

#### 2175. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29946` → after: `L29946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29946) · [Before (L29946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29946)

```diff
-         if (this.mF) return;
+         if (this.Qv) return;
```

#### 2176. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L29955` → after: `L29955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R29955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L29955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L29955) · [Before (L29955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L29955)

```diff
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), xO.b.iG = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), aU.e.j_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
```

#### 2177. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30017-L30018` → after: `L30017-L30018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30017-L30018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30017-L30018) · [Before (L30017-L30018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30017-L30018)

```diff
-         if (this.mF) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+         if (this.Qv) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
```

#### 2178. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30027` → after: `L30027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30027) · [Before (L30027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30027)

```diff
-           this.mG.notifyObservers(this)
+           this.l_.notifyObservers(this)
```

#### 2179. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30029` → after: `L30029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30029) · [Before (L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30029)

```diff
-           OM.e.Error("An error occurred while calling onDisposeObservable!", SO)
+           Ue.d.Error("An error occurred while calling onDisposeObservable!", FU)
```

#### 2180. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30037` → after: `L30037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30037) · [Before (L30037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30037)

```diff
-         this._disposeList(MO), this._disposeList(this.kU), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         this._disposeList(eU), this._disposeList(this.cX), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
```

#### 2181. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30039` → after: `L30039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30039) · [Before (L30039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30039)

```diff
-         if (TO > -1 && this._engine.scenes.splice(TO, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, xO.i)(), CO.b._LastCreatedScene === this) {
+         if (nU > -1 && this._engine.scenes.splice(nU, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, aU.j)(), HU.b._LastCreatedScene === this) {
```

#### 2182. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30051` → after: `L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30051) · [Before (L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30051)

```diff
-         TO = this._engine._virtualScenes.indexOf(this), TO > -1 && this._engine._virtualScenes.splice(TO, 1), this._engine.wipeCaches(!0), this.mG.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+         nU = this._engine._virtualScenes.indexOf(this), nU > -1 && this._engine._virtualScenes.splice(nU, 1), this._engine.wipeCaches(!0), this.l_.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
```

#### 2183. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30074-L30075` → after: `L30074-L30075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30074-L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30074-L30075) · [Before (L30074-L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30074-L30075)

```diff
-         const DO = new QO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           MO = new QO.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         const jU = new qU.s(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           eU = new qU.s(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
```

#### 2184. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30079-L30080` → after: `L30079-L30080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30079-L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30079-L30080) · [Before (L30079-L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30079-L30080)

```diff
-           if (SO.computeWorldMatrix(!0), !SO.IU || 0 === SO.IU.length || SO.infiniteDistance) continue;
-           const OO = SO.YG(),
+           if (FU.computeWorldMatrix(!0), !FU.FX || 0 === FU.FX.length || FU.infiniteDistance) continue;
+           const UU = FU.e_(),
```

#### 2185. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30083` → after: `L30083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30083) · [Before (L30083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30083)

```diff
-           QO.p.CheckExtends(TO, DO, MO), QO.p.CheckExtends(HO, DO, MO)
+           qU.s.CheckExtends(nU, jU, eU), qU.s.CheckExtends(OU, jU, eU)
```

#### 2186. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30086-L30087` → after: `L30086-L30087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30086-L30087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30086-L30087) · [Before (L30086-L30087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30086-L30087)

```diff
-           min: QO.p.Zero(),
-           max: QO.p.Zero()
+           min: qU.s.Zero(),
+           max: qU.s.Zero()
```

#### 2187. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30094` → after: `L30094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30094) · [Before (L30094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30094)

```diff
-         throw (0, ZO.j)("Ray")
+         throw (0, DU.k)("Ray")
```

#### 2188. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30097` → after: `L30097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30097) · [Before (L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30097)

```diff
-         throw (0, ZO.j)("Ray")
+         throw (0, DU.k)("Ray")
```

#### 2189. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30100` → after: `L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30100) · [Before (L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30100)

```diff
-         throw (0, ZO.j)("Ray")
+         throw (0, DU.k)("Ray")
```

#### 2190. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30103` → after: `L30103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30103) · [Before (L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30103)

```diff
-         throw (0, ZO.j)("Ray")
+         throw (0, DU.k)("Ray")
```

#### 2191. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30106-L30107` → after: `L30106-L30107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30106-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30106-L30107) · [Before (L30106-L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30106-L30107)

```diff
-         const IO = (0, ZO.j)("Ray", !0);
-         return IO && OM.e.Warn(IO), new zO.d
+         const pU = (0, DU.k)("Ray", !0);
+         return pU && Ue.d.Warn(pU), new lU.c
```

#### 2192. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30110-L30111` → after: `L30110-L30111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30110-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30110-L30111) · [Before (L30110-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30110-L30111)

```diff
-         const HO = (0, ZO.j)("Ray", !0);
-         return HO && OM.e.Warn(HO), new zO.d
+         const OU = (0, DU.k)("Ray", !0);
+         return OU && Ue.d.Warn(OU), new lU.c
```

#### 2193. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30114` → after: `L30114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30114) · [Before (L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30114)

```diff
-         throw (0, ZO.j)("Ray")
+         throw (0, DU.k)("Ray")
```

#### 2194. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30117` → after: `L30117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30117) · [Before (L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30117)

```diff
-         throw (0, ZO.j)("Ray")
+         throw (0, DU.k)("Ray")
```

#### 2195. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30120` → after: `L30120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30120) · [Before (L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30120)

```diff
-         throw (0, ZO.j)("Ray")
+         throw (0, DU.k)("Ray")
```

#### 2196. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30133` → after: `L30133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30133) · [Before (L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30133)

```diff
-         for (const OO of this.kU) OO.rebuild();
+         for (const UU of this.cX) UU.rebuild();
```

#### 2197. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30146` → after: `L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30146) · [Before (L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30146)

```diff
-           aO.c && aO.c.MatchesQuery(HO, DO) && (!MO || MO(HO)) && TO.push(HO)
+           wU.b && wU.b.MatchesQuery(OU, jU) && (!eU || eU(OU)) && nU.push(OU)
```

#### 2198. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30190` → after: `L30190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30190) · [Before (L30190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30190)

```diff
-           for (const MO of this.materials) DO && !DO(MO) || MO.iTO(OO)
+           for (const eU of this.materials) jU && !jU(eU) || eU.ynU(UU)
```

#### 2199. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30193` → after: `L30193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30193) · [Before (L30193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30193)

```diff
-         const uO = (0, vO.m)(OO, DO, MO, TO ? this.offlineProvider : void 0, SO, HO, IO);
+         const KU = (0, MU.l)(UU, jU, eU, nU ? this.offlineProvider : void 0, FU, OU, pU);
```

#### 2200. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30209` → after: `L30209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30209) · [Before (L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30209)

```diff
-         const TO = `${OO}|${DO?"binary":"string"}`;
+         const nU = `${UU}|${jU?"binary":"string"}`;
```

#### 2201. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30224` → after: `L30224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30224) · [Before (L30224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30224)

```diff
-         const uO = (0, vO.y)(OO, DO, MO, TO ? this.offlineProvider : void 0, SO, HO, IO);
+         const KU = (0, MU.u)(UU, jU, eU, nU ? this.offlineProvider : void 0, FU, OU, pU);
```

#### 2202. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30254` → after: `L30254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30254) · [Before (L30254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30254)

```diff
-         throw (0, ZO.j)("performanceViewerSceneExtension")
+         throw (0, DU.k)("performanceViewerSceneExtension")
```

#### 2203. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30325` → after: `L30325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30325) · [Before (L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30325)

```diff
-     }(nO = HM.prototype).sortActiveAnimatables ?? (nO.sortActiveAnimatables = (0, ZO.h)("Scene", "sortActiveAnimatables")), (OD = HM.prototype).beginWeightedAnimation ?? (OD.beginWeightedAnimation = (0, ZO.h)("Scene", "beginWeightedAnimation")), (DD = HM.prototype).beginAnimation … [truncated]
+     }(dU = Oe.prototype).sortActiveAnimatables ?? (dU.sortActiveAnimatables = (0, DU.j)("Scene", "sortActiveAnimatables")), (Uj = Oe.prototype).beginWeightedAnimation ?? (Uj.beginWeightedAnimation = (0, DU.j)("Scene", "beginWeightedAnimation")), (jj = Oe.prototype).beginAnimation … [truncated]
```

#### 2204. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30327` → after: `L30327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30327) · [Before (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30327)

```diff
-   43398: (OO, DO, MO) => {
+   43760: (UU, jU, eU) => {
```

#### 2205. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30329-L30330` → after: `L30329-L30330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30329-L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30329-L30330) · [Before (L30329-L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30329-L30330)

```diff
-       d: () => TO,
-       h: () => SO
+       b: () => nU,
+       f: () => FU
```

#### 2206. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30333` → after: `L30333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30333) · [Before (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30333)

```diff
-     TO.NAME_EFFECTLAYER = "EffectLayer", TO.NAME_LAYER = "Layer", TO.NAME_LENSFLARESYSTEM = "LensFlareSystem", TO.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", TO.NAME_PARTICLESYSTEM = "ParticleSystem", TO.NAME_GAMEPAD = "Gamepad", TO.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     nU.NAME_EFFECTLAYER = "EffectLayer", nU.NAME_LAYER = "Layer", nU.NAME_LENSFLARESYSTEM = "LensFlareSystem", nU.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", nU.NAME_PARTICLESYSTEM = "ParticleSystem", nU.NAME_GAMEPAD = "Gamepad", nU.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
```

#### 2207. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30357` → after: `L30357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30357) · [Before (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30357)

```diff
-   43223: (OO, DO, MO) => {
+   43581: (UU, jU, eU) => {
```

#### 2208. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30360-L30362` → after: `L30360-L30362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30360-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30360-L30362) · [Before (L30360-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30360-L30362)

```diff
-       h: () => IO,
-       j: () => TO,
-       m: () => SO
+       e: () => pU,
+       i: () => nU,
+       l: () => FU
```

#### 2209. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30370` → after: `L30370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30370) · [Before (L30370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30370)

```diff
-       for (var uO, kO = TO.kind, aO = "getter" === kO ? "get" : "setter" === kO ? "set" : "value", QO = !DO && OO ? TO.static ? OO : OO.prototype : null, LO = DO || (QO ? Object.getOwnPropertyDescriptor(QO, TO.name) : {}), gO = !1, zO = MO.length - 1; zO >= 0; zO--) {
+       for (var KU, TU = nU.kind, wU = "getter" === TU ? "get" : "setter" === TU ? "set" : "value", qU = !jU && UU ? nU.static ? UU : UU.prototype : null, uU = jU || (qU ? Object.getOwnPropertyDescriptor(qU, nU.name) : {}), AU = !1, lU = eU.length - 1; lU >= 0; lU--) {
```

#### 2210. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30393` → after: `L30393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30393) · [Before (L30393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30393)

```diff
-       return TO ? MO : void 0
+       return nU ? eU : void 0
```

#### 2211. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30400-L30401` → after: `L30400-L30401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30400-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30400-L30401) · [Before (L30400-L30401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30400-L30401)

```diff
-       if ("function" === typeof DO ? OO !== DO || !TO : !DO.has(OO)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === MO ? TO : "a" === MO ? TO.call(OO) : TO ? TO.value : DO.get(OO)
+       if ("function" === typeof jU ? UU !== jU || !nU : !jU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === eU ? nU : "a" === eU ? nU.call(UU) : nU ? nU.value : jU.get(UU)
```

#### 2212. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L30407-L30408` → after: `L30407-L30408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R30407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L30407-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/341.js#L30407-L30408) · [Before (L30407-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/341.js#L30407-L30408)

```diff
-       if ("function" === typeof DO ? OO !== DO || !SO : !DO.has(OO)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === TO ? SO.call(OO, MO) : SO ? SO.value = MO : DO.set(OO, MO), MO
+       if ("function" === typeof jU ? UU !== jU || !FU : !jU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === nU ? FU.call(UU, eU) : FU ? FU.value = eU : jU.set(UU, eU), eU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (108 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L4)

```diff
-   43449: (OO, DO, MO) => {
+   43796: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L6)

```diff
-       c: () => RO
+       d: () => NU
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L14` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L8-L14) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L8-L14)

```diff
-     var TO = MO(43223),
-       SO = MO(43227),
-       HO = MO(43183),
-       IO = MO(43452),
-       uO = MO(43493),
-       kO = MO(43409),
-       aO = MO(43320);
+     var nU = eU(43581),
+       FU = eU(43589),
+       OU = eU(43547),
+       pU = eU(43799),
+       KU = eU(43836),
+       TU = eU(43769),
+       wU = eU(43673);
```

#### 4. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L41)

```diff
-           this.keysUp = (0, TO.m)(this, XO, [38]), this.keysUpward = ((0, TO.m)(this, pO), (0, TO.m)(this, wO, [33])), this.keysDown = ((0, TO.m)(this, CO), (0, TO.m)(this, ZO, [40])), this.keysDownward = ((0, TO.m)(this, KO), (0, TO.m)(this, UO, [34])), this.keysLeft = ((0, TO.m … [truncated]
+           this.keysUp = (0, nU.l)(this, zU, [38]), this.keysUpward = ((0, nU.l)(this, fU), (0, nU.l)(this, tU, [33])), this.keysDown = ((0, nU.l)(this, HU), (0, nU.l)(this, DU, [40])), this.keysDownward = ((0, nU.l)(this, RU), (0, nU.l)(this, LU, [34])), this.keysLeft = ((0, nU.l … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L44)

```diff
-           OO = aO.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.iG(), this._engine = this._scene.Dp(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+           UU = wU.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.j_(), this._engine = this._scene.ZH(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
```

#### 6. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L49)

```diff
-               if (DO.type === kO.d.KEYDOWN) {
+               if (jU.type === TU.b.KEYDOWN) {
```

#### 7. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L69)

```diff
-               IO = OO._localDirection.EMO(0, 0, 0);
+               pU = UU._localDirection.ceU(0, 0, 0);
```

#### 8. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L75)

```diff
-               IO.normalize().scaleInPlace(DO), OO.iG().useRightHandedSystem && (IO.z *= -1), OO.getViewMatrix().invertToRef(OO._cameraTransformMatrix), HO.p.TransformNormalToRef(IO, OO._cameraTransformMatrix, OO._transformedDirection), OO.cameraDirection.addInPlace(OO._transforme … [truncated]
+               pU.normalize().scaleInPlace(jU), UU.j_().useRightHandedSystem && (pU.z *= -1), UU.getViewMatrix().invertToRef(UU._cameraTransformMatrix), OU.s.TransformNormalToRef(pU, UU._cameraTransformMatrix, UU._transformedDirection), UU.cameraDirection.addInPlace(UU._transforme … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L94)

```diff
-         DO = [(0, SO.J)()], MO = [(0, SO.J)()], IO = [(0, SO.J)()], uO = [(0, SO.J)()], QO = [(0, SO.J)()], LO = [(0, SO.J)()], gO = [(0, SO.J)()], zO = [(0, SO.J)()], EO = [(0, SO.J)()], PO = [(0, SO.J)()], xO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
+         jU = [(0, FU.L)()], eU = [(0, FU.L)()], pU = [(0, FU.L)()], KU = [(0, FU.L)()], qU = [(0, FU.L)()], uU = [(0, FU.L)()], AU = [(0, FU.L)()], lU = [(0, FU.L)()], JU = [(0, FU.L)()], WU = [(0, FU.L)()], aU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
```

#### 10. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L107)

```diff
-         }, XO, pO), (0, TO.j)(null, null, MO, {
+         }, zU, fU), (0, nU.i)(null, null, eU, {
```

#### 11. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L120)

```diff
-         }, wO, CO), (0, TO.j)(null, null, IO, {
+         }, tU, HU), (0, nU.i)(null, null, pU, {
```

#### 12. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L133)

```diff
-         }, ZO, KO), (0, TO.j)(null, null, uO, {
+         }, DU, RU), (0, nU.i)(null, null, KU, {
```

#### 13. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L146)

```diff
-         }, UO, sO), (0, TO.j)(null, null, QO, {
+         }, LU, SU), (0, nU.i)(null, null, qU, {
```

#### 14. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L159)

```diff
-         }, AO, RO), (0, TO.j)(null, null, LO, {
+         }, cU, NU), (0, nU.i)(null, null, uU, {
```

#### 15. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L172)

```diff
-         }, jO, eO), (0, TO.j)(null, null, gO, {
+         }, XU, oU), (0, nU.i)(null, null, AU, {
```

#### 16. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L185)

```diff
-         }, yO, iO), (0, TO.j)(null, null, zO, {
+         }, EU, BU), (0, nU.i)(null, null, lU, {
```

#### 17. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L198)

```diff
-         }, YO, WO), (0, TO.j)(null, null, EO, {
+         }, ZU, rU), (0, nU.i)(null, null, JU, {
```

#### 18. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L211)

```diff
-         }, fO, NO), (0, TO.j)(null, null, PO, {
+         }, YU, IU), (0, nU.i)(null, null, WU, {
```

#### 19. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L224)

```diff
-         }, lO, dO), (0, TO.j)(null, null, xO, {
+         }, GU, hU), (0, nU.i)(null, null, aU, {
```

#### 20. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L246-L247` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L246-L247) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L246-L247)

```diff
-     var LO = MO(43027),
-       gO = MO(43405);
+     var uU = eU(43381),
+       AU = eU(43766);
```

#### 21. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L259-L260) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L259-L260)

```diff
-           const TO = MO.mq ?? MO.sensitivity ?? 1 / this.angularSensibility,
-             SO = MO.Fq ?? MO.sensitivity ?? 1 / this.angularSensibility;
+           const nU = eU.FQ ?? eU.sensitivity ?? 1 / this.angularSensibility,
+             FU = eU.nC ?? eU.sensitivity ?? 1 / this.angularSensibility;
```

#### 22. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L265)

```diff
-           this.touchEnabled = OO, this.buttons = (0, TO.m)(this, HO, [0, 1, 2]), this.angularSensibility = ((0, TO.m)(this, IO), (0, TO.m)(this, uO, 2e3)), this._pointerInput = (0, TO.m)(this, kO), this._previousPosition = null, this.onPointerMovedObservable = new LO.b, this._all … [truncated]
+           this.touchEnabled = UU, this.buttons = (0, nU.l)(this, OU, [0, 1, 2]), this.angularSensibility = ((0, nU.l)(this, pU), (0, nU.l)(this, KU, 2e3)), this._pointerInput = (0, nU.l)(this, TU), this._previousPosition = null, this.onPointerMovedObservable = new uU.e, this._all … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L269)

```diff
-           const DO = this.camera.Dp(),
+           const jU = this.camera.ZH(),
```

#### 24. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L275)

```diff
-             if (TO.type !== gO.e.POINTERMOVE && -1 === this.buttons.indexOf(SO.button)) return;
+             if (nU.type !== AU.c.POINTERMOVE && -1 === this.buttons.indexOf(FU.button)) return;
```

#### 25. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L277)

```diff
-             if (TO.type === gO.e.POINTERDOWN) {
+             if (nU.type === AU.c.POINTERDOWN) {
```

#### 26. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L286)

```diff
-             } else if (TO.type === gO.e.POINTERUP) {
+             } else if (nU.type === AU.c.POINTERUP) {
```

#### 27. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L292)

```diff
-             } else if (TO.type === gO.e.POINTERMOVE && (this._activePointerId === SO.pointerId || !HO))
+             } else if (nU.type === AU.c.POINTERMOVE && (this._activePointerId === FU.pointerId || !OU))
```

#### 28. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L310)

```diff
-           }, this._observer = this.camera.iG()._inputManager._addCameraPointerObserver(this._pointerInput, gO.e.POINTERDOWN | gO.e.POINTERUP | gO.e.POINTERMOVE), MO && (this._contextMenuBind = OO => this.onContextMenu(OO), MO.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
+           }, this._observer = this.camera.j_()._inputManager._addCameraPointerObserver(this._pointerInput, AU.c.POINTERDOWN | AU.c.POINTERUP | AU.c.POINTERMOVE), eU && (this._contextMenuBind = UU => this.onContextMenu(UU), eU.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L317-L318` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L317-L318) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L317-L318)

```diff
-             if (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
-               const OO = this.camera.Dp().getInputElement();
+             if (this.camera.j_()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const UU = this.camera.ZH().getInputElement();
```

#### 30. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L333)

```diff
-         DO = [(0, SO.J)()], MO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
+         jU = [(0, FU.L)()], eU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
```

#### 31. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L346)

```diff
-         }, HO, IO), (0, TO.j)(null, null, MO, {
+         }, OU, pU), (0, nU.i)(null, null, eU, {
```

#### 32. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L368)

```diff
-     var EO = MO(43414);
+     var JU = eU(43775);
```

#### 33. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L379)

```diff
-           this.wheelPrecisionX = (0, TO.m)(this, IO, 3), this.wheelPrecisionY = ((0, TO.m)(this, uO), (0, TO.m)(this, kO, 3)), this.wheelPrecisionZ = ((0, TO.m)(this, QO), (0, TO.m)(this, zO, 3)), this.onChangedObservable = ((0, TO.m)(this, PO), new LO.b), this._wheelDeltaX = 0,  … [truncated]
+           this.wheelPrecisionX = (0, nU.l)(this, pU, 3), this.wheelPrecisionY = ((0, nU.l)(this, KU), (0, nU.l)(this, TU, 3)), this.wheelPrecisionZ = ((0, nU.l)(this, qU), (0, nU.l)(this, lU, 3)), this.onChangedObservable = ((0, nU.l)(this, WU), new uU.e), this._wheelDeltaX = 0,  … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L383)

```diff
-             if (DO.type !== gO.e.POINTERWHEEL) return;
+             if (jU.type !== AU.c.POINTERWHEEL) return;
```

#### 35. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L385)

```diff
-               TO = MO.deltaMode === EO.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+               nU = eU.deltaMode === JU.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
```

#### 36. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L387)

```diff
-           }, this._observer = this.camera.iG()._inputManager._addCameraPointerObserver(this._wheel, gO.e.POINTERWHEEL)
+           }, this._observer = this.camera.j_()._inputManager._addCameraPointerObserver(this._wheel, AU.c.POINTERWHEEL)
```

#### 37. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L390)

```diff
-           this._observer && (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
+           this._observer && (this.camera.j_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
```

#### 38. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L407)

```diff
-         DO = [(0, SO.J)()], MO = [(0, SO.J)()], HO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
+         jU = [(0, FU.L)()], eU = [(0, FU.L)()], OU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
```

#### 39. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L420) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L420)

```diff
-         }, IO, uO), (0, TO.j)(null, null, MO, {
+         }, pU, KU), (0, nU.i)(null, null, eU, {
```

#### 40. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L433) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L433)

```diff
-         }, kO, QO), (0, TO.j)(null, null, HO, {
+         }, TU, qU), (0, nU.i)(null, null, OU, {
```

#### 41. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L464)

```diff
-           super(...arguments), this.camera = (0, TO.m)(this, EO), this._moveRelative = HO.p.Zero(), this._rotateRelative = HO.p.Zero(), this._moveScene = HO.p.Zero(), this._wheelXAction = xO.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = xO.MoveRelative, thi … [truncated]
+           super(...arguments), this.camera = (0, nU.l)(this, JU), this._moveRelative = OU.s.Zero(), this._rotateRelative = OU.s.Zero(), this._moveScene = OU.s.Zero(), this._wheelXAction = aU.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = aU.MoveRelative, thi … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L525-L526` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L525-L526) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L525-L526)

```diff
-           this._moveRelative.Qv(0), this._rotateRelative.Qv(0), this._moveScene.Qv(0), this._updateCamera(), this.camera.iG().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const OO = HO.d.Zero();
+           this._moveRelative.RP(0), this._rotateRelative.RP(0), this._moveScene.RP(0), this._updateCamera(), this.camera.j_().useRightHandedSystem && (this._moveRelative.z *= -1);
+           const UU = OU.e.Zero();
```

#### 43. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L528-L529` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L528-L529) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L528-L529)

```diff
-           const DO = HO.p.Zero();
-           HO.p.TransformNormalToRef(this._moveRelative, OO, DO), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(DO), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+           const jU = OU.s.Zero();
+           OU.s.TransformNormalToRef(this._moveRelative, UU, jU), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(jU), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L561)

```diff
-         DO = [(0, SO.J)()], MO = [(0, SO.J)()], IO = [(0, SO.J)()], uO = [(0, SO.J)()], kO = [(0, SO.J)()], aO = [(0, SO.J)()], QO = [(0, SO.J)()], LO = [(0, SO.J)()], gO = [(0, SO.J)()], (0, TO.j)(OO, null, DO, {
+         jU = [(0, FU.L)()], eU = [(0, FU.L)()], pU = [(0, FU.L)()], KU = [(0, FU.L)()], TU = [(0, FU.L)()], wU = [(0, FU.L)()], qU = [(0, FU.L)()], uU = [(0, FU.L)()], AU = [(0, FU.L)()], (0, nU.i)(UU, null, jU, {
```

#### 45. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L573` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L573) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L573)

```diff
-         }, null, EO), (0, TO.j)(OO, null, MO, {
+         }, null, JU), (0, nU.i)(UU, null, eU, {
```

#### 46. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L585)

```diff
-         }, null, EO), (0, TO.j)(OO, null, IO, {
+         }, null, JU), (0, nU.i)(UU, null, pU, {
```

#### 47. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L597) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L597)

```diff
-         }, null, EO), (0, TO.j)(OO, null, uO, {
+         }, null, JU), (0, nU.i)(UU, null, KU, {
```

#### 48. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L609)

```diff
-         }, null, EO), (0, TO.j)(OO, null, kO, {
+         }, null, JU), (0, nU.i)(UU, null, TU, {
```

#### 49. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L621)

```diff
-         }, null, EO), (0, TO.j)(OO, null, aO, {
+         }, null, JU), (0, nU.i)(UU, null, wU, {
```

#### 50. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L633)

```diff
-         }, null, EO), (0, TO.j)(OO, null, QO, {
+         }, null, JU), (0, nU.i)(UU, null, qU, {
```

#### 51. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L645)

```diff
-         }, null, EO), (0, TO.j)(OO, null, LO, {
+         }, null, JU), (0, nU.i)(UU, null, uU, {
```

#### 52. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L657)

```diff
-         }, null, EO), (0, TO.j)(OO, null, gO, {
+         }, null, JU), (0, nU.i)(UU, null, AU, {
```

#### 53. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L687)

```diff
-           this.allowMouse = OO, this.touchAngularSensibility = (0, TO.m)(this, IO, 2e5), this.touchMoveSensibility = ((0, TO.m)(this, uO), (0, TO.m)(this, kO, 250)), this.singleFingerRotate = ((0, TO.m)(this, QO), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
+           this.allowMouse = UU, this.touchAngularSensibility = (0, nU.l)(this, pU, 2e5), this.touchMoveSensibility = ((0, nU.l)(this, KU), (0, nU.l)(this, TU, 250)), this.singleFingerRotate = ((0, nU.l)(this, qU), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L698)

```diff
-                 if (MO.type === gO.e.POINTERDOWN) {
+                 if (eU.type === AU.c.POINTERDOWN) {
```

#### 55. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L704)

```diff
-                 } else if (MO.type === gO.e.POINTERUP) {
+                 } else if (eU.type === AU.c.POINTERUP) {
```

#### 56. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L710)

```diff
-               } else if (MO.type === gO.e.POINTERMOVE) {
+               } else if (eU.type === AU.c.POINTERMOVE) {
```

#### 57. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L715-L716` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L715-L716) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L715-L716)

```diff
-             }), this._observer = this.camera.iG()._inputManager._addCameraPointerObserver(this._pointerInput, gO.e.POINTERDOWN | gO.e.POINTERUP | gO.e.POINTERMOVE), this._onLostFocus) {
-             const OO = this.camera.Dp().getInputElement();
+             }), this._observer = this.camera.j_()._inputManager._addCameraPointerObserver(this._pointerInput, AU.c.POINTERDOWN | AU.c.POINTERUP | AU.c.POINTERMOVE), this._onLostFocus) {
+             const UU = this.camera.ZH().getInputElement();
```

#### 58. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L722-L723` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L722-L723) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L722-L723)

```diff
-             if (this._observer && (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const OO = this.camera.Dp().getInputElement();
+             if (this._observer && (this.camera.j_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const UU = this.camera.ZH().getInputElement();
```

#### 59. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L745-L746` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L745-L746) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L745-L746)

```diff
-               SO = HO.i.rK[0];
-             SO.EMO(0, 0, DO * this._offsetY * MO), HO.d.RotationYawPitchRollToRef(OO.rotation.y, OO.rotation.x, 0, OO._cameraRotationMatrix), HO.p.TransformCoordinatesToRef(SO, OO._cameraRotationMatrix, SO), OO.cameraDirection.addInPlace(SO)
+               FU = OU.n.mN[0];
+             FU.ceU(0, 0, jU * this._offsetY * eU), OU.e.RotationYawPitchRollToRef(UU.rotation.y, UU.rotation.x, 0, UU._cameraRotationMatrix), OU.s.TransformCoordinatesToRef(FU, UU._cameraRotationMatrix, FU), UU.cameraDirection.addInPlace(FU)
```

#### 60. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L757) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L757)

```diff
-         DO = [(0, SO.J)()], MO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
+         jU = [(0, FU.L)()], eU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
```

#### 61. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L770` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L770) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L770)

```diff
-         }, IO, uO), (0, TO.j)(null, null, MO, {
+         }, pU, KU), (0, nU.i)(null, null, eU, {
```

#### 62. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L792-L793` → after: `L792-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L792-L793) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L792-L793)

```diff
-     var wO, CO, ZO, KO = MO(43074);
-     class UO extends uO.e {
+     var tU, HU, DU, RU = eU(43429);
+     class LU extends KU.c {
```

#### 63. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L819-L821` → after: `L819-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L819-L821) · [Before (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L819-L821)

```diff
-     }(wO = UO.prototype).addDeviceOrientation ?? (wO.addDeviceOrientation = (0, KO.h)("FreeCameraInputsManager", "addDeviceOrientation")), (CO = UO.prototype).addVirtualJoystick ?? (CO.addVirtualJoystick = (0, KO.h)("FreeCameraInputsManager", "addVirtualJoystick")), (ZO = UO.prot … [truncated]
-     var sO = MO(43088),
-       AO = MO(43214);
+     }(tU = LU.prototype).addDeviceOrientation ?? (tU.addDeviceOrientation = (0, RU.j)("FreeCameraInputsManager", "addDeviceOrientation")), (HU = LU.prototype).addVirtualJoystick ?? (HU.addVirtualJoystick = (0, RU.j)("FreeCameraInputsManager", "addVirtualJoystick")), (DU = LU.prot … [truncated]
+     var SU = eU(43443),
+       cU = eU(43576);
```

#### 64. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L824)

```diff
-         let DO, MO, uO, kO, QO = IO.d,
+         let jU, eU, KU, TU, qU = pU.b,
```

#### 65. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L924)

```diff
-             super(OO, DO, MO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), SO = this, this.ellipsoid = (0, TO.m)(this, LO, new HO.p(.5, 1, .5)), this.ellipsoidOffset = ((0, TO.m)(this, gO), (0, TO.m)(this, zO, new HO.p(0, 0, 0))), this.checkCollisions = (( … [truncated]
+             super(UU, jU, eU, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), FU = this, this.ellipsoid = (0, nU.l)(this, uU, new OU.s(.5, 1, .5)), this.ellipsoidOffset = ((0, nU.l)(this, AU), (0, nU.l)(this, lU, new OU.s(0, 0, 0))), this.checkCollisions = (( … [truncated]
```

#### 66. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L926)

```diff
-               SO._newPosition.lF(DO), SO._newPosition.subtractToRef(SO._oldPosition, SO._diffPosition), SO._diffPosition.length() > sO.d.CollisionsEpsilon && (SO.position.addToRef(SO._diffPosition, SO._deferredPositionUpdate), SO._deferOnly ? SO._deferredUpdated = !0 : SO.positio … [truncated]
+               FU._newPosition.Ix(jU), FU._newPosition.subtractToRef(FU._oldPosition, FU._diffPosition), FU._diffPosition.length() > SU.b.CollisionsEpsilon && (FU.position.addToRef(FU._diffPosition, FU._deferredPositionUpdate), FU._deferOnly ? FU._deferredUpdated = !0 : FU.positio … [truncated]
```

#### 67. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L933)

```diff
-             this.inputs.detachElement(), this.cameraDirection = new HO.p(0, 0, 0), this.cameraRotation = new HO.m(0, 0)
+             this.inputs.detachElement(), this.cameraDirection = new OU.s(0, 0, 0), this.cameraRotation = new OU.p(0, 0)
```

#### 68. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L943-L944` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L943-L944) · [Before (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L943-L944)

```diff
-             DO = this.parent ? HO.p.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, DO.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
-             const MO = this.iG().collisionCoordinator;
+             jU = this.parent ? OU.s.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, jU.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
+             const eU = this.j_().collisionCoordinator;
```

#### 69. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L947) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L947)

```diff
-             this.applyGravity && (TO = OO.add(this.iG().gravity)), MO.getNewPosition(this._oldPosition, TO, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+             this.applyGravity && (nU = UU.add(this.j_().gravity)), eU.getNewPosition(this._oldPosition, nU, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
```

#### 70. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L950)

```diff
-             this._localDirection || (this._localDirection = HO.p.Zero(), this._transformedDirection = HO.p.Zero()), this.inputs.checkInputs(), super._checkInputs()
+             this._localDirection || (this._localDirection = OU.s.Zero(), this._transformedDirection = OU.s.Zero()), this.inputs.checkInputs(), super._checkInputs()
```

#### 71. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L962)

```diff
-             this.checkCollisions && this.iG().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
+             this.checkCollisions && this.j_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
```

#### 72. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L972)

```diff
-           DO = [(0, SO.I)()], MO = [(0, SO.I)()], uO = [(0, SO.J)()], kO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
+           jU = [(0, FU.I)()], eU = [(0, FU.I)()], KU = [(0, FU.L)()], TU = [(0, FU.L)()], (0, nU.i)(null, null, jU, {
```

#### 73. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L985)

```diff
-           }, LO, gO), (0, TO.j)(null, null, MO, {
+           }, uU, AU), (0, nU.i)(null, null, eU, {
```

#### 74. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L998)

```diff
-           }, zO, EO), (0, TO.j)(null, null, uO, {
+           }, lU, JU), (0, nU.i)(null, null, KU, {
```

#### 75. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1011)

```diff
-           }, PO, xO), (0, TO.j)(null, null, kO, {
+           }, WU, aU), (0, nU.i)(null, null, TU, {
```

#### 76. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1035` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1035) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1035)

```diff
-   43682: (OO, DO, MO) => {
+   44027: (UU, jU, eU) => {
```

#### 77. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1037-L1038` → after: `L1037-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1037-L1038) · [Before (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1037-L1038)

```diff
-       e: () => ZO,
-       h: () => sO
+       b: () => DU,
+       c: () => SU
```

#### 78. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1040-L1052` → after: `L1040-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1040-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1040-L1052) · [Before (L1040-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1040-L1052)

```diff
-     var TO = MO(43256),
-       SO = MO(43360),
-       HO = MO(43635),
-       IO = MO(43688),
-       uO = MO(43531),
-       kO = MO(43247),
-       aO = MO(43316),
-       QO = MO(43183),
-       LO = MO(43599),
-       gO = MO(43592),
-       zO = MO(43580),
-       EO = MO(43571),
-       PO = MO(43607);
+     var nU = eU(43614),
+       FU = eU(43723),
+       OU = eU(43974),
+       pU = eU(44031),
+       KU = eU(43867),
+       TU = eU(43602),
+       wU = eU(43666),
+       qU = eU(43547),
+       uU = eU(43932),
+       AU = eU(43923),
+       lU = eU(43910),
+       JU = eU(43907),
+       WU = eU(43944);
```

#### 79. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1060) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1060)

```diff
-         super(OO, DO, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
+         super(UU, jU, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1202-L1203` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1202-L1203) · [Before (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1202-L1203)

```diff
-         const HO = this.iG(),
-           IO = HO.Dp(),
+         const OU = this.j_(),
+           pU = OU.ZH(),
```

#### 81. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1213` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1213) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1213)

```diff
-           const OO = 0 === this._options.defines[SO].indexOf("#define") ? this._options.defines[SO] : `#define ${this._options.defines[SO]}`;
+           const UU = 0 === this._options.defines[FU].indexOf("#define") ? this._options.defines[FU] : `#define ${this._options.defines[FU]}`;
```

#### 82. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1217` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1217) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1217)

```diff
-         if (OO && OO.isVerticesDataPresent(SO.l.ColorKind) && (-1 === kO.indexOf(SO.l.ColorKind) && kO.push(SO.l.ColorKind), uO.push("#define VERTEXCOLOR")), DO && (uO.push("#define INSTANCES"), (0, EO.ob)(kO, this._materialHelperNeedsPreviousMatrices), OO?.hasThinInstances && (u … [truncated]
+         if (UU && UU.isVerticesDataPresent(FU.l.ColorKind) && (-1 === TU.indexOf(FU.l.ColorKind) && TU.push(FU.l.ColorKind), KU.push("#define VERTEXCOLOR")), jU && (KU.push("#define INSTANCES"), (0, JU.sb)(TU, this._materialHelperNeedsPreviousMatrices), UU?.hasThinInstances && (K … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1220` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1220) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1220)

```diff
-           uO.push("#define NUM_BONE_INFLUENCERS " + OO.numBoneInfluencers), QO = new LO.b, QO.addCPUSkinningFallback(0, OO), DO.isUsingTextureForMatrices ? (uO.push("#define BONETEXTURE"), -1 === XO.indexOf("boneTextureInfo") && XO.push("boneTextureInfo"), -1 === this._options.sa … [truncated]
+           KU.push("#define NUM_BONE_INFLUENCERS " + UU.numBoneInfluencers), qU = new uU.d, qU.addCPUSkinningFallback(0, UU), jU.isUsingTextureForMatrices ? (KU.push("#define BONETEXTURE"), -1 === zU.indexOf("boneTextureInfo") && zU.push("boneTextureInfo"), -1 === this._options.sa … [truncated]
```

#### 84. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1230` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1230) · [Before (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1230)

```diff
-           CO = (0, EO.O)(ZO, uO, kO, OO, !0, SO, TO, DO, MO, HO), ZO.isUsingTextureForTargets && (-1 === XO.indexOf("morphTargetTextureIndices") && XO.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
+           HU = (0, JU.N)(DU, KU, TU, UU, !0, FU, nU, jU, eU, OU), DU.isUsingTextureForTargets && (-1 === zU.indexOf("morphTargetTextureIndices") && zU.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
```

#### 85. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1240)

```diff
-         OO && this.needAlphaTestingForMesh(OO) && uO.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, zO.c)(XO), (0, zO.m)(this, HO, uO)), HO.fogEnabled && OO?.applyFog && HO.fogMode !== aO.f.FOGMODE_NONE && (uO.push("#define FOG"), -1 === XO.indexOf("view") & … [truncated]
+         UU && this.needAlphaTestingForMesh(UU) && KU.push("#define ALPHATEST"), !1 !== this._options.useClipPlane && ((0, lU.e)(zU), (0, lU.n)(this, OU, KU)), OU.fogEnabled && UU?.applyFog && OU.fogMode !== wU.f.FOGMODE_NONE && (KU.push("#define FOG"), -1 === zU.indexOf("view") & … [truncated]
```

#### 86. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1245) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1245)

```diff
-             XO.push(`vp_${DO}_info`)
+             zU.push(`vp_${jU}_info`)
```

#### 87. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1270` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1270) · [Before (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1270)

```diff
-         }, IO), TO ? MO.setEffect(jO, RO, this._materialContext) : UO && UO.setEffect(jO, RO), this._onEffectCreatedObservable && (xO.effect = jO, xO.subMesh = MO ?? OO?.IU[0] ?? null, this._onEffectCreatedObservable.notifyObservers(xO))), UO._wasPreviouslyUsingInstances = !!DO,  … [truncated]
+         }, pU), nU ? eU.setEffect(XU, NU, this._materialContext) : LU && LU.setEffect(XU, NU), this._onEffectCreatedObservable && (aU.effect = XU, aU.subMesh = eU ?? UU?.FX[0] ?? null, this._onEffectCreatedObservable.notifyObservers(aU))), LU._wasPreviouslyUsingInstances = !!jU,  … [truncated]
```

#### 88. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1276` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1276) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1276)

```diff
-         const SO = this.iG(); - 1 !== TO.indexOf("worldView") && (OO.multiplyToRef(SO.getViewMatrix(), this._cachedWorldViewMatrix), MO.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== TO.indexOf("worldViewProjection") && (OO.multiplyToRef(SO.getTransformMatrix(), thi … [truncated]
+         const FU = this.j_(); - 1 !== nU.indexOf("worldView") && (UU.multiplyToRef(FU.getViewMatrix(), this._cachedWorldViewMatrix), eU.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== nU.indexOf("worldViewProjection") && (UU.multiplyToRef(FU.getTransformMatrix(), thi … [truncated]
```

#### 89. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1285` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1285) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1285)

```diff
-         const IO = this.iG();
+         const pU = this.j_();
```

#### 90. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1289` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1289) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1289)

```diff
-         if (HO && uO && uO.length > 0 && IO.Dp().supportsUniformBuffers)
+         if (OU && KU && KU.length > 0 && pU.ZH().supportsUniformBuffers)
```

#### 91. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1296)

```diff
-                 (0, EO.y)(HO, IO.getSceneUniformBuffer()), IO.finalizeSceneUbo(), kO = !0
+                 (0, JU.s)(OU, pU.getSceneUniformBuffer()), pU.finalizeSceneUbo(), TU = !0
```

#### 92. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1302)

```diff
-           for (OO in kO || -1 === this._options.uniforms.indexOf("view") || HO.setMatrix("view", IO.getViewMatrix()), kO || -1 === this._options.uniforms.indexOf("projection") || HO.setMatrix("projection", IO.getProjectionMatrix()), kO || -1 === this._options.uniforms.indexOf("vi … [truncated]
+           for (UU in TU || -1 === this._options.uniforms.indexOf("view") || OU.setMatrix("view", pU.getViewMatrix()), TU || -1 === this._options.uniforms.indexOf("projection") || OU.setMatrix("projection", pU.getProjectionMatrix()), TU || -1 === this._options.uniforms.indexOf("vi … [truncated]
```

#### 93. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1332` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1332) · [Before (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1332)

```diff
-           const MO = IO.Dp(),
+           const eU = pU.ZH(),
```

#### 94. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1344` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1344) · [Before (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1344)

```diff
-           (0, EO.v)(DO, HO), DO.morphTargetManager && DO.morphTargetManager.isUsingTextureForTargets && DO.morphTargetManager._bind(HO);
+           (0, JU.p)(jU, OU), jU.morphTargetManager && jU.morphTargetManager.isUsingTextureForTargets && jU.morphTargetManager._bind(OU);
```

#### 95. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1377` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1377) · [Before (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1377)

```diff
-         const DO = kO.d.Clone((() => new XO(OO, this.iG(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         const jU = TU.b.Clone((() => new zU(UU, this.j_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
```

#### 96. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1431` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1431) · [Before (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1431)

```diff
-         const OO = kO.d.Serialize(this);
+         const UU = TU.b.Serialize(this);
```

#### 97. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1465-L1466` → after: `L1465-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1465-L1466) · [Before (L1465-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1465-L1466)

```diff
-         for (DO in OO.quaternions = {}, this._quaternions) OO.quaternions[DO] = this._quaternions[DO].QMO();
-         for (DO in OO.matrices = {}, this._matrices) OO.matrices[DO] = this._matrices[DO].QMO();
+         for (jU in UU.quaternions = {}, this._quaternions) UU.quaternions[jU] = this._quaternions[jU].DeU();
+         for (jU in UU.matrices = {}, this._matrices) UU.matrices[jU] = this._matrices[jU].DeU();
```

#### 98. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1478-L1479` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1478-L1479) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1478-L1479)

```diff
-     var pO, wO, CO = MO(43074);
-     class ZO extends HO.d {
+     var fU, tU, HU = eU(43429);
+     class DU extends OU.c {
```

#### 99. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1497` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1497) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1497)

```diff
-         if (this.useVertexAlpha ? kO.defines.push("#define VERTEXALPHA") : kO.needAlphaBlending = !1, this.useVertexColor ? (kO.defines.push("#define VERTEXCOLOR"), kO.attributes.push(SO.l.ColorKind)) : (kO.uniforms.push("color"), this._color4 = new TO.e), uO) this.material = uO;
+         if (this.useVertexAlpha ? TU.defines.push("#define VERTEXALPHA") : TU.needAlphaBlending = !1, this.useVertexColor ? (TU.defines.push("#define VERTEXCOLOR"), TU.attributes.push(FU.l.ColorKind)) : (TU.uniforms.push("color"), this._color4 = new nU.g), KU) this.material = KU;
```

#### 100. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1499-L1500` → after: `L1499-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1499-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1499-L1500) · [Before (L1499-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1499-L1500)

```diff
-           this.iG().Dp().isWebGPU && !ZO.ForceGLSL && (this._shaderLanguage = 1), kO.shaderLanguage = this._shaderLanguage, kO.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([MO.e(401).then((() => MO(56459))), MO.e(404).then((() => MO(56464)))]) : await Promise.all([MO.e(391).then((() => MO(56468))), MO.e(394).then((() => MO(56476)))])
+           this.j_().ZH().isWebGPU && !DU.ForceGLSL && (this._shaderLanguage = 1), TU.shaderLanguage = this._shaderLanguage, TU.extraInitializationsAsync = async () => {
+             1 === this._shaderLanguage ? await Promise.all([eU.e(401).then((() => eU(56665))), eU.e(404).then((() => eU(56672)))]) : await Promise.all([eU.e(391).then((() => eU(56681))), eU.e(394).then((() => eU(56690)))])
```

#### 101. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1502` → after: `L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1502) · [Before (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1502)

```diff
-           const OO = new XO("colorShader", this.iG(), "color", kO, !1);
+           const UU = new zU("colorShader", this.j_(), "color", TU, !1);
```

#### 102. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1540` → after: `L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1540) · [Before (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1540)

```diff
-         const TO = this.iG().Dp();
+         const nU = this.j_().ZH();
```

#### 103. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1552` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1552) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1552)

```diff
-           return MO.source = this, new ZO(OO, this.iG(), MO.parent, MO.source, MO.doNotCloneChildren)
+           return eU.source = this, new DU(UU, this.j_(), eU.parent, eU.source, eU.doNotCloneChildren)
```

#### 104. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1554)

```diff
-         return new ZO(OO, this.iG(), DO, this, MO)
+         return new DU(UU, this.j_(), jU, this, eU)
```

#### 105. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1558-L1560` → after: `L1558-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1558-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1558-L1560) · [Before (L1558-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1558-L1560)

```diff
-         if (this.JTO) {
-           DO.JTO = {};
-           for (const OO in this.JTO) DO.JTO[OO] = this.JTO[OO]
+         if (this.PnU) {
+           jU.PnU = {};
+           for (const UU in this.PnU) jU.PnU[UU] = this.PnU[UU]
```

#### 106. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1565` → after: `L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1565) · [Before (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1565)

```diff
-         super.serialize(OO), OO.color = this.color.QMO(), OO.alpha = this.alpha
+         super.serialize(UU), UU.color = this.color.DeU(), UU.alpha = this.alpha
```

#### 107. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1573` → after: `L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1573) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1573)

```diff
-     class KO extends IO.d {
+     class RU extends pU.b {
```

#### 108. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1584-L1585` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/342.js#L1584-L1585) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/342.js#L1584-L1585)

```diff
-       UO || (UO = !0, HO.d._LinesMeshParser = (OO, DO) => ZO.Parse(OO, DO))
-     }(pO = ZO.prototype).enableEdgesRendering ?? (pO.enableEdgesRendering = (0, CO.h)("LinesMesh", "enableEdgesRendering")), (wO = KO.prototype).enableEdgesRendering ?? (wO.enableEdgesRendering = (0, CO.h)("InstancedLinesMesh", "enableEdgesRendering"))
+       LU || (LU = !0, OU.c._LinesMeshParser = (UU, jU) => DU.Parse(UU, jU))
+     }(fU = DU.prototype).enableEdgesRendering ?? (fU.enableEdgesRendering = (0, HU.j)("LinesMesh", "enableEdgesRendering")), (tU = RU.prototype).enableEdgesRendering ?? (tU.enableEdgesRendering = (0, HU.j)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L4)

```diff
-   43707: (OO, DO, MO) => {
+   44051: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L8-L9)

```diff
-     var TO = MO(63),
-       SO = MO(1348),
+     var nU = eU(70),
+       FU = eU(1406),
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L33)

```diff
-       return `${DO}:${MO}`
+       return `${jU}:${eU}`
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L78-L79) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L78-L79)

```diff
-       const TO = null !== (DO = /^(?:Key|Digit)(.)$/.exec(OO)) && void 0 !== DO ? DO : /^Numpad(.+)$/.exec(OO);
-       return null !== TO ? OO.startsWith("Numpad") ? `Num ${TO[1]}` : TO[1] : OO
+       const nU = null !== (jU = /^(?:Key|Digit)(.)$/.exec(UU)) && void 0 !== jU ? jU : /^Numpad(.+)$/.exec(UU);
+       return null !== nU ? UU.startsWith("Numpad") ? `Num ${nU[1]}` : nU[1] : UU
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L83)

```diff
-     var xO = MO(1386);
+     var aU = eU(1435);
```

#### 6. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L91)

```diff
-       return MO > 0 ? `${MO}:${String(TO).padStart(2,"0")}:${SO}` : `${TO}:${SO}`
+       return eU > 0 ? `${eU}:${String(nU).padStart(2,"0")}:${FU}` : `${nU}:${FU}`
```

#### 7. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L150-L151` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L150-L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L150-L151)

```diff
-             const uO = (null !== (IO = DO.current) && void 0 !== IO ? IO : OO.getPositionMs()) / Math.max(1, OO.timeline.durationMs) * 100;
-             uO !== SO && (SO = uO, MO.current.style.setProperty("--brv-position", `${uO}%`))
+             const KU = (null !== (pU = jU.current) && void 0 !== pU ? pU : UU.getPositionMs()) / Math.max(1, UU.timeline.durationMs) * 100;
+             KU !== FU && (FU = KU, eU.current.style.setProperty("--brv-position", `${KU}%`))
```

#### 8. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L232)

```diff
-             }, DO.push(OO)), OO.endMs = TO.atMs, OO.counts.set(TO.code, (null !== (MO = OO.counts.get(TO.code)) && void 0 !== MO ? MO : 0) + 1)
+             }, jU.push(UU)), UU.endMs = nU.atMs, UU.counts.set(nU.code, (null !== (eU = UU.counts.get(nU.code)) && void 0 !== eU ? eU : 0) + 1)
```

#### 9. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L268)

```diff
-           return qO.px >= lO(OO.atMs) - XO && qO.px <= lO(null !== (DO = OO.endMs) && void 0 !== DO ? DO : OO.atMs) + XO
+           return VU.px >= GU(UU.atMs) - zU && VU.px <= GU(null !== (jU = UU.endMs) && void 0 !== jU ? jU : UU.atMs) + zU
```

#### 10. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L302)

```diff
-                 left: `${DO}%`,
+                 left: `${jU}%`,
```

#### 11. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L311)

```diff
-                 left: `${DO}%`,
+                 left: `${jU}%`,
```

#### 12. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L333)

```diff
-               className: `brv-marker brv-marker-${OO.kind}${SO?" brv-marker-range":""}`,
+               className: `brv-marker brv-marker-${UU.kind}${FU?" brv-marker-range":""}`,
```

#### 13. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L335-L336` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L335-L336) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L335-L336)

```diff
-                 left: `${TO}%`,
-                 width: SO ? NO(null !== (MO = OO.endMs) && void 0 !== MO ? MO : OO.atMs) - TO + "%" : void 0
+                 left: `${nU}%`,
+                 width: FU ? IU(null !== (eU = UU.endMs) && void 0 !== eU ? eU : UU.atMs) - nU + "%" : void 0
```

#### 14. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L347)

```diff
-           children: [pO(qO.positionMs), null !== hO && ` \xb7 ${QO.fps(hO)}`, void 0 !== cO && ` \xb7 ${CO(cO,QO)}`, rO && ` \xb7 ${QO.videoGap}`, void 0 !== JO && ` \xb7 ${QO.unboundKeys((BO=JO.keys,BO.map((OO=>{let[DO,MO]=OO;return MO>1?`${zO(DO)} \xd7${MO}`:zO(DO)})).join(", " … [truncated]
+           children: [fU(VU.positionMs), null !== yU && ` \xb7 ${qU.fps(yU)}`, void 0 !== gU && ` \xb7 ${HU(gU,qU)}`, iU && ` \xb7 ${qU.videoGap}`, void 0 !== QU && ` \xb7 ${qU.unboundKeys((CU=QU.keys,CU.map((UU=>{let[jU,eU]=UU;return eU>1?`${lU(jU)} \xd7${eU}`:lU(jU)})).join(", " … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L352-L360` → after: `L352-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L352-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L352-L360) · [Before (L352-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L352-L360)

```diff
-     var UO = MO(7243),
-       sO = MO(1489),
-       AO = MO(7012),
-       RO = MO(1951),
-       jO = MO(1940),
-       eO = MO(1844),
-       yO = MO(9496),
-       iO = MO(7974),
-       YO = MO(7971);
+     var LU = eU(7428),
+       SU = eU(1527),
+       cU = eU(7179),
+       NU = eU(1985),
+       XU = eU(1979),
+       oU = eU(1899),
+       EU = eU(9855),
+       BU = eU(8267),
+       ZU = eU(8260);
```

#### 16. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L362)

```diff
-     var fO = MO(43712);
+     var YU = eU(44058);
```

#### 17. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L377)

```diff
-         this.nL = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.nL = NO(OO), this.positionStarts = [];
+         this.pA = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.pA = IU(UU), this.positionStarts = [];
```

#### 18. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L379)

```diff
-         for (const MO of this.nL) this.positionStarts.push(DO), DO += MO.endMs - MO.startMs;
+         for (const eU of this.pA) this.positionStarts.push(jU), jU += eU.endMs - eU.startMs;
```

#### 19. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L384)

```diff
-         return null !== (OO = null === (DO = this.nL[0]) || void 0 === DO ? void 0 : DO.startMs) && void 0 !== OO ? OO : 0
+         return null !== (UU = null === (jU = this.pA[0]) || void 0 === jU ? void 0 : jU.startMs) && void 0 !== UU ? UU : 0
```

#### 20. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L388)

```diff
-         return null !== (OO = null === (DO = this.nL.at(-1)) || void 0 === DO ? void 0 : DO.endMs) && void 0 !== OO ? OO : 0
+         return null !== (UU = null === (jU = this.pA.at(-1)) || void 0 === jU ? void 0 : jU.endMs) && void 0 !== UU ? UU : 0
```

#### 21. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L391-L392` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L391-L392) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L391-L392)

```diff
-         for (let DO = 0; DO < this.nL.length; DO++) {
-           const MO = this.nL[DO];
+         for (let jU = 0; jU < this.pA.length; jU++) {
+           const eU = this.pA[jU];
```

#### 22. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L399-L400` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L399-L400) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L399-L400)

```diff
-         for (let MO = this.nL.length - 1; MO >= 0; MO--)
-           if (DO >= this.positionStarts[MO]) return this.nL[MO].startMs + (DO - this.positionStarts[MO]);
+         for (let eU = this.pA.length - 1; eU >= 0; eU--)
+           if (jU >= this.positionStarts[eU]) return this.pA[eU].startMs + (jU - this.positionStarts[eU]);
```

#### 23. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L404)

```diff
-         return this.nL.some((DO => OO >= DO.startMs && OO < DO.endMs))
+         return this.pA.some((jU => UU >= jU.startMs && UU < jU.endMs))
```

#### 24. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L407)

```diff
-         for (const DO of this.nL) {
+         for (const jU of this.pA) {
```

#### 25. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L475)

```diff
-           MO.type === fO.c.Custom && (null === OO || void 0 === OO ? void 0 : OO.tag) === rO && "number" === typeof(null === (DO = OO.payload) || void 0 === DO ? void 0 : DO.epochMs) && this.samples.push({
+           eU.type === YU.e.Custom && (null === UU || void 0 === UU ? void 0 : UU.tag) === iU && "number" === typeof(null === (jU = UU.payload) || void 0 === jU ? void 0 : jU.epochMs) && this.samples.push({
```

#### 26. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L494) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L494)

```diff
-           this.samples[DO].domMs <= OO ? TO = DO : SO = DO - 1
+           this.samples[jU].domMs <= UU ? nU = jU : FU = jU - 1
```

#### 27. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L496)

```diff
-         return null !== (DO = null === (MO = this.samples[TO]) || void 0 === MO ? void 0 : MO.offsetMs) && void 0 !== DO ? DO : 0
+         return null !== (jU = null === (eU = this.samples[nU]) || void 0 === eU ? void 0 : eU.offsetMs) && void 0 !== jU ? jU : 0
```

#### 28. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L499)

```diff
-     const JO = new Set([fO.f.MouseMove, fO.f.MouseInteraction, fO.f.Scroll, fO.f.Input, fO.f.TouchMove, fO.f.Drag]),
+     const QU = new Set([YU.i.MouseMove, YU.i.MouseInteraction, YU.i.Scroll, YU.i.Input, YU.i.TouchMove, YU.i.Drag]),
```

#### 29. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L540)

```diff
-       return OO.type === fO.c.IncrementalSnapshot ? JO.has(null !== (MO = null === (TO = OO.data) || void 0 === TO ? void 0 : TO.source) && void 0 !== MO ? MO : -1) : OO.type === fO.c.Custom && (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.tag) === BO
+       return UU.type === YU.e.IncrementalSnapshot ? QU.has(null !== (eU = null === (nU = UU.data) || void 0 === nU ? void 0 : nU.source) && void 0 !== eU ? eU : -1) : UU.type === YU.e.Custom && (null === (jU = UU.data) || void 0 === jU ? void 0 : jU.tag) === CU
```

#### 30. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L543-L544` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L543-L544) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L543-L544)

```diff
-         [fO.g.MouseDown]: "mouse",
-         [fO.g.TouchStart]: "touch"
+         [YU.j.MouseDown]: "mouse",
+         [YU.j.TouchStart]: "touch"
```

#### 31. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L547-L549` → after: `L547-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L547-L549) · [Before (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L547-L549)

```diff
-         [fO.g.MouseUp]: "mouse",
-         [fO.g.TouchEnd]: "touch",
-         [fO.g.TouchCancel]: "touch"
+         [YU.j.MouseUp]: "mouse",
+         [YU.j.TouchEnd]: "touch",
+         [YU.j.TouchCancel]: "touch"
```

#### 32. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L555-L557` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L555-L557) · [Before (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L555-L557)

```diff
-       if (OO.type !== fO.c.IncrementalSnapshot || (null === TO || void 0 === TO ? void 0 : TO.source) !== fO.f.MouseInteraction) return null;
-       const SO = VO[null !== (DO = TO.type) && void 0 !== DO ? DO : -1],
-         HO = null !== SO && void 0 !== SO ? SO : bO[null !== (MO = TO.type) && void 0 !== MO ? MO : -1];
+       if (UU.type !== YU.e.IncrementalSnapshot || (null === nU || void 0 === nU ? void 0 : nU.source) !== YU.i.MouseInteraction) return null;
+       const FU = xU[null !== (jU = nU.type) && void 0 !== jU ? jU : -1],
+         OU = null !== FU && void 0 !== FU ? FU : vU[null !== (eU = nU.type) && void 0 !== eU ? eU : -1];
```

#### 33. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L566)

```diff
-       return OO.type === fO.c.IncrementalSnapshot && (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.source) === fO.f.Scroll
+       return UU.type === YU.e.IncrementalSnapshot && (null === (jU = UU.data) || void 0 === jU ? void 0 : jU.source) === YU.i.Scroll
```

#### 34. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L607)

```diff
-         if (IO.type === fO.c.Custom) {
+         if (pU.type === YU.e.Custom) {
```

#### 35. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L615)

```diff
-         } else if (IO.type === fO.c.Plugin) {
+         } else if (pU.type === YU.e.Plugin) {
```

#### 36. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L676` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L676) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L676)

```diff
-         return null !== DO ? DO : null === this.source || this.unavailable.has(OO) || this.failedFetches > 0 ? "failed" : "pending"
+         return null !== jU ? jU : null === this.source || this.unavailable.has(UU) || this.failedFetches > 0 ? "failed" : "pending"
```

#### 37. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L704)

```diff
-           for (const MO of DO) TO.has(MO) || (console.warn(`Replay sequence ${MO} has no ${this.description}.`), this.unavailable.add(MO))
+           for (const eU of jU) nU.has(eU) || (console.warn(`Replay sequence ${eU} has no ${this.description}.`), this.unavailable.add(eU))
```

#### 38. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L745)

```diff
-           return null !== (DO = MO.sequence) && void 0 !== DO ? DO : []
+           return null !== (jU = eU.sequence) && void 0 !== jU ? jU : []
```

#### 39. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L765` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L765) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L765)

```diff
-         if (void 0 === OO.sequence) return null !== (DO = OO.url) && void 0 !== DO ? DO : null;
+         if (void 0 === UU.sequence) return null !== (jU = UU.url) && void 0 !== jU ? jU : null;
```

#### 40. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L773` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L773) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L773)

```diff
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${OO.chunk.startMs}-${OO.chunk.endMs}.`, DO), OO.status = OO.attempts < 2 ? "idle" : "failed", this.onFailed())
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${UU.chunk.startMs}-${UU.chunk.endMs}.`, jU), UU.status = UU.attempts < 2 ? "idle" : "failed", this.onFailed())
```

#### 41. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L806` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L806) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L806)

```diff
-             of OO.events) "hidden" === HO && null === TO ? TO = SO : "visible" === HO && null !== TO && (MO.push({
+             of UU.events) "hidden" === OU && null === nU ? nU = FU : "visible" === OU && null !== nU && (eU.push({
```

#### 42. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L833)

```diff
-       return !OO.inputRecorded || MO.length > 0 && MO[0].atMs <= DO.startMs + 1 ? OO : {
+       return !UU.inputRecorded || eU.length > 0 && eU[0].atMs <= jU.startMs + 1 ? UU : {
```

#### 43. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L844)

```diff
-       return void 0 === MO || 0 === MO.bits ? OO : {
+       return void 0 === eU || 0 === eU.bits ? UU : {
```

#### 44. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L867)

```diff
-       return OO < DO.startMs ? DO.startMs - OO : OO > DO.endMs ? 2 * (OO - DO.endMs) : 0
+       return UU < jU.startMs ? jU.startMs - UU : UU > jU.endMs ? 2 * (UU - jU.endMs) : 0
```

#### 45. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L914) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L914)

```diff
-           nL: OD(this.data.domEvents, this.domClock, DO)
+           pA: Uj(this.data.domEvents, this.domClock, jU)
```

#### 46. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L931)

```diff
-         }(this.activity.nL, DO, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(OO) {
+         }(this.activity.pA, jU, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(UU) {
```

#### 47. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L995-L996` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L995-L996) · [Before (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L995-L996)

```diff
-         if (OO.type === fO.c.FullSnapshot) this.addedAt.clear();
-         else if (OO.type === fO.c.IncrementalSnapshot && OO.data.source === fO.f.Mutation) {
+         if (UU.type === YU.e.FullSnapshot) this.addedAt.clear();
+         else if (UU.type === YU.e.IncrementalSnapshot && UU.data.source === YU.i.Mutation) {
```

#### 48. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1029` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1029) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1029)

```diff
-         HO = new URL(SO.startsWith("//") ? `https:${SO}` : SO)
+         OU = new URL(FU.startsWith("//") ? `https:${FU}` : FU)
```

#### 49. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1033)

```diff
-       return "data:" === HO.protocol ? TO ? "text/css" !== SO.slice(5).split(/[,;]/)[0].trim().toLowerCase() : UD.test(SO) : "blob:" === HO.protocol || ("http:" === HO.protocol || "https:" === HO.protocol) && MO.some((OO => HO.hostname === OO || HO.hostname.endsWith(`.${OO}`)))
+       return "data:" === OU.protocol ? nU ? "text/css" !== FU.slice(5).split(/[,;]/)[0].trim().toLowerCase() : Lj.test(FU) : "blob:" === OU.protocol || ("http:" === OU.protocol || "https:" === OU.protocol) && eU.some((UU => OU.hostname === UU || OU.hostname.endsWith(`.${UU}`)))
```

#### 50. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1041)

```diff
-         return "url(" === HO ? `url("${sD}")` : "@imp" === HO ? `@import "${sD}"` : `"${sD}"`
+         return "url(" === OU ? `url("${Sj}")` : "@imp" === OU ? `@import "${Sj}"` : `"${Sj}"`
```

#### 51. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1070)

```diff
-         return OO.replace(CD, ((OO, DO, MO) => void 0 !== DO ? String.fromCodePoint(Math.min(parseInt(DO, 16), 1114111)) : null !== MO && void 0 !== MO ? MO : ""))
+         return UU.replace(Hj, ((UU, jU, eU) => void 0 !== jU ? String.fromCodePoint(Math.min(parseInt(jU, 16), 1114111)) : null !== eU && void 0 !== eU ? eU : ""))
```

#### 52. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1077)

```diff
-       return MO.split("/* rr_split */").every((OO => "between" === eD(OO))) ? MO : ""
+       return eU.split("/* rr_split */").every((UU => "between" === oj(UU))) ? eU : ""
```

#### 53. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1089)

```diff
-         }(DO, MO) ? DO : null;
+         }(jU, eU) ? jU : null;
```

#### 54. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1093` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1093) · [Before (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1093)

```diff
-         return ED.has(TO) ? AD(DO, MO) ? DO : null : "_csstext" === TO ? iD(DO, MO) : wD.test(DO) ? yD(DO, MO) : DO
+         return Jj.has(nU) ? cj(jU, eU) ? jU : null : "_csstext" === nU ? Bj(jU, eU) : tj.test(jU) ? Ej(jU, eU) : jU
```

#### 55. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1122-L1123` → after: `L1122-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1122-L1123) · [Before (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1122-L1123)

```diff
-         if (TO.type === fO.c.FullSnapshot) MO(null === OO || void 0 === OO ? void 0 : OO.node, null);
-         else if (TO.type === fO.c.IncrementalSnapshot && Array.isArray(null === OO || void 0 === OO ? void 0 : OO.adds))
+         if (nU.type === YU.e.FullSnapshot) eU(null === UU || void 0 === UU ? void 0 : UU.node, null);
+         else if (nU.type === YU.e.IncrementalSnapshot && Array.isArray(null === UU || void 0 === UU ? void 0 : UU.adds))
```

#### 56. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1180` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1180) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1180)

```diff
-       return "link" === OO.tagName && "string" === typeof MO && MO.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof TO ? TO : null
+       return "link" === UU.tagName && "string" === typeof eU && eU.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof nU ? nU : null
```

#### 57. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1192-L1193` → after: `L1192-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1192-L1193) · [Before (L1192-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1192-L1193)

```diff
-         if (SO.type === fO.c.IncrementalSnapshot && (null === OO || void 0 === OO ? void 0 : OO.source) === fO.f.Mutation)
-           for (const SO of null !== (TO = OO.attributes) && void 0 !== TO ? TO : []) {
+         if (FU.type === YU.e.IncrementalSnapshot && (null === UU || void 0 === UU ? void 0 : UU.source) === YU.i.Mutation)
+           for (const FU of null !== (nU = UU.attributes) && void 0 !== nU ? nU : []) {
```

#### 58. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1210` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1210) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1210)

```diff
-         return null === MO.pointer ? TO : function(OO, DO) {
+         return null === eU.pointer ? nU : function(UU, jU) {
```

#### 59. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1214` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1214) · [Before (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1214)

```diff
-             if (void 0 === TO) return "none" === HO ? qD : dD;
+             if (void 0 === nU) return "none" === OU ? Vj : hj;
```

#### 60. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1216)

```diff
-             return lD[SO].includes(IO) ? IO === HO ? dD : qD : OO
+             return Gj[FU].includes(pU) ? pU === OU ? hj : Vj : UU
```

#### 61. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1226` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1226) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1226)

```diff
-         return DO ? TO : OO
+         return jU ? nU : UU
```

#### 62. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1233` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1233) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1233)

```diff
-           return void 0 === SO ? OO : {
+           return void 0 === FU ? UU : {
```

#### 63. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1252` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1252) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1252)

```diff
-       return null !== (TO = uO) && void 0 !== TO ? TO : SO
+       return null !== (nU = KU) && void 0 !== nU ? nU : FU
```

#### 64. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1256` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1256) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1256)

```diff
-       vD = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+       Mj = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1259` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1259) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1259)

```diff
-         if (!DO.some((OO => OO.type === fO.c.FullSnapshot))) return null;
+         if (!jU.some((UU => UU.type === YU.e.FullSnapshot))) return null;
```

#### 66. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1267) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1267)

```diff
-             if (OO.type !== fO.c.FullSnapshot && OO.type !== fO.c.IncrementalSnapshot) return OO;
+             if (UU.type !== YU.e.FullSnapshot && UU.type !== YU.e.IncrementalSnapshot) return UU;
```

#### 67. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1269` → after: `L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1269) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1269)

```diff
-             return DO === OO.data ? OO : {
+             return jU === UU.data ? UU : {
```

#### 68. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1279` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1279) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1279)

```diff
-           return OO.map((OO => OO.type === fO.c.Meta ? OO : {
+           return UU.map((UU => UU.type === YU.e.Meta ? UU : {
```

#### 69. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1288` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1288) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1288)

```diff
-         this.domClock = MO, this.canvasSelectors = TO, this.videoLayer = SO, this.replayer = void 0, this.pausedAnimations = new zD, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (IO = n … [truncated]
+         this.domClock = eU, this.canvasSelectors = nU, this.videoLayer = FU, this.replayer = void 0, this.pausedAnimations = new lj, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (pU = n … [truncated]
```

#### 70. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1346) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1346)

```diff
-         null !== DO ? (MO.previousSibling !== DO && DO.after(MO), MO.style.display = "", MO.style.left = `${DO.offsetLeft}px`, MO.style.top = `${DO.offsetTop}px`, MO.style.width = `${DO.offsetWidth}px`, MO.style.height = `${DO.offsetHeight}px`) : MO.style.display = "none"
+         null !== jU ? (eU.previousSibling !== jU && jU.after(eU), eU.style.display = "", eU.style.left = `${jU.offsetLeft}px`, eU.style.top = `${jU.offsetTop}px`, eU.style.width = `${jU.offsetWidth}px`, eU.style.height = `${jU.offsetHeight}px`) : eU.style.display = "none"
```

#### 71. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1361) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1361)

```diff
-         null === OO || OO.width <= 0 || OO.height <= 0 || OO.width === (null === (DO = this.viewport) || void 0 === DO ? void 0 : DO.width) && OO.height === this.viewport.height || (this.viewport = OO, this.element.style.width = `${OO.width}px`, this.element.style.height = `${OO. … [truncated]
+         null === UU || UU.width <= 0 || UU.height <= 0 || UU.width === (null === (jU = this.viewport) || void 0 === jU ? void 0 : jU.width) && UU.height === this.viewport.height || (this.viewport = UU, this.element.style.width = `${UU.width}px`, this.element.style.height = `${UU. … [truncated]
```

#### 72. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1368)

```diff
-         const DO = null !== (OO = this.viewport) && void 0 !== OO ? OO : bD,
+         const jU = null !== (UU = this.viewport) && void 0 !== UU ? UU : vj,
```

#### 73. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1373` → after: `L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1373) · [Before (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1373)

```diff
-         this.element.style.transform = `translate(${SO}px, ${HO}px) scale(${TO})`
+         this.element.style.transform = `translate(${FU}px, ${OU}px) scale(${nU})`
```

#### 74. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1393` → after: `L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1393) · [Before (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1393)

```diff
-           }(OO)) && void 0 !== DO ? DO : []
+           }(UU)) && void 0 !== jU ? jU : []
```

#### 75. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1421` → after: `L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1421) · [Before (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1421)

```diff
-             console.warn(`Replay video part ${uO} failed to load; playing the parts before it.`, IO), SO = Math.min(SO, uO)
+             console.warn(`Replay video part ${KU} failed to load; playing the parts before it.`, pU), FU = Math.min(FU, KU)
```

#### 76. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1452` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1452) · [Before (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1452)

```diff
-       return uO && aO > 0 ? aO : null
+       return KU && wU > 0 ? wU : null
```

#### 77. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1458` → after: `L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1458) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1458)

```diff
-       if (!MO.ok) throw new Error(`HTTP ${MO.status}`);
+       if (!eU.ok) throw new Error(`HTTP ${eU.status}`);
```

#### 78. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1482) · [Before (L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1482)

```diff
-                 MO.push(SO.byteLength <= TO ? SO : SO.subarray(0, TO)), TO -= SO.byteLength
+                 eU.push(FU.byteLength <= nU ? FU : FU.subarray(0, nU)), nU -= FU.byteLength
```

#### 79. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1497` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1497) · [Before (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1497)

```diff
-       return `${OO}/${DO}`
+       return `${UU}/${jU}`
```

#### 80. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1556) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1556)

```diff
-         const TO = null !== (DO = null !== (MO = IM(this.segments, OO)) && void 0 !== MO ? MO : this.segments.find((DO => DO.startMs > OO))) && void 0 !== DO ? DO : this.segments.at(-1);
+         const nU = null !== (jU = null !== (eU = pe(this.segments, UU)) && void 0 !== eU ? eU : this.segments.find((jU => jU.startMs > UU))) && void 0 !== jU ? jU : this.segments.at(-1);
```

#### 81. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1576` → after: `L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1576) · [Before (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1576)

```diff
-             return void 0 === MO ? null : MO.startMs - DO <= ("parts" in MO ? 15e3 : 8e3) ? MO : null
+             return void 0 === eU ? null : eU.startMs - jU <= ("parts" in eU ? 15e3 : 8e3) ? eU : null
```

#### 82. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1578` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1578) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1578)

```diff
-         this.evictExcept([TO, SO, null !== (DO = null === (MO = this.shown) || void 0 === MO ? void 0 : MO.segment) && void 0 !== DO ? DO : null]), null !== SO && this.getSlot(SO), this.showStill(null === TO ? function(OO, DO, MO) {
+         this.evictExcept([nU, FU, null !== (jU = null === (eU = this.shown) || void 0 === eU ? void 0 : eU.segment) && void 0 !== jU ? jU : null]), null !== FU && this.getSlot(FU), this.showStill(null === nU ? function(UU, jU, eU) {
```

#### 83. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1581) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1581)

```diff
-           return void 0 === TO ? MO >= DO.atMs - 1e4 ? DO : null : MO >= TO.endMs && Math.abs(DO.atMs - TO.endMs) <= 1e4 ? DO : null
+           return void 0 === nU ? eU >= jU.atMs - 1e4 ? jU : null : eU >= nU.endMs && Math.abs(jU.atMs - nU.endMs) <= 1e4 ? jU : null
```

#### 84. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1669` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1669) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1669)

```diff
-             uO = TO ? HO ? Math.min(DO, kM(SO) / 2) : DO : 0;
+             KU = nU ? OU ? Math.min(jU, Te(FU) / 2) : jU : 0;
```

#### 85. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1682` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1682) · [Before (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1682)

```diff
-         if ("failed" === TO) return this.failed.has(OO.sequence) || (console.error(`Replay video segment ${OO.sequence} has no URLs to load.`), this.markFailed(OO)), null;
+         if ("failed" === nU) return this.failed.has(UU.sequence) || (console.error(`Replay video segment ${UU.sequence} has no URLs to load.`), this.markFailed(UU)), null;
```

#### 86. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1700)

```diff
-           this.slots.get(OO.sequence) === HO && (console.error(`Replay video segment ${OO.sequence} failed to load.`, SO.error), this.markFailed(OO))
+           this.slots.get(UU.sequence) === OU && (console.error(`Replay video segment ${UU.sequence} failed to load.`, FU.error), this.markFailed(UU))
```

#### 87. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1705` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1705) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1705)

```diff
-           if (this.slots.get(OO.segment.sequence) === OO) return null === DO ? (console.error(`Replay video segment ${OO.segment.sequence} has no playable parts.`), void this.markFailed(OO.segment)) : void this.playBlob(OO, DO)
+           if (this.slots.get(UU.segment.sequence) === UU) return null === jU ? (console.error(`Replay video segment ${UU.segment.sequence} has no playable parts.`), void this.markFailed(UU.segment)) : void this.playBlob(UU, jU)
```

#### 88. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1707)

```diff
-           this.slots.get(OO.segment.sequence) === OO && (console.error(`Replay video segment ${OO.segment.sequence} failed to load.`, DO), this.markFailed(OO.segment))
+           this.slots.get(UU.segment.sequence) === UU && (console.error(`Replay video segment ${UU.segment.sequence} failed to load.`, jU), this.markFailed(UU.segment))
```

#### 89. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1717` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1717) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1717)

```diff
-         const DO = null !== OO && OO.url !== this.failedStillUrl ? OO : null;
+         const jU = null !== UU && UU.url !== this.failedStillUrl ? UU : null;
```

#### 90. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1765-L1766` → after: `L1765-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1765-L1766) · [Before (L1765-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1765-L1766)

```diff
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
-           this.frame = requestAnimationFrame(this.fL);
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.yu);
```

#### 91. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1777` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1777) · [Before (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1777)

```diff
-         this.lowFps = null !== (MO = QO.lowFps) && void 0 !== MO ? MO : 25;
+         this.lowFps = null !== (eU = qU.lowFps) && void 0 !== eU ? eU : 25;
```

#### 92. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1780-L1782` → after: `L1780-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1780-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1780-L1782) · [Before (L1780-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1780-L1782)

```diff
-           inactivityThresholdMs: null !== (TO = QO.inactivityThresholdMs) && void 0 !== TO ? TO : 1e4,
-           loadTelemetryChunk: null !== (SO = QO.loadTelemetryChunk) && void 0 !== SO ? SO : null,
-           telemetryUrls: null !== (HO = QO.telemetryUrls) && void 0 !== HO ? HO : null,
+           inactivityThresholdMs: null !== (nU = qU.inactivityThresholdMs) && void 0 !== nU ? nU : 1e4,
+           loadTelemetryChunk: null !== (FU = qU.loadTelemetryChunk) && void 0 !== FU ? FU : null,
+           telemetryUrls: null !== (OU = qU.telemetryUrls) && void 0 !== OU ? OU : null,
```

#### 93. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1786` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1786) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1786)

```diff
-         }), this.urlRefresher = new TD(null !== (IO = QO.refreshUrls) && void 0 !== IO ? IO : null, (OO => {
+         }), this.urlRefresher = new nj(null !== (pU = qU.refreshUrls) && void 0 !== pU ? pU : null, (UU => {
```

#### 94. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1791` → after: `L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1791) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1791)

```diff
-         })), this.videoLayer = new QM(dO(DO.videoSegments), DO.still, this.clock, LM, LO, null !== (uO = QO.segmentUrls) && void 0 !== uO ? uO : null, (() => {
+         })), this.videoLayer = new qe(hU(jU.videoSegments), jU.still, this.clock, ue, uU, null !== (KU = qU.segmentUrls) && void 0 !== KU ? KU : null, (() => {
```

#### 95. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1793` → after: `L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1793) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1793)

```diff
-         })), this.domLayer = VD.create(this.stage.element, DO.domEvents, DO.recordedPointer, gO, null !== (kO = QO.canvasSelectors) && void 0 !== kO ? kO : gM, null !== (aO = QO.resourceHosts) && void 0 !== aO ? aO : [], this.videoLayer, (OO => {
+         })), this.domLayer = xj.create(this.stage.element, jU.domEvents, jU.recordedPointer, AU, null !== (TU = qU.canvasSelectors) && void 0 !== TU ? TU : Ae, null !== (wU = qU.resourceHosts) && void 0 !== wU ? wU : [], this.videoLayer, (UU => {
```

#### 96. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1795` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1795) · [Before (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1795)

```diff
-         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.fL()
+         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.yu()
```

#### 97. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1883` → after: `L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1883) · [Before (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1883)

```diff
-           SO = null !== (OO = null === TO || void 0 === TO ? void 0 : TO.endMs) && void 0 !== OO ? OO : MO;
+           FU = null !== (UU = null === nU || void 0 === nU ? void 0 : nU.endMs) && void 0 !== UU ? UU : eU;
```

#### 98. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1911` → after: `L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1911) · [Before (L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1911)

```diff
-         className: `brv-key${MO?" brv-key-held":""}${TO?" brv-key-wide":""}`,
+         className: `brv-key${eU?" brv-key-held":""}${nU?" brv-key-wide":""}`,
```

#### 99. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1969` → after: `L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L1969) · [Before (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L1969)

```diff
-             EO = `${gO};${zO.map((OO=>QO(OO))).join(",")}`;
+             JU = `${AU};${lU.map((UU=>qU(UU))).join(",")}`;
```

#### 100. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2048` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2048) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2048)

```diff
-                 className: `${MO}${HO(DO)?" brv-key-held":""}`
+                 className: `${eU}${OU(jU)?" brv-key-held":""}`
```

#### 101. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2068` → after: `L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2068) · [Before (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2068)

```diff
-       fps: OO => `${OO} FPS`,
+       fps: UU => `${UU} FPS`,
```

#### 102. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2070-L2071` → after: `L2070-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2070-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2070-L2071) · [Before (L2070-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2070-L2071)

```diff
-       unboundKey: OO => `${OO} does nothing here`,
-       unboundKeys: OO => `${OO} did nothing`
+       unboundKey: UU => `${UU} does nothing here`,
+       unboundKeys: UU => `${UU} did nothing`
```

#### 103. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2155` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2155) · [Before (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2155)

```diff
-         className: void 0 === MO ? "brv-player" : `brv-player ${MO}`,
+         className: void 0 === eU ? "brv-player" : `brv-player ${eU}`,
```

#### 104. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2303` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2303) · [Before (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2303)

```diff
-               title: `${IO.speed} (1-${WO.length})`,
+               title: `${pU.speed} (1-${rU.length})`,
```

#### 105. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2317` → after: `L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2317) · [Before (L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2317)

```diff
-               title: `${IO.skipInactive} (S)`,
+               title: `${pU.skipInactive} (S)`,
```

#### 106. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2330` → after: `L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2330) · [Before (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2330)

```diff
-               title: `${IO.keys} (I)`,
+               title: `${pU.keys} (I)`,
```

#### 107. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2349` → after: `L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2349) · [Before (L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2349)

```diff
-     var RM = MO(7966);
+     var Ne = eU(8254);
```

#### 108. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2361) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2361)

```diff
-       } = (0, sO.E)(), [uO, kO] = (0, TO.useState)({
+       } = (0, SU.P)(), [KU, TU] = (0, nU.useState)({
```

#### 109. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2390-L2391` → after: `L2390-L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2390-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2390-L2391) · [Before (L2390-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2390-L2391)

```diff
-         loadTelemetryChunk: yO.y,
-         refreshUrls: async () => (0, yO.r)(await RM.b.getReplay(SO, DO, MO)),
+         loadTelemetryChunk: EU.B,
+         refreshUrls: async () => (0, EU.u)(await Ne.d.getReplay(FU, jU, eU)),
```

#### 110. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2393-L2394` → after: `L2393-L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2393-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2393-L2394) · [Before (L2393-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2393-L2394)

```diff
-           load: async OO => (await RM.b.getReplaySegmentUrls(SO, DO, MO, OO, [])).videoSegments,
-           maxSequences: YO.b
+           load: async UU => (await Ne.d.getReplaySegmentUrls(FU, jU, eU, UU, [])).videoSegments,
+           maxSequences: ZU.e
```

#### 111. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2397-L2398` → after: `L2397-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2397-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2397-L2398) · [Before (L2397-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2397-L2398)

```diff
-           load: async OO => (await RM.b.getReplaySegmentUrls(SO, DO, MO, [], OO)).telemetrySegments,
-           maxSequences: YO.g
+           load: async UU => (await Ne.d.getReplaySegmentUrls(FU, jU, eU, [], UU)).telemetrySegments,
+           maxSequences: ZU.j
```

#### 112. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2405-L2407` → after: `L2405-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2405-L2407) · [Before (L2405-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2405-L2407)

```diff
-         }), (0, yO.B)({
-           getReplay: () => RM.b.getReplay(SO, DO, MO),
-           loadDomEvents: yO.x,
+         }), (0, EU.C)({
+           getReplay: () => Ne.d.getReplay(FU, jU, eU),
+           loadDomEvents: EU.A,
```

#### 113. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2419` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2419) · [Before (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2419)

```diff
-             const OO = (0, yO.u)(DO.replay, DO.domEvents, (OO => IO("studio:replayVisit", {
+             const UU = (0, EU.w)(jU.replay, jU.domEvents, (UU => pU("studio:replayVisit", {
```

#### 114. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2430` → after: `L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2430) · [Before (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2430)

```diff
-             message: (0, yO.k)(DO, IO("studio:replayLoadFailed"))
+             message: (0, EU.o)(jU, pU("studio:replayLoadFailed"))
```

#### 115. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2437` → after: `L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2437) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2437)

```diff
-         children: (0, xO.jsx)(RO.c, {})
+         children: (0, aU.jsx)(NU.e, {})
```

#### 116. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2440` → after: `L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2440) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2440)

```diff
-         children: [(0, xO.jsx)(RO.c, {}), IO("studio:replayPreparing")]
+         children: [(0, aU.jsx)(NU.e, {}), pU("studio:replayPreparing")]
```

#### 117. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2443` → after: `L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2443) · [Before (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2443)

```diff
-         children: [uO.message, (0, xO.jsx)(jO.X, {
+         children: [KU.message, (0, aU.jsx)(XU.Z, {
```

#### 118. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2464` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2464) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2464)

```diff
-       } = (0, sO.E)();
+       } = (0, SU.P)();
```

#### 119. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2472) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2472)

```diff
-           children: (0, xO.jsx)(eO.b, {
+           children: (0, aU.jsx)(oU.c, {
```

#### 120. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2478) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2478)

```diff
-     var iM = MO(1564);
+     var Be = eU(1621);
```

#### 121. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2514` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2514) · [Before (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2514)

```diff
-       } = (0, sO.E)(), IO = (0, yO.n)(DO);
+       } = (0, SU.P)(), pU = (0, EU.s)(jU);
```

#### 122. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2524` → after: `L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2524) · [Before (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2524)

```diff
-             children: (0, yO.i)(DO.startedAtMs)
+             children: (0, EU.l)(jU.startedAtMs)
```

#### 123. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2532` → after: `L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2532) · [Before (L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2532)

```diff
-             className: HO()("StudioReplayTag", `StudioReplayTag-${OO}`),
+             className: OU()("StudioReplayTag", `StudioReplayTag-${UU}`),
```

#### 124. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2547` → after: `L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2547) · [Before (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2547)

```diff
-       } = (0, sO.E)();
+       } = (0, SU.P)();
```

#### 125. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2553` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2553) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2553)

```diff
-         children: [(0, xO.jsx)(eO.b, {
+         children: [(0, aU.jsx)(oU.c, {
```

#### 126. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2555` → after: `L2555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2555) · [Before (L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2555)

```diff
-         }), SO("studio:replaysStartFailed"), (0, xO.jsx)(jO.X, {
+         }), FU("studio:replaysStartFailed"), (0, aU.jsx)(XU.Z, {
```

#### 127. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2557)

```diff
-             UO.c.startNow()
+             LU.b.startNow()
```

#### 128. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2563` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2563) · [Before (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2563)

```diff
-         children: (0, xO.jsx)(RO.c, {})
+         children: (0, aU.jsx)(NU.e, {})
```

#### 129. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2575)

```diff
-       } = (0, sO.E)(), kO = function(OO, DO) {
+       } = (0, SU.P)(), TU = function(UU, jU) {
```

#### 130. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2578` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2578) · [Before (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2578)

```diff
-         } = (0, sO.E)(), [SO, HO] = (0, TO.useState)({
+         } = (0, SU.P)(), [FU, OU] = (0, nU.useState)({
```

#### 131. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2585` → after: `L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2585) · [Before (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2585)

```diff
-           }), RM.b.listReplays(DO, OO).then((OO => {
+           }), Ne.d.listReplays(jU, UU).then((UU => {
```

#### 132. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2593` → after: `L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2593) · [Before (L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2593)

```diff
-               message: (0, yO.k)(OO, MO("studio:replaysLoadFailed"))
+               message: (0, EU.o)(UU, eU("studio:replaysLoadFailed"))
```

#### 133. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2599) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2599)

```diff
-       }(SO, IO), [aO, QO] = (0, AO.j)(), LO = (0, yO.K)(aO.get(WM)), gO = (0, yO.I)(aO.get(fM)), zO = aO.get(YM), EO = "loaded" === kO.status ? (0, yO.b)(kO.value.recordings, LO, gO) : [], PO = "loaded" === kO.status ? (0, yO.P)(kO.value.recordings, EO, zO) : [], XO = null !== (D … [truncated]
+       }(FU, pU), [wU, qU] = (0, cU.r)(), uU = (0, EU.J)(wU.get(re)), AU = (0, EU.G)(wU.get(Ye)), lU = wU.get(Ze), JU = "loaded" === TU.status ? (0, EU.c)(TU.value.recordings, uU, AU) : [], WU = "loaded" === TU.status ? (0, EU.S)(TU.value.recordings, JU, lU) : [], zU = null !== (j … [truncated]
```

#### 134. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2603` → after: `L2603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2603) · [Before (L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2603)

```diff
-           (0, AO.g)(DO, YM, OO)
+           (0, cU.j)(jU, Ze, UU)
```

#### 135. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2612` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2612) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2612)

```diff
-           (0, AO.g)(MO, YM, XO), (0, AO.g)(MO, WM, (0, yO.e)(OO)), DO && (0, AO.g)(MO, fM, null)
+           (0, cU.j)(eU, Ze, zU), (0, cU.j)(eU, re, (0, EU.h)(UU)), jU && (0, cU.j)(eU, Ye, null)
```

#### 136. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2624` → after: `L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2624) · [Before (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2624)

```diff
-         children: (0, xO.jsx)(RO.c, {})
+         children: (0, aU.jsx)(NU.e, {})
```

#### 137. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2628` → after: `L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2628) · [Before (L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2628)

```diff
-         children: [(0, xO.jsx)(eO.b, {
+         children: [(0, aU.jsx)(oU.c, {
```

#### 138. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2638` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2638) · [Before (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2638)

```diff
-         children: [(0, xO.jsx)(eO.b, {
+         children: [(0, aU.jsx)(oU.c, {
```

#### 139. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2648` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2648) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2648)

```diff
-           children: [null !== gO && (0, xO.jsxs)(jO.X, {
+           children: [null !== AU && (0, aU.jsxs)(XU.Z, {
```

#### 140. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2654-L2655` → after: `L2654-L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2654-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2654-L2655) · [Before (L2654-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2654-L2655)

```diff
-               minutes: (0, iO.v)(gO.minute, gO.orLonger ? gO.minute : 1 / 0)
-             }), (0, xO.jsx)(eO.b, {
+               minutes: (0, BU.D)(AU.minute, AU.orLonger ? AU.minute : 1 / 0)
+             }), (0, aU.jsx)(oU.c, {
```

#### 141. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2658` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2658) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2658)

```diff
-           }), dO.map((OO => (0, xO.jsx)(jO.X, {
+           }), hU.map((UU => (0, aU.jsx)(XU.Z, {
```

#### 142. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2678` → after: `L2678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2678) · [Before (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2678)

```diff
-               children: [uO("studio:replaysNoMatch"), (0, xO.jsx)(jO.X, {
+               children: [KU("studio:replaysNoMatch"), (0, aU.jsx)(XU.Z, {
```

#### 143. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2691` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/343.js#L2691) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/343.js#L2691)

```diff
-           }), null !== XO && (0, xO.jsxs)(iM.b, {
+           }), null !== zU && (0, aU.jsxs)(Be.c, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (138 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L1)

```diff
- /*! For license information please see kq0h7.344.d164f72e.chunk.js.LICENSE.txt */
+ /*! For license information please see a7xjci.344.6574e76a.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L5)

```diff
-   43712: (OO, DO, MO) => {
+   44058: (UU, jU, eU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7-L10` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L7-L10) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L7-L10)

```diff
-       c: () => jI,
-       f: () => eI,
-       g: () => yI,
-       h: () => uk
+       e: () => Zp,
+       i: () => rp,
+       j: () => Yp,
+       m: () => uT
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L83)

```diff
-       const TO = `${OO}.${String(MO)}`;
+       const nU = `${UU}.${String(eU)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L200-L201) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L200-L201)

```diff
-             const MO = ["@import", `url(${JSON.stringify(OO.href)})`];
-             return "" === OO.layerName ? MO.push("layer") : OO.layerName && MO.push(`layer(${OO.layerName})`), OO.supportsText && MO.push(`supports(${OO.supportsText})`), OO.media.length && MO.push(OO.media.mediaText), MO.join(" ") + ";"
+             const eU = ["@import", `url(${JSON.stringify(UU.href)})`];
+             return "" === UU.layerName ? eU.push("layer") : UU.layerName && eU.push(`layer(${UU.layerName})`), UU.supportsText && eU.push(`supports(${UU.supportsText})`), UU.media.length && eU.push(UU.media.mediaText), eU.join(" ") + ";"
```

#### 6. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L250)

```diff
-         const MO = this.fW(OO);
+         const eU = this.sG(UU);
```

#### 7. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L309-L311` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L309-L311) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L309-L311)

```diff
-         if (fO.test(uO) || NO.test(uO)) return `url(${kO}${uO}${kO})`;
-         if (lO.test(uO)) return `url(${kO}${uO}${kO})`;
-         if ("/" === uO[0]) return `url(${kO}${function(OO){let DO="";return DO=OO.indexOf("//")>-1?OO.split("/").slice(0,3).join("/"):OO.split("/")[0],DO=DO.split("?")[0],DO}(DO)+uO}${kO})`;
+         if (YU.test(KU) || IU.test(KU)) return `url(${TU}${KU}${TU})`;
+         if (GU.test(KU)) return `url(${TU}${KU}${TU})`;
+         if ("/" === KU[0]) return `url(${TU}${function(UU){let jU="";return jU=UU.indexOf("//")>-1?UU.split("/").slice(0,3).join("/"):UU.split("/")[0],jU=jU.split("?")[0],jU}(jU)+KU}${TU})`;
```

#### 8. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L318)

```diff
-         return `url(${kO}${LO.join("/")}${QO}${kO})`
+         return `url(${TU}${uU.join("/")}${qU}${TU})`
```

#### 9. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L322)

```diff
-       hO = new RegExp(`${qO}|\\b(0)px?`, "g"),
+       yU = new RegExp(`${VU}|\\b(0)px?`, "g"),
```

#### 10. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L444)

```diff
-       }(OO, TO) : "style" === MO ? dO(TO, OD(OO)) : "object" === DO && "data" === MO ? GO(OO, TO) : TO : TO
+       }(UU, nU) : "style" === eU ? hU(nU, Uj(UU)) : "object" === jU && "data" === eU ? PU(UU, nU) : nU : nU
```

#### 11. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L472)

```diff
-             if (SO.closest(`.${DO}`)) return !0
+             if (FU.closest(`.${jU}`)) return !0
```

#### 12. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L609) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L609)

```diff
-                     console.warn(`Cannot inline img src=${TO}! Error: ${OO}`)
+                     console.warn(`Cannot inline img src=${nU}! Error: ${UU}`)
```

#### 13. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L611)

```diff
-                   "anonymous" === DO.crossOrigin && (SO ? XO.crossOrigin = SO : DO.removeAttribute("crossorigin"))
+                   "anonymous" === jU.crossOrigin && (FU ? zU.crossOrigin = FU : jU.removeAttribute("crossorigin"))
```

#### 14. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L627-L628` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L627-L628) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L627-L628)

```diff
-                 rr_width: `${DO}px`,
-                 rr_height: `${MO}px`
+                 rr_width: `${jU}px`,
+                 rr_height: `${eU}px`
```

#### 15. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L978` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L978) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L978)

```diff
-         Object.defineProperty(MO, DO, TO.get ? TO : {
+         Object.defineProperty(eU, jU, nU.get ? nU : {
```

#### 16. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1280` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L1280) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L1280)

```diff
-           "parent" === TO && "object" === IO ? DO && (MO[TO] = DO) : "source" === TO ? MO[TO] = SO : Array.isArray(SO) ? MO[TO] = SO.map((OO => HO(OO, MO))) : ("object" === IO && null !== SO && (SO = HO(SO)), MO[TO] = SO)
+           "parent" === nU && "object" === pU ? jU && (eU[nU] = jU) : "source" === nU ? eU[nU] = FU : Array.isArray(FU) ? eU[nU] = FU.map((UU => OU(UU, eU))) : ("object" === pU && null !== FU && (FU = OU(FU)), eU[nU] = FU)
```

#### 17. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1297` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L1297) · [Before (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L1297)

```diff
-             OO.stack = OO.stack.replace(/\n\s{4}at /, `$&${DO.input.from}:${DO.start.line}:${DO.start.column}$&`)
+             UU.stack = UU.stack.replace(/\n\s{4}at /, `$&${jU.input.from}:${jU.start.line}:${jU.start.column}$&`)
```

#### 18. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L1350)

```diff
-             get: (OO, DO) => "proxyOf" === DO ? OO : "root" === DO ? () => OO.root().toProxy() : OO[DO],
+             get: (UU, jU) => "proxyOf" === jU ? UU : "root" === jU ? () => UU.root().toProxy() : UU[jU],
```

#### 19. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1627` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L1627) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L1627)

```diff
-           if (null === OO || "undefined" === typeof OO || "object" === typeof OO && !OO.toString) throw new Error(`PostCSS received ${OO} instead of CSS string`);
+           if (null === UU || "undefined" === typeof UU || "object" === typeof UU && !UU.toString) throw new Error(`PostCSS received ${UU} instead of CSS string`);
```

#### 20. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L1662) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L1662)

```diff
-           }, aO.source, aO.file, uO.plugin) : new kO(OO, void 0 === HO ? DO : {
+           }, wU.source, wU.file, KU.plugin) : new TU(UU, void 0 === OU ? jU : {
```

#### 21. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1665` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L1665) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L1665)

```diff
-           }, void 0 === HO ? MO : {
+           }, void 0 === OU ? eU : {
```

#### 22. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L1707)

```diff
-           return /^\w+:\/\//.test(OO) ? OO : HO(this.map.consumer().sourceRoot || this.map.root || ".", OO)
+           return /^\w+:\/\//.test(UU) ? UU : OU(this.map.consumer().sourceRoot || this.map.root || ".", UU)
```

#### 23. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L1990) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L1990)

```diff
-             get: (OO, DO) => "proxyOf" === DO ? OO : OO[DO] ? "each" === DO || "string" === typeof DO && DO.startsWith("walk") ? function() {
+             get: (UU, jU) => "proxyOf" === jU ? UU : UU[jU] ? "each" === jU || "string" === typeof jU && jU.startsWith("walk") ? function() {
```

#### 24. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2001` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2001) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2001)

```diff
-           return "number" === typeof OO ? OO : (OO.proxyOf && (OO = OO.proxyOf), this.proxyOf.nodes.indexOf(OO))
+           return "number" === typeof UU ? UU : (UU.proxyOf && (UU = UU.proxyOf), this.proxyOf.nodes.indexOf(UU))
```

#### 25. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2365-L2369` → after: `L2365-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2365-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2365-L2369) · [Before (L2365-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2365-L2369)

```diff
-                   case SO:
-                   case HO:
-                   case uO:
-                   case kO:
-                   case IO:
+                   case FU:
+                   case OU:
+                   case KU:
+                   case TU:
+                   case pU:
```

#### 26. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2376-L2382` → after: `L2376-L2382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2376-L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2376-L2382) · [Before (L2376-L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2376-L2382)

```diff
-                   case aO:
-                   case QO:
-                   case zO:
-                   case EO:
-                   case XO:
-                   case PO:
-                   case gO: {
+                   case wU:
+                   case qU:
+                   case lU:
+                   case JU:
+                   case zU:
+                   case WU:
+                   case AU: {
```

#### 27. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2387)

```diff
-                   case LO:
+                   case uU:
```

#### 28. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2403-L2404` → after: `L2403-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2403-L2404) · [Before (L2403-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2403-L2404)

```diff
-                   case OO:
-                   case DO:
+                   case UU:
+                   case jU:
```

#### 29. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2418` → after: `L2418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2418) · [Before (L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2418)

```diff
-                   case pO:
+                   case fU:
```

#### 30. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2421` → after: `L2421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2421) · [Before (L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2421)

```diff
-                   case MO:
+                   case eU:
```

#### 31. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2469) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2469)

```diff
-                 HO.source.end = this.gC(OO[2]), HO.source.end.offset++, this.semicolon = !0;
+                 OU.source.end = this.jR(UU[2]), OU.source.end.offset++, this.semicolon = !0;
```

#### 32. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2479` → after: `L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2479) · [Before (L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2479)

```diff
-                   MO && (HO.source.end = this.gC(MO[3] || MO[2]), HO.source.end.offset++)
+                   eU && (OU.source.end = this.jR(eU[3] || eU[2]), OU.source.end.offset++)
```

#### 33. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2491` → after: `L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2491) · [Before (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2491)

```diff
-           HO.raws.between = this.spacesAndCommentsFromEnd(kO), kO.length ? (HO.raws.afterName = this.spacesAndCommentsFromStart(kO), this.raw(HO, "params", kO), IO && (OO = kO[kO.length - 1], HO.source.end = this.gC(OO[3] || OO[2]), HO.source.end.offset++, this.spaces = HO.raws.b … [truncated]
+           OU.raws.between = this.spacesAndCommentsFromEnd(TU), TU.length ? (OU.raws.afterName = this.spacesAndCommentsFromStart(TU), this.raw(OU, "params", TU), pU && (UU = TU[TU.length - 1], OU.source.end = this.jR(UU[3] || UU[2]), OU.source.end.offset++, this.spaces = OU.raws.b … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2516` → after: `L2516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2516) · [Before (L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2516)

```diff
-           this.init(DO, OO[2]), DO.source.end = this.gC(OO[3] || OO[2]), DO.source.end.offset++;
+           this.init(jU, UU[2]), jU.source.end = this.jR(UU[3] || UU[2]), jU.source.end.offset++;
```

#### 35. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2531` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2531) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2531)

```diff
-           for (";" === HO[0] && (this.semicolon = !0, DO.pop()), TO.source.end = this.gC(HO[3] || HO[2] || function(OO) {
+           for (";" === OU[0] && (this.semicolon = !0, jU.pop()), nU.source.end = this.jR(OU[3] || OU[2] || function(UU) {
```

#### 36. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2539` → after: `L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2539) · [Before (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2539)

```diff
-           for (TO.source.start = this.gC(DO[0][2]), TO.prop = ""; DO.length;) {
+           for (nU.source.start = this.jR(jU[0][2]), nU.prop = ""; jU.length;) {
```

#### 37. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2588` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2588) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2588)

```diff
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.gC(OO … [truncated]
+           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.jR(UU … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2591) · [Before (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2591)

```diff
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.gC(this.tokenizer.positio … [truncated]
+           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.jR(this.tokenizer.positio … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2610` → after: `L2610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2610) · [Before (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2610)

```diff
-             start: this.gC(DO)
+             start: this.jR(jU)
```

#### 40. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2883` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2883) · [Before (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2883)

```diff
-                 if (!QO[MO] && /^[A-Z]/.test(MO)) throw new Error(`Unknown event ${MO} in ${DO.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
+                 if (!qU[eU] && /^[A-Z]/.test(eU)) throw new Error(`Unknown event ${eU} in ${jU.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
```

#### 41. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L2886` → after: `L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L2886) · [Before (L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L2886)

```diff
-                     for (let TO in DO[MO]) OO(DO, "*" === TO ? MO : MO + "-" + TO.toLowerCase(), DO[MO][TO]);
+                     for (let nU in jU[eU]) UU(jU, "*" === nU ? eU : eU + "-" + nU.toLowerCase(), jU[eU][nU]);
```

#### 42. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3278` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L3278) · [Before (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L3278)

```diff
-       }, pO.stringify = HO, pO.parse = zO, pO.fromJSON = IO, pO.list = EO, pO.comment = OO => new aO(OO), pO.atRule = OO => new QO(OO), pO.decl = OO => new DO(OO), pO.rule = OO => new PO(OO), pO.root = OO => new xO(OO), pO.document = OO => new uO(OO), pO.CssSyntaxError = OO, pO.D … [truncated]
+       }, fU.stringify = OU, fU.parse = lU, fU.fromJSON = pU, fU.list = JU, fU.comment = UU => new wU(UU), fU.atRule = UU => new qU(UU), fU.decl = UU => new jU(UU), fU.rule = UU => new WU(UU), fU.root = UU => new aU(UU), fU.document = UU => new KU(UU), fU.CssSyntaxError = UU, fU.D … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3280` → after: `L3280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L3280) · [Before (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L3280)

```diff
-     oM.stringify, oM.fromJSON, oM.plugin, oM.parse, oM.list, oM.document, oM.comment, oM.atRule, oM.rule, oM.decl, oM.root, oM.CssSyntaxError, oM.Declaration, oM.YTO, oM.Processor, oM.Document, oM.Comment, oM.Warning, oM.AtRule, oM.Result, oM.Input, oM.Rule, oM.Root, oM.Node;
+     be.stringify, be.fromJSON, be.plugin, be.parse, be.list, be.document, be.comment, be.atRule, be.rule, be.decl, be.root, be.CssSyntaxError, be.Declaration, be.inU, be.Processor, be.Document, be.Comment, be.Warning, be.AtRule, be.Result, be.Input, be.Rule, be.Root, be.Node;
```

#### 44. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3461` → after: `L3461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L3461) · [Before (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L3461)

```diff
-             } else "rr_mediaPlaybackRate" === DO && "number" === typeof MO ? HO.playbackRate = MO : "rr_mediaMuted" === DO && "boolean" === typeof MO ? HO.muted = MO : "rr_mediaLoop" === DO && "boolean" === typeof MO ? HO.loop = MO : "rr_mediaVolume" === DO && "number" === typeof … [truncated]
+             } else "rr_mediaPlaybackRate" === jU && "number" === typeof eU ? OU.playbackRate = eU : "rr_mediaMuted" === jU && "boolean" === typeof eU ? OU.muted = eU : "rr_mediaLoop" === jU && "boolean" === typeof eU ? OU.loop = eU : "rr_mediaVolume" === jU && "number" === typeof … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3469` → after: `L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L3469) · [Before (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L3469)

```diff
-           return "input" !== SO && "textarea" !== SO || HO.setAttribute("autocomplete", "off"), HO
+           return "input" !== FU && "textarea" !== FU || OU.setAttribute("autocomplete", "off"), OU
```

#### 46. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L3492` → after: `L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/344.js#L3492) · [Before (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/344.js#L3492)

```diff
-         const DO = TO.fW(OO.id),
+         const jU = nU.sG(UU.id),
```
