# Changed — Bundle Modifications Report (Part 016 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `16 / 73` (**308** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L21-L25` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L658-L659) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L21-L25)

```diff
-       remove(XX) {
-         for (const RX in this.attached) {
-           const CX = this.attached[RX];
-           if (CX === XX) return CX.detachControl(), CX.camera = null, delete this.attached[RX], void this.rebuildInputCheck()
-         }
+       resetRotationVelocity() {
+         this._rotationVelocity.pCC(0), this.rotationAccumulatedPixels.pCC(0)
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L27-L31` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L661-L662) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L27-L31)

```diff
-       removeByType(XX) {
-         for (const RX in this.attached) {
-           const CX = this.attached[RX];
-           CX.getClassName() === XX && (CX.detachControl(), CX.camera = null, delete this.attached[RX], this.rebuildInputCheck())
-         }
+       resetPanVelocity() {
+         this._panVelocity.pCC(0), this.panAccumulatedPixels.pCC(0)
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L33-L37` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L664-L665) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L33-L37)

```diff
-       _addCheckInputs(XX) {
-         const RX = this.checkInputs;
-         return () => {
-           RX(), XX()
-         }
+       resetZoomVelocity() {
+         this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L39-L40` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L667-L668) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L39-L40)

```diff
-       attachInput(XX) {
-         this.attachedToElement && XX.attachControl(this.noPreventDefault)
+       get isInterpolating() {
+         return !!this._behavior?.isInterpolating
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L42-L46` → after: `L670-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L670-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L670-L718) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L42-L46)

```diff
-       attachElement() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           XX = !nX.c.ForceAttachControlToAlwaysPreventDefault && XX, this.attachedToElement = !0, this.noPreventDefault = XX;
-           for (const RX in this.attached) this.attached[RX].attachControl(XX)
+       getFrameIndependentDecay(CC) {
+         const DC = this._scene.eQ().getDeltaTime(),
+           lC = this._getEffectiveDeltaMs(DC),
+           oC = 1e3 / this.referenceFrameRate;
+         return Math.pow(CC, lC / oC)
+       }
+       getFrameIndependentInputScale(CC) {
+         const DC = 1 - CC;
+         if (DC <= 0) return 1;
+         return (1 - this.getFrameIndependentDecay(CC)) / DC
+       }
+       _getEffectiveDeltaMs(CC) {
+         return CC > 0 ? CC : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+       }
+       _calculateCurrentVelocity(CC, DC, lC) {
+         let oC = CC;
+ ... (33 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L49-L52` → after: `L721-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L721-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L721-L728) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L49-L52)

```diff
-       detachElement() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const RX in this.attached) this.attached[RX].detachControl(), XX && (this.attached[RX].camera = null);
-         this.attachedToElement = !1
+       getEntries(CC, DC, lC) {
+         const oC = [],
+           aC = this.inputMap;
+         for (let PC = 0; PC < aC.length; PC++) {
+           const AC = aC[PC];
+           AC.source === CC && AC.interaction === DC && this._entryConditionsMatch(AC, lC) && oC.push(AC)
+         }
+         return oC
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L54-L58` → after: `L730-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L730-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L730-L757) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L54-L58)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const XX in this.attached) {
-           const RX = this.attached[XX];
-           RX.checkInputs && (this.checkInputs = this._addCheckInputs(RX.checkInputs.bind(RX)))
+       addEntry(CC) {
+         const DC = this._entrySpecificity(CC);
+         let lC = this.inputMap.length;
+         for (let oC = 0; oC < this.inputMap.length; oC++)
+           if (this._entrySpecificity(this.inputMap[oC]) < DC) {
+             lC = oC;
+             break
+           } this.inputMap.splice(lC, 0, CC)
+       }
+       setInteraction(CC, DC, lC) {
+         const oC = this.resolveInteraction(CC, DC);
+         return oC && this._entryCoversAllConditionsOf(oC, DC) ? (oC.interaction = lC, !0) : (this.addEntry({
+           source: CC,
+           ...DC ?? {},
+           interaction: lC
+         }), !0)
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L61-L62` → after: `L761-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L761-L768) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       setInteractions(CC, DC, lC) {
+         let oC = 0;
+         const aC = this.inputMap;
+         for (let PC = 0; PC < aC.length; PC++) {
+           const AC = aC[PC];
+           AC.source === CC && this._entryMatches(AC, DC) && (AC.interaction = lC, oC++)
+         }
+         return oC
```

#### 13. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L64-L69` → after: `L770-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L770-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L770-L779) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L64-L69)

```diff
-       serialize(XX) {
-         const RX = {};
-         for (const CX in this.attached) {
-           const XX = this.attached[CX],
-             fX = aX.d.Serialize(XX);
-           RX[XX.getClassName()] = fX
+       _entryMatches(CC, DC) {
+         switch (CC.source) {
+           case "pointer":
+             return (void 0 === CC.button || CC.button === DC?.button) && this._matchModifiers(CC.modifiers, DC?.modifiers);
+           case "wheel":
+             return this._matchModifiers(CC.modifiers, DC?.modifiers);
+           case "touch":
+             return void 0 === CC.touchCount || CC.touchCount === DC?.touchCount;
+           case "keyboard":
+             return (void 0 === CC.key || (Array.isArray(CC.key) ? -1 !== CC.key.indexOf(DC?.key ?? -1) : CC.key === DC?.key)) && this._matchModifiers(CC.modifiers, DC?.modifiers)
```

#### 14. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L73-L90` → after: `L782-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L782-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L782-L794) · [Before (L73-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L73-L90)

```diff
-       parse(XX) {
-         const RX = XX.inputsmgr;
-         if (RX) {
-           this.clear();
-           for (const XX in RX) {
-             const CX = AX[XX];
-             if (CX) {
-               const fX = RX[XX],
-                 nX = aX.d.Parse((() => new CX), fX, null);
-               this.add(nX)
-             }
-           }
-         } else
-           for (const CX in this.attached) {
-             const RX = AX[this.attached[CX].getClassName()];
-             if (RX) {
- ... (2 more removed lines; see GitHub link above)
+       _entryConditionsMatch(CC, DC) {
+         if (!DC) return !0;
+         switch (CC.source) {
+           case "pointer":
+             return (!("button" in DC) || CC.button === DC.button) && (!("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers));
+           case "wheel":
+             return !("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers);
+           case "touch":
+             return !("touchCount" in DC) || CC.touchCount === DC.touchCount;
+           case "keyboard":
+             if ("key" in DC) {
+               if (void 0 === CC.key) return void 0 === DC.key;
+               if (void 0 === DC.key || (Array.isArray(CC.key) ? -1 === CC.key.indexOf(DC.key) : CC.key !== DC.key)) return !1
```

#### 15. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L92` → after: `L796-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L796-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L796-L808) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L92)

```diff
-           }
+             return !("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers)
+         }
+       }
+       _entrySpecificity(CC) {
+         let DC = 0;
+         return "button" in CC && void 0 !== CC.button && DC++, "key" in CC && void 0 !== CC.key && DC++, "touchCount" in CC && void 0 !== CC.touchCount && DC++, "modifiers" in CC && CC.modifiers && DC++, DC
+       }
+       _matchModifiers(CC, DC) {
+         return !CC || (void 0 === CC.ctrl || CC.ctrl === (DC?.ctrl ?? !1)) && ((void 0 === CC.shift || CC.shift === (DC?.shift ?? !1)) && (void 0 === CC.alt || CC.alt === (DC?.alt ?? !1)))
+       }
+       _entryModifiersMatch(CC, DC) {
+         if (!DC) return !CC;
+         return void 0 !== DC.ctrl || void 0 !== DC.shift || void 0 !== DC.alt ? (void 0 === DC.ctrl || CC?.ctrl === DC.ctrl) && ((void 0 === DC.shift || CC?.shift === DC.shift) && (void 0 === DC.alt || CC?.alt === DC.alt)) : !CC || void 0 === CC.ctrl && void 0 === CC.shift && voi … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L96` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L812) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L96)

```diff
-   43152: (XX, RX, CX) => {
+   42752: (CC, DC, lC) => {
```

#### 17. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L98` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L814-L815) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L98)

```diff
-       b: () => TX
+       d: () => iC,
+       f: () => rC
```

#### 18. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L100-L115` → after: `L817-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L817-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L817-L857) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L100-L115)

```diff
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(41873),
-       AX = CX(38547),
-       oX = CX(41962),
-       iX = CX(42447),
-       LX = CX(38593),
-       cX = CX(38580),
-       dX = CX(41994),
-       hX = CX(41806),
-       PX = CX(40278),
-       GX = CX(42016),
-       NX = CX(39424),
-       eX = CX(42054);
-     var bX = CX(41880);
-     let QX = !1;
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(42756),
+       AC = lC(39144),
+       KC = lC(39147),
+       LC = lC(42772),
+       vC = lC(42763),
+       bC = lC(42774),
+       cC = lC(42778);
+     class hC extends bC.d {
+       constructor(CC, DC, lC) {
+         super(CC, DC, lC), this.input = new cC.e({
+           translate: (CC, DC, lC) => {
+             this.panAccumulatedPixels.x += CC, this.panAccumulatedPixels.y += DC, this.panAccumulatedPixels.z += lC
+           },
+           rotate: (CC, DC) => {
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L118-L125` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L860) · [Before (L118-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L118-L125)

```diff
-         let RX, CX, LX, TX, uX, jX, SX, zX, WX, ZX = oX.c,
-           JX = [],
-           pX = [],
-           BX = [],
-           VX = [],
-           MX = [],
-           UX = [],
-           FX = [],
+         let DC, lC, vC, bC, cC = PC.d,
```

#### 20. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L135-L243` → after: `L870-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L870-L871) · [Before (L135-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L135-L243)

```diff
-           set boundingBoxSize(XX) {
-             if (this._boundingBoxSize && this._boundingBoxSize.equals(XX)) return;
-             this._boundingBoxSize = XX;
-             const RX = this.Bx();
-             RX && RX.markAllMaterialsAsDirty(1)
-           }
-           get boundingBoxSize() {
-             return this._boundingBoxSize
-           }
-           set rotationY(XX) {
-             this._rotationY = XX, this.setReflectionTextureMatrix(AX.b.RotationY(this._rotationY))
-           }
-           get rotationY() {
-             return this._rotationY
-           }
-           get noMipmap() {
- ... (93 more removed lines; see GitHub link above)
+           get inertia() {
+             return this._targetInertia
```

#### 21. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L245-L302` → after: `L873-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L873-L874) · [Before (L245-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L245-L302)

```diff
-           getClassName() {
-             return "CubeTexture"
-           }
-           updateURL(XX) {
-             let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-               oX = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               iX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
-             this.name && !this.name.startsWith("data:") || (this.name = XX), this.url = XX, RX && (this._forcedExtension = RX);
-             const LX = XX.lastIndexOf("."),
-               cX = RX || (LX > -1 ? XX.substring(LX).toLowerCase() : ""),
-               dX = 0 === cX.indexOf(".dds"),
- ... (42 more removed lines; see GitHub link above)
+           set inertia(CC) {
+             this._targetInertia = CC, this.movement && (this.movement.panInertia = CC, this.movement.rotationInertia = CC)
```

#### 22. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L304-L311` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L876-L877) · [Before (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L304-L311)

```diff
-           clone() {
-             let RX = 0;
-             const CX = this.irradianceTexture,
-               fX = dX.d.Clone((() => {
-                 const CX = new XX(this.url, this.Bx() || this._getEngine(), this._extensions, this._noMipmap, this._files);
-                 return RX = CX.uniqueId, CX
-               }), this);
-             return fX.uniqueId = RX, CX && !this.irradianceTexture && (this.irradianceTexture = CX), fX
+           constructor(CC, DC, lC) {
+             super(CC, DC, lC, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new AC.k(0, 0, 0), this.cameraRotation = new AC.i(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, oC.k)(this, rC, !1), this.rotation =  … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L313-L346` → after: `L879-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L879-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L879-L949) · [Before (L313-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L313-L346)

```diff
-         }, (() => {
-           const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZX[Symbol.metadata] ?? null) : void 0;
-           RX = [(0, aX.H)()], CX = [(0, aX.G)()], LX = [(0, aX.G)()], TX = [(0, aX.H)("rotationY")], uX = [(0, aX.H)("files")], jX = [(0, aX.H)("forcedExtension")], SX = [(0, aX.H)("extensions")], zX = [(0, aX.r)("textureMatrix")], WX = [(0, aX.r)("textureMatrixRefraction")], (0, … [truncated]
-             kind: "getter",
-             name: "boundingBoxSize",
-             static: !1,
-             private: !1,
-             access: {
-               has: XX => "boundingBoxSize" in XX,
-               get: XX => XX.boundingBoxSize
-             },
-             metadata: nX
-           }, null, JX), (0, fX.j)(XX, null, TX, {
-             kind: "setter",
-             name: "rotationY",
-             static: !1,
- ... (18 more removed lines; see GitHub link above)
+           getFrontPosition(CC) {
+             this.getWorldMatrix();
+             const DC = AC.g.tQ[0],
+               lC = AC.g.tQ[1];
+             return lC.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(lC, DC), DC.scaleInPlace(CC), this.globalPosition.add(DC)
+           }
+           _getLockedTargetPosition() {
+             if (!this.lockedTarget) return null;
+             if (this.lockedTarget.absolutePosition) {
+               const CC = this.lockedTarget;
+               CC.computeWorldMatrix().getTranslationToRef(CC.absolutePosition)
+             }
+             return this.lockedTarget.absolutePosition || this.lockedTarget
+           }
+           storeState() {
+             return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
+ ... (55 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L348-L359` → after: `L951-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L951-L952) · [Before (L348-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L348-L359)

```diff
-             },
-             metadata: nX
-           }, pX, BX), (0, fX.j)(null, null, CX, {
-             kind: "field",
-             name: "boundingBoxPosition",
-             static: !1,
-             private: !1,
-             access: {
-               has: XX => "boundingBoxPosition" in XX,
-               get: XX => XX.boundingBoxPosition,
-               set: (XX, RX) => {
-                 XX.boundingBoxPosition = RX
+               if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.mF(this._deferredRotationUpdate), this.rotationQuaternion) {
+                 this._deferredRotationUpdate.lengthSquared() && (AC.e.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 :  … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L361-L372` → after: `L954-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L954-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L954-L991) · [Before (L361-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L361-L372)

```diff
-             },
-             metadata: nX
-           }, VX, MX), (0, fX.j)(null, null, uX, {
-             kind: "field",
-             name: "_files",
-             static: !1,
-             private: !1,
-             access: {
-               has: XX => "_files" in XX,
-               get: XX => XX._files,
-               set: (XX, RX) => {
-                 XX._files = RX
+             }
+             this.cameraDirection.pCC(0), this.cameraRotation.set(0, 0), super._checkInputs()
+           }
+           _updateCameraRotationMatrix() {
+             this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : AC.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
+           }
+           _rotateUpVectorWithCameraRotationMatrix() {
+             return AC.k.TransformNormalToRef(AC.k.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+           }
+           _getViewMatrix() {
+             return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuat … [truncated]
+           }
+           _computeViewMatrix(CC, DC, lC) {
+             if (this.YV().useRightHandedSystem ? AC.d.LookAtRHToRef(CC, DC, lC, this._viewMatrix) : AC.d.LookAtLHToRef(CC, DC, lC, this._viewMatrix), this.parent) {
+               const CC = this.parent.getWorldMatrix();
+               this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(CC, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+ ... (22 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L374-L376` → after: `L993-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L993-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L993-L1008) · [Before (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L374-L376)

```diff
-             },
-             metadata: nX
-           }, UX, FX), (0, fX.j)(null, null, jX, {
+               case PC.d.RIG_MODE_VR:
+                 CC.rotationQuaternion && DC.rotationQuaternion && this.rotationQuaternion ? (CC.rotationQuaternion.mF(this.rotationQuaternion), DC.rotationQuaternion.mF(this.rotationQuaternion)) : (CC.rotation.mF(this.rotation), DC.rotation.mF(this.rotation)), CC.position.mF(this … [truncated]
+             }
+             super._updateRigCameras()
+           }
+           _getRigCamPositionAndTarget(DC, lC) {
+             this.getTarget().subtractToRef(this.position, CC._TargetFocalPoint), CC._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
+             const oC = CC._TargetFocalPoint.addInPlace(this.position);
+             AC.d.TranslationToRef(-oC.x, -oC.y, -oC.z, CC._TargetTransformMatrix), CC._TargetTransformMatrix.multiplyToRef(AC.d.RotationAxis(lC.upVector, DC), CC._RigCamTransformMatrix), AC.d.TranslationToRef(oC.x, oC.y, oC.z, CC._TargetTransformMatrix), CC._RigCamTransformMatrix … [truncated]
+           }
+           getClassName() {
+             return "TargetCamera"
+           }
+         }, (() => {
+           const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(cC[Symbol.metadata] ?? null) : void 0;
+           DC = [(0, aC.J)()], lC = [(0, aC.F)()], vC = [(0, aC.J)()], bC = [(0, aC.x)("lockedTargetId")], (0, oC.g)(null, null, DC, {
```

#### 27. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L378` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1010) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L378)

```diff
-             name: "_forcedExtension",
+             name: "updateUpVectorFromRotation",
```

#### 28. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L382-L383` → after: `L1014-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1014-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1014-L1015) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L382-L383)

```diff
-               has: XX => "_forcedExtension" in XX,
-               get: XX => XX._forcedExtension,
+               has: CC => "updateUpVectorFromRotation" in CC,
+               get: CC => CC.updateUpVectorFromRotation,
```

#### 29. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L385` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1017) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L385)

```diff
-                 XX._forcedExtension = RX
+                 CC.updateUpVectorFromRotation = DC
```

#### 30. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L389` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1021) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L389)

```diff
-           }, xX, yX), (0, fX.j)(null, null, SX, {
+           }, rC, yC), (0, oC.g)(null, null, lC, {
```

#### 31. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L391` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1023) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L391)

```diff
-             name: "_extensions",
+             name: "rotation",
```

#### 32. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L395-L396` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1027-L1028) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L395-L396)

```diff
-               has: XX => "_extensions" in XX,
-               get: XX => XX._extensions,
+               has: CC => "rotation" in CC,
+               get: CC => CC.rotation,
```

#### 33. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L398` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1030) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L398)

```diff
-                 XX._extensions = RX
+                 CC.rotation = DC
```

#### 34. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L402` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1034) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L402)

```diff
-           }, kX, mX), (0, fX.j)(null, null, zX, {
+           }, iC, XC), (0, oC.g)(null, null, vC, {
```

#### 35. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L404` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1036) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L404)

```diff
-             name: "_textureMatrix",
+             name: "speed",
```

#### 36. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L408-L409` → after: `L1040-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1040-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1040-L1041) · [Before (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L408-L409)

```diff
-               has: XX => "_textureMatrix" in XX,
-               get: XX => XX._textureMatrix,
+               has: CC => "speed" in CC,
+               get: CC => CC.speed,
```

#### 37. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L411` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1043) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L411)

```diff
-                 XX._textureMatrix = RX
+                 CC.speed = DC
```

#### 38. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L415` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1047) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L415)

```diff
-           }, vX, KX), (0, fX.j)(null, null, WX, {
+           }, RC, EC), (0, oC.g)(null, null, bC, {
```

#### 39. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L417` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1049) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L417)

```diff
-             name: "_textureMatrixRefraction",
+             name: "lockedTarget",
```

#### 40. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L421-L422` → after: `L1053-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1053-L1054) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L421-L422)

```diff
-               has: XX => "_textureMatrixRefraction" in XX,
-               get: XX => XX._textureMatrixRefraction,
+               has: CC => "lockedTarget" in CC,
+               get: CC => CC.lockedTarget,
```

#### 41. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L424` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1056) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L424)

```diff
-                 XX._textureMatrixRefraction = RX
+                 CC.lockedTarget = DC
```

#### 42. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L434` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1066) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L434)

```diff
-         })(), XX
+         })(), CC._RigCamTransformMatrix = new AC.d, CC._TargetTransformMatrix = new AC.d, CC._TargetFocalPoint = new AC.k, CC
```

#### 43. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L438-L441` → after: `L1070-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1070-L1071) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L438-L441)

```diff
-     function jX(XX, RX, CX) {
-       let fX = "";
-       for (const aX of XX) fX += aX;
-       return new TX(fX, RX, null, CX, XX)
+     function iC() {
+       yC || (yC = !0, vC.c.AddNodeConstructor("TargetCamera", ((CC, DC) => () => new rC(CC, AC.k.Zero(), DC))))
```

#### 44. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L444-L450` → after: `L1081-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1081-L1096) · [Before (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L444-L450)

```diff
-     function SX(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         fX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const aX = RX.useDelayedTextureLoading;
-       RX.useDelayedTextureLoading = !1;
-       const nX = new TX(XX, RX, null, !1, null, null, null, void 0, !0, CX, fX);
-       return RX.useDelayedTextureLoading = aX, nX
+     function PC() {
+       aC || (aC = !0, oC.c.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, oC.c.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, oC.c.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, oC.c.prototype.getAspectRatio = function(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const lC = CC.viewport;
+         return this.getRenderWidth(DC) * lC.width / (this.getRenderHeight(DC) * lC.height)
+       }, oC.c.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+       }, oC.c.prototype._verifyPointerLock = function() {
+         this._onPointerLockChange?.()
+       })
```

#### 45. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L453-L462` → after: `L1123-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1123-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1123-L1141) · [Before (L453-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L453-L462)

```diff
-     function zX(XX, RX, CX) {
-       const fX = dX.d.Parse((() => {
-         let fX = !1;
-         return XX.prefiltered && (fX = XX.prefiltered), new TX(CX + (XX.url ?? XX.name), RX, XX.extensions, !1, XX.files || null, null, null, void 0, fX, XX.forcedExtension)
-       }), XX, RX);
-       if (XX.boundingBoxPosition && (fX.boundingBoxPosition = AX.r.FromArray(XX.boundingBoxPosition)), XX.boundingBoxSize && (fX.boundingBoxSize = AX.r.FromArray(XX.boundingBoxSize)), XX.animations)
-         for (let aX = 0; aX < XX.animations.length; aX++) {
-           const RX = XX.animations[aX],
-             CX = (0, LX.e)("BABYLON.Animation");
-           CX && fX.animations.push(CX.Parse(RX))
+     function PC() {
+       aC || (aC = !0, oC.c.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, oC.c.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, oC.c.prototype.createRenderPassId = function(CC) {
+         const DC = ++oC.c._RenderPassIdCounter;
+         return this._renderPassNames[DC] = CC ?? "NONAME", DC
+       }, oC.c.prototype.releaseRenderPassId = function(CC) {
+         this._renderPassNames[CC] = void 0;
+         for (let DC = 0; DC < this.scenes.length; ++DC) {
+           const lC = this.scenes[DC];
+           for (let DC = 0; DC < lC.meshes.length; ++DC) {
+             const oC = lC.meshes[DC];
+             if (oC._releaseRenderPassId(CC), oC.PU)
+               for (let DC = 0; DC < oC.PU.length; ++DC) {
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L464` → after: `L1143-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1143-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1143-L1144) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L464)

```diff
-       return fX
+         this._onReleaseRenderPassObservable?.notifyObservers(CC)
+       })
```

#### 47. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L468` → after: `L1147-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1147-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1147-L1153) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L468)

```diff
-   43194: (XX, RX, CX) => {
+   42625: (CC, DC, lC) => {
+     var oC = lC(42633),
+       aC = lC(42421);
+     let PC = !1;
+     PC || (PC = !0, aC.c.GetCompatibleTextureLoader = oC.e)
+   },
+   42492: (CC, DC, lC) => {
```

#### 48. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L470` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1155) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L470)

```diff
-       d: () => LX
+       e: () => PC
```

#### 49. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L472-L476` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1157) · [Before (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L472-L476)

```diff
-     var fX = CX(40278),
-       aX = CX(42447),
-       nX = CX(41911),
-       AX = CX(41818),
-       oX = CX(41806);
+     var oC = lC(42366);
```

#### 50. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L478-L502` → after: `L1159-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1159-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1159-L1434) · [Before (L478-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L478-L502)

```diff
-     class LX extends aX.e {
-       constructor(XX, RX, CX) {
-         let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           LX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           cX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
-           dX = arguments.length > 6 ? arguments[6] : void 0;
-         const hX = !CX || CX._isScene;
-         super(null, hX ? CX : CX?.fe, hX ? !fX : CX, dX, LX, void 0, void 0, void 0, void 0, cX), iX || (iX = !0, AX.ThinEngine.prototype.createDynamicTexture = function(XX, RX, CX, fX) {
-           const aX = new oX.b(this, 4);
-           return aX.baseWidth = XX, aX.baseHeight = RX, CX && (XX = this.needPOTTextures ? (0, nX.h)(XX, this._caps.maxTextureSize) : XX, RX = this.needPOTTextures ? (0, nX.h)(RX, this._caps.maxTextureSize) : RX), aX.width = XX, aX.height = RX, aX.isReady = !1, aX.generateMipMaps … [truncated]
-         }, AX.ThinEngine.prototype.updateDynamicTexture = function(XX, RX, CX) {
-           let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-             aX = arguments.length > 4 ? arguments[4] : void 0,
-             nX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-           if (!XX) return;
-           const AX = this._gl,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function PC() {
+       aC || (aC = !0, oC.ThinEngine.prototype.setAlphaMode = function(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._alphaMode[lC] === CC) {
+           if (!DC) {
+             const DC = 0 === CC;
+             this.depthCullingState.depthMask !== DC && (this.depthCullingState.depthMask = DC)
+           }
+           return
+         }
+         const oC = 0 === CC;
+         this._alphaState.setAlphaBlend(!oC, lC), this._alphaState.setAlphaMode(CC, lC), DC || (this.depthCullingState.depthMask = oC), this._alphaMode[lC] = CC
+       })
+     }
+ ... (260 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L504` → after: `L1436-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1436-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1436-L1459) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L504)

```diff
-         if (RX.getContext) this._canvas = RX, this._ownCanvas = !1, this._texture = PX.createDynamicTexture(this._canvas.width, this._canvas.height, fX, LX);
+         const KC = this._getRGBABufferInternalSizedFormat(PC, lC, AC),
+           LC = this._getInternalFormat(lC),
+           vC = this._getWebGLTextureType(PC);
+         this._bindTextureDirectly(this._gl.TEXTURE_2D, CC, !0), this._unpackFlipY(void 0 === oC || !!oC), this._doNotHandleContextLost || (CC._bufferView = DC, CC.format = lC, CC.type = PC, CC.invertY = oC, CC._compression = aC), CC.width % 4 !== 0 && this._gl.pixelStorei(this._g … [truncated]
+       }, aC.ThinEngine.prototype.createRawTexture = function(CC, DC, lC, oC, aC, PC, KC) {
+         let LC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+           vC = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
+           bC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
+         const cC = new AC.c(this, 3);
+         cC.baseWidth = DC, cC.baseHeight = lC, cC.width = DC, cC.height = lC, cC.format = oC, cC.generateMipMaps = aC, cC.samplingMode = KC, cC.invertY = PC, cC._compression = LC, cC.type = vC, cC._useSRGBBuffer = this._getUseSRGBBuffer(bC, !aC), this._doNotHandleContextLost || ( … [truncated]
+         const hC = this._getSamplingParameters(KC, aC);
+         return this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MAG_FILTER, hC.mag), this._gl.texParameteri(this._gl.TEXTURE_2D, this._gl.TEXTURE_MIN_FILTER, hC.min), aC && this._gl.generateMipmap(this._gl.TEXTURE_2D), this._bindTextureDirectly(this._gl.TEXTURE_2D, nu … [truncated]
+       }, aC.ThinEngine.prototype.createRawCubeTexture = function(CC, DC, lC, oC, aC, PC, vC) {
+         let bC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
+         const cC = this._gl,
+           hC = new AC.c(this, 8);
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L506` → after: `L1461-L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1461-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1461-L1960) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L506)

```diff
-           this._canvas = PX.createCanvas(1, 1), this._ownCanvas = !0;
+           const CC = this._getRGBABufferInternalSizedFormat(oC),
+             DC = 0;
+           this._bindTextureDirectly(cC.TEXTURE_CUBE_MAP, hC, !0);
+           for (let lC = 0; lC < 6; lC++) bC ? cC.compressedTexImage2D(cC.TEXTURE_CUBE_MAP_POSITIVE_X + lC, DC, this.getCaps().s3tc[bC], hC.width, hC.height, 0, void 0) : cC.texImage2D(cC.TEXTURE_CUBE_MAP_POSITIVE_X + lC, DC, CC, hC.width, hC.height, 0, QC, kC, null);
+           this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
+         }
+         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, hC, !0), CC && aC && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
+         const iC = this._getSamplingParameters(vC, aC);
+         return cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_MAG_FILTER, iC.mag), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_MIN_FILTER, iC.min), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_WRAP_S, cC.CLAMP_TO_EDGE), cC.texParameteri(cC.TEXTURE_CUBE_MAP, cC.TEXTURE_ … [truncated]
+       }, aC.ThinEngine.prototype.updateRawCubeTexture = function(DC, lC, oC, aC, PC) {
+         let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+         DC._bufferViewArray = lC, DC.format = oC, DC.type = aC, DC.invertY = PC, DC._compression = AC;
+         const vC = this._gl,
+           bC = this._getWebGLTextureType(aC);
+         let cC = this._getInternalFormat(oC);
+ ... (484 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L508` → after: `L1962-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1962-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1962-L1975) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L508)

```diff
-           XX.width || 0 === XX.width ? this._texture = PX.createDynamicTexture(XX.width, XX.height, fX, LX) : this._texture = PX.createDynamicTexture(RX, RX, fX, LX)
+           "function" === typeof CC?.dispose && CC.dispose()
+         }
+       }(CC);
+       return lC || function(CC) {
+         const DC = Math.max(1, function(CC) {
+             const DC = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(CC || ""));
+             return DC ? Number(DC[1]) : 16
+           }(CC)),
+           lC = .8 * DC,
+           oC = .2 * DC;
+         return {
+           ascent: lC,
+           height: lC + oC,
+           descent: oC
```

#### 54. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L510-L511` → after: `L1977-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1977-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1977-L1989) · [Before (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L510-L511)

```diff
-         const GX = this.getSize();
-         this._canvas.width !== GX.width && (this._canvas.width = GX.width), this._canvas.height !== GX.height && (this._canvas.height = GX.height), this._context = this._canvas.getContext("2d")
+       }(CC)
+     }
+ 
+     function rC(CC) {
+       return Number.isFinite(CC.ascent) && Number.isFinite(CC.height) && Number.isFinite(CC.descent) && CC.height > 0
+     }
+ 
+     function yC(CC) {
+       if (CC.requestPointerLock) {
+         const DC = CC.requestPointerLock();
+         DC instanceof Promise ? DC.then((() => {
+           CC.focus()
+         })).catch((() => {})) : CC.focus()
```

#### 55. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L513-L514` → after: `L1991-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L1991-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L1991-L1998) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L513-L514)

```diff
-       getClassName() {
-         return "DynamicTexture"
+     }
+     var iC = lC(42472),
+       XC = lC(42417),
+       RC = lC(42475),
+       EC = lC(42484);
+     class xC extends PC.ThinEngine {
+       static get NpmPackage() {
+         return hC.c.NpmPackage
```

#### 56. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L516-L517` → after: `L2000-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2000-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2000-L2001) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L516-L517)

```diff
-       get canRescale() {
-         return !0
+       static get Version() {
+         return hC.c.Version
```

#### 57. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L519-L520` → after: `L2003-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2003-L2004) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L519-L520)

```diff
-       _recreate(XX) {
-         this._canvas.width = XX.width, this._canvas.height = XX.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(XX.width, XX.height, this._generateMipMaps, this.samplingMode)
+       static get Instances() {
+         return aC.b.Instances
```

#### 58. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L522-L524` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2006-L2007) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L522-L524)

```diff
-       scale(XX) {
-         const RX = this.getSize();
-         RX.width *= XX, RX.height *= XX, this._recreate(RX)
+       static get LastCreatedEngine() {
+         return aC.b.LastCreatedEngine
```

#### 59. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L526-L528` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2009-L2010) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L526-L528)

```diff
-       scaleTo(XX, RX) {
-         const CX = this.getSize();
-         CX.width = XX, CX.height = RX, this._recreate(CX)
+       static get LastCreatedScene() {
+         return aC.b.LastCreatedScene
```

#### 60. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L530-L531` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2012-L2013) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L530-L531)

```diff
-       getContext() {
-         return this._context
+       static DefaultLoadingScreenFactory(CC) {
+         return hC.c.DefaultLoadingScreenFactory(CC)
```

#### 61. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L533-L535` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2015-L2016) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L533-L535)

```diff
-       clear(XX) {
-         const RX = this.getSize();
-         XX && (this._context.fillStyle = XX), this._context.clearRect(0, 0, RX.width, RX.height)
+       get _supportsHardwareTextureRescaling() {
+         return !!xC._RescalePostProcessFactory
```

#### 62. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L537-L540` → after: `L2018-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2018-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2018-L2134) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L537-L540)

```diff
-       update(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === XX || XX, RX, this._format || void 0, void 0, CX)
+       _measureFps() {
+         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+       }
+       get performanceMonitor() {
+         return this._performanceMonitor
+       }
+       constructor(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         (0, RC.c)(), (0, EC.b)(), super(CC, DC, lC, oC), this._performanceMonitor = new KC, this._drawCalls = new iC.d, CC && (this._features.supportRenderPasses = !0)
+       }
+       _initGLContext() {
+         super._initGLContext(), this._rescalePostProcess = null
+       }
+       _sharedInit(CC) {
+         super._sharedInit(CC),
+           function(CC, DC, lC) {
+ ... (101 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L542-L547` → after: `L2136-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2136-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2136-L2191) · [Before (L542-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L542-L547)

```diff
-       drawText(XX, RX, CX, fX, aX, nX, AX) {
-         let oX = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
-         const iX = this.getSize();
-         if (nX && (this._context.fillStyle = nX, this._context.fillRect(0, 0, iX.width, iX.height)), this._context.font = fX, null === RX || void 0 === RX) {
-           const CX = this._context.measureText(XX);
-           RX = (iX.width - CX.width) / 2
+       _deletePipelineContext(CC) {
+         const DC = CC;
+         DC && DC.program && DC.transformFeedback && (this.deleteTransformFeedback(DC.transformFeedback), DC.transformFeedback = null), super._deletePipelineContext(CC)
+       }
+       createShaderProgram(CC, DC, lC, oC, aC) {
+         let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+         aC = aC || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
+         const AC = super.createShaderProgram(CC, DC, lC, oC, aC, PC);
+         return this.onAfterShaderCompilationObservable.notifyObservers(this), AC
+       }
+       _createShaderProgram(CC, DC, lC, oC) {
+         let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         const PC = oC.createProgram();
+         if (CC.program = PC, !PC) throw new Error("Unable to create program");
+         if (oC.attachShader(PC, DC), oC.attachShader(PC, lC), this.hr > 1 && aC) {
+           const DC = this.createTransformFeedback();
+ ... (40 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L549-L551` → after: `L2193-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2193-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2193-L2221) · [Before (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L549-L551)

```diff
-         if (null === CX || void 0 === CX) {
-           const XX = parseInt(fX.replace(/\D/g, ""));
-           CX = iX.height / 2 + XX / 3.65
+       }
+       wrapWebGLTexture(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+           aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const AC = new cC.c(CC, this._gl),
+           KC = new oC.c(this, 15, !0);
+         return KC._hardwareTexture = AC, KC.baseWidth = aC, KC.baseHeight = PC, KC.width = aC, KC.height = PC, KC.isReady = !0, KC.useMipMaps = DC, this.updateTextureSamplingMode(lC, KC), KC
+       }
+       updateWrappedWebGLTexture(CC, DC) {
+         if (15 !== CC.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
+         for (const oC of this._renderTargetWrapperCache)
+           if (oC.textures?.includes(CC)) {
+             if (oC.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
+             if (oC._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
+ ... (13 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L553` → after: `L2223-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2223-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2223-L2268) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L553)

```diff
-         this._context.fillStyle = aX || "", this._context.fillText(XX, RX, CX), oX && this.update(AX)
+       }
+       _uploadImageToTexture(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         const aC = this._gl,
+           PC = this._getWebGLTextureType(CC.type),
+           AC = this._getInternalFormat(CC.format),
+           KC = this._getRGBABufferInternalSizedFormat(CC.type, AC),
+           LC = CC.isCube ? aC.TEXTURE_CUBE_MAP : aC.TEXTURE_2D;
+         this._bindTextureDirectly(LC, CC, !0), this._unpackFlipY(CC.invertY);
+         let vC = aC.TEXTURE_2D;
+         CC.isCube && (vC = aC.TEXTURE_CUBE_MAP_POSITIVE_X + lC), aC.texImage2D(vC, oC, KC, AC, PC, DC), this._bindTextureDirectly(LC, null, !0)
+       }
+       updateTextureComparisonFunction(CC, DC) {
+         if (1 === this.hr) return void bC.c.Error("WebGL 1 does not support texture comparison.");
+         const lC = this._gl;
+ ... (30 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L556` → after: `L2271-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2271-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2271-L2276) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L556)

```diff
-         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
+           function(CC, DC) {
+             1 === aC.b.Instances.length && hC.c.audioEngine && (hC.c.audioEngine.dispose(), hC.c.audioEngine = null);
+             const lC = CC.getHostWindow();
+             lC && "function" === typeof lC.removeEventListener && (lC.removeEventListener("blur", CC._onBlur), lC.removeEventListener("focus", CC._onFocus)), DC && (DC.removeEventListener("focus", CC._onCanvasFocus), DC.removeEventListener("blur", CC._onCanvasBlur), DC.removeEven … [truncated]
+           }(this, this._renderingCanvas), super.dispose()
```

#### 67. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L558-L563` → after: `L2278-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2278-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2278-L2288) · [Before (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L558-L563)

```diff
-       clone() {
-         const XX = this.Bx();
-         if (!XX) return this;
-         const RX = this.getSize(),
-           CX = new LX(this.name, RX, XX, this._generateMipMaps);
-         return CX.hasAlpha = this.hasAlpha, CX.level = this.level, CX.wrapU = this.wrapU, CX.wrapV = this.wrapV, CX
+     }
+     xC.ALPHA_DISABLE = 0, xC.ALPHA_ADD = 1, xC.ALPHA_COMBINE = 2, xC.ALPHA_SUBTRACT = 3, xC.ALPHA_MULTIPLY = 4, xC.ALPHA_MAXIMIZED = 5, xC.ALPHA_ONEONE = 6, xC.ALPHA_PREMULTIPLIED = 7, xC.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, xC.ALPHA_INTERPOLATE = 9, xC.ALPHA_SCREENMODE = 10, xC.D … [truncated]
+   },
+   42513: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+     var oC = lC(42466);
+     class aC {
+       get depthStencilTexture() {
+         return this._depthStencilTexture
```

#### 68. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L565-L569` → after: `L2290-L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2290-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2290-L2309) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L565-L569)

```diff
-       serialize() {
-         const XX = this.Bx();
-         XX && !XX.isReady() && fX.e.Warn("The scene must be ready before serializing the dynamic texture");
-         const RX = super.serialize();
-         return LX._IsCanvasElement(this._canvas) && (RX.base64String = this._canvas.toDataURL()), RX.invertY = this._invertY, RX.samplingMode = this.samplingMode, RX
+       setDepthStencilTexture(CC) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = CC, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, C … [truncated]
+       }
+       get depthStencilTextureWithStencil() {
+         return this._depthStencilTextureWithStencil
+       }
+       get isCube() {
+         return this._isCube
+       }
+       get isMulti() {
+         return this._isMulti
+       }
+       get is2DArray() {
+         return this.layers > 0
+       }
+       get is3D() {
+ ... (4 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L571-L572` → after: `L2311-L2473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2311-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2311-L2473) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L571-L572)

```diff
-       static _IsCanvasElement(XX) {
-         return void 0 !== XX.toDataURL
+       get width() {
+         return this._size.width ?? this._size
+       }
+       get height() {
+         return this._size.height ?? this._size
+       }
+       get layers() {
+         return this._size.layers || 0
+       }
+       get depth() {
+         return this._size.depth || 0
+       }
+       get texture() {
+         return this._textures?.[0] ?? null
+       }
+       get textures() {
+ ... (147 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L575` → after: `L2476-L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2476-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2476-L2493) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L575)

```diff
-         this.update()
+         const CC = this._cloneRenderTargetWrapper();
+         if (CC) {
+           if (this._depthStencilTexture) {
+             const DC = this._depthStencilTexture.samplingMode,
+               lC = this._depthStencilTexture.format,
+               oC = 2 === DC || 3 === DC || 11 === DC;
+             CC.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, oC, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, lC, this._depthStencilTextureLabel)
+           }
+           this.samples > 1 && CC.setSamples(this.samples), CC._swapRenderTargetWrapper(this), CC.dispose()
+         }
+       }
+       releaseTextures() {
+         if (this._textures)
+           for (let CC = 0; CC < this._textures.length; ++CC) this._textures[CC].dispose();
+         this._textures = null
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L579` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2497) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L579)

```diff
-   43169: (XX, RX, CX) => {
+   42961: (CC, DC, lC) => {
```

#### 72. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L581` → after: `L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2499) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L581)

```diff
-       b: () => aX
+       d: () => oC
```

#### 73. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L583-L586` → after: `L2501-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2501-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2501-L2509) · [Before (L583-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L583-L586)

```diff
-     var fX = CX(42447);
-     class aX extends fX.e {
-       get depth() {
-         return this._depth
+     class oC {
+       static get ForceFullSceneLoadingForIncremental() {
+         return oC._ForceFullSceneLoadingForIncremental
+       }
+       static set ForceFullSceneLoadingForIncremental(CC) {
+         oC._ForceFullSceneLoadingForIncremental = CC
+       }
+       static get ShowLoadingScreen() {
+         return oC._ShowLoadingScreen
```

#### 74. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L588-L595` → after: `L2511-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2511-L2512) · [Before (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L588-L595)

```diff
-       constructor(XX, RX, CX, aX, nX, AX) {
-         let oX = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           iX = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           LX = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : fX.e.TRILINEAR_SAMPLINGMODE,
-           cX = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           dX = arguments.length > 10 ? arguments[10] : void 0,
-           hX = arguments.length > 11 ? arguments[11] : void 0;
-         super(null, AX, !oX, iX), this.format = nX, this._texture = AX.gG().createRawTexture2DArray(XX, RX, CX, aX, nX, oX, iX, LX, null, cX, dX ?? 0, hX), this._depth = aX, this.is2DArray = !0
+       static set ShowLoadingScreen(CC) {
+         oC._ShowLoadingScreen = CC
```

#### 75. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L597-L598` → after: `L2514-L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2514-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2514-L2515) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L597-L598)

```diff
-       update(XX) {
-         this.updateMipLevel(XX, 0)
+       static get loggingLevel() {
+         return oC._LoggingLevel
```

#### 76. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L600-L601` → after: `L2517-L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2517-L2518) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L600-L601)

```diff
-       updateMipLevel(XX, RX) {
-         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, XX, this._texture.format, this._texture.invertY, null, this._texture.type, RX)
+       static set loggingLevel(CC) {
+         oC._LoggingLevel = CC
```

#### 77. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L603-L604` → after: `L2520-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2520-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2520-L2524) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L603-L604)

```diff
-       static CreateRGBATexture(XX, RX, CX, fX, nX) {
-         return new aX(XX, RX, CX, fX, 5, nX, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
+       static get CleanBoneMatrixWeights() {
+         return oC._CleanBoneMatrixWeights
+       }
+       static set CleanBoneMatrixWeights(CC) {
+         oC._CleanBoneMatrixWeights = CC
```

#### 78. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L608` → after: `L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2529) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L608)

```diff
-   43163: (XX, RX, CX) => {
+   42633: (CC, DC, lC) => {
```

#### 79. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L610` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2531) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L610)

```diff
-       d: () => fX.d
+       e: () => AC
```

#### 80. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L612-L613` → after: `L2533-L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2533-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2533-L2546) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L612-L613)

```diff
-     var fX = CX(42336);
-     (0, fX.f)()
+     var oC = lC(40814);
+     const aC = new Map;
+ 
+     function PC(CC, DC) {
+       (function(CC) {
+         return aC.delete(CC)
+       })(CC) && oC.c.Warn(`Extension with the name '${CC}' already exists`), aC.set(CC, DC)
+     }
+ 
+     function AC(CC, DC) {
+       "image/ktx" !== DC && "image/ktx2" !== DC || (CC = ".ktx"), aC.has(CC) || (CC.endsWith(".ies") && PC(".ies", (async () => await lC.e(633).then((() => lC(54654))).then((CC => new CC._IESTextureLoader)))), CC.endsWith(".dds") && PC(".dds", (async () => await lC.e(631).then((( … [truncated]
+       const oC = aC.get(CC);
+       return oC ? Promise.resolve(oC(DC)) : null
+     }
```

#### 81. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L615` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2548) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L615)

```diff
-   42057: (XX, RX, CX) => {
+   42979: (CC, DC, lC) => {
```

#### 82. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L617` → after: `L2550-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2550-L2551) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L617)

```diff
-       c: () => fX.g
+       c: () => AC,
+       d: () => vC
```

#### 83. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L619-L620` → after: `L2553-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L2553-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/293.js#L2553-L7749) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/293.js#L619-L620)

```diff
-     var fX = CX(42062);
-     (0, fX.c)()
+     var oC = lC(42843),
+       aC = lC(42562),
+       PC = lC(39182);
+     class AC extends oC.b {
+       get jDC() {
+         return this._subMaterials
+       }
+       set jDC(CC) {
+         this._subMaterials = CC, this._hookArray(CC)
+       }
+       getChildren() {
+         return this.jDC
+       }
+       constructor(CC, DC) {
+         super(CC, DC, !0), this._waitingSubMaterialsUniqueIds = [], this.YV().addMultiMaterial(this), this.jDC = [], this._storeEffectOnSubMeshes = !0
+       }
+ ... (5181 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4-L6661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L4-L6661) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   42170: (XX, RX, CX) => {
+   42704: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => KC,
+       e: () => rC,
+       i: () => vC,
+       l: () => LC
+     });
+     var oC = lC(42452),
+       aC = lC(40814),
+       PC = lC(42614),
+       AC = lC(42496);
+     class KC {
+       get jT() {
+         return this._isDisposed
+       }
+       constructor(CC, DC, lC) {
+ ... (6642 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L57` → after: `L6665-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6665-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L6665-L6705) · [Before (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L8-L57)

```diff
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(38547),
-       AX = CX(42176),
-       oX = CX(42208),
-       iX = CX(42150),
-       LX = CX(42064);
-     let cX = (() => {
-       var XX;
-       let RX, CX, AX, oX, cX, dX, hX, PX, GX, NX, eX, bX = [],
-         QX = [],
-         TX = [],
-         uX = [],
-         jX = [],
-         SX = [],
-         zX = [],
- ... (34 more removed lines; see GitHub link above)
+     class oC {
+       constructor(CC) {
+         this._supportBlendParametersPerTarget = CC, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
+       }
+       get isDirty() {
+         return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
+       }
+       get alphaBlend() {
+         return this._numTargetEnabled > 0
+       }
+       set alphaBlend(CC) {
+         this.setAlphaBlend(CC)
+       }
+       setAlphaBlend(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this._alphaBlend[DC] !== CC && (CC ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[DC] = CC, this._isAlphaBlendDirty = !0)
+ ... (25 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L59-L76` → after: `L6707-L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6707-L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L6707-L6711) · [Before (L59-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L59-L76)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
-         }
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const XX = this.camera,
-               RX = XX.movement.input,
-               CX = RX.getEntry("keyboard", "translate"),
-               fX = RX.getEntry("keyboard", "rotate"),
-               aX = fX?.sensitivity ?? 1,
-               AX = XX._localDirection.LXX(0, 0, 0);
-             for (let nX = 0; nX < this._keys.length; nX++) {
-               const RX = this._keys[nX]; - 1 !== this.keysLeft.indexOf(RX) ? AX.x -= 1 : -1 !== this.keysUp.indexOf(RX) ? AX.z += 1 : -1 !== this.keysRight.indexOf(RX) ? AX.x += 1 : -1 !== this.keysDown.indexOf(RX) ? AX.z -= 1 : -1 !== this.keysUpward.indexOf(RX) ? AX.y += 1 : -1 … [truncated]
-             }
-             if (CX && (0 !== AX.x || 0 !== AX.y || 0 !== AX.z)) {
-               const RX = XX._computeLocalCameraSpeed() * (CX.sensitivity ?? 1);
- ... (2 more removed lines; see GitHub link above)
+         const oC = CC;
+         if (this._isAlphaBlendDirty) {
+           for (let aC = 0; aC < DC; aC++) {
+             const DC = aC < this._numTargetEnabled ? aC : 0;
+             this._alphaBlend[DC] && 0 === (lC & 1 << aC) ? oC.enableIndexed(CC.BLEND, aC) : oC.disableIndexed(CC.BLEND, aC)
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L79-L80` → after: `L6715-L6720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6715-L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L6715-L6720) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L79-L80)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
+         if (this._isBlendFunctionParametersDirty) {
+           for (let CC = 0; CC < DC; CC++) {
+             const DC = CC < this._numTargetEnabled ? 4 * CC : 0;
+             oC.blendFuncSeparateIndexed(CC, this._blendFunctionParameters[DC + 0], this._blendFunctionParameters[DC + 1], this._blendFunctionParameters[DC + 2], this._blendFunctionParameters[DC + 3])
+           }
+           this._isBlendFunctionParametersDirty = !1
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L82-L83` → after: `L6722-L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6722-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L6722-L6727) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L82-L83)

```diff
-         _onLostFocus() {
-           this._keys.length = 0
+         if (this._isBlendEquationParametersDirty) {
+           for (let CC = 0; CC < DC; CC++) {
+             const DC = CC < this._numTargetEnabled ? 2 * CC : 0;
+             oC.blendEquationSeparateIndexed(CC, this._blendEquationParameters[DC + 0], this._blendEquationParameters[DC + 1])
+           }
+           this._isBlendEquationParametersDirty = !1
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L85-L86` → after: `L6729-L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6729-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L6729-L6794) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+       }
+       setAlphaMode(CC, DC) {
+         let lC = 32774;
+         switch (CC) {
+           case 0:
+             break;
+           case 7:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, DC);
+             break;
+           case 8:
+           case 14:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, DC);
+             break;
+           case 2:
+             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, DC);
+             break;
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L88-L90` → after: `L6796-L6860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6796-L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L6796-L6860) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const XX = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * XX
+         this.setAlphaEquationParameters(lC, lC, DC)
+       }
+     }
+   },
+   42736: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC
+     });
+     class oC {}
+     oC._IsPickingAvailable = !1
+   },
+   42644: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => Kl,
+       e: () => Pl
+     });
+ ... (49 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L92-L241` → after: `L6862-L7035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6862-L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L6862-L7035) · [Before (L92-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L92-L241)

```diff
-       }, (() => {
-         const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         RX = [(0, aX.H)()], CX = [(0, aX.H)()], AX = [(0, aX.H)()], oX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.H)()], hX = [(0, aX.H)()], PX = [(0, aX.H)()], GX = [(0, aX.H)()], NX = [(0, aX.H)()], eX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
-           kind: "field",
-           name: "keysUp",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "keysUp" in XX,
-             get: XX => XX.keysUp,
-             set: (XX, RX) => {
-               XX.keysUp = RX
-             }
-           },
-           metadata: nX
-         }, bX, QX), (0, fX.j)(null, null, CX, {
- ... (134 more removed lines; see GitHub link above)
+       }
+       first(CC) {
+         for (const DC in this._data) {
+           const lC = CC(DC, this._data[DC]);
+           if (lC) return lC
+         }
+         return null
+       }
+     }
+     var vC = lC(42562),
+       bC = lC(39144),
+       cC = lC(42676),
+       hC = lC(42694),
+       kC = lC(42701);
+     class QC {
+       constructor(CC, DC, lC, oC, aC, PC) {
+ ... (158 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L243-L261` → after: `L7037-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7037-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7037-L7063) · [Before (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L243-L261)

```diff
-       })(), XX
-     })();
-     oX.c.FreeCameraKeyboardMoveInput = cX;
-     var dX = CX(38580),
-       hX = CX(42147);
-     let PX = (() => {
-       var XX;
-       let RX, CX, nX = [],
-         AX = [],
-         oX = [],
-         iX = [];
-       return XX = class {
-         _applyPointerRotation(XX, RX) {
-           this._pointerConditions.button = this._currentActiveButton;
-           const CX = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
-           if (!CX || "rotate" !== CX.interaction) return;
- ... (3 more removed lines; see GitHub link above)
+       }
+       pollInput(CC, DC, lC) {
+         const aC = this._inputs[CC][DC];
+         if (!aC) throw `Unable to find device ${uC[CC]}`;
+         CC >= uC.DualShock && CC <= uC.DualSense && this._updateDevice(CC, DC, lC);
+         const PC = aC[lC];
+         if (void 0 === PC) throw `Unable to find input ${lC} for device ${uC[CC]} in slot ${DC}`;
+         return lC === jC.Move && oC.j.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), PC
+       }
+       isDeviceAvailable(CC) {
+         return void 0 !== this._inputs[CC]
+       }
+       dispose() {
+         this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
+       }
+       _enableEvents() {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L263-L289` → after: `L7065-L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7065-L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7065-L7165) · [Before (L263-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L263-L289)

```diff
-         constructor() {
-           let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-           this.touchEnabled = XX, this.buttons = (0, fX.k)(this, nX, [0, 1, 2]), this.angularSensibility = ((0, fX.k)(this, AX), (0, fX.k)(this, oX, 2e3)), this._pointerInput = (0, fX.k)(this, iX), this._previousPosition = null, this.onPointerMovedObservable = new dX.d, this._all … [truncated]
-         }
-         attachControl(XX) {
-           XX = LX.h.BackCompatCameraNoPreventDefault(arguments);
-           const RX = this.camera.gG(),
-             CX = RX.getInputElement();
-           this._pointerInput || (this._pointerInput = fX => {
-             const aX = fX.event,
-               nX = "touch" === aX.pointerType;
-             if (!this.touchEnabled && nX) return;
-             if (fX.type !== hX.e.POINTERMOVE && -1 === this.buttons.indexOf(aX.button)) return;
-             const AX = aX.target;
-             if (fX.type === hX.e.POINTERDOWN) {
-               if (nX && -1 !== this._activePointerId || !nX && -1 !== this._currentActiveButton) return;
- ... (11 more removed lines; see GitHub link above)
+       }
+       _disableEvents() {
+         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
+       }
+       _checkForConnectedDevices() {
+         if (navigator.getGamepads) {
+           const CC = navigator.getGamepads();
+           for (const DC of CC) DC && this._addGamePad(DC)
+         }
+         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(uC.Mouse, 0, 0, 0)
+       }
+       _addGamePad(CC) {
+         const DC = this._getGamepadDeviceType(CC.id),
+           lC = CC.index;
+         this._gamepads = this._gamepads || new Array(CC.index + 1), this._registerDevice(DC, lC, CC.buttons.length + CC.axes.length), this._gamepads[lC] = DC
+       }
+ ... (85 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L291-L304` → after: `L7167-L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7167-L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7167-L7216) · [Before (L291-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L291-L304)

```diff
-               this._currentActiveButton = -1, this._previousPosition = null, XX || aX.preventDefault(), this._activePointerId = -1
-             } else if (fX.type === hX.e.POINTERMOVE && (this._activePointerId === aX.pointerId || !nX))
-               if (RX.isPointerLock && this._onMouseMove) this._onMouseMove(fX.event);
-               else if (this._previousPosition) {
-               const RX = this.camera._calculateHandednessMultiplier(),
-                 CX = (aX.clientX - this._previousPosition.x) * RX,
-                 fX = (aX.clientY - this._previousPosition.y) * RX;
-               this._allowCameraRotation && this._applyPointerRotation(CX, fX), this.onPointerMovedObservable.notifyObservers({
-                 offsetX: CX,
-                 offsetY: fX
-               }), this._previousPosition = {
-                 x: aX.clientX,
-                 y: aX.clientY
-               }, XX || aX.preventDefault()
+             } else if (CC.pointerId && !document.pointerLockElement) try {
+               this._elementToAttachTo.setPointerCapture(CC.pointerId)
+             } catch (PC) {}
+             aC[jC.Horizontal] = CC.clientX, aC[jC.Vertical] = CC.clientY, aC[CC.button + 2] = 1;
+             const KC = CC;
+             KC.inputIndex = CC.button + 2, this._onInputChanged(DC, lC, KC), oC === CC.clientX && AC === CC.clientY || (KC.inputIndex = jC.Move, this._onInputChanged(DC, lC, KC))
+           }
+         }, this._pointerUpEvent = CC => {
+           const DC = this._getPointerType(CC),
+             lC = DC === uC.Mouse ? 0 : this._activeTouchIds.indexOf(CC.pointerId);
+           if (DC === uC.Touch) {
+             if (-1 === lC) return;
+             this._activeTouchIds[lC] = -1
+           }
+           const oC = this._inputs[DC]?.[lC];
+           let aC = CC.button,
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L306-L319` → after: `L7218-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7218-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7218-L7240) · [Before (L306-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L306-L319)

```diff
-           }), this._onMouseMove = CX => {
-             if (!RX.isPointerLock) return;
-             const fX = this.camera._calculateHandednessMultiplier();
-             this._applyPointerRotation(CX.movementX * fX, CX.movementY * fX), this._previousPosition = null, XX || CX.preventDefault()
-           }, this._observer = this.camera.Bx()._inputManager._addCameraPointerObserver(this._pointerInput, hX.e.POINTERDOWN | hX.e.POINTERUP | hX.e.POINTERMOVE), CX && (this._contextMenuBind = XX => this.onContextMenu(XX), CX.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
-         }
-         onContextMenu(XX) {
-           XX.preventDefault()
-         }
-         detachControl() {
-           if (this._observer) {
-             if (this.camera.Bx()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
-               const XX = this.camera.gG().getInputElement();
-               XX && XX.removeEventListener("contextmenu", this._contextMenuBind)
+           });
+           this._elementToAttachTo.addEventListener("test", DC, lC), this._elementToAttachTo.removeEventListener("test", DC, lC)
+         } catch (lC) {}
+         this._pointerBlurEvent = () => {
+           if (this.isDeviceAvailable(uC.Mouse)) {
+             const CC = this._inputs[uC.Mouse][0];
+             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
+             for (let DC = jC.LeftClick; DC <= jC.BrowserForward; DC++)
+               if (1 === CC[DC]) {
+                 CC[DC] = 0;
+                 const lC = MC.CreateDeviceEvent(uC.Mouse, 0, DC, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(uC.Mouse, 0, lC)
+               }
+           }
+           if (this.isDeviceAvailable(uC.Touch)) {
+             const CC = this._inputs[uC.Touch];
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L323-L329` → after: `L7243-L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7243-L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7243-L7278) · [Before (L323-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L323-L329)

```diff
-           this._activePointerId = -1, this._currentActiveButton = -1
-         }
-         getClassName() {
-           return "FreeCameraMouseInput"
-         }
-         getSimpleName() {
-           return "mouse"
+         }, this._pointerWheelEvent = CC => {
+           const DC = uC.Mouse;
+           this._inputs[DC] || (this._inputs[DC] = []), this._inputs[DC][0] || (this._pointerActive = !0, this._registerDevice(DC, 0, eC));
+           const lC = this._inputs[DC][0];
+           if (lC) {
+             lC[jC.MouseWheelX] = CC.deltaX || 0, lC[jC.MouseWheelY] = CC.deltaY || CC.wheelDelta || 0, lC[jC.MouseWheelZ] = CC.deltaZ || 0;
+             const oC = CC;
+             void 0 === CC.pointerId && (CC.pointerId = this._mouseId), 0 !== lC[jC.MouseWheelX] && (oC.inputIndex = jC.MouseWheelX, this._onInputChanged(DC, 0, oC)), 0 !== lC[jC.MouseWheelY] && (oC.inputIndex = jC.MouseWheelY, this._onInputChanged(DC, 0, oC)), 0 !== lC[jC.MouseWh … [truncated]
+           }
+         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = CC => {
+           CC.buttons > 1 && this._pointerCancelEvent(CC)
+         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
+           passive: !1
+         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
+           if (this.isDeviceAvailable(uC.Mouse)) {
+             const CC = this._inputs[uC.Mouse][0];
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L331-L342` → after: `L7280-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7280-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7280-L7305) · [Before (L331-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L331-L342)

```diff
-       }, (() => {
-         const LX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         RX = [(0, aX.H)()], CX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
-           kind: "field",
-           name: "buttons",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "buttons" in XX,
-             get: XX => XX.buttons,
-             set: (XX, RX) => {
-               XX.buttons = RX
+       }
+       _getGamepadDeviceType(CC) {
+         return -1 !== CC.indexOf("054c") ? -1 !== CC.indexOf("0ce6") ? uC.DualSense : uC.DualShock : -1 !== CC.indexOf("Xbox One") || -1 !== CC.search("Xbox 360") || -1 !== CC.search("xinput") || -1 !== CC.indexOf("045e") && -1 === CC.indexOf("Surface Dock") ? uC.Xbox : -1 !== CC … [truncated]
+       }
+       _getPointerType(CC) {
+         let DC = uC.Mouse;
+         return ("touch" === CC.pointerType || "pen" === CC.pointerType || CC.touches) && (DC = uC.Touch), DC
+       }
+     }
+     class tC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.deviceType = DC, this.deviceSlot = lC, this.onInputChangedObservable = new AC.c, this._deviceInputSystem = CC
+       }
+       getInput(CC) {
+         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, CC)
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L344-L355` → after: `L7307-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7307-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7307-L7319) · [Before (L344-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L344-L355)

```diff
-           },
-           metadata: LX
-         }, nX, AX), (0, fX.j)(null, null, CX, {
-           kind: "field",
-           name: "angularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "angularSensibility" in XX,
-             get: XX => XX.angularSensibility,
-             set: (XX, RX) => {
-               XX.angularSensibility = RX
+           }
+           this._registeredManagers.push(CC)
+         }, this.unregisterManager = CC => {
+           const DC = this._registeredManagers.indexOf(CC);
+           DC > -1 && this._registeredManagers.splice(DC, 1)
+         };
+         const DC = Object.keys(uC).length / 2;
+         this._devices = new Array(DC);
+         const lC = (CC, DC) => {
+             this._devices[CC] || (this._devices[CC] = new Array), this._devices[CC][DC] || (this._devices[CC][DC] = DC);
+             for (const lC of this._registeredManagers) {
+               const oC = new tC(this._deviceInputSystem, CC, DC);
+               lC._addDevice(oC)
```

#### 16. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L358-L397` → after: `L7322-L7340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7322-L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7322-L7340) · [Before (L358-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L358-L397)

```diff
-           metadata: LX
-         }, oX, iX), LX && Object.defineProperty(XX, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: LX
-         })
-       })(), XX
-     })();
-     oX.c.FreeCameraMouseInput = PX;
-     var GX = CX(42154);
-     let NX = (() => {
-       var XX;
-       let RX, CX, nX, AX = [],
-         oX = [],
-         iX = [],
- ... (24 more removed lines; see GitHub link above)
+           oC = (CC, DC) => {
+             this._devices[CC]?.[DC] && delete this._devices[CC][DC];
+             for (const lC of this._registeredManagers) lC._removeDevice(CC, DC)
+           },
+           aC = (CC, DC, lC) => {
+             if (lC)
+               for (const oC of this._registeredManagers) oC._onInputChanged(CC, DC, lC)
+           };
+         "undefined" !== typeof _native ? this._deviceInputSystem = new IC(lC, oC, aC) : this._deviceInputSystem = new qC(CC, lC, oC, aC)
+       }
+       dispose() {
+         this._deviceInputSystem.dispose()
+       }
+     }
+     class JC {
+       getDeviceSource(CC, DC) {
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L399-L400` → after: `L7342-L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7342-L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7342-L7390) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L399-L400)

```diff
-         getClassName() {
-           return "BaseCameraMouseWheelInput"
+         return this._devices[CC] && void 0 !== this._devices[CC][DC] ? this._devices[CC][DC] : null
+       }
+       getDeviceSources(CC) {
+         return this._devices[CC] ? this._devices[CC].filter((CC => !!CC)) : []
+       }
+       constructor(CC) {
+         const DC = Object.keys(uC).length / 2;
+         this._devices = new Array(DC), this._firstDevice = new Array(DC), this._engine = CC, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new FC(CC)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new AC.c((CC => {
+           for (const DC of this._devices)
+             if (DC)
+               for (const lC of DC) lC && this.onDeviceConnectedObservable.notifyObserver(CC, lC)
+         })), this.onDeviceDisconnectedObservable = new AC.c, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = CC.DH.add((() => {
+           this.dispose()
+         }))
+       }
+       dispose() {
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L402-L403` → after: `L7392-L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7392-L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7392-L7461) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L402-L403)

```diff
-         getSimpleName() {
-           return "mousewheel"
+       }
+     }
+     var OC = lC(42736);
+     class VC {
+       constructor() {
+         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
+       }
+       get singleClick() {
+         return this._singleClick
+       }
+       get rK() {
+         return this._doubleClick
+       }
+       get hasSwiped() {
+         return this._hasSwiped
+       }
+ ... (54 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L405-L416` → after: `L7463-L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7463-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7463-L7536) · [Before (L405-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L405-L416)

```diff
-       }, (() => {
-         const LX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         RX = [(0, aX.H)()], CX = [(0, aX.H)()], nX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
-           kind: "field",
-           name: "wheelPrecisionX",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "wheelPrecisionX" in XX,
-             get: XX => XX.wheelPrecisionX,
-             set: (XX, RX) => {
-               XX.wheelPrecisionX = RX
+         const PC = DC.inputIndex >= jC.MouseWheelX && DC.inputIndex <= jC.MouseWheelZ ? nC.c.POINTERWHEEL : nC.c.POINTERMOVE;
+         let AC;
+         lC.onPointerMove && (CC = CC || this._pickMove(DC), lC.onPointerMove(DC, CC, PC)), CC ? (AC = new nC.i(PC, DC, CC), this._setRayOnPointerInfo(CC, DC)) : (AC = new nC.i(PC, DC, null, this), this._movePointerInfo = AC), lC.onPointerObservable.hasObservers() && lC.onPointerO … [truncated]
+       }
+       _setRayOnPointerInfo(CC, DC) {
+         const lC = this._scene;
+         CC && OC.e._IsPickingAvailable && (CC.ray || (CC.ray = lC.createPickingRay(DC.offsetX, DC.offsetY, bC.d.Identity(), lC.activeCamera)))
+       }
+       _addCameraPointerObserver(CC, DC) {
+         return this._cameraObserverCount++, this._scene.onPointerObservable.add(CC, DC)
+       }
+       _removeCameraPointerObserver(CC) {
+         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(CC)
+       }
+       _checkForPicking() {
+         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
+ ... (58 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L418-L429` → after: `L7538-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7538-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7538-L7584) · [Before (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L418-L429)

```diff
-           },
-           metadata: LX
-         }, AX, oX), (0, fX.j)(null, null, CX, {
-           kind: "field",
-           name: "wheelPrecisionY",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "wheelPrecisionY" in XX,
-             get: XX => XX.wheelPrecisionY,
-             set: (XX, RX) => {
-               XX.wheelPrecisionY = RX
+             oC.hasSpecificTrigger(8) && window.setTimeout((() => {
+               const CC = lC.yk(this._unTranslatedPointerX, this._unTranslatedPointerY, (CC => CC.zr && CC.isVisible && CC.isReady() && CC.actionManager && CC.actionManager.hasSpecificTrigger(8) && CC === this._pickedDownMesh), !1, lC.cameraToUseForPointers);
+               CC?.pickedMesh && oC && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > HC.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, oC.processTrigger(8, QC.CreateNew(CC.pickedMesh, DC)))
+             }), HC.LongPressDelay)
+           }
+         } else
+           for (const PC of lC._pointerDownStage) CC = PC.action(this._unTranslatedPointerX, this._unTranslatedPointerY, CC, DC, !1);
+         let oC;
+         const aC = nC.c.POINTERDOWN;
+         CC ? (lC.onPointerDown && lC.onPointerDown(DC, CC, aC), oC = new nC.i(aC, DC, CC), this._setRayOnPointerInfo(CC, DC)) : oC = new nC.i(aC, DC, null, this), lC.onPointerObservable.hasObservers() && lC.onPointerObservable.notifyObservers(oC, aC)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(CC, DC, lC) {
+         const oC = new PointerEvent("pointerup", DC);
+ ... (31 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L431-L442` → after: `L7586-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7586-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7586-L7634) · [Before (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L431-L442)

```diff
-           },
-           metadata: LX
-         }, iX, cX), (0, fX.j)(null, null, nX, {
-           kind: "field",
-           name: "wheelPrecisionZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "wheelPrecisionZ" in XX,
-             get: XX => XX.wheelPrecisionZ,
-             set: (XX, RX) => {
-               XX.wheelPrecisionZ = RX
+           }
+         }
+       }
+       isPointerCaptured() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[CC]
+       }
+       attachControl() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const aC = this._scene,
+           PC = aC.eQ();
+         oC || (oC = PC.getInputElement()), this._alreadyAttached && this.detachControl(), oC && (this._alreadyAttachedTo = oC), this._deviceSourceManager = new JC(PC), this._initActionManager = CC => {
+           if (!this._meshPickProceed) {
+ ... (33 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L444-L450` → after: `L7636-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7636-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7636-L7725) · [Before (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L444-L450)

```diff
-           },
-           metadata: LX
-         }, PX, NX), LX && Object.defineProperty(XX, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: LX
+           }
+           KC || oC(aC, this._currentPickResult)
+         }, this._onPointerMove = CC => {
+           if (this._updatePointerPosition(CC), this._latestPointerMoveEvents.set(CC.pointerId, {
+               event: CC,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > HC.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > HC.DragMovementThreshold), PC.isPointerLo … [truncated]
+           if (!aC.cameraToUseForPointers && !aC.activeCamera) return;
+           if (aC.skipPointerMovePicking) return void this._processPointerMove(new kC.d, CC);
+           this._ensurePointerMovePredicate();
+           const DC = aC._registeredActions > 0 || aC.constantlyUpdateMeshUnderPointer ? this._pickMove(CC) : null;
+           this._processPointerMove(DC, CC)
+         }, this._onPointerDown = CC => {
+ ... (74 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L452-L453` → after: `L7727-L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7727-L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7727-L7758) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L452-L453)

```diff
-       })(), XX
-     })();
+       }
+       getPointerOverMesh() {
+         return this.meshUnderPointer
+       }
+       _invalidateMesh(CC) {
+         this._pointerOverMesh === CC && (this._pointerOverMesh = null), this._pickedDownMesh === CC && (this._pickedDownMesh = null), this._pickedUpMesh === CC && (this._pickedUpMesh = null);
+         for (const DC in this._meshUnderPointerId) this._meshUnderPointerId[DC] === CC && delete this._meshUnderPointerId[DC]
+       }
+     }
+     HC.DragMovementThreshold = 10, HC.LongPressDelay = 500, HC.DoubleClickDelay = 300, HC.ExclusiveDoubleClickMode = !1;
+     var WC = lC(42472),
+       mC = lC(39268),
+       fC = lC(39847);
+     class GC {
+       static get UniqueId() {
+         const CC = this._UniqueIdCounter;
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L456` → after: `L7761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7761) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L456)

```diff
-       XX[XX.MoveRelative = 0] = "MoveRelative", XX[XX.RotateRelative = 1] = "RotateRelative", XX[XX.MoveScene = 2] = "MoveScene"
+       CC[CC.BackwardCompatible = 0] = "BackwardCompatible", CC[CC.Intermediate = 1] = "Intermediate", CC[CC.Aggressive = 2] = "Aggressive"
```

#### 25. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L458-L500` → after: `L7763-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7763-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7763-L7794) · [Before (L458-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L458-L500)

```diff
-     let bX = (() => {
-       var XX;
-       let RX, CX, AX, oX, iX, LX, cX, dX, hX, PX = NX,
-         GX = [];
-       return XX = class extends PX {
-         constructor() {
-           super(...arguments), this.camera = (0, fX.k)(this, GX), this._moveRelative = nX.r.Zero(), this._rotateRelative = nX.r.Zero(), this._moveScene = nX.r.Zero(), this._wheelXAction = eX.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = eX.MoveRelative, thi … [truncated]
-         }
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
-         }
-         set wheelXMoveRelative(XX) {
-           null === XX && this._wheelXAction !== eX.MoveRelative || (this._wheelXAction = eX.MoveRelative, this._wheelXActionCoordinate = XX)
-         }
-         get wheelXMoveRelative() {
-           return this._wheelXAction !== eX.MoveRelative ? null : this._wheelXActionCoordinate
- ... (27 more removed lines; see GitHub link above)
+     class Pl {
+       static DefaultMaterialFactory(CC) {
+         throw (0, xC.l)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, xC.l)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+         return this._clearColor
+       }
+       set clearColor(CC) {
+         CC !== this._clearColor && (this._clearColor = CC, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
+       }
+       get imageProcessingConfiguration() {
+         return this._imageProcessingConfiguration
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L502-L503` → after: `L7796-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L7796-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L7796-L8044) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L502-L503)

```diff
-         get wheelZRotateRelative() {
-           return this._wheelZAction !== eX.RotateRelative ? null : this._wheelZActionCoordinate
+       }
+       set forceWireframe(CC) {
+         this._forceWireframe !== CC && (this._forceWireframe = CC, this.markAllMaterialsAsDirty(16))
+       }
+       get forceWireframe() {
+         return this._forceWireframe
+       }
+       set skipFrustumClipping(CC) {
+         this._skipFrustumClipping !== CC && (this._skipFrustumClipping = CC)
+       }
+       get skipFrustumClipping() {
+         return this._skipFrustumClipping
+       }
+       set forcePointsCloud(CC) {
+         this._forcePointsCloud !== CC && (this._forcePointsCloud = CC, this.markAllMaterialsAsDirty(16))
+       }
+ ... (233 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L505-L506` → after: `L8046-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8046-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8046-L8211) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L505-L506)

```diff
-         set wheelXMoveScene(XX) {
-           null === XX && this._wheelXAction !== eX.MoveScene || (this._wheelXAction = eX.MoveScene, this._wheelXActionCoordinate = XX)
+       }
+       saC(CC) {
+         this._components.push(CC), this._transientComponents.push(CC);
+         const DC = CC;
+         DC.addFromContainer && DC.serialize && this._serializableComponents.push(DC)
+       }
+       _getComponent(CC) {
+         for (const DC of this._components)
+           if (DC.name === CC) return DC;
+         return null
+       }
+       get uniqueId() {
+         return this._uniqueId
+       }
+       constructor(CC, DC) {
+         this._inputManager = new HC(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new mC.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new AC.c, … [truncated]
+ ... (150 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L508-L509` → after: `L8213-L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8213-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8213-L8219) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L508-L509)

```diff
-         get wheelXMoveScene() {
-           return this._wheelXAction !== eX.MoveScene ? null : this._wheelXActionCoordinate
+         if (DC) {
+           for (CC = 0; CC < this._materialsRenderTargets.length; ++CC) {
+             this._materialsRenderTargets.data[CC].isReadyForRendering() || (aC = !1)
+           }
+           for (CC = 0; CC < this.customRenderTargets.length; ++CC) {
+             this.customRenderTargets[CC].isReadyForRendering() || (aC = !1)
+           }
```

#### 29. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L511-L512` → after: `L8221-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8221-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8221-L8222) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L511-L512)

```diff
-         set wheelYMoveScene(XX) {
-           null === XX && this._wheelYAction !== eX.MoveScene || (this._wheelYAction = eX.MoveScene, this._wheelYActionCoordinate = XX)
+         for (CC = 0; CC < this.geometries.length; CC++) {
+           2 === this.geometries[CC].delayLoadState && (aC = !1)
```

#### 30. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L514-L515` → after: `L8224-L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8224-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8224-L8355) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L514-L515)

```diff
-         get wheelYMoveScene() {
-           return this._wheelYAction !== eX.MoveScene ? null : this._wheelYActionCoordinate
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const PC of this.activeCameras) PC.isReady(!0) || (aC = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (aC = !1));
+         for (const PC of this.KU) PC.isReady() || (aC = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const PC of this.proceduralTextures) PC.isReady() || (aC = !1);
+         if (this.layers)
+           for (const PC of this.layers) PC.isReady() || (aC = !1);
+         if (this.effectLayers)
+           for (const PC of this.effectLayers) PC.isLayerReady() || (aC = !1);
+         for (const PC of this._isReadyChecks) PC.isReady() || (aC = !1);
+         return lC.areAllEffectsReady() || (aC = !1), lC.currentRenderPassId = oC, aC
+       }
+       resetCachedMaterial() {
+         this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
+       }
+ ... (116 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L517-L518` → after: `L8357-L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8357-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8357-L8363) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L517-L518)

```diff
-         set wheelZMoveScene(XX) {
-           null === XX && this._wheelZAction !== eX.MoveScene || (this._wheelZAction = eX.MoveScene, this._wheelZActionCoordinate = XX)
+       }
+       jH(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const lC = this.meshes.indexOf(CC);
+         if (-1 !== lC && (this.meshes.splice(lC, 1), CC.parent || CC._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(CC), this.onMeshRemovedObservable.notifyObservers(CC), DC) {
+           const DC = CC.getChildMeshes();
+           for (const CC of DC) this.jH(CC)
```

#### 32. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L520-L521` → after: `L8365-L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8365-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8365-L8377) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L520-L521)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== eX.MoveScene ? null : this._wheelZActionCoordinate
+         return lC
+       }
+       addTransformNode(CC) {
+         this._blockEntityCollection || CC.YV() === this && -1 !== CC._indexInSceneTransformNodesArray || (CC._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(CC), CC.parent || CC._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+       }
+       removeTransformNode(CC) {
+         const DC = CC._indexInSceneTransformNodesArray;
+         if (-1 !== DC) {
+           if (DC !== this.transformNodes.length - 1) {
+             const CC = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[DC] = CC, CC._indexInSceneTransformNodesArray = DC
+           }
+           CC._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), CC.parent || CC._removeFromSceneRootNodes()
```

#### 33. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L523-L529` → after: `L8379-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8379-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8379-L8393) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.v_(0), this._rotateRelative.v_(0), this._moveScene.v_(0), this._updateCamera(), this.camera.Bx().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const XX = nX.b.Zero();
-           this.camera.getViewMatrix().invertToRef(XX);
-           const RX = nX.r.Zero();
-           nX.r.TransformNormalToRef(this._moveRelative, XX, RX), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(RX), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+         return this.onTransformNodeRemovedObservable.notifyObservers(CC), DC
+       }
+       removeSkeleton(CC) {
+         const DC = this.skeletons.indexOf(CC);
+         return -1 !== DC && (this.skeletons.splice(DC, 1), this.onSkeletonRemovedObservable.notifyObservers(CC), this._executeActiveContainerCleanup(this._activeSkeletons)), DC
+       }
+       removeMorphTargetManager(CC) {
+         const DC = this.morphTargetManagers.indexOf(CC);
+         return -1 !== DC && this.morphTargetManagers.splice(DC, 1), DC
+       }
+       removeLight(CC) {
+         const DC = this.lights.indexOf(CC);
+         if (-1 !== DC) {
+           for (const DC of this.meshes) DC._removeLightSource(CC, !1);
+           this.lights.splice(DC, 1), this.sortLightsByPriority(), CC.parent || CC._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(CC)
```

#### 34. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L531-L532` → after: `L8395-L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8395-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8395-L8400) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L531-L532)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+         return DC
+       }
+       removeCamera(CC) {
+         const DC = this.cameras.indexOf(CC);
+         if (-1 !== DC && (this.cameras.splice(DC, 1), CC.parent || CC._removeFromSceneRootNodes()), this.activeCameras) {
+           const DC = this.activeCameras.indexOf(CC); - 1 !== DC && this.activeCameras.splice(DC, 1)
```

#### 35. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L534-L556` → after: `L8402-L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8402-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8402-L8426) · [Before (L534-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L534-L556)

```diff
-         _updateCameraProperty(XX, RX, CX) {
-           if (0 === XX) return;
-           if (null === RX || null === CX) return;
-           let fX = null;
-           switch (RX) {
-             case eX.MoveRelative:
-               fX = this._moveRelative;
-               break;
-             case eX.RotateRelative:
-               fX = this._rotateRelative;
-               break;
-             case eX.MoveScene:
-               fX = this._moveScene
-           }
-           switch (CX) {
-             case 0:
- ... (7 more removed lines; see GitHub link above)
+         return this.activeCamera === CC && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(CC), DC
+       }
+       removeParticleSystem(CC) {
+         const DC = this.KU.indexOf(CC);
+         return -1 !== DC && (this.KU.splice(DC, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(CC), DC
+       }
+       removeAnimation(CC) {
+         const DC = this.animations.indexOf(CC);
+         return -1 !== DC && this.animations.splice(DC, 1), DC
+       }
+       stopAnimation(CC, DC, lC) {}
+       removeAnimationGroup(CC) {
+         const DC = this.animationGroups.indexOf(CC);
+         return -1 !== DC && this.animationGroups.splice(DC, 1), this.onAnimationGroupRemovedObservable.notifyObservers(CC), DC
+       }
+       removeMultiMaterial(CC) {
+ ... (9 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L559-L718` → after: `L8430-L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8430-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8430-L8462) · [Before (L559-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L559-L718)

```diff
-       }, (() => {
-         const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(PX[Symbol.metadata] ?? null) : void 0;
-         RX = [(0, aX.H)()], CX = [(0, aX.H)()], AX = [(0, aX.H)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], LX = [(0, aX.H)()], cX = [(0, aX.H)()], dX = [(0, aX.H)()], hX = [(0, aX.H)()], (0, fX.j)(XX, null, RX, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "wheelXMoveRelative" in XX,
-             set: (XX, RX) => {
-               XX.wheelXMoveRelative = RX
-             }
-           },
-           metadata: nX
-         }, null, GX), (0, fX.j)(XX, null, CX, {
-           kind: "setter",
- ... (144 more removed lines; see GitHub link above)
+         return this.onMaterialRemovedObservable.notifyObservers(CC), DC
+       }
+       removeActionManager(CC) {
+         const DC = this.actionManagers.indexOf(CC);
+         return -1 !== DC && this.actionManagers.splice(DC, 1), DC
+       }
+       removeTexture(CC) {
+         const DC = this.textures.indexOf(CC);
+         return -1 !== DC && this.textures.splice(DC, 1), this.onTextureRemovedObservable.notifyObservers(CC), DC
+       }
+       removeFrameGraph(CC) {
+         const DC = this.frameGraphs.indexOf(CC);
+         return -1 !== DC && this.frameGraphs.splice(DC, 1), this.onFrameGraphRemovedObservable.notifyObservers(CC), DC
+       }
+       removeObjectRenderer(CC) {
+         const DC = this.objectRenderers.indexOf(CC);
+ ... (17 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L720-L747` → after: `L8464-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8464-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8464-L8553) · [Before (L720-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L720-L747)

```diff
-         detachControl() {
-           if (this._pointerInput) {
-             if (this._observer && (this.camera.Bx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const XX = this.camera.gG().getInputElement();
-               XX && XX.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
-             }
-             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
-           }
-         }
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const XX = this.camera,
-             RX = XX.movement.input,
-             CX = RX.getEntry("touch", "rotate"),
-             fX = RX.getEntry("touch", "translate"),
- ... (12 more removed lines; see GitHub link above)
+       }
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(zC.e.CompareLightsPriority)
+       }
+       addCamera(CC) {
+         this._blockEntityCollection || (this.cameras.push(CC), aC.d.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(CC)
+         })), CC.parent || CC._addToSceneRootNodes())
+       }
+       addSkeleton(CC) {
+         this._blockEntityCollection || (this.skeletons.push(CC), aC.d.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(CC)
+         })))
+       }
+       addParticleSystem(CC) {
+         this._blockEntityCollection || (this.KU.push(CC), aC.d.SetImmediate((() => {
+ ... (74 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L749-L750` → after: `L8555-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8555-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8555-L8616) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L749-L750)

```diff
-         getClassName() {
-           return "FreeCameraTouchInput"
+         if (CC)
+           for (let lC = 0; lC < this.multiMaterials.length; lC++) {
+             const CC = this.multiMaterials[lC];
+             if (DC(CC)) return CC
+           }
+         return null
+       }
+       getMaterialByUniqueID(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(CC, DC)
+       }
+       getMaterialByUniqueId(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(DC, (DC => DC.uniqueId === CC))
+       }
+       getMaterialById(CC) {
+ ... (46 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L752-L753` → after: `L8618-L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8618-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8618-L8624) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L752-L753)

```diff
-         getSimpleName() {
-           return "touch"
+         return null
+       }
+       getBoneByName(CC) {
+         for (let DC = 0; DC < this.skeletons.length; DC++) {
+           const lC = this.skeletons[DC];
+           for (let DC = 0; DC < lC.bones.length; DC++)
+             if (lC.bones[DC].name === CC) return lC.bones[DC]
```

#### 40. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L755-L795` → after: `L8626-L8641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8626-L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8626-L8641) · [Before (L755-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L755-L795)

```diff
-       }, (() => {
-         const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         RX = [(0, aX.H)()], CX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
-           kind: "field",
-           name: "touchAngularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "touchAngularSensibility" in XX,
-             get: XX => XX.touchAngularSensibility,
-             set: (XX, RX) => {
-               XX.touchAngularSensibility = RX
-             }
-           },
-           metadata: nX
-         }, AX, oX), (0, fX.j)(null, null, CX, {
- ... (25 more removed lines; see GitHub link above)
+         return null
+       }
+       getLightByName(CC) {
+         for (let DC = 0; DC < this.lights.length; DC++)
+           if (this.lights[DC].name === CC) return this.lights[DC];
+         return null
+       }
+       getLightById(CC) {
+         for (let DC = 0; DC < this.lights.length; DC++)
+           if (this.lights[DC].id === CC) return this.lights[DC];
+         return null
+       }
+       getLightByUniqueId(CC) {
+         for (let DC = 0; DC < this.lights.length; DC++)
+           if (this.lights[DC].uniqueId === CC) return this.lights[DC];
+         return null
```

#### 41. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L797-L798` → after: `L8643-L8646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8643-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8643-L8646) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L797-L798)

```diff
-       addKeyboard() {
-         return this.add(new cX), this
+       getParticleSystemById(CC) {
+         for (let DC = 0; DC < this.KU.length; DC++)
+           if (this.KU[DC].id === CC) return this.KU[DC];
+         return null
```

#### 42. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L800-L802` → after: `L8648-L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8648-L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8648-L8651) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L800-L802)

```diff
-       addMouse() {
-         let XX = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new PX(XX), this.add(this._mouseInput)), this
+       getGeometryById(CC) {
+         for (let DC = 0; DC < this.geometries.length; DC++)
+           if (this.geometries[DC].id === CC) return this.geometries[DC];
+         return null
```

#### 43. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L804-L805` → after: `L8653-L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8653-L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8653-L8660) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L804-L805)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       _getGeometryByUniqueId(CC) {
+         if (this._geometriesByUniqueId) {
+           const DC = this._geometriesByUniqueId[CC];
+           if (void 0 !== DC) return this.geometries[DC]
+         } else
+           for (let DC = 0; DC < this.geometries.length; DC++)
+             if (this.geometries[DC].uniqueId === CC) return this.geometries[DC];
+         return null
```

#### 44. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L807-L808` → after: `L8662-L8665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8662-L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8662-L8665) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new bX, this.add(this._mouseWheelInput)), this
+       getFrameGraphByName(CC) {
+         for (let DC = 0; DC < this.frameGraphs.length; DC++)
+           if (this.frameGraphs[DC].name === CC) return this.frameGraphs[DC];
+         return null
```

#### 45. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L810-L811` → after: `L8667-L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8667-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8667-L8670) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       pushGeometry(CC, DC) {
+         return !(!DC && this._getGeometryByUniqueId(CC.uniqueId)) && (this.addGeometry(CC), aC.d.SetImmediate((() => {
+           this.onNewGeometryAddedObservable.notifyObservers(CC)
+         })), !0)
```

#### 46. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L813-L814` → after: `L8672-L8681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8672-L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8672-L8681) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new QX), this
+       removeGeometry(CC) {
+         let DC;
+         if (this._geometriesByUniqueId) {
+           if (DC = this._geometriesByUniqueId[CC.uniqueId], void 0 === DC) return !1
+         } else if (DC = this.geometries.indexOf(CC), DC < 0) return !1;
+         if (DC !== this.geometries.length - 1) {
+           const CC = this.geometries[this.geometries.length - 1];
+           CC && (this.geometries[DC] = CC, this._geometriesByUniqueId && (this._geometriesByUniqueId[CC.uniqueId] = DC))
+         }
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[CC.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(CC), !0
```

#### 47. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L816-L817` → after: `L8683-L8684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8683-L8684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8683-L8684) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       getGeometries() {
+         return this.geometries
```

#### 48. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L819-L892` → after: `L8686-L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8686-L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8686-L8807) · [Before (L819-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L819-L892)

```diff
-     }(TX = zX.prototype).addDeviceOrientation ?? (TX.addDeviceOrientation = (0, SX.g)("FreeCameraInputsManager", "addDeviceOrientation")), (uX = zX.prototype).addVirtualJoystick ?? (uX.addVirtualJoystick = (0, SX.g)("FreeCameraInputsManager", "addVirtualJoystick")), (jX = zX.prot … [truncated]
-     var WX = CX(41880),
-       ZX = CX(38593);
-     let JX = (() => {
-         var XX;
-         let RX, CX, oX, iX, cX = AX.e,
-           dX = [],
-           hX = [],
-           PX = [],
-           GX = [],
-           NX = [],
-           eX = [],
-           bX = [],
-           QX = [];
-         return XX = class extends cX {
-           get angularSensibility() {
- ... (58 more removed lines; see GitHub link above)
+       getMeshById(CC) {
+         for (let DC = 0; DC < this.meshes.length; DC++)
+           if (this.meshes[DC].id === CC) return this.meshes[DC];
+         return null
+       }
+       getMeshesById(CC) {
+         return this.meshes.filter((function(DC) {
+           return DC.id === CC
+         }))
+       }
+       getTransformNodeById(CC) {
+         for (let DC = 0; DC < this.transformNodes.length; DC++)
+           if (this.transformNodes[DC].id === CC) return this.transformNodes[DC];
+         return null
+       }
+       getTransformNodeByUniqueId(CC) {
+ ... (106 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L894-L896` → after: `L8809-L8817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8809-L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8809-L8817) · [Before (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L894-L896)

```diff
-           set keysRotateLeft(XX) {
-             const RX = this.inputs.attached.keyboard;
-             RX && (RX.keysRotateLeft = XX)
+         }
+         return null
+       }
+       getMorphTargetByName(CC) {
+         for (let DC = 0; DC < this.morphTargetManagers.length; ++DC) {
+           const lC = this.morphTargetManagers[DC];
+           for (let DC = 0; DC < lC.numTargets; ++DC) {
+             const oC = lC.getTarget(DC);
+             if (oC.name === CC) return oC
```

#### 50. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L898-L900` → after: `L8819-L8850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8819-L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8819-L8850) · [Before (L898-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L898-L900)

```diff
-           get keysRotateRight() {
-             const XX = this.inputs.attached.keyboard;
-             return XX ? XX.keysRotateRight : []
+         }
+         return null
+       }
+       getPostProcessByName(CC) {
+         for (let DC = 0; DC < this.postProcesses.length; ++DC) {
+           const lC = this.postProcesses[DC];
+           if (lC.name === CC) return lC
+         }
+         return null
+       }
+       isActiveMesh(CC) {
+         return -1 !== this._activeMeshes.indexOf(CC)
+       }
+       get uid() {
+         return this._uid || (this._uid = oC.j.RandomId()), this._uid
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L902-L904` → after: `L8852-L8869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8852-L8869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8852-L8869) · [Before (L902-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L902-L904)

```diff
-           set keysRotateRight(XX) {
-             const RX = this.inputs.attached.keyboard;
-             RX && (RX.keysRotateRight = XX)
+           const lC = CC.OQ();
+           null !== lC && void 0 !== lC && (lC.hasRenderTargetTextures && null != lC.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(lC) && (this._processedMaterials.push(lC), this._materialsRenderTargets.concatWithNoDuplicate(lC.getRenderTargetTextures())), thi … [truncated]
+         }
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(CC) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== CC && (CC && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = CC)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let CC = 0; CC < this.activeCameras.length; CC++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L906-L908` → after: `L8871-L8876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8871-L8876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8871-L8876) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L906-L908)

```diff
-           get keysRotateUp() {
-             const XX = this.inputs.attached.keyboard;
-             return XX ? XX.keysRotateUp : []
+       }
+       freeRenderingGroups() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
+           for (let CC = 0; CC < this.textures.length; CC++) {
+             const DC = this.textures[CC];
+             DC && DC.renderList && DC.freeRenderingGroups()
```

#### 53. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L910-L912` → after: `L8878-L8944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8878-L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8878-L8944) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L910-L912)

```diff
-           set keysRotateUp(XX) {
-             const RX = this.inputs.attached.keyboard;
-             RX && (RX.keysRotateUp = XX)
+       }
+       _isInIntermediateRendering() {
+         return this._intermediateRendering
+       }
+       _isInRenderingMeshEvaluation() {
+         return this._renderingMeshEvaluationDepth > 0
+       }
+       freezeActiveMeshes() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DC = arguments.length > 1 ? arguments[1] : void 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0,
+           oC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+           PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (this.frameGraph) {
+           this._renderWithFrameGraph(!0, !1, !0);
+           const AC = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+ ... (51 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L914-L916` → after: `L8946-L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8946-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8946-L8948) · [Before (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L914-L916)

```diff
-           get keysRotateDown() {
-             const XX = this.inputs.attached.keyboard;
-             return XX ? XX.keysRotateDown : []
+           if (this._activeParticleSystems) {
+             const CC = this._activeParticleSystems.length;
+             for (let DC = 0; DC < CC; DC++) this._activeParticleSystems.data[DC].animate()
```

#### 55. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L918-L920` → after: `L8950-L8974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8950-L8974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8950-L8974) · [Before (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L918-L920)

```diff
-           set keysRotateDown(XX) {
-             const RX = this.inputs.attached.keyboard;
-             RX && (RX.keysRotateDown = XX)
+           return void this._renderingManager.resetSprites()
+         }
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let aC = 0, PC = this._beforeEvaluateActiveMeshStage; aC < PC.length; aC++) {
+           PC[aC].action()
+         }
+         const CC = this.getActiveMeshCandidates(),
+           DC = CC.length,
+           lC = WC.d.Enabled,
+           oC = this.customLODSelector;
+         for (let aC = 0; aC < DC; aC++) {
+           const DC = CC.data[aC],
+             PC = !oC && !DC.lH && !DC._internalMeshDataInfo?._LODLevels.length;
+           let AC, KC;
+           if ((PC || (AC = DC._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), AC ? AC[1] = -1 : (AC = [DC, -1], DC._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, AC))), !DC.isBlocked) && (lC && this._totalVertices.addCount(DC.getTotalVertices() … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L922-L927` → after: `L8976-L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8976-L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8976-L8983) · [Before (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L922-L927)

```diff
-           constructor(XX, RX, CX) {
-             var aX;
-             super(XX, RX, CX, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), aX = this, this.ellipsoid = (0, fX.k)(this, dX, new nX.r(.5, 1, .5)), this.ellipsoidOffset = ((0, fX.k)(this, hX), (0, fX.k)(this, PX, new nX.r(0, 0, 0))), this.checkCollisions = (( … [truncated]
-               let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-               aX._newPosition.YV(RX), aX._newPosition.subtractToRef(aX._oldPosition, aX._diffPosition), aX._diffPosition.length() > WX.e.CollisionsEpsilon && (aX.position.addToRef(aX._diffPosition, aX._deferredPositionUpdate), aX._deferOnly ? aX._deferredUpdated = !0 : aX.positio … [truncated]
-             }, this.inputs = new zX(this), this.inputs.addKeyboard().addMouse()
+         }
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let CC = 0; CC < this.KU.length; CC++) {
+             const DC = this.KU[CC];
+             if (!DC.isStarted() || !DC.emitter) continue;
+             const lC = DC.emitter;
+             lC.position && !lC.isEnabled() || (this._activeParticleSystems.push(DC), DC.animate(), this._renderingManager.dispatchParticles(DC))
```

#### 57. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L929-L930` → after: `L8985-L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8985-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L8985-L9000) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L929-L930)

```diff
-           attachControl(XX, RX) {
-             RX = LX.h.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(RX)
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(CC) {
+         this._skeletonsEnabled && CC.skeleton && (this._activeSkeletons.pushNoDuplicate(CC.skeleton) && (CC.skeleton.prepare(), this._activeBones.addCount(CC.skeleton.bones.length, !1)), CC.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(CC) && this.frameG … [truncated]
+       }
+       _activeMesh(CC, DC) {
+         this._prepareSkeleton(DC);
+         let lC = CC.ELC || CC.lH || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || DC.qQ;
+         if (DC && DC.PU && DC.PU.length > 0) {
+           const oC = this.getActiveSubMeshCandidates(DC),
+             aC = oC.length;
+           lC = lC || 1 === aC;
+           for (let PC = 0; PC < aC; PC++) {
+             const aC = oC.data[PC];
+             this._evaluateSubMesh(aC, DC, CC, lC)
```

#### 58. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L932-L933` → after: `L9002-L9056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9002-L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9002-L9056) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L932-L933)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this.cameraDirection = new nX.r(0, 0, 0), this.cameraRotation = new nX.n(0, 0)
+         }
+       }
+       updateTransformMatrix(CC) {
+         const DC = this.activeCamera;
+         if (DC)
+           if (DC._renderingMultiview) {
+             const lC = DC._rigCameras[0],
+               oC = DC._rigCameras[1];
+             this.setTransformMatrix(lC.getViewMatrix(), lC.getProjectionMatrix(CC), oC.getViewMatrix(), oC.getProjectionMatrix(CC))
+           } else this.setTransformMatrix(DC.getViewMatrix(), DC.getProjectionMatrix(CC))
+       }
+       _bindFrameBuffer(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (CC && CC._multiviewTexture ? CC._multiviewTexture._bindFrameBuffer() : CC && CC.outputRenderTarget ? CC.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
+       }
+       _clearFrameBuffer(CC) {
+ ... (39 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L935-L936` → after: `L9058-L9064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9058-L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9058-L9064) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L935-L936)

```diff
-           get collisionMask() {
-             return this._collisionMask
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const DC = this.getBoundingBoxRenderer?.();
+             DC && !CC && (CC = DC.renderList.length > 0 ? DC.renderList.data.slice() : [], CC.length = DC.renderList.length);
+             for (let CC = 0, lC = this._cameraDrawRenderTargetStage; CC < lC.length; CC++) {
+               PC = lC[CC].action(this.activeCamera) || PC
+             }
+             DC && CC && (DC.renderList.data = CC, DC.renderList.length = CC.length)
```

#### 60. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L938-L939` → after: `L9066-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9066-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9066-L9140) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L938-L939)

```diff
-           set collisionMask(XX) {
-             this._collisionMask = isNaN(XX) ? -1 : XX
+           this._intermediateRendering = !1
+         }
+         PC && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || CC._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let oC = 0, KC = this._beforeCameraDrawStage; oC < KC.length; oC++) {
+           KC[oC].action(this.activeCamera)
+         }
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const AC = aC.snapshotRendering && 1 === aC.snapshotRenderingMode;
+         AC && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !AC), this.onAfterDrawPhaseObservable.notifyObservers(this);
+         for (let oC = 0, KC = this._afterCameraDrawStage; oC < KC.length; oC++) {
+           KC[oC].action(this.activeCamera)
+         }
+         if (this.postProcessManager && !CC._multiviewTexture) {
+           const DC = CC.outputRenderTarget ? CC.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(CC.isIntermediate, DC)
+         }
+ ... (59 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L941-L947` → after: `L9142-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9142-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9142-L9169) · [Before (L941-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L941-L947)

```diff
-           _collideWithWorld(XX) {
-             let RX;
-             RX = this.parent ? nX.r.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, RX.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
-             const CX = this.Bx().collisionCoordinator;
-             this._collider || (this._collider = CX.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
-             let fX = XX;
-             this.applyGravity && (fX = XX.add(this.Bx().gravity)), CX.getNewPosition(this._oldPosition, fX, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+       }
+       resetDrawCache(CC) {
+         if (this.meshes)
+           for (const DC of this.meshes) DC.resetDrawCache(CC)
+       }
+       _renderWithFrameGraph() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           DC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, CC)
+           for (const lC of this.cameras)
+             if (lC.update(), 0 !== lC.cameraRigMode)
+               for (let CC = 0; CC < lC._rigCameras.length; CC++) lC._rigCameras[CC].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(DC)
+         } finally {
+ ... (12 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L949-L950` → after: `L9171-L9203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9171-L9203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9171-L9203) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L949-L950)

```diff
-           _checkInputs() {
-             this._localDirection || (this._localDirection = nX.r.Zero(), this._transformedDirection = nX.r.Zero()), this.inputs.checkInputs(), super._checkInputs()
+           oC.j.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let lC = 0, oC = this._beforeClearStage; lC < oC.length; lC++) {
+           oC[lC].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const DC = this.getActiveMeshCandidates(),
+             lC = DC.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let CC = 0; CC < lC; CC++) {
+                 const lC = DC.data[CC];
+                 lC._internalAbstractMeshDataInfo._wasActiveLastFrame && lC.computeWorldMatrix()
+               }
+ ... (17 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L952-L953` → after: `L9205-L9254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9205-L9254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9205-L9254) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L952-L953)

```diff
-           set needMoveForGravity(XX) {
-             this._needMoveForGravity = XX
+         }
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, CC._shouldRender()) {
+           if (this._renderId++, this.activeCamera = DC, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), CC.render(lC, oC)
+         }
+         this._intermediateRendering = !1
+       }
+       render() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.jT) return;
+ ... (34 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L955-L956` → after: `L9256-L9258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9256-L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9256-L9258) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L955-L956)

```diff
-           get needMoveForGravity() {
-             return this._needMoveForGravity
+           this._engine.currentRenderPassId = CC?.renderPassId ?? 0, this.activeCamera = CC, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let DC = 0, lC = this._beforeClearStage; DC < lC.length; DC++) {
+             lC[DC].action()
```

#### 65. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L958-L959` → after: `L9260-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9260-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9260-L9262) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L958-L959)

```diff
-           _decideIfNeedsToMove() {
-             return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
+           this._clearFrameBuffer(this.activeCamera);
+           for (let DC = 0, lC = this._gatherRenderTargetsStage; DC < lC.length; DC++) {
+             lC[DC].action(this._renderTargets)
```

#### 66. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L961-L962` → after: `L9264-L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9264-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9264-L9268) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L961-L962)

```diff
-           _updatePosition() {
-             this.checkCollisions && this.Bx().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let DC = 0; DC < this.activeCameras.length; DC++) this._processSubCameras(this.activeCameras[DC], DC > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
```

#### 67. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L964-L965` → after: `L9270-L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9270-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9270-L9278) · [Before (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L964-L965)

```diff
-           dispose() {
-             this.inputs.clear(), super.dispose()
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let lC = 0, oC = this._afterRenderStage; lC < oC.length; lC++) {
+           oC[lC].action()
+         }
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let CC = 0; CC < this._toBeDisposed.length; CC++) {
+             const DC = this._toBeDisposed[CC];
+             DC && DC.dispose()
```

#### 68. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L967-L968` → after: `L9280-L9322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9280-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9280-L9322) · [Before (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L967-L968)

```diff
-           getClassName() {
-             return "FreeCamera"
+           this._toBeDisposed.length = 0
+         }
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
+       }
+       freezeMaterials() {
+         for (let CC = 0; CC < this.materials.length; CC++) this.materials[CC].freeze()
+       }
+       unfreezeMaterials() {
+         for (let CC = 0; CC < this.materials.length; CC++) this.materials[CC].unfreeze()
+       }
+       dispose() {
+         if (this.jT) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const CC of this._activeAnimatables) CC.onAnimationEndObservable.clear(), CC.onAnimationEnd = null;
+           this.stopAllAnimations()
+         }
+ ... (27 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L970-L1033` → after: `L9324-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR9324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L9324-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/294.js#L9324-L9692) · [Before (L970-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/294.js#L970-L1033)

```diff
-         }, (() => {
-           const nX = "function" === typeof Symbol && Symbol.metadata ? Object.create(cX[Symbol.metadata] ?? null) : void 0;
-           RX = [(0, aX.G)()], CX = [(0, aX.G)()], oX = [(0, aX.H)()], iX = [(0, aX.H)()], (0, fX.j)(null, null, RX, {
-             kind: "field",
-             name: "ellipsoid",
-             static: !1,
-             private: !1,
-             access: {
-               has: XX => "ellipsoid" in XX,
-               get: XX => XX.ellipsoid,
-               set: (XX, RX) => {
-                 XX.ellipsoid = RX
-               }
-             },
-             metadata: nX
-           }, dX, hX), (0, fX.j)(null, null, CX, {
- ... (48 more removed lines; see GitHub link above)
+         }
+         oC = this._engine._virtualScenes.indexOf(this), oC > -1 && this._engine._virtualScenes.splice(oC, 1), this._engine.wipeCaches(!0), this.DH.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+       }
+       _disposeList(CC, DC) {
+         const lC = CC.slice(0);
+         DC = DC ?? (CC => CC.dispose());
+         for (const oC of lC) DC(oC);
+         CC.length = 0
+       }
+       get jT() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let CC = 0; CC < this.meshes.length; CC++) {
+           const DC = this.meshes[CC].geometry;
+           DC && DC.clearCachedData()
+ ... (353 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295];
+ export const ids = [295, 677];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/295.js#L4)

```diff
-   42222: (XX, RX, CX) => {
+   42376: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/295.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/295.js#L6)

```diff
-       b: () => hX
+       d: () => oC
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L490-L491` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/295.js#L9-L16) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/295.js#L490-L491)

```diff
-       constructor() {
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new AX.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersRepository : oC.ShadersRepositoryWGSL
+       }
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.ShadersStore : oC.ShadersStoreWGSL
+       }
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? oC.IncludesShadersStore : oC.IncludesShadersStoreWGSL
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L494-L880` → after: `L19-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L19-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/295.js#L19-L32) · [Before (L494-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/295.js#L494-L880)

```diff
-     let dX = (() => {
-       var XX;
-       let RX, CX, dX, hX, PX, GX = [],
-         NX = [],
-         eX = [],
-         bX = [],
-         QX = [],
-         TX = [],
-         uX = [],
-         jX = [],
-         SX = [],
-         zX = [];
-       return XX = class {
-         static AddNodeConstructor(XX, RX) {
-           this._NodeConstructors[XX] = RX
-         }
- ... (371 more removed lines; see GitHub link above)
+     oC.ShadersRepository = "src/Shaders/", oC.ShadersStore = {}, oC.IncludesShadersStore = {}, oC.ShadersRepositoryWGSL = "src/ShadersWGSL/", oC.ShadersStoreWGSL = {}, oC.IncludesShadersStoreWGSL = {}
+   },
+   65051: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       postprocessVertexShader: () => AC
+     });
+     var oC = lC(42376);
+     const aC = "postprocessVertexShader",
+       PC = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     oC.d.ShadersStore[aC] || (oC.d.ShadersStore[aC] = PC);
+     const AC = {
+       name: aC,
+       shader: PC
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   43101: (XX, RX, CX) => {
+   42614: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L6)

```diff
-       c: () => qX
+       b: () => hC,
+       e: () => cC,
+       f: () => LC,
+       j: () => kC,
+       m: () => vC,
+       o: () => KC,
+       p: () => bC
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L20` → after: `L14-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L14-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L14-L44) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L8-L20)

```diff
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(38580),
-       AX = CX(38547),
-       oX = CX(38584),
-       iX = CX(42184),
-       LX = CX(42381),
-       cX = CX(42147),
-       dX = CX(41882),
-       hX = CX(38552);
-     class PX {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+     var oC = lC(40814),
+       aC = lC(42619);
+ 
+     function PC(CC, DC, lC, oC) {
+       switch (DC) {
+         case 5120: {
+           let DC = CC.getInt8(lC);
+           return oC && (DC = Math.max(DC / 127, -1)), DC
+         }
+         case 5121: {
+           let DC = CC.getUint8(lC);
+           return oC && (DC /= 255), DC
+         }
+         case 5122: {
+           let DC = CC.getInt16(lC, !0);
+           return oC && (DC = Math.max(DC / 32767, -1)), DC
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L22-L23` → after: `L46-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L46-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L46-L75) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L22-L23)

```diff
-       get name() {
-         return "AutoRotation"
+     }
+ 
+     function AC(CC, DC, lC, oC, PC) {
+       switch (DC) {
+         case 5120:
+           oC && (PC = Math.round(127 * PC)), CC.setInt8(lC, PC);
+           break;
+         case 5121:
+           oC && (PC = Math.round(255 * PC)), CC.setUint8(lC, PC);
+           break;
+         case 5122:
+           oC && (PC = Math.round(32767 * PC)), CC.setInt16(lC, PC, !0);
+           break;
+         case 5123:
+           oC && (PC = Math.round(65535 * PC)), CC.setUint16(lC, PC, !0);
+           break;
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L25-L26` → after: `L77-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L77-L93) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L25-L26)

```diff
-       set zoomStopsAnimation(XX) {
-         this._zoomStopsAnimation = XX
+     }
+ 
+     function KC(CC) {
+       switch (CC) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L28-L29` → after: `L95-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L95-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L95-L117) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L28-L29)

```diff
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
+     }
+ 
+     function LC(CC, DC, lC, oC, aC, LC, vC, bC) {
+       const cC = new Array(oC),
+         hC = new Array(oC);
+       if (CC instanceof Array) {
+         let aC = DC / 4;
+         const PC = lC / 4;
+         for (let DC = 0; DC < LC; DC += oC) {
+           for (let DC = 0; DC < oC; DC++) cC[DC] = hC[DC] = CC[aC + DC];
+           bC(hC, DC);
+           for (let DC = 0; DC < oC; DC++) cC[DC] !== hC[DC] && (CC[aC + DC] = hC[DC]);
+           aC += PC
+         }
+       } else {
+         const kC = ArrayBuffer.isView(CC) ? new DataView(CC.buffer, CC.byteOffset, CC.byteLength) : new DataView(CC),
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L31-L32` → after: `L119-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L119-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L119-L139) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L31-L32)

```diff
-       set idleRotationSpeed(XX) {
-         this._idleRotationSpeed = XX
+     }
+ 
+     function vC(CC, DC, lC, aC, PC, AC, vC, bC) {
+       const cC = DC * KC(lC),
+         hC = vC * DC;
+       if (5126 !== lC || PC !== cC) {
+         const oC = new Float32Array(hC);
+         return LC(CC, aC, PC, DC, lC, hC, AC, ((CC, lC) => {
+           for (let aC = 0; aC < DC; aC++) oC[lC + aC] = CC[aC]
+         })), oC
+       }
+       if (!(CC instanceof Array || CC instanceof Float32Array) || 0 !== aC || CC.length !== hC) {
+         if (CC instanceof Array) {
+           const DC = aC / 4;
+           return CC.slice(DC, DC + hC)
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L34-L35` → after: `L141-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L141-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L141-L274) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L34-L35)

```diff
-       get idleRotationSpeed() {
-         return this._idleRotationSpeed
+       return bC ? CC.slice() : CC
+     }
+ 
+     function bC(CC, DC, lC, aC, PC, AC, vC) {
+       const bC = KC(lC),
+         cC = function(CC) {
+           switch (CC) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+ ... (118 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L37-L38` → after: `L276-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L276-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L276-L311) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L37-L38)

```diff
-       set idleRotationWaitTime(XX) {
-         this._idleRotationWaitTime = XX
+     }
+     class aC {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(CC) {
+         this._lines.length = 0;
+         for (const DC of CC) {
+           if (!DC || "\r" === DC) continue;
+           if ("#" === DC[0]) {
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L40-L41` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L313-L320) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L40-L41)

```diff
-       get idleRotationWaitTime() {
-         return this._idleRotationWaitTime
+     }
+     class PC extends oC {
+       process(CC, DC, lC) {
+         for (let oC = 0; oC < this.children.length; oC++) {
+           const aC = this.children[oC];
+           if (aC.isValid(CC)) return aC.process(CC, DC, lC)
+         }
+         return ""
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L43-L44` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L322-L325) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L43-L44)

```diff
-       set idleRotationSpinupTime(XX) {
-         this._idleRotationSpinupTime = XX
+     }
+     class AC extends oC {
+       isValid(CC) {
+         return this.testExpression.isTrue(CC)
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L46-L47` → after: `L327-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L327-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L327-L375) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L46-L47)

```diff
-       get idleRotationSpinupTime() {
-         return this._idleRotationSpinupTime
+     }
+     class KC {
+       isTrue(CC) {
+         return !0
+       }
+       static postfixToInfix(CC) {
+         const DC = [];
+         for (const lC of CC)
+           if (void 0 === KC._OperatorPriority[lC]) DC.push(lC);
+           else {
+             const CC = DC[DC.length - 1],
+               oC = DC[DC.length - 2];
+             DC.length -= 2, DC.push(`(${oC}${lC}${CC})`)
+           } return DC[DC.length - 1]
+       }
+       static infixToPostfix(CC) {
+ ... (33 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L49-L50` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L377-L379) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L49-L50)

```diff
-       get rotationInProgress() {
-         return Math.abs(this._cameraRotationSpeed) > 0
+       static ClearCache() {
+         const CC = Array.from(KC._InfixToPostfixCache.entries()).sort(((CC, DC) => CC[1].accessTime - DC[1].accessTime));
+         for (let DC = 0; DC < KC.InfixToPostfixCacheCleanupSize; DC++) KC._InfixToPostfixCache.delete(CC[DC][0])
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L52-L53` → after: `L381-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L381-L391) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L52-L53)

```diff
-       get attachedNode() {
-         return this._attachedCamera
+     }
+     KC.InfixToPostfixCacheLimitSize = 5e4, KC.InfixToPostfixCacheCleanupSize = 25e3, KC._InfixToPostfixCache = new Map, KC._OperatorPriority = {
+       ")": 0,
+       "(": 1,
+       "||": 2,
+       "&&": 3
+     }, KC._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
+     class LC extends KC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super(), this.define = CC, this.not = DC
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L55-L69` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L393-L395) · [Before (L55-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L55-L69)

```diff
-       init() {}
-       attach(XX) {
-         this._attachedCamera = XX;
-         const RX = this._attachedCamera.Bx();
-         this._onPrePointerObservableObserver = RX.onPrePointerObservable.add((XX => {
-           XX.type !== cX.e.POINTERDOWN ? XX.type === cX.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
-         })), this._onAfterCheckInputsObserver = XX.onAfterCheckInputsObservable.add((() => {
-           if (this._reachTargetAlpha()) return;
-           const XX = dX.d.Now;
-           let RX = 0;
-           null != this._lastFrameTime && (RX = XX - this._lastFrameTime), this._lastFrameTime = XX, this._applyUserInteraction();
-           const CX = XX - this._lastInteractionTime - this._idleRotationWaitTime,
-             fX = Math.max(Math.min(CX / this._idleRotationSpinupTime, 1), 0);
-           this._cameraRotationSpeed = this._idleRotationSpeed * fX, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (RX / 1e3))
-         }))
+       isTrue(CC) {
+         let DC = void 0 !== CC[this.define];
+         return this.not && (DC = !DC), DC
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L71-L74` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L397-L400) · [Before (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L71-L74)

```diff
-       detach() {
-         if (!this._attachedCamera) return;
-         const XX = this._attachedCamera.Bx();
-         this._onPrePointerObservableObserver && XX.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
+     }
+     class vC extends KC {
+       isTrue(CC) {
+         return this.leftOperand.isTrue(CC) || this.rightOperand.isTrue(CC)
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L76-L77` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L402-L405) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L76-L77)

```diff
-       resetLastInteractionTime(XX) {
-         this._lastInteractionTime = XX ?? dX.d.Now
+     }
+     class bC extends KC {
+       isTrue(CC) {
+         return this.leftOperand.isTrue(CC) && this.rightOperand.isTrue(CC)
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L79-L80` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L407-L410) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L79-L80)

```diff
-       _reachTargetAlpha() {
-         return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < hX.b
+     }
+     class cC extends KC {
+       constructor(CC, DC, lC) {
+         super(), this.define = CC, this.operand = DC, this.testValue = lC
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L82-L83` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L412-L413) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L82-L83)

```diff
-       _userIsZooming() {
-         return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L85-L86` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L415) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L85-L86)

```diff
-       _shouldAnimationStopForInteraction() {
-         if (!this._attachedCamera) return !1;
+       isTrue(CC) {
```

#### 21. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L88-L94` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L417-L439) · [Before (L88-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L88-L94)

```diff
-         return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (XX = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? XX : this._userIsZooming()
-       }
-       _applyUserInteraction() {
-         this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = dX.d.Now)
-       }
-       _userIsMoving() {
-         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
+         const lC = parseInt(void 0 != CC[this.define] ? CC[this.define] : this.define),
+           oC = parseInt(void 0 != CC[this.testValue] ? CC[this.testValue] : this.testValue);
+         if (isNaN(lC) || isNaN(oC)) return !1;
+         switch (this.operand) {
+           case ">":
+             DC = lC > oC;
+             break;
+           case "<":
+             DC = lC < oC;
+             break;
+           case "<=":
+             DC = lC <= oC;
+             break;
+           case ">=":
+             DC = lC >= oC;
+             break;
+ ... (7 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L97-L100` → after: `L442-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L442-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L442-L485) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L97-L100)

```diff
-     CX(43105);
-     class GX {
-       constructor() {
-         this._easingMode = GX.EASINGMODE_EASEIN
+     var hC = lC(42405),
+       kC = lC(42401);
+     const QC = /defined\s*?\((.+?)\)/g,
+       rC = /defined\s*?\[(.+?)\]/g,
+       yC = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       iC = /__decl__/,
+       XC = /light\{X\}.(\w*)/g,
+       RC = /\{X\}/g,
+       EC = [],
+       xC = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function nC(CC) {
+       CC.processor && CC.processor.initializeShaders && CC.processor.initializeShaders(CC.processingContext)
+     }
+ 
+     function wC(CC, DC, lC, oC) {
+ ... (28 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L102-L104` → after: `L487-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L487-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L487-L537) · [Before (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L102-L104)

```diff
-       setEasingMode(XX) {
-         const RX = Math.min(Math.max(XX, 0), 2);
-         this._easingMode = RX
+     }
+ 
+     function jC(CC) {
+       const DC = /defined\((.+)\)/.exec(CC);
+       if (DC && DC.length) return new LC(DC[1].trim(), "!" === CC[0]);
+       const lC = ["==", "!=", ">=", "<=", "<", ">"];
+       let oC = "",
+         aC = 0;
+       for (oC of lC)
+         if (aC = CC.indexOf(oC), aC > -1) break;
+       if (-1 === aC) return new LC(CC);
+       const PC = CC.substring(0, aC).trim(),
+         AC = CC.substring(aC + oC.length).trim();
+       return new cC(PC, oC, AC)
+     }
+ 
+ ... (35 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L106-L107` → after: `L539-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L539-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L539-L582) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L106-L107)

```diff
-       getEasingMode() {
-         return this._easingMode
+     }
+ 
+     function sC(CC, DC, lC) {
+       for (; CC.canRead;) {
+         CC.lineIndex++;
+         const aC = CC.currentLine;
+         if (aC.indexOf("#") >= 0) {
+           const oC = xC.exec(aC);
+           if (oC && oC.length) {
+             switch (oC[0]) {
+               case "#ifdef": {
+                 const oC = new PC;
+                 DC.children.push(oC);
+                 const AC = SC(aC, 6);
+                 oC.children.push(AC), BC(CC, oC, AC, lC);
+                 break
+ ... (28 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L109-L110` → after: `L584-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L584-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L584-L598) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L109-L110)

```diff
-       easeInCore(XX) {
-         throw new Error("You must implement this method")
+       return !1
+     }
+ 
+     function ZC(CC, DC, lC, PC) {
+       const AC = new oC,
+         KC = new aC;
+       return KC.lineIndex = -1, KC.lines = CC.split("\n"), sC(KC, AC, PC), AC.process(DC, lC, PC)
+     }
+ 
+     function UC(CC, DC) {
+       const lC = CC.defines,
+         oC = {};
+       for (const aC of lC) {
+         const CC = aC.replace("#define", "").replace(";", "").trim().split(" ");
+         oC[CC[0]] = CC.length > 1 ? CC[1] : ""
```

#### 26. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L112-L117` → after: `L600-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L600-L642) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L112-L117)

```diff
-       ease(XX) {
-         switch (this._easingMode) {
-           case GX.EASINGMODE_EASEIN:
-             return this.easeInCore(XX);
-           case GX.EASINGMODE_EASEOUT:
-             return 1 - this.easeInCore(1 - XX)
+       return 0 === CC.processor?.shaderLanguage && (oC.GL_ES = "true"), oC.__VERSION__ = CC.version, oC[CC.platformName] = "true", (0, kC.l)(oC, DC?.isNDCHalfZRange, DC?.FaC, DC?.useExactSrgbConversions), oC
+     }
+ 
+     function TC(CC, DC, lC) {
+       let oC;
+       for (EC.length = 0; null !== (oC = yC.exec(CC));) EC.push(oC);
+       let aC = [CC],
+         PC = !1;
+       for (const KC of EC) {
+         let CC = KC[1];
+         if (-1 !== CC.indexOf("__decl__") && (CC = CC.replace(iC, ""), DC.supportsUniformBuffers && (CC = CC.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), CC += "Declaration"), !DC.includesShadersStore[CC]) {
+           const oC = DC.shadersRepository + "ShadersInclude/" + CC + ".fx";
+           return void dC.loadFile(oC, (oC => {
+             DC.includesShadersStore[CC] = oC, TC(aC.join(""), DC, lC)
+           }))
+         } {
+ ... (27 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L122-L143` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L649-L651) · [Before (L122-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L122-L143)

```diff
-     GX.EASINGMODE_EASEIN = 0, GX.EASINGMODE_EASEOUT = 1, GX.EASINGMODE_EASEINOUT = 2;
-     var NX = CX(43110);
-     class eX {
-       constructor() {
-         this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
-       }
-       get name() {
-         return "Bouncing"
-       }
-       get autoTransitionRange() {
-         return this._autoTransitionRange
-       }
-       set autoTransitionRange(XX) {
-         if (this._autoTransitionRange === XX) return;
-         this._autoTransitionRange = XX;
-         const RX = this._attachedCamera;
- ... (6 more removed lines; see GitHub link above)
+     const dC = {
+       loadFile: (CC, DC, lC, oC, aC, PC) => {
+         throw (0, hC.l)("FileTools")
```

#### 28. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L145-L146` → after: `L653-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L653-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L653-L680) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L145-L146)

```diff
-       get attachedNode() {
-         return this._attachedCamera
+     }
+   },
+   42401: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => aC,
+       i: () => PC,
+       l: () => KC,
+       n: () => AC,
+       p: () => LC
+     });
+     var oC = lC(42405);
+     const aC = {};
+ 
+     function PC(CC, DC) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (DC ? DC + "\n" : "") + CC
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L148-L152` → after: `L682-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L682-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L682-L724) · [Before (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L148-L152)

```diff
-       init() {}
-       attach(XX) {
-         this._attachedCamera = XX, this._onAfterCheckInputsObserver = XX.onAfterCheckInputsObservable.add((() => {
-           this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTra … [truncated]
-         }))
+     }
+ 
+     function LC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         oC = arguments.length > 3 ? arguments[3] : void 0;
+       switch (CC) {
+         case 3: {
+           const CC = new Int8Array(DC);
+           return oC && CC.set(new Int8Array(oC)), CC
+         }
+         case 0: {
+           const CC = new Uint8Array(DC);
+           return oC && CC.set(new Uint8Array(oC)), CC
+         }
+         case 4: {
+           const CC = "number" !== typeof DC ? new Int16Array(DC) : new Int16Array(lC ? DC / 2 : DC);
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L154-L155` → after: `L726-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L726-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L726-L773) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L154-L155)

```diff
-       detach() {
-         this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChange … [truncated]
+       const aC = new Uint8Array(DC);
+       return oC && aC.set(new Uint8Array(oC)), aC
+     }
+   },
+   42405: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => vC,
+       h: () => bC,
+       i: () => LC,
+       l: () => aC
+     });
+     const oC = {};
+ 
+     function aC(CC) {
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !oC[CC]) return oC[CC] = !0, `${CC} needs to be imported before as it contains a side-effect required by your code.`
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L157-L158` → after: `L775-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L775-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L775-L822) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L157-L158)

```diff
-       _isRadiusAtLimit(XX) {
-         return !!this._attachedCamera && (this._attachedCamera.radius === XX && !this._radiusIsAnimating)
+     }
+   },
+   42389: (CC, DC, lC) => {
+     function oC() {
+       return "undefined" !== typeof window
+     }
+ 
+     function aC() {
+       return "undefined" !== typeof navigator
+     }
+ 
+     function PC() {
+       return "undefined" !== typeof document
+     }
+ 
+     function AC(CC) {
+ ... (32 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L160-L164` → after: `L824-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L824-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L824-L855) · [Before (L160-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L160-L164)

```diff
-       _applyBoundRadiusAnimation(XX) {
-         if (!this._attachedCamera) return;
-         this._radiusBounceTransition || (eX.EasingFunction.setEasingMode(eX.EasingMode), this._radiusBounceTransition = NX.b.CreateAnimation("radius", NX.b.ANIMATIONTYPE_FLOAT, 60, eX.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attach … [truncated]
-         const RX = NX.b.TransitionTo("radius", this._attachedCamera.radius + XX, this._attachedCamera, this._attachedCamera.Bx(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
-         RX && this._animatables.push(RX)
+     }
+   },
+   42585: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => UC,
+       e: () => RC,
+       i: () => SC,
+       j: () => sC,
+       k: () => uC,
+       n: () => nC,
+       o: () => wC,
+       q: () => eC,
+       r: () => jC,
+       v: () => EC
+     });
+     var oC = lC(42594),
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L166-L167` → after: `L857-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L857-L860) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L166-L167)

```diff
-       _clearAnimationLocks() {
-         this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
+     }
+     class iC extends KC.g {
+       constructor(CC, DC) {
+         super(CC, KC.d.RequestFileError), this.request = DC, this.name = "RequestFileError", KC.c._setPrototypeOf(this, iC.prototype)
```

#### 34. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L169-L170` → after: `L862-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L862-L865) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L169-L170)

```diff
-       stopAllAnimations() {
-         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
+     }
+     class XC extends KC.g {
+       constructor(CC, DC) {
+         super(CC, KC.d.ReadFileError), this.file = DC, this.name = "ReadFileError", KC.c._setPrototypeOf(this, XC.prototype)
```

#### 35. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L173-L176` → after: `L868-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L868-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L868-L1337) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L173-L176)

```diff
-     eX.EasingFunction = new class extends GX {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         super(), this.amplitude = XX
+     const RC = {
+         DefaultRetryStrategy: class {
+           static ExponentialBackoff() {
+             let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
+               DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
+             return (lC, oC, aC) => 0 !== oC.status || aC >= CC || -1 !== lC.indexOf("file:") ? -1 : Math.pow(2, aC) * DC
+           }
+         }.ExponentialBackoff(),
+         BaseUrl: "",
+         CorsBehavior: "anonymous",
+         PreprocessUrl: CC => CC,
+         ScriptBaseUrl: "",
+         ScriptPreprocessUrl: CC => CC,
+         CleanUrl: CC => CC = CC.replace(/#/gm, "%23")
+       },
+       EC = (CC, DC) => {
+ ... (454 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L178-L180` → after: `L1339-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1339-L1345) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L178-L180)

```diff
-       easeInCore(XX) {
-         const RX = Math.max(0, this.amplitude);
-         return Math.pow(XX, 3) - XX * RX * Math.sin(3.141592653589793 * XX)
+     }
+ 
+     function PC(CC, DC, lC) {
+       try {
+         if (CC()) return DC(), !0
+       } catch (oC) {
+         return lC?.(oC), !0
```

#### 37. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L182` → after: `L1347-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1347-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1347-L1363) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L182)

```diff
-     }(.3), eX.EasingMode = GX.EASINGMODE_EASEOUT;
+       return !1
+     }
+     const AC = function(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+         AC = arguments.length > 6 ? arguments[6] : void 0;
+       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && PC(CC, DC, lC)) return null;
+       const KC = setInterval((() => {
+         PC(CC, DC, lC) ? clearInterval(KC) : (aC -= oC, aC < 0 && (clearInterval(KC), lC?.(new Error("Operation timed out after maximum retries. " + (AC || "")), !0)))
+       }), oC);
+       return () => clearInterval(KC)
+     }
+   },
+   42594: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L185-L194` → after: `L1366-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1366-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1366-L1402) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L185-L194)

```diff
-         this.onTargetFramingAnimationEndObservable = new nX.d, this._mode = bX.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
-       }
-       get name() {
-         return "Framing"
-       }
-       set mode(XX) {
-         this._mode = XX
-       }
-       get mode() {
-         return this._mode
+         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
+       }
+       static get IsCustomRequestAvailable() {
+         return Object.keys(oC.CustomRequestHeaders).length > 0 || oC.CustomRequestModifiers.length > 0
+       }
+       static _CleanUrl(CC) {
+         return CC = (CC = CC.replace("file:http:", "http:")).replace("file:https:", "https:")
+       }
+       static _ShouldSkipRequestModifications(CC) {
+         return oC.SkipRequestModificationForBabylonCDN && (CC.includes("preview.babylonjs.com") || CC.includes("cdn.babylonjs.com"))
+       }
+       static _CollectCustomizations(CC) {
+         const DC = {
+           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
+         };
+         if (oC._ShouldSkipRequestModifications(CC)) return {
+ ... (21 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L196-L197` → after: `L1404-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1404-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1404-L1440) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L196-L197)

```diff
-       set radiusScale(XX) {
-         this._radiusScale = XX
+       static async FetchAsync(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const lC = DC.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: aC,
+             headers: PC
+           } = oC._CollectCustomizations(oC._CleanUrl(CC), DC.headers ?? {});
+           return await fetch(aC, {
+             method: lC,
+             headers: PC,
+             body: DC.body ?? void 0
+           })
+         }
+         return await new Promise(((aC, PC) => {
+           const AC = new oC;
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L199-L200` → after: `L1442-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1442-L1443) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L199-L200)

```diff
-       get radiusScale() {
-         return this._radiusScale
+       get requestURL() {
+         return this._requestURL
```

#### 41. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L202-L203` → after: `L1445-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1445-L1446) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L202-L203)

```diff
-       set positionScale(XX) {
-         this._positionScale = XX
+       get onprogress() {
+         return this._xhr.onprogress
```

#### 42. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L205-L206` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1448-L1449) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L205-L206)

```diff
-       get positionScale() {
-         return this._positionScale
+       set onprogress(CC) {
+         this._xhr.onprogress = CC
```

#### 43. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L208-L209` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1451-L1452) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L208-L209)

```diff
-       set defaultElevation(XX) {
-         this._defaultElevation = XX
+       get readyState() {
+         return this._xhr.readyState
```

#### 44. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L211-L212` → after: `L1454-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1454-L1455) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L211-L212)

```diff
-       get defaultElevation() {
-         return this._defaultElevation
+       get status() {
+         return this._xhr.status
```

#### 45. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L214-L215` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1457-L1458) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L214-L215)

```diff
-       set elevationReturnTime(XX) {
-         this._elevationReturnTime = XX
+       get statusText() {
+         return this._xhr.statusText
```

#### 46. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L217-L218` → after: `L1460-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1460-L1461) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L217-L218)

```diff
-       get elevationReturnTime() {
-         return this._elevationReturnTime
+       get response() {
+         return this._xhr.response
```

#### 47. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L220-L221` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1463-L1464) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L220-L221)

```diff
-       set elevationReturnWaitTime(XX) {
-         this._elevationReturnWaitTime = XX
+       get responseURL() {
+         return this._xhr.responseURL
```

#### 48. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L223-L224` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1466-L1467) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L223-L224)

```diff
-       get elevationReturnWaitTime() {
-         return this._elevationReturnWaitTime
+       get responseText() {
+         return this._xhr.responseText
```

#### 49. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L226-L227` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1469-L1470) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L226-L227)

```diff
-       set zoomStopsAnimation(XX) {
-         this._zoomStopsAnimation = XX
+       get responseType() {
+         return this._xhr.responseType
```

#### 50. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L229-L230` → after: `L1472-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1472-L1473) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L229-L230)

```diff
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
+       set responseType(CC) {
+         this._xhr.responseType = CC
```

#### 51. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L232-L233` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1475-L1476) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L232-L233)

```diff
-       set framingTime(XX) {
-         this._framingTime = XX
+       get timeout() {
+         return this._xhr.timeout
```

#### 52. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L235-L236` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1478-L1479) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L235-L236)

```diff
-       get framingTime() {
-         return this._framingTime
+       set timeout(CC) {
+         this._xhr.timeout = CC
```

#### 53. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L238-L239` → after: `L1481-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1481-L1482) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L238-L239)

```diff
-       get attachedNode() {
-         return this._attachedCamera
+       addEventListener(CC, DC, lC) {
+         this._xhr.addEventListener(CC, DC, lC)
```

#### 54. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L241-L253` → after: `L1484-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1484-L1485) · [Before (L241-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L241-L253)

```diff
-       init() {}
-       attach(XX) {
-         this._attachedCamera = XX;
-         const RX = this._attachedCamera.Bx();
-         bX.EasingFunction.setEasingMode(bX.EasingMode), this._onPrePointerObservableObserver = RX.onPrePointerObservable.add((XX => {
-           XX.type !== cX.e.POINTERDOWN ? XX.type === cX.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
-         })), this._onMeshTargetChangedObserver = XX.onMeshTargetChangedObservable.add((XX => {
-           XX && XX.Zk && this.zoomOnMesh(XX, void 0, (() => {
-             this.onTargetFramingAnimationEndObservable.notifyObservers()
-           }))
-         })), this._onAfterCheckInputsObserver = XX.onAfterCheckInputsObservable.add((() => {
-           this._applyUserInteraction(), this._maintainCameraAboveGround()
-         }))
+       removeEventListener(CC, DC, lC) {
+         this._xhr.removeEventListener(CC, DC, lC)
```

#### 55. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L255-L331` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1487-L1488) · [Before (L255-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L255-L331)

```diff
-       detach() {
-         if (!this._attachedCamera) return;
-         const XX = this._attachedCamera.Bx();
-         this._onPrePointerObservableObserver && XX.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserve … [truncated]
-       }
-       zoomOnMesh(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         XX.computeWorldMatrix(!0);
-         const fX = XX.Zk().boundingBox;
-         this.zoomOnBoundingInfo(fX.minimumWorld, fX.maximumWorld, RX, CX)
-       }
-       zoomOnMeshHierarchy(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         XX.computeWorldMatrix(!0);
- ... (61 more removed lines; see GitHub link above)
+       abort() {
+         this._xhr.abort()
```

#### 56. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L333-L334` → after: `L1490-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1490-L1491) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L333-L334)

```diff
-       _clearAnimationLocks() {
-         this._betaIsAnimating = !1
+       send(CC) {
+         this._xhr.send(CC)
```

#### 57. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L336-L337` → after: `L1493-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1493-L1499) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L336-L337)

```diff
-       _applyUserInteraction() {
-         this.isUserIsMoving && (this._lastInteractionTime = dX.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
+       open(CC, DC, lC) {
+         const {
+           url: aC,
+           headers: PC
+         } = oC._CollectCustomizations(DC, lC);
+         this._requestURL = oC._CleanUrl(aC), this._xhr.open(CC, this._requestURL, !0);
+         for (const oC in PC) this._xhr.setRequestHeader(oC, PC[oC])
```

#### 58. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L339-L340` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1501-L1502) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L339-L340)

```diff
-       stopAllAnimations() {
-         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
+       setRequestHeader(CC, DC) {
+         this._xhr.setRequestHeader(CC, DC)
```

#### 59. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L342-L343` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1504-L1505) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L342-L343)

```diff
-       get isUserIsMoving() {
-         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
+       getResponseHeader(CC) {
+         return this._xhr.getResponseHeader(CC)
```

#### 60. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L346-L2236` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/296.js#L1508) · [Before (L346-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/296.js#L346-L2236)

```diff
-     bX.EasingFunction = new class extends GX {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
-         super(), this.exponent = XX
-       }
-       easeInCore(XX) {
-         return this.exponent <= 0 ? XX : (Math.exp(this.exponent * XX) - 1) / (Math.exp(this.exponent) - 1)
-       }
-     }, bX.EasingMode = GX.EASINGMODE_EASEINOUT, bX.IgnoreBoundsSizeMode = 0, bX.FitFrustumSidesMode = 1;
-     var QX = CX(42181),
-       TX = CX(42176),
-       uX = CX(42208),
-       jX = CX(42064);
-     let SX = (() => {
-         var XX;
-         let RX, CX = [],
- ... (1875 more removed lines; see GitHub link above)
+     oC.CustomRequestHeaders = {}, oC.CustomRequestModifiers = new Array, oC.SkipRequestModificationForBabylonCDN = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   42366: (XX, RX, CX) => {
+   42660: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L8-L77` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L8-L19) · [Before (L8-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L8-L77)

```diff
-     var fX = CX(41981);
- 
-     function aX(XX) {
-       return class extends XX {
-         constructor() {
-           super(...arguments);
-           const XX = new.target;
-           if (!XX[Symbol.metadata]) {
-             const RX = Object.getPrototypeOf(XX)?.[Symbol.metadata];
-             XX[Symbol.metadata] = RX ? Object.create(RX) : {}
-           }
-           const RX = (0, fX.b)(XX[Symbol.metadata]);
-           RX._imageProcessingConfiguration || (RX._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
- ... (54 more removed lines; see GitHub link above)
+     var oC = lC(40814),
+       aC = lC(39182);
+     class PC {
+       static Instantiate(CC) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[CC]) return this.RegisteredExternalClasses[CC];
+         const DC = (0, aC.e)(CC);
+         if (DC) return DC;
+         oC.c.Warn(CC + " not found, you may have missed an import.");
+         const lC = CC.split(".");
+         let PC = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let oC = 0, aC = lC.length; oC < aC; oC++) PC = PC[lC[oC]];
+         return "function" !== typeof PC ? null : PC
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L81` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L24) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L81)

```diff
-   42254: (XX, RX, CX) => {
+   42430: (CC, DC, lC) => {
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L83-L84` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L26) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L83-L84)

```diff
-       c: () => nX,
-       e: () => aX
+       c: () => aC
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L86` → after: `L28-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L28-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L28-L46) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L86)

```diff
-     var fX = CX(42256);
+     var oC = lC(42389);
+     class aC {
+       static get Now() {
+         return (0, oC.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+       }
+     }
+   },
+   42459: (CC, DC, lC) => {
+     function oC(CC) {
+       let DC = 1;
+       do {
+         DC *= 2
+       } while (DC < CC);
+       return DC === CC
+     }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L89-L93` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L49-L51) · [Before (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L89-L93)

```diff
-       return class extends XX {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
-         }
-       }
+       const DC = AC(CC),
+         lC = KC(CC);
+       return DC - CC > CC - lC ? lC : DC
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L95-L98` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L53-L55) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L95-L98)

```diff
-     class nX extends fX.c {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
-       }
+ 
+     function AC(CC) {
+       return CC--, CC |= CC >> 1, CC |= CC >> 2, CC |= CC >> 4, CC |= CC >> 8, CC |= CC >> 16, ++CC
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L100-L115` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L57-L59) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L100-L115)

```diff
-   },
-   42330: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => dX
-     });
-     var fX = CX(41969),
-       aX = CX(42258),
-       nX = CX(41975),
-       AX = CX(42308),
-       oX = CX(42256),
-       iX = CX(42336),
-       LX = CX(42297);
-     class cX extends oX.c {
-       constructor() {
-         super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
-       }
+ 
+     function KC(CC) {
+       return CC |= CC >> 1, CC |= CC >> 2, CC |= CC >> 4, CC |= CC >> 8, (CC |= CC >> 16) - (CC >> 1)
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L117-L294` → after: `L61-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L61-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L61-L82) · [Before (L117-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L117-L294)

```diff
-     let dX = (() => {
-       var XX, RX, CX, oX;
-       let dX, hX, PX, GX, NX, eX, bX = iX.d,
-         QX = [],
-         TX = [],
-         uX = [],
-         jX = [],
-         SX = [],
-         zX = [],
-         WX = [],
-         ZX = [],
-         JX = [],
-         pX = [],
-         BX = [],
-         VX = [];
-       return XX = class extends bX {
- ... (162 more removed lines; see GitHub link above)
+ 
+     function LC(CC, DC) {
+       let lC;
+       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
+         case 1:
+           lC = KC(CC);
+           break;
+         case 2:
+           lC = PC(CC);
+           break;
+         default:
+           lC = AC(CC)
+       }
+       return Math.min(lC, DC)
+     }
+     lC.d(DC, {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L296` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L84) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L296)

```diff
-   42256: (XX, RX, CX) => {
+   42651: (CC, DC, lC) => {
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L298` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L86-L89) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L298)

```diff
-       c: () => fX
+       d: () => RC,
+       h: () => xC,
+       j: () => iC,
+       k: () => XC
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L301-L303` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L105-L106) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L301-L303)

```diff
-       constructor(XX) {
-         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
-           for (const RX in XX) Object.prototype.hasOwnProperty.call(XX, RX) && this._setDefaultValue(RX)
+       static get BaseUrl() {
+         return hC.e.BaseUrl
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L305-L306` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L108-L109) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L305-L306)

```diff
-       get isDirty() {
-         return this._isDirty
+       static set BaseUrl(CC) {
+         hC.e.BaseUrl = CC
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L308-L309` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L111-L112) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L308-L309)

```diff
-       markAsProcessed() {
-         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
+       static get CleanUrl() {
+         return hC.e.CleanUrl
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L311-L312` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L114-L115) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L311-L312)

```diff
-       markAsUnprocessed() {
-         this._isDirty = !0
+       static set CleanUrl(CC) {
+         hC.e.CleanUrl = CC
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L314-L315` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L117-L118) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L314-L315)

```diff
-       markAllAsDirty() {
-         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
+       static IsAbsoluteUrl(CC) {
+         return 0 === CC.indexOf("//") || -1 !== CC.indexOf("://") && (-1 !== CC.indexOf(".") && (-1 !== CC.indexOf("/") && (!(CC.indexOf(":") > CC.indexOf("/")) && (CC.indexOf("://") < CC.indexOf(".") || (0 === CC.indexOf("data:") || 0 === CC.indexOf("blob:"))))))
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L317-L318` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L120-L121) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L317-L318)

```diff
-       markAsImageProcessingDirty() {
-         this._areImageProcessingDirty = !0, this._isDirty = !0
+       static set ScriptBaseUrl(CC) {
+         hC.e.ScriptBaseUrl = CC
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L320-L322` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L123-L124) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L320-L322)

```diff
-       markAsLightDirty() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || XX, this._isDirty = !0
+       static get ScriptBaseUrl() {
+         return hC.e.ScriptBaseUrl
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L324-L325` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L126-L127) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L324-L325)

```diff
-       markAsAttributesDirty() {
-         this._areAttributesDirty = !0, this._isDirty = !0
+       static set CDNBaseUrl(CC) {
+         oC.ScriptBaseUrl = CC, oC.AssetBaseUrl = CC
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L327-L328` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L129-L130) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L327-L328)

```diff
-       markAsTexturesDirty() {
-         this._areTexturesDirty = !0, this._isDirty = !0
+       static set ScriptPreprocessUrl(CC) {
+         hC.e.ScriptPreprocessUrl = CC
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L330-L331` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L132-L133) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L330-L331)

```diff
-       markAsFresnelDirty() {
-         this._areFresnelDirty = !0, this._isDirty = !0
+       static get ScriptPreprocessUrl() {
+         return hC.e.ScriptPreprocessUrl
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L333-L334` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L135-L136) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L333-L334)

```diff
-       markAsMiscDirty() {
-         this._areMiscDirty = !0, this._isDirty = !0
+       static get DefaultRetryStrategy() {
+         return hC.e.DefaultRetryStrategy
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L336-L337` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L138-L139) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L336-L337)

```diff
-       markAsPrePassDirty() {
-         this._arePrePassDirty = !0, this._isDirty = !0
+       static set DefaultRetryStrategy(CC) {
+         hC.e.DefaultRetryStrategy = CC
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L339-L343` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L141-L142) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L339-L343)

```diff
-       rebuild() {
-         this._keys.length = 0;
-         for (const XX of Object.keys(this)) "_" !== XX[0] && this._keys.push(XX);
-         if (this._externalProperties)
-           for (const XX in this._externalProperties) - 1 === this._keys.indexOf(XX) && this._keys.push(XX)
+       static get CorsBehavior() {
+         return hC.e.CorsBehavior
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L345-L351` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L144-L145) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L345-L351)

```diff
-       isEqual(XX) {
-         if (this._keys.length !== XX._keys.length) return !1;
-         for (let RX = 0; RX < this._keys.length; RX++) {
-           const CX = this._keys[RX];
-           if (this[CX] !== XX[CX]) return !1
-         }
-         return !0
+       static set CorsBehavior(CC) {
+         hC.e.CorsBehavior = CC
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L353-L358` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L147-L148) · [Before (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L353-L358)

```diff
-       cloneTo(XX) {
-         this._keys.length !== XX._keys.length && (XX._keys = this._keys.slice(0));
-         for (let RX = 0; RX < this._keys.length; RX++) {
-           const CX = this._keys[RX];
-           XX[CX] = this[CX]
-         }
+       static get UseFallbackTexture() {
+         return cC.b.UseFallbackTexture
```

#### 27. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L360-L375` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L150-L151) · [Before (L360-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L360-L375)

```diff
-       reset() {
-         for (const XX of this._keys) this._setDefaultValue(XX)
-       }
-       _setDefaultValue(XX) {
-         const RX = this._externalProperties?.[XX]?.type ?? typeof this[XX],
-           CX = this._externalProperties?.[XX]?.default;
-         switch (RX) {
-           case "number":
-             this[XX] = CX ?? 0;
-             break;
-           case "string":
-             this[XX] = CX ?? "";
-             break;
-           default:
-             this[XX] = CX ?? !1
-         }
+       static set UseFallbackTexture(CC) {
+         cC.b.UseFallbackTexture = CC
```

#### 28. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L377-L391` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L153-L154) · [Before (L377-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L377-L391)

```diff
-       toString() {
-         let XX = "";
-         for (let RX = 0; RX < this._keys.length; RX++) {
-           const CX = this._keys[RX],
-             fX = this[CX];
-           switch (typeof fX) {
-             case "number":
-             case "string":
-               XX += "#define " + CX + " " + fX + "\n";
-               break;
-             default:
-               fX && (XX += "#define " + CX + "\n")
-           }
-         }
-         return XX
+       static get RegisteredExternalClasses() {
+         return QC.c.RegisteredExternalClasses
```

#### 29. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L393-L445` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L156-L157) · [Before (L393-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L393-L445)

```diff
-     }
-   },
-   42343: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => oX,
-       f: () => AX,
-       i: () => nX
-     });
-     var fX, aX = CX(38547);
- 
-     function nX(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const fX = RX(XX);
-       if (!Number.isInteger(fX) || fX < 0 || fX > CX) throw new Error(`Invalid geometry object ID ${fX} for mesh "${XX.name}". Object IDs must be integers between 0 and 0x${CX.toString(16).toUpperCase()}.`);
-       return fX
-     }
- ... (37 more removed lines; see GitHub link above)
+       static set RegisteredExternalClasses(CC) {
+         QC.c.RegisteredExternalClasses = CC
```

#### 30. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L447-L449` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L159-L160) · [Before (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L447-L449)

```diff
-       static _PrepareStringDefines(XX, RX) {
-         const CX = oX._Configurations[XX];
-         return !!CX?._defines && (RX.push(CX._defines), !0)
+       static get fallbackTexture() {
+         return cC.b.FallbackTexture
```

#### 31. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L451-L453` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L162-L163) · [Before (L451-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L451-L453)

```diff
-       static _BindAttachmentsForEffect(XX, RX) {
-         const CX = oX._Configurations[XX.currentRenderPassId];
-         return !CX?._attachments || (XX.bindAttachments(RX._multiTarget ? CX._attachments : CX._colorAttachments), RX._multiTarget || void 0 !== CX.defines.PREPASS_COLOR_INDEX)
+       static set fallbackTexture(CC) {
+         cC.b.FallbackTexture = CC
```

#### 32. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L455-L457` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L165-L167) · [Before (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L455-L457)

```diff
-       static _RestoreAttachments(XX) {
-         const RX = oX._Configurations[XX.currentRenderPassId];
-         RX?._colorAttachments && XX.bindAttachments(RX._colorAttachments)
+       static FetchToRef(CC, DC, lC, oC, aC, PC) {
+         const AC = 4 * ((Math.abs(CC) * lC % lC | 0) + (Math.abs(DC) * oC % oC | 0) * lC);
+         PC.r = aC[AC] / 255, PC.g = aC[AC + 1] / 255, PC.b = aC[AC + 2] / 255, PC.a = aC[AC + 3] / 255
```

#### 33. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L459-L461` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L169-L170) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L459-L461)

```diff
-       static _BindColorAttachments(XX) {
-         const RX = oX._Configurations[XX.currentRenderPassId];
-         return !RX?._colorAttachments || (XX.bindAttachments(RX._colorAttachments), void 0 !== RX.defines.PREPASS_COLOR_INDEX)
+       static Mix(CC, DC, lC) {
+         return 0
```

#### 34. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L463-L465` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L172-L173) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L463-L465)

```diff
-       static _IsColorAttachmentEnabled(XX) {
-         const RX = oX._Configurations[XX.currentRenderPassId];
-         return !RX?._colorAttachments || void 0 !== RX.defines.PREPASS_COLOR_INDEX
+       static Instantiate(CC) {
+         return QC.c.Instantiate(CC)
```

#### 35. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L467-L472` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L175-L176) · [Before (L467-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L467-L472)

```diff
-       static _BindZeroAlphaDiscard(XX, RX) {
-         const CX = oX._Configurations[XX.currentRenderPassId];
-         if (!CX) return;
-         const fX = XX.getAlphaMode(),
-           aX = void 0 === CX.defines.PREPASS_COLOR_INDEX || 2 === fX || 1 === fX || 17 === fX;
-         RX.setFloat("geometryZeroAlphaDiscard", aX ? 1 : 0)
+       static SetImmediate(CC) {
+         kC.d.SetImmediate(CC)
```

#### 36. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L474-L475` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L178-L179) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L474-L475)

```diff
-       static AddUniformsAndSamplers(XX, RX) {
-         XX.push("previousWorld", "previousViewProjection", "mPreviousBones", "objectId", "meshBlendTag")
+       static IsExponentOfTwo(CC) {
+         return !0
```

#### 37. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L477-L523` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L181-L182) · [Before (L477-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L477-L523)

```diff
-       static MarkAsDirty(XX, RX) {
-         for (const CX of RX)
-           if (CX.yJ)
-             for (const RX of CX.yJ) RX._removeDrawWrapper(XX)
-       }
-       static PrepareDefines(XX, RX, CX) {
-         if (!CX._arePrePassDirty) return;
-         const fX = oX._Configurations[XX];
-         if (!fX) return;
-         CX.PREPASS = !0;
-         let aX = 0;
-         for (let nX = 0; nX < oX.GeometryTextureDescriptions.length; nX++) {
-           const XX = oX.GeometryTextureDescriptions[nX],
-             RX = XX.define,
-             AX = XX.defineIndex,
-             iX = fX.defines[AX];
- ... (31 more removed lines; see GitHub link above)
+       static FloatRound(CC) {
+         return Math.fround(CC)
```

#### 38. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L525-L664` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L184-L186) · [Before (L525-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L525-L664)

```diff
-     }
-     oX.GeometryTextureDescriptions = [{
-       type: 0,
-       name: "IrradianceLegacy",
-       clearType: 0,
-       define: "PREPASS_IRRADIANCE_LEGACY",
-       defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
-     }, {
-       type: 1,
-       name: "WorldPosition",
-       clearType: 0,
-       define: "PREPASS_POSITION",
-       defineIndex: "PREPASS_POSITION_INDEX"
-     }, {
-       type: 2,
-       name: "Velocity",
- ... (124 more removed lines; see GitHub link above)
+       static GetFilename(CC) {
+         const DC = CC.lastIndexOf("/");
+         return DC < 0 ? CC : CC.substring(DC + 1)
```

#### 39. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L666-L669` → after: `L188-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L188-L191) · [Before (L666-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L666-L669)

```diff
-       _handlePluginEventIsReadyForSubMesh(XX) {
-         let RX = !0;
-         for (const CX of this._activePlugins) RX = RX && CX.isReadyForSubMesh(XX.defines, this._scene, this._engine, XX.subMesh);
-         XX.isReadyForSubMesh = RX
+       static GetFolderPath(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const lC = CC.lastIndexOf("/");
+         return lC < 0 ? DC ? CC : "" : CC.substring(0, lC + 1)
```

#### 40. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L671-L672` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L193-L194) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L671-L672)

```diff
-       _handlePluginEventPrepareDefinesBeforeAttributes(XX) {
-         for (const RX of this._activePlugins) RX.prepareDefinesBeforeAttributes(XX.defines, this._scene, XX.mesh)
+       static ToDegrees(CC) {
+         return 180 * CC / Math.PI
```

#### 41. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L674-L675` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L196-L197) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L674-L675)

```diff
-       _handlePluginEventPrepareDefines(XX) {
-         for (const RX of this._activePlugins) RX.prepareDefines(XX.defines, this._scene, XX.mesh)
+       static ToRadians(CC) {
+         return CC * Math.PI / 180
```

#### 42. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L677-L678` → after: `L199-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L199-L203) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L677-L678)

```diff
-       _handlePluginEventHardBindForSubMesh(XX) {
-         for (const RX of this._activePluginsForExtraEvents) RX.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, XX.subMesh)
+       static SmoothAngleChange(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
+         const oC = this.ToRadians(CC),
+           aC = this.ToRadians(DC);
+         return this.ToDegrees(Math.atan2((1 - lC) * Math.sin(aC) + lC * Math.sin(oC), (1 - lC) * Math.cos(aC) + lC * Math.cos(oC)))
```

#### 43. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L680-L681` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L205-L206) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L680-L681)

```diff
-       _handlePluginEventBindForSubMesh(XX) {
-         for (const RX of this._activePlugins) RX.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, XX.subMesh)
+       static MakeArray(CC, DC) {
+         return !0 === DC || void 0 !== CC && null != CC ? Array.isArray(CC) ? CC : [CC] : null
```

#### 44. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L683-L687` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L208-L209) · [Before (L683-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L683-L687)

```diff
-       _handlePluginEventHasRenderTargetTextures(XX) {
-         let RX = !1;
-         for (const CX of this._activePluginsForExtraEvents)
-           if (RX = CX.hasRenderTargetTextures(), RX) break;
-         XX.hasRenderTargetTextures = RX
+       static GetPointerPrefix(CC) {
+         return (0, PC.l)() && !window.PointerEvent ? "mouse" : "pointer"
```

#### 45. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L689-L690` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L211-L212) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L689-L690)

```diff
-       _handlePluginEventFillRenderTargetTextures(XX) {
-         for (const RX of this._activePluginsForExtraEvents) RX.fillRenderTargetTextures(XX.renderTargets)
+       static SetCorsBehavior(CC, DC) {
+         (0, hC.v)(CC, DC)
```

#### 46. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L692-L759` → after: `L214-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L214-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L214-L243) · [Before (L692-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L692-L759)

```diff
-       _handlePluginEvent(XX, RX) {
-         switch (XX) {
-           case 512: {
-             const XX = RX;
-             for (const RX of this._activePlugins) RX.getActiveTextures(XX.activeTextures);
-             break
-           }
-           case 256: {
-             const XX = RX;
-             for (const RX of this._activePlugins) RX.getAnimatables(XX.animatables);
-             break
-           }
-           case 1024: {
-             const XX = RX;
-             let CX = !1;
-             for (const RX of this._activePlugins)
- ... (52 more removed lines; see GitHub link above)
+       static SetReferrerPolicyBehavior(CC, DC) {
+         DC.referrerPolicy = CC
+       }
+       static get PreprocessUrl() {
+         return hC.e.PreprocessUrl
+       }
+       static set PreprocessUrl(CC) {
+         hC.e.PreprocessUrl = CC
+       }
+       static LoadImage(CC, DC, lC, oC, aC, PC) {
+         return (0, hC.n)(CC, DC, lC, oC, aC, PC)
+       }
+       static LoadFile(CC, DC, lC, oC, aC, PC) {
+         return (0, hC.k)(CC, DC, lC, oC, aC, PC)
+       }
+       static async LoadFileAsync(CC) {
+ ... (14 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L762-L792` → after: `L247-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L247-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L247-L275) · [Before (L762-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L762-L792)

```diff
-       _collectPointNames(XX, RX) {
-         if (RX)
-           for (const CX in RX) this._codeInjectionPoints[XX] || (this._codeInjectionPoints[XX] = {}), this._codeInjectionPoints[XX][CX] = !0
-       }
-       _injectCustomCode(XX, RX) {
-         return (CX, fX) => {
-           RX && (fX = RX(CX, fX)), this._uboDeclaration && (fX = fX.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (fX = fX.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
-           const aX = this._codeInjectionPoints?.[CX];
-           if (!aX) return fX;
-           let iX = null;
-           for (let RX in aX) {
-             let aX = "";
-             for (const fX of this._activePlugins) {
-               const oX = this._material.shaderLanguage;
-               let LX = fX.getCustomCode(CX, oX)?.[RX];
-               LX && (fX.resolveIncludes && (null === iX && (iX = {
- ... (15 more removed lines; see GitHub link above)
+       static GetBabylonScriptURL(CC, DC) {
+         if (!CC) return "";
+         if (CC.startsWith(oC._DefaultCdnUrl))
+           if (oC.ScriptBaseUrl) {
+             const DC = oC.ScriptBaseUrl.endsWith("/") ? oC.ScriptBaseUrl.slice(0, -1) : oC.ScriptBaseUrl;
+             CC = CC.replace(oC._DefaultCdnUrl, DC)
+           } else if (oC._CdnVersion) {
+           const DC = `${oC._DefaultCdnUrl}/v${oC._CdnVersion}`;
+           CC.startsWith(DC) || (CC = CC.replace(oC._DefaultCdnUrl, DC))
+         }
+         return CC = oC.ScriptPreprocessUrl(CC), DC && !oC.IsAbsoluteUrl(CC) && (CC = oC.GetAbsoluteUrl(CC)), CC
+       }
+       static LoadBabylonScript(CC, DC, lC, aC) {
+         CC = oC.GetBabylonScriptURL(CC), oC.LoadScript(CC, DC, lC)
+       }
+       static async LoadBabylonScriptAsync(CC) {
+ ... (13 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L794-L817` → after: `L277-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L277-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L277-L491) · [Before (L794-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L794-L817)

```diff
-             if (aX.length > 0)
-               if ("!" === RX.charAt(0)) {
-                 RX = RX.substring(1);
-                 let XX = "g";
-                 if ("!" === RX.charAt(0)) XX = "", RX = RX.substring(1);
-                 else {
-                   const CX = oX.exec(RX);
-                   CX && CX.length >= 2 && (XX = CX[1], RX = RX.substring(XX.length + 1))
-                 }
-                 XX.indexOf("g") < 0 && (XX += "g");
-                 const CX = new RegExp(RX, XX);
-                 let nX = CX.exec(fX);
-                 for (; null !== nX;) {
-                   const {
-                     index: XX
-                   } = nX, RX = LX(aX, nX);
- ... (8 more removed lines; see GitHub link above)
+           }), void 0, void 0, !1, ((CC, DC) => {
+             lC && lC("LoadScript Error", DC)
+           }))
+         }
+       }
+       static _LoadScriptWeb(CC, DC, lC, oC) {
+         let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
+           try {
+             importScripts(CC), DC && DC()
+           } catch (LC) {
+             lC?.(`Unable to load script '${CC}' in worker`, LC)
+           }
+           return
+         }
+         if (!(0, PC.l)()) return void lC?.(`Cannot load script '${CC}' outside of a window or a worker`);
+ ... (199 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L820-L906` → after: `L495-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L495-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L495-L511) · [Before (L820-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L820-L906)

```diff
-     }
-     iX._MaterialPluginClassToMainDefine = {}, iX._MaterialPluginCounter = 0;
- 
-     function LX(XX, RX) {
-       return XX.replace(/\$(\d+)/g, ((XX, CX) => {
-         const fX = Number(CX);
-         return fX < RX.length ? RX[fX] : ""
-       }))
-     }
-     var cX = CX(41994),
-       dX = CX(38593);
-     let hX = (() => {
-         var XX;
-         let RX, CX, nX, AX, oX = [],
-           LX = [],
-           dX = [],
- ... (71 more removed lines; see GitHub link above)
+       static _EndUserMark(CC) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && oC._Performance.mark && (oC._Performance.mark(CC + "-End"), oC._Performance.measure(CC, CC + "-Begin", CC + "-End"))
+       }
+       static _StartPerformanceConsole(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         DC && (oC._StartUserMark(CC, DC), console.time && console.time(CC))
+       }
+       static _EndPerformanceConsole(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         DC && (oC._EndUserMark(CC, DC), console.timeEnd(CC))
+       }
+       static _StartMarkNative(CC) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (oC._NativePerformanceCounterHandles.has(CC)) oC.Warn(`Performance counter with name ${CC} is already started.`);
+           else {
+             const DC = _native.startPerformanceCounter(CC);
+ ... (1 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L995-L1001` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L514-L517) · [Before (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L995-L1001)

```diff
-     }
-   },
-   42361: (XX, RX, CX) => {
-     function fX(XX) {
-       return class extends XX {
-         constructor() {
-           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
+       static _EndMarkNative(CC) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
+           const DC = oC._NativePerformanceCounterHandles.get(CC);
+           DC ? (_native.endPerformanceCounter(DC), oC._NativePerformanceCounterHandles.delete(CC)) : oC.Warn(`Performance counter with name ${CC} was not started.`)
```

#### 51. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1004-L1054` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L520-L521) · [Before (L1004-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L1004-L1054)

```diff
-     }
-     CX.d(RX, {
-       b: () => fX
-     })
-   },
-   42231: (XX, RX, CX) => {
-     CX.d(RX, {
-       StandardMaterial: () => fX.f
-     });
-     var fX = CX(42239);
-     (0, fX.c)()
-   },
-   42239: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => kX,
-       f: () => xX
- ... (35 more removed lines; see GitHub link above)
+       static get Now() {
+         return LC.c.Now
```

#### 52. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1056-L1275` → after: `L523-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L523-L529) · [Before (L1056-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L1056-L1275)

```diff
-     }
-     class FX extends((0, JX.c)(GX.d)) {}
-     let xX = (() => {
-         var XX, RX, cX, PX, WX, ZX, JX, pX, BX, MX, xX, yX, kX, mX, vX, KX, qX, lX, YX, DX, IX, wX, HX, sX, OX, gX, EX, tX, rX, XR, RR, CR, fR;
-         let aR, nR, AR, oR, iR, LR, cR, dR, hR, PR, GR, NR, eR, bR, QR, TR, uR, jR, SR, zR, WR, ZR, JR, pR, BR, VR, MR, UR, FR, xR, yR, kR, mR, vR, KR, qR, lR, YR, DR, IR, wR, HR, sR, OR, gR, ER, tR, rR, XC, RC, CC, fC, aC, nC, AC, oC, iC, LC, cC, dC, hC, PC, GC, NC, eC, bC, QC,  … [truncated]
-           JC = [],
-           pC = [],
-           BC = [],
-           VC = [],
-           MC = [],
-           UC = [],
-           FC = [],
-           xC = [],
-           yC = [],
-           kC = [],
-           mC = [],
- ... (204 more removed lines; see GitHub link above)
+       static GetClassName(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = null;
+         if (!DC && CC.getClassName) lC = CC.getClassName();
+         else {
+           if (CC instanceof Object) {
+             lC = (DC ? CC : Object.getPrototypeOf(CC)).constructor.__bjsclassName__
```

#### 53. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L1277-L2685` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L531) · [Before (L1277-L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L1277-L2685)

```diff
-           set linkEmissiveWithDiffuse(XX) {
-             (0, fX.f)(this, kX, XX, "f")
-           }
-           get useSpecularOverAlpha() {
-             return (0, fX.b)(this, mX, "f")
-           }
-           set useSpecularOverAlpha(XX) {
-             (0, fX.f)(this, mX, XX, "f")
-           }
-           get useReflectionOverAlpha() {
-             return (0, fX.b)(this, vX, "f")
-           }
-           set useReflectionOverAlpha(XX) {
-             (0, fX.f)(this, vX, XX, "f")
-           }
-           get disableLighting() {
- ... (1393 more removed lines; see GitHub link above)
+           lC || (lC = typeof CC)
```

#### 54. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2688-L2707` → after: `L535-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L535-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L535-L538) · [Before (L2688-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L2688-L2707)

```diff
-     }
-     CX.d(RX, {
-       c: () => fX
-     })
-   },
-   42341: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => fX
-     });
-     class fX {
-       constructor(XX, RX) {
-         this._webGL = {
-           load: XX,
-           loaded: !1,
-           loadPromise: null
-         }, this._webGPU = {
- ... (4 more removed lines; see GitHub link above)
+       static First(CC, DC) {
+         for (const lC of CC)
+           if (DC(lC)) return lC;
+         return null
```

#### 55. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2709-L2712` → after: `L540-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L540-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L540-L550) · [Before (L2709-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L2709-L2712)

```diff
-       getLoadCallback(XX) {
-         const RX = 1 === XX ? this._webGPU : this._webGL;
-         return RX.loaded ? void 0 : async () => {
-           await this._loadAsync(RX)
+       static getFullClassName(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = null,
+           oC = null;
+         if (!DC && CC.getClassName) lC = CC.getClassName();
+         else {
+           if (CC instanceof Object) {
+             const aC = DC ? CC : Object.getPrototypeOf(CC);
+             lC = aC.constructor.__bjsclassName__, oC = aC.constructor.__bjsmoduleName__
+           }
+           lC || (lC = typeof CC)
```

#### 56. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2715-L2725` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L554-L559) · [Before (L2715-L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L2715-L2725)

```diff
-       async _loadAsync(XX) {
-         if (XX.loaded) return;
-         let RX = XX.loadPromise;
-         const CX = null === RX;
-         CX && (RX = Promise.all(XX.load()), XX.loadPromise = RX);
-         let fX = !1;
-         try {
-           await RX, fX = !0
-         } finally {
-           CX && this._completeLoad(XX, fX)
-         }
+       static async DelayAsync(CC) {
+         await new Promise((DC => {
+           setTimeout((() => {
+             DC()
+           }), CC)
+         }))
```

#### 57. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2727-L2728` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/297.js#L561-L562) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/297.js#L2727-L2728)

```diff
-       _completeLoad(XX, RX) {
-         XX.loaded = RX, XX.loadPromise = null
+       static IsSafari() {
+         return !!(0, PC.i)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (173 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   42271: (XX, RX, CX) => {
+   42964: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L8-L142` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L8) · [Before (L8-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L8-L142)

```diff
-     class fX {
-       constructor(XX, RX, CX) {
-         this.bu = XX, this.bv = RX, this.distance = CX, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
-   },
-   42282: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => AX
-     });
-     var fX = CX(38561),
-       aX = CX(38547),
-       nX = CX(38552);
-     class AX {
-       constructor(XX, RX, CX) {
-         this.vectors = (0, fX.d)(8, aX.r.Zero), this.center = aX.r.Zero(), this.centerWorld = aX.r.Zero(), this.extendSize = aX.r.Zero(), this.extendSizeWorld = aX.r.Zero(), this.directions = (0, fX.d)(3, aX.r.Zero), this.vectorsWorld = (0, fX.d)(8, aX.r.Zero), this.minimumWorld  … [truncated]
- ... (119 more removed lines; see GitHub link above)
+     let oC = !1
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L144` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L10) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L144)

```diff
-   42279: (XX, RX, CX) => {
+   42521: (CC, DC, lC) => {
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L148-L224` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L14-L20) · [Before (L148-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L148-L224)

```diff
-     var fX = CX(38561),
-       aX = CX(38547),
-       nX = CX(42282);
-     class AX {
-       constructor(XX, RX, CX) {
-         this.center = aX.r.Zero(), this.centerWorld = aX.r.Zero(), this.minimum = aX.r.Zero(), this.maximum = aX.r.Zero(), this.reConstruct(XX, RX, CX)
-       }
-       reConstruct(XX, RX, CX) {
-         this.minimum.YV(XX), this.maximum.YV(RX);
-         const fX = aX.r.Distance(XX, RX);
-         RX.addToRef(XX, this.center).scaleInPlace(.5), this.radius = .5 * fX, this._update(CX || aX.b.IdentityReadOnly)
-       }
-       scale(XX) {
-         const RX = AX._TmpVector3,
-           CX = this.maximum.subtractToRef(this.minimum, RX[0]),
-           fX = CX.length();
- ... (61 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39174),
+       AC = lC(39144),
+       KC = lC(39165),
+       LC = lC(40003),
+       vC = lC(42552);
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L226-L227` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L22-L23) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L226-L227)

```diff
-       constructor(XX, RX, CX) {
-         this._isLocked = !1, this.boundingBox = new nX.e(XX, RX, CX), this.SaX = new AX(XX, RX, CX)
+       get wrapU() {
+         return this._wrapU
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L229-L230` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L25-L26) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L229-L230)

```diff
-       reConstruct(XX, RX, CX) {
-         this.boundingBox.reConstruct(XX, RX, CX), this.SaX.reConstruct(XX, RX, CX)
+       set wrapU(CC) {
+         this._wrapU = CC
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L232-L233` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L28-L29) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L232-L233)

```diff
-       get minimum() {
-         return this.boundingBox.minimum
+       get wrapV() {
+         return this._wrapV
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L235-L236` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L31-L32) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L235-L236)

```diff
-       get maximum() {
-         return this.boundingBox.maximum
+       set wrapV(CC) {
+         this._wrapV = CC
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L238-L239` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L34-L35) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L238-L239)

```diff
-       get isLocked() {
-         return this._isLocked
+       get coordinatesMode() {
+         return 0
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L241-L242` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L37-L38) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L241-L242)

```diff
-       set isLocked(XX) {
-         this._isLocked = XX
+       get isCube() {
+         return !!this._texture && this._texture.isCube
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L244-L245` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L40-L41) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L244-L245)

```diff
-       update(XX) {
-         this._isLocked || (this.boundingBox._update(XX), this.SaX._update(XX))
+       set isCube(CC) {
+         this._texture && (this._texture.isCube = CC)
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L247-L250` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L43-L44) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L247-L250)

```diff
-       centerOn(XX, RX) {
-         const CX = dX._TmpVector3[0].YV(XX).QaX(RX),
-           fX = dX._TmpVector3[1].YV(XX).addInPlace(RX);
-         return this.boundingBox.reConstruct(CX, fX, this.boundingBox.getWorldMatrix()), this.SaX.reConstruct(CX, fX, this.boundingBox.getWorldMatrix()), this
+       get is3D() {
+         return !!this._texture && this._texture.is3D
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L252-L255` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L46-L47) · [Before (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L252-L255)

```diff
-       encapsulate(XX) {
-         const RX = aX.r.Minimize(this.minimum, XX),
-           CX = aX.r.Maximize(this.maximum, XX);
-         return this.reConstruct(RX, CX, this.boundingBox.getWorldMatrix()), this
+       set is3D(CC) {
+         this._texture && (this._texture.is3D = CC)
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L257-L261` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L49-L50) · [Before (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L257-L261)

```diff
-       encapsulateBoundingInfo(XX) {
-         const RX = aX.m.Matrix[0];
-         this.boundingBox.getWorldMatrix().invertToRef(RX);
-         const CX = aX.m.tG[0];
-         return aX.r.TransformCoordinatesToRef(XX.boundingBox.minimumWorld, RX, CX), this.encapsulate(CX), aX.r.TransformCoordinatesToRef(XX.boundingBox.maximumWorld, RX, CX), this.encapsulate(CX), this
+       get is2DArray() {
+         return !!this._texture && this._texture.is2DArray
```

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L263-L270` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L52-L53) · [Before (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L263-L270)

```diff
-       scale(XX) {
-         return this.boundingBox.scale(XX), this.SaX.scale(XX), this
-       }
-       isInFrustum(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if ((2 === RX || 3 === RX) && this.SaX.isCenterInFrustum(XX)) return !0;
-         if (!this.SaX.isInFrustum(XX)) return !1;
-         return !(1 !== RX && 3 !== RX) || this.boundingBox.isInFrustum(XX)
+       set is2DArray(CC) {
+         this._texture && (this._texture.is2DArray = CC)
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L272-L277` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L55-L56) · [Before (L272-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L272-L277)

```diff
-       get diagonalLength() {
-         const XX = this.boundingBox;
-         return XX.maximumWorld.subtractToRef(XX.minimumWorld, dX._TmpVector3[0]).length()
-       }
-       isCompletelyInFrustum(XX) {
-         return this.boundingBox.isCompletelyInFrustum(XX)
+       getClassName() {
+         return "ThinTexture"
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L279-L280` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L58-L59) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L279-L280)

```diff
-       _checkCollision(XX) {
-         return XX._canDoCollision(this.SaX.centerWorld, this.SaX.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+       static _IsRenderTargetWrapper(CC) {
+         return void 0 !== CC?.shareDepth
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L282-L283` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L61-L62) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L282-L283)

```diff
-       intersectsPoint(XX) {
-         return !!this.SaX.centerWorld && (!!this.SaX.intersectsPoint(XX) && !!this.boundingBox.intersectsPoint(XX))
+       constructor(CC) {
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = vC.b.Zero(), this._cachedBaseSize = vC.b.Zero(), this._initialSamplingMode = 2, this._texture = bC. … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L285-L291` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L64-L65) · [Before (L285-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L285-L291)

```diff
-       intersects(XX, RX) {
-         if (!AX.Intersects(this.SaX, XX.SaX)) return !1;
-         if (!nX.e.Intersects(this.boundingBox, XX.boundingBox)) return !1;
-         if (!RX) return !0;
-         const CX = this.boundingBox,
-           fX = XX.boundingBox;
-         return !!cX(CX.directions[0], CX, fX) && (!!cX(CX.directions[1], CX, fX) && (!!cX(CX.directions[2], CX, fX) && (!!cX(fX.directions[0], CX, fX) && (!!cX(fX.directions[1], CX, fX) && (!!cX(fX.directions[2], CX, fX) && (!!cX(aX.r.Cross(CX.directions[0], fX.directions[0]), CX … [truncated]
+       isReady() {
+         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L293-L339` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L67-L69) · [Before (L293-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L293-L339)

```diff
-     }
-     dX._TmpVector3 = (0, fX.d)(2, aX.r.Zero)
-   },
-   42302: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => nX,
-       e: () => iX,
-       g: () => oX,
-       h: () => AX
-     });
-     var fX = CX(42127),
-       aX = CX(38547);
- 
-     function nX(XX) {
-       -1 === XX.indexOf("vClipPlane") && XX.push("vClipPlane"), -1 === XX.indexOf("vClipPlane2") && XX.push("vClipPlane2"), -1 === XX.indexOf("vClipPlane3") && XX.push("vClipPlane3"), -1 === XX.indexOf("vClipPlane4") && XX.push("vClipPlane4"), -1 === XX.indexOf("vClipPlane5") &&  … [truncated]
-     }
- ... (31 more removed lines; see GitHub link above)
+       delayLoad() {}
+       getInternalTexture() {
+         return this._texture
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L341-L349` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L71-L76) · [Before (L341-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L341-L349)

```diff
-     }
-   },
-   42322: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => fX
-     });
-     class fX {
-       constructor() {
-         this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
+       getSize() {
+         if (this._texture) {
+           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
+           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
+         }
+         return this._cachedSize
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L351-L352` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L78-L79) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L351-L352)

```diff
-       unBindMesh() {
-         this._mesh = null
+       getBaseSize() {
+         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L354-L355` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L81-L82) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L354-L355)

```diff
-       addFallback(XX, RX) {
-         this._defines[XX] || (XX < this._currentRank && (this._currentRank = XX), XX > this._maxRank && (this._maxRank = XX), this._defines[XX] = new Array), this._defines[XX].push(RX)
+       get samplingMode() {
+         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
```

#### 24. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L357-L358` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L84-L86) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L357-L358)

```diff
-       addCPUSkinningFallback(XX, RX) {
-         this._mesh = RX, XX < this._currentRank && (this._currentRank = XX), XX > this._maxRank && (this._maxRank = XX)
+       updateSamplingMode(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this._texture && this._engine && this._engine.updateTextureSamplingMode(CC, this._texture, this._texture.generateMipMaps && DC)
```

#### 25. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L360-L361` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L88-L89) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L360-L361)

```diff
-       get hasMoreFallbacks() {
-         return this._currentRank <= this._maxRank
+       releaseInternalTexture() {
+         this._texture && (this._texture.dispose(), this._texture = null)
```

#### 26. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L363-L387` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L91-L92) · [Before (L363-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L363-L387)

```diff
-       reduce(XX, RX) {
-         if (this._mesh && this._mesh.computeBonesUsingShaders && this._mesh.numBoneInfluencers > 0) {
-           this._mesh.computeBonesUsingShaders = !1, XX = XX.replace("#define NUM_BONE_INFLUENCERS " + this._mesh.numBoneInfluencers, "#define NUM_BONE_INFLUENCERS 0"), RX._bonesComputationForcedToCPU = !0;
-           const CX = this._mesh.Bx();
-           for (let XX = 0; XX < CX.meshes.length; XX++) {
-             const fX = CX.meshes[XX];
-             if (fX.material) {
-               if (fX.computeBonesUsingShaders && 0 !== fX.numBoneInfluencers)
-                 if (fX.material.getEffect() === RX) fX.computeBonesUsingShaders = !1;
-                 else if (fX.yJ)
-                 for (const XX of fX.yJ) {
-                   if (XX.effect === RX) {
-                     fX.computeBonesUsingShaders = !1;
-                     break
-                   }
-                 }
- ... (9 more removed lines; see GitHub link above)
+       dispose() {
+         this._texture && (this.releaseInternalTexture(), this._engine = null)
```

#### 27. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L390-L405` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L95-L96) · [Before (L390-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L390-L405)

```diff
-   },
-   42258: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => QX
-     });
-     var fX = CX(41969),
-       aX = CX(41975),
-       nX = CX(42064),
-       AX = CX(38580),
-       oX = CX(38574),
-       iX = CX(42265),
-       LX = CX(42100),
-       cX = CX(40278),
-       dX = CX(39263),
-       hX = CX(42292),
-       PX = CX(41994);
+     var cC, hC = lC(42557),
+       kC = lC(42405);
```

#### 28. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L408-L411` → after: `L99-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L99-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L99-L145) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L408-L411)

```diff
-       let RX, CX, nX, AX, oX, iX, LX, cX, dX, hX, GX, NX, eX = [];
-       return XX = class {
-         constructor() {
-           this._func = (0, fX.k)(this, eX), this.reset()
+       let DC, lC, vC, cC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC, dC, MC, IC = bC,
+         eC = [],
+         qC = [],
+         tC = [],
+         FC = [],
+         JC = [],
+         OC = [],
+         VC = [],
+         HC = [],
+         WC = [],
+         mC = [],
+         fC = [],
+         GC = [],
+         gC = [],
+         zC = [],
+         YC = [],
+ ... (31 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L413-L414` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L147-L148) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L413-L414)

```diff
-         reset() {
-           this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = 519, this.opStencilFail = 7680, this.opDepthFail = 7680, this.opStencilDepthPass = 7681, this.backFunc = 519, this.backOpStencilFail = 7680, this.backOpDepthFail = 7680, this.backOpSt … [truncated]
+         get coordinatesIndex() {
+           return this._coordinatesIndex
```

#### 30. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L416-L417` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L150-L151) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L416-L417)

```diff
-         get func() {
-           return this._func
+         set coordinatesMode(CC) {
+           this._coordinatesMode !== CC && (this._coordinatesMode = CC, this._scene && this._scene.markAllMaterialsAsDirty(1, (CC => CC.hasTexture(this))))
```

#### 31. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L419-L420` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L153-L154) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L419-L420)

```diff
-         set func(XX) {
-           this._func = XX
+         get coordinatesMode() {
+           return this._coordinatesMode
```

#### 32. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L422-L423` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L156-L157) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L422-L423)

```diff
-         get backFunc() {
-           return this._backFunc
+         get wrapU() {
+           return this._wrapU
```

#### 33. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L425-L426` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L159-L160) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L425-L426)

```diff
-         set backFunc(XX) {
-           this._backFunc = XX
+         set wrapU(CC) {
+           this._wrapU = CC
```

#### 34. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L428-L429` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L162-L163) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L428-L429)

```diff
-         get funcRef() {
-           return this._funcRef
+         get wrapV() {
+           return this._wrapV
```

#### 35. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L431-L432` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L165-L166) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L431-L432)

```diff
-         set funcRef(XX) {
-           this._funcRef = XX
+         set wrapV(CC) {
+           this._wrapV = CC
```

#### 36. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L434-L435` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L168-L169) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L434-L435)

```diff
-         get funcMask() {
-           return this._funcMask
+         get isCube() {
+           return this._texture ? this._texture.isCube : this._isCube
```

#### 37. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L437-L438` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L171-L172) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L437-L438)

```diff
-         set funcMask(XX) {
-           this._funcMask = XX
+         set isCube(CC) {
+           this._texture ? this._texture.isCube = CC : this._isCube = CC
```

#### 38. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L440-L441` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/298.js#L174-L175) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/298.js#L440-L441)

```diff
-         get opStencilFail() {
-           return this._opStencilFail
+         get is3D() {
+           return !!this._texture && this._texture.is3D
```
