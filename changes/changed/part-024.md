# Changed — Bundle Modifications Report (Part 024 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `24 / 85` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (572 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 113. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1941-L1954` → after: `L1117-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1117-L1119) · [Before (L1941-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1941-L1954)

```diff
- 
-     function zU() {
-       if (yH) return gH;
-       yH = 1;
-       let mm, Hm, Um, dm, {
-           isClean: xm,
-           my: Am
-         } = qU(),
-         Dm = tU(),
-         Bm = oU(),
-         Pm = XU();
- 
-       function Lm(mm) {
-         return mm.map((mm => (mm.nodes && (mm.nodes = Lm(mm.nodes)), delete mm.source, mm)))
+     class Km {
+       constructor(mm, xm) {
+         this.inputMap = [], this.handlers = mm, this._createDefaultEntries = xm, this.resetInputMap()
```

#### 114. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1956-L1959` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1121-L1124) · [Before (L1956-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1956-L1959)

```diff
- 
-       function Fm(mm) {
-         if (mm[xm] = !1, mm.proxyOf.nodes)
-           for (let Hm of mm.proxyOf.nodes) Fm(Hm)
+       resolveInteraction(mm, xm) {
+         for (const Qm of this.inputMap)
+           if (Qm.source === mm && this._entryMatches(Qm, xm)) return Qm;
+         return null
```

#### 115. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1961-L1968` → after: `L1126-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1126-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1126-L1133) · [Before (L1961-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1961-L1968)

```diff
-       class hm extends Pm {
-         append() {
-           for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-           for (let dm of Hm) {
-             let mm = this.normalize(dm, this.last);
-             for (let Hm of mm) this.proxyOf.nodes.push(Hm)
-           }
-           return this.markDirty(), this
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
+       }
+       getEntry(mm, xm, Qm) {
+         const am = this.inputMap;
+         for (let Xm = 0; Xm < am.length; Xm++) {
+           const Om = am[Xm];
+           if (Om.source === mm && Om.interaction === xm && this._entryConditionsMatch(Om, Qm)) return Om
```

#### 116. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1970-L1972` → after: `L1135-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1135-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1135-L1141) · [Before (L1970-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1970-L1972)

```diff
-         cleanRaws(mm) {
-           if (super.cleanRaws(mm), this.nodes)
-             for (let Hm of this.nodes) Hm.cleanRaws(mm)
+       }
+       getEntries(mm, xm, Qm) {
+         const am = [],
+           Xm = this.inputMap;
+         for (let Om = 0; Om < Xm.length; Om++) {
+           const nm = Xm[Om];
+           nm.source === mm && nm.interaction === xm && this._entryConditionsMatch(nm, Qm) && am.push(nm)
```

#### 117. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1974-L1978` → after: `L1143-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1143-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1143-L1172) · [Before (L1974-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1974-L1978)

```diff
-         each(mm) {
-           if (!this.proxyOf.nodes) return;
-           let Hm, Um, dm = this.getIterator();
-           for (; this.indexes[dm] < this.proxyOf.nodes.length && (Hm = this.indexes[dm], Um = mm(this.proxyOf.nodes[Hm], Hm), !1 !== Um);) this.indexes[dm] += 1;
-           return delete this.indexes[dm], Um
+         return am
+       }
+       addEntry(mm) {
+         const xm = this._entrySpecificity(mm);
+         let Qm = this.inputMap.length;
+         for (let am = 0; am < this.inputMap.length; am++)
+           if (this._entrySpecificity(this.inputMap[am]) < xm) {
+             Qm = am;
+             break
+           } this.inputMap.splice(Qm, 0, mm)
+       }
+       setInteraction(mm, xm, Qm) {
+         const am = this.resolveInteraction(mm, xm);
+         return am && this._entryCoversAllConditionsOf(am, xm) ? (am.interaction = Qm, !0) : (this.addEntry({
+           source: mm,
+           ...xm ?? {},
+ ... (14 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1980-L1981` → after: `L1174-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1174-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1174-L1181) · [Before (L1980-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1980-L1981)

```diff
-         every(mm) {
-           return this.nodes.every(mm)
+         return !0
+       }
+       setInteractions(mm, xm, Qm) {
+         let am = 0;
+         const Xm = this.inputMap;
+         for (let Om = 0; Om < Xm.length; Om++) {
+           const nm = Xm[Om];
+           nm.source === mm && this._entryMatches(nm, xm) && (nm.interaction = Qm, am++)
```

#### 119. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1983-L1986` → after: `L1183-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1183-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1183-L1211) · [Before (L1983-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1983-L1986)

```diff
-         getIterator() {
-           this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
-           let mm = this.lastEach;
-           return this.indexes[mm] = 0, mm
+         return am
+       }
+       _entryMatches(mm, xm) {
+         switch (mm.source) {
+           case "pointer":
+             return (void 0 === mm.button || mm.button === xm?.button) && this._matchModifiers(mm.modifiers, xm?.modifiers);
+           case "wheel":
+             return this._matchModifiers(mm.modifiers, xm?.modifiers);
+           case "touch":
+             return void 0 === mm.touchCount || mm.touchCount === xm?.touchCount;
+           case "keyboard":
+             return (void 0 === mm.key || (Array.isArray(mm.key) ? -1 !== mm.key.indexOf(xm?.key ?? -1) : mm.key === xm?.key)) && this._matchModifiers(mm.modifiers, xm?.modifiers)
+         }
+       }
+       _entryConditionsMatch(mm, xm) {
+         if (!xm) return !0;
+ ... (13 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1988-L2037` → after: `L1213-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1213-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1213-L1233) · [Before (L1988-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L1988-L2037)

```diff
-         getProxyProcessor() {
-           return {
-             get: (mm, Hm) => "proxyOf" === Hm ? mm : mm[Hm] ? "each" === Hm || "string" === typeof Hm && Hm.startsWith("walk") ? function() {
-               for (var Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
-               return mm[Hm](...dm.map((mm => "function" === typeof mm ? (Hm, Um) => mm(Hm.toProxy(), Um) : mm)))
-             } : "every" === Hm || "some" === Hm ? Um => mm[Hm]((function(mm) {
-               for (var Hm = arguments.length, dm = new Array(Hm > 1 ? Hm - 1 : 0), xm = 1; xm < Hm; xm++) dm[xm - 1] = arguments[xm];
-               return Um(mm.toProxy(), ...dm)
-             })) : "root" === Hm ? () => mm.root().toProxy() : "nodes" === Hm ? mm.nodes.map((mm => mm.toProxy())) : "first" === Hm || "last" === Hm ? mm[Hm].toProxy() : mm[Hm] : mm[Hm],
-             set: (mm, Hm, Um) => (mm[Hm] === Um || (mm[Hm] = Um, "name" !== Hm && "params" !== Hm && "selector" !== Hm || mm.markDirty()), !0)
-           }
-         }
-         index(mm) {
-           return "number" === typeof mm ? mm : (mm.proxyOf && (mm = mm.proxyOf), this.proxyOf.nodes.indexOf(mm))
-         }
-         insertAfter(mm, Hm) {
- ... (34 more removed lines; see GitHub link above)
+       }
+       _entrySpecificity(mm) {
+         let xm = 0;
+         return "button" in mm && void 0 !== mm.button && xm++, "key" in mm && void 0 !== mm.key && xm++, "touchCount" in mm && void 0 !== mm.touchCount && xm++, "modifiers" in mm && mm.modifiers && xm++, xm
+       }
+       _matchModifiers(mm, xm) {
+         return !mm || (void 0 === mm.ctrl || mm.ctrl === (xm?.ctrl ?? !1)) && ((void 0 === mm.shift || mm.shift === (xm?.shift ?? !1)) && (void 0 === mm.alt || mm.alt === (xm?.alt ?? !1)))
+       }
+       _entryModifiersMatch(mm, xm) {
+         if (!xm) return !mm;
+         return void 0 !== xm.ctrl || void 0 !== xm.shift || void 0 !== xm.alt ? (void 0 === xm.ctrl || mm?.ctrl === xm.ctrl) && ((void 0 === xm.shift || mm?.shift === xm.shift) && (void 0 === xm.alt || mm?.alt === xm.alt)) : !mm || void 0 === mm.ctrl && void 0 === mm.shift && voi … [truncated]
+       }
+     }
+     class ym extends cm {
+       constructor(mm, xm, Qm) {
+         super(mm, xm, Qm), this.input = new Km({
+ ... (5 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2039` → after: `L1235-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1235-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1235-L1271) · [Before (L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2039)

```diff
-           return dm.map((mm => (mm[Am] || hm.rebuild(mm), (mm = mm.proxyOf).parent && mm.parent.removeChild(mm), mm[xm] && Fm(mm), "undefined" === typeof mm.raws.before && Pm && "undefined" !== typeof Pm.raws.before && (mm.raws.before = Pm.raws.before.replace(/\S/g, "")), mm.pare … [truncated]
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }, {
+           source: "touch",
+           interaction: "rotate"
+         }, {
+ ... (21 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2041-L2047` → after: `L1273-L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1273-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1273-L1353) · [Before (L2041-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2041-L2047)

```diff
-         prepend() {
-           for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-           Hm = Hm.reverse();
-           for (let dm of Hm) {
-             let mm = this.normalize(dm, this.first, "prepend").reverse();
-             for (let Hm of mm) this.proxyOf.nodes.unshift(Hm);
-             for (let Hm in this.indexes) this.indexes[Hm] = this.indexes[Hm] + mm.length
+         set inertia(mm) {
+           this._targetInertia = mm, this.movement && (this.movement.panInertia = mm, this.movement.rotationInertia = mm)
+         }
+         constructor(mm, xm, Qm) {
+           super(mm, xm, Qm, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Om.n(0, 0, 0), this.cameraRotation = new Om.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, am.j)(this, Vm, !1), this.rotation = (( … [truncated]
+         }
+         getFrontPosition(mm) {
+           this.getWorldMatrix();
+           const xm = Om.l.JG[0],
+             Qm = Om.l.JG[1];
+           return Qm.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Qm, xm), xm.scaleInPlace(mm), this.globalPosition.add(xm)
+         }
+         _getLockedTargetPosition() {
+           if (!this.lockedTarget) return null;
+           if (this.lockedTarget.absolutePosition) {
+             const mm = this.lockedTarget;
+ ... (65 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2049` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1355) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2049)

```diff
-           return this.markDirty(), this
+           this.cameraDirection.setAll(0), this.cameraRotation.set(0, 0), super._checkInputs()
```

#### 124. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2051-L2052` → after: `L1357-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1357-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1357-L1358) · [Before (L2051-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2051-L2052)

```diff
-         push(mm) {
-           return mm.parent = this, this.proxyOf.nodes.push(mm), this
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Om.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 125. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2054-L2056` → after: `L1360-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1360-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1360-L1361) · [Before (L2054-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2054-L2056)

```diff
-         removeAll() {
-           for (let mm of this.proxyOf.nodes) mm.parent = void 0;
-           return this.proxyOf.nodes = [], this.markDirty(), this
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return Om.n.TransformNormalToRef(Om.n.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 126. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2058-L2062` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1363-L1364) · [Before (L2058-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2058-L2062)

```diff
-         removeChild(mm) {
-           let Hm;
-           mm = this.index(mm), this.proxyOf.nodes[mm].parent = void 0, this.proxyOf.nodes.splice(mm, 1);
-           for (let Um in this.indexes) Hm = this.indexes[Um], Hm >= mm && (this.indexes[Um] = Hm - 1);
-           return this.markDirty(), this
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2064-L2067` → after: `L1366-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1366-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1366-L1370) · [Before (L2064-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2064-L2067)

```diff
-         replaceValues(mm, Hm, Um) {
-           return Um || (Um = Hm, Hm = {}), this.walkDecls((dm => {
-             Hm.props && !Hm.props.includes(dm.prop) || Hm.fast && !dm.value.includes(Hm.fast) || (dm.value = dm.value.replace(mm, Um))
-           })), this.markDirty(), this
+         _computeViewMatrix(mm, xm, Qm) {
+           if (this.Vxm().useRightHandedSystem ? Om.b.LookAtRHToRef(mm, xm, Qm, this._viewMatrix) : Om.b.LookAtLHToRef(mm, xm, Qm, this._viewMatrix), this.parent) {
+             const mm = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(mm, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           }
```

#### 128. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2069-L2070` → after: `L1372-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1372-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1372-L1377) · [Before (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2069-L2070)

```diff
-         some(mm) {
-           return this.nodes.some(mm)
+         createRigCamera(xm, Qm) {
+           if (this.cameraRigMode !== nm.d.RIG_MODE_NONE) {
+             const Qm = new mm(xm, this.position.clone(), this.Vxm());
+             return Qm.isRigCamera = !0, Qm.rigParent = this, this.cameraRigMode === nm.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Om.f), Qm._cameraRigParams = {}, Qm.rotationQuaternion = new Om.f), Qm.mode = this.mode, Qm.orthoLeft = this.orthoLef … [truncated]
+           }
+           return null
```

#### 129. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2072-L2078` → after: `L1379-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1379-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1379-L1391) · [Before (L2072-L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2072-L2078)

```diff
-         walk(mm) {
-           return this.each(((Hm, Um) => {
-             let dm;
-             try {
-               dm = mm(Hm, Um)
-             } catch (xm) {
-               throw Hm.addToError(xm)
+         _updateRigCameras() {
+           const mm = this._rigCameras[0],
+             xm = this._rigCameras[1];
+           switch (this.computeWorldMatrix(), this.cameraRigMode) {
+             case nm.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+             case nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+             case nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+             case nm.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+             case nm.d.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+               const Qm = this.cameraRigMode === nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                 am = this.cameraRigMode === nm.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * Qm, mm), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * am, xm);
+               break
```

#### 130. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2080-L2104` → after: `L1393-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1393-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1393-L1482) · [Before (L2080-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2080-L2104)

```diff
-             return !1 !== dm && Hm.walk && (dm = Hm.walk(mm)), dm
-           }))
-         }
-         walkAtRules(mm, Hm) {
-           return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
-             if ("atrule" === Um.type && mm.test(Um.name)) return Hm(Um, dm)
-           })) : this.walk(((Um, dm) => {
-             if ("atrule" === Um.type && Um.name === mm) return Hm(Um, dm)
-           })) : (Hm = mm, this.walk(((mm, Um) => {
-             if ("atrule" === mm.type) return Hm(mm, Um)
-           })))
-         }
-         walkComments(mm) {
-           return this.walk(((Hm, Um) => {
-             if ("comment" === Hm.type) return mm(Hm, Um)
-           }))
- ... (9 more removed lines; see GitHub link above)
+             case nm.d.RIG_MODE_VR:
+               mm.rotationQuaternion && xm.rotationQuaternion && this.rotationQuaternion ? (mm.rotationQuaternion.Dmm(this.rotationQuaternion), xm.rotationQuaternion.Dmm(this.rotationQuaternion)) : (mm.rotation.Dmm(this.rotation), xm.rotation.Dmm(this.rotation)), mm.position.Dmm(t … [truncated]
+           }
+           super._updateRigCameras()
+         }
+         _getRigCamPositionAndTarget(xm, Qm) {
+           this.getTarget().subtractToRef(this.position, mm._TargetFocalPoint), mm._TargetFocalPoint.normalize().scaleInPlace(this._initialFocalDistance);
+           const am = mm._TargetFocalPoint.addInPlace(this.position);
+           Om.b.TranslationToRef(-am.x, -am.y, -am.z, mm._TargetTransformMatrix), mm._TargetTransformMatrix.multiplyToRef(Om.b.RotationAxis(Qm.upVector, xm), mm._RigCamTransformMatrix), Om.b.TranslationToRef(am.x, am.y, am.z, mm._TargetTransformMatrix), mm._RigCamTransformMatrix.m … [truncated]
+         }
+         getClassName() {
+           return "TargetCamera"
+         }
+       }, (() => {
+         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(bm[Symbol.metadata] ?? null) : void 0;
+         xm = [(0, Xm.D)()], Qm = [(0, Xm.B)()], cm = [(0, Xm.D)()], Km = [(0, Xm.r)("lockedTargetId")], (0, am.i)(null, null, xm, {
+ ... (74 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2106-L2113` → after: `L1484-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1484-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1484-L1488) · [Before (L2106-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2106-L2113)

```diff
-         walkRules(mm, Hm) {
-           return Hm ? mm instanceof RegExp ? this.walk(((Um, dm) => {
-             if ("rule" === Um.type && mm.test(Um.selector)) return Hm(Um, dm)
-           })) : this.walk(((Um, dm) => {
-             if ("rule" === Um.type && Um.selector === mm) return Hm(Um, dm)
-           })) : (Hm = mm, this.walk(((mm, Um) => {
-             if ("rule" === mm.type) return Hm(mm, Um)
-           })))
+       }
+       removeByType(mm) {
+         for (const xm in this.attached) {
+           const Qm = this.attached[xm];
+           Qm.getClassName() === mm && (Qm.detachControl(), Qm.camera = null, delete this.attached[xm], this.rebuildInputCheck())
```

#### 132. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2115-L2116` → after: `L1490-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1490-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1490-L1494) · [Before (L2115-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2115-L2116)

```diff
-         get first() {
-           if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
+       }
+       _addCheckInputs(mm) {
+         const xm = this.checkInputs;
+         return () => {
+           xm(), mm()
```

#### 133. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2118-L2119` → after: `L1496-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1496-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1496-L1504) · [Before (L2118-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2118-L2119)

```diff
-         get last() {
-           if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
+       }
+       attachInput(mm) {
+         this.attachedToElement && mm.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           mm = !nm.d.ForceAttachControlToAlwaysPreventDefault && mm, this.attachedToElement = !0, this.noPreventDefault = mm;
+           for (const xm in this.attached) this.attached[xm].attachControl(mm)
```

#### 134. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2122-L2146` → after: `L1507-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1507-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1507-L1516) · [Before (L2122-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2122-L2146)

```diff
-       return hm.registerParse = Hm => {
-         mm = Hm
-       }, hm.registerRule = mm => {
-         Hm = mm
-       }, hm.registerAtRule = mm => {
-         Um = mm
-       }, hm.registerRoot = mm => {
-         dm = mm
-       }, gH = hm, hm.default = hm, hm.rebuild = mm => {
-         "atrule" === mm.type ? Object.setPrototypeOf(mm, Um.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, Hm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, Dm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, Bm.prototype) : "root" === mm.t … [truncated]
-           hm.rebuild(mm)
-         }))
-       }, gH
-     }
- 
-     function JU() {
- ... (9 more removed lines; see GitHub link above)
+       detachElement() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const xm in this.attached) this.attached[xm].detachControl(), mm && (this.attached[xm].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const mm in this.attached) {
+           const xm = this.attached[mm];
+           xm.checkInputs && (this.checkInputs = this._addCheckInputs(xm.checkInputs.bind(xm)))
```

#### 135. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2148-L2150` → after: `L1518-L1527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1518-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1518-L1527) · [Before (L2148-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2148-L2150)

```diff
-         toResult() {
-           let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new mm(new Hm, this, Um).stringify()
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(mm) {
+         const xm = {};
+         for (const Qm in this.attached) {
+           const mm = this.attached[Qm],
+             am = Dm.d.Serialize(mm);
+           xm[mm.getClassName()] = am
```

#### 136. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2153-L2165` → after: `L1531-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1531-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1531-L1550) · [Before (L2153-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2153-L2165)

```diff
-       return dm.registerLazyResult = Hm => {
-         mm = Hm
-       }, dm.registerProcessor = mm => {
-         Hm = mm
-       }, EH = dm, dm.default = dm, EH
-     }
- 
-     function uU() {
-       if (OH) return WH;
-       OH = 1;
-       let mm = {};
-       return WH = function(Hm) {
-         mm[Hm] || (mm[Hm] = !0, "undefined" !== typeof console && console.warn && console.warn(Hm))
+       parse(mm) {
+         const xm = mm.inputsmgr;
+         if (xm) {
+           this.clear();
+           for (const mm in xm) {
+             const Qm = um[mm];
+             if (Qm) {
+               const am = xm[mm],
+                 Xm = Dm.d.Parse((() => new Qm), am, null);
+               this.add(Xm)
+             }
+           }
+         } else
+           for (const Qm in this.attached) {
+             const xm = um[this.attached[Qm].getClassName()];
+             if (xm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2168-L2177` → after: `L1553-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1553-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1553-L1616) · [Before (L2168-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2168-L2177)

```diff
- 
-     function TU() {
-       if (GH) return fH;
-       GH = 1;
-       class mm {
-         constructor(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = mm, Hm.node && Hm.node.source) {
-             let mm = Hm.node.rangeBy(Hm);
-             this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
+     var tm = Qm(44070),
+       Jm = Qm(44001);
+     let Am = (() => {
+       var mm;
+       let xm, Qm, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm = [],
+         Dm = [],
+         um = [],
+         Pm = [],
+         Am = [],
+         Zm = [],
+         km = [],
+         om = [],
+         Sm = [],
+         Tm = [],
+         rm = [],
+         dm = [],
+ ... (48 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2181-L2186` → after: `L1619-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1619-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1619-L1801) · [Before (L2181-L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2181-L2186)

```diff
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
-             word: this.word
-           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const mm = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * mm
+         }
+       }, (() => {
+         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], Fm = [(0, Xm.D)()], bm = [(0, Xm.D)()], (0, am.i)(null, null, xm, {
+ ... (167 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2188-L2198` → after: `L1803-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L1803-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L1803-L2004) · [Before (L2188-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2188-L2198)

```diff
-       }
-       return fH = mm, mm.default = mm, fH
-     }
- 
-     function eU() {
-       if (YH) return wH;
-       YH = 1;
-       let mm = TU();
-       class Hm {
-         constructor(mm, Hm, Um) {
-           this.processor = mm, this.messages = [], this.root = Hm, this.opts = Um, this.css = void 0, this.map = void 0
+         constructor() {
+           let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = mm, this.buttons = (0, am.j)(this, Om, [0, 1, 2]), this.angularSensibility = ((0, am.j)(this, nm), (0, am.j)(this, gm, 2e3)), this._pointerInput = (0, am.j)(this, Ym), this._previousPosition = null, this.onPointerMovedObservable = new Zm.b, this._all … [truncated]
+         }
+         attachControl(mm) {
+           mm = Jm.f.BackCompatCameraNoPreventDefault(arguments);
+           const xm = this.camera.mD(),
+             Qm = xm.getInputElement();
+           this._pointerInput || (this._pointerInput = am => {
+             const Xm = am.event,
+               Om = "touch" === Xm.pointerType;
+             if (!this.touchEnabled && Om) return;
+             if (am.type !== km.b.POINTERMOVE && -1 === this.buttons.indexOf(Xm.button)) return;
+             const nm = Xm.target;
+             if (am.type === km.b.POINTERDOWN) {
+               if (Om && -1 !== this._activePointerId || !Om && -1 !== this._currentActiveButton) return;
+ ... (186 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2200-L2201` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2006-L2007) · [Before (L2200-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2200-L2201)

```diff
-         toString() {
-           return this.css
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 141. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2203-L2207` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2009-L2010) · [Before (L2203-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2203-L2207)

```diff
-         warn(Hm) {
-           let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Um.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Um.plugin = this.lastPlugin.postcssPlugin);
-           let dm = new mm(Hm, Um);
-           return this.messages.push(dm), dm
+         set wheelXMoveRelative(mm) {
+           null === mm && this._wheelXAction !== rm.MoveRelative || (this._wheelXAction = rm.MoveRelative, this._wheelXActionCoordinate = mm)
```

#### 142. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2209-L2210` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2012-L2013) · [Before (L2209-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((mm => "warning" === mm.type))
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== rm.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 143. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2212-L2213` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2015-L2016) · [Before (L2212-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+         set wheelYMoveRelative(mm) {
+           null === mm && this._wheelYAction !== rm.MoveRelative || (this._wheelYAction = rm.MoveRelative, this._wheelYActionCoordinate = mm)
```

#### 144. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2215-L2284` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2018-L2019) · [Before (L2215-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2215-L2284)

```diff
-       }
-       return wH = Hm, Hm.default = Hm, wH
-     }
- 
-     function SU() {
-       if (UU) return HU;
-       UU = 1;
-       let mm = zU();
-       class Hm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
- ... (54 more removed lines; see GitHub link above)
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== rm.MoveRelative ? null : this._wheelYActionCoordinate
```

#### 145. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2286-L2297` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2021-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2021-L2022) · [Before (L2286-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2286-L2297)

```diff
-       };
-       return AU = mm, mm.default = mm, AU
-     }
- 
-     function yU() {
-       if (PU) return BU;
-       PU = 1;
-       let mm = zU(),
-         Hm = gU();
-       class Um extends mm {
-         constructor(mm) {
-           super(mm), this.type = "rule", this.nodes || (this.nodes = [])
+         set wheelZMoveRelative(mm) {
+           null === mm && this._wheelZAction !== rm.MoveRelative || (this._wheelZAction = rm.MoveRelative, this._wheelZActionCoordinate = mm)
```

#### 146. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2299-L2300` → after: `L2024-L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2024-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2024-L2025) · [Before (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2299-L2300)

```diff
-         get selectors() {
-           return Hm.comma(this.selector)
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== rm.MoveRelative ? null : this._wheelZActionCoordinate
```

#### 147. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2302-L2305` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2027-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2027-L2028) · [Before (L2302-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2302-L2305)

```diff
-         set selectors(mm) {
-           let Hm = this.selector ? this.selector.match(/,\s*/) : null,
-             Um = Hm ? Hm[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = mm.join(Um)
+         set wheelXRotateRelative(mm) {
+           null === mm && this._wheelXAction !== rm.RotateRelative || (this._wheelXAction = rm.RotateRelative, this._wheelXActionCoordinate = mm)
```

#### 148. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2307-L2457` → after: `L2030-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2030-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2030-L2031) · [Before (L2307-L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2307-L2457)

```diff
-       }
-       return BU = Um, Um.default = Um, mm.registerRule(Um), BU
-     }
- 
-     function EU() {
-       if (FU) return LU;
-       FU = 1;
-       let mm = tU(),
-         Hm = function() {
-           if (mU) return iH;
-           mU = 1;
-           const mm = "'".charCodeAt(0),
-             Hm = '"'.charCodeAt(0),
-             Um = "\\".charCodeAt(0),
-             dm = "/".charCodeAt(0),
-             xm = "\n".charCodeAt(0),
- ... (135 more removed lines; see GitHub link above)
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== rm.RotateRelative ? null : this._wheelXActionCoordinate
```

#### 149. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2459-L2491` → after: `L2033-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2033-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2033-L2034) · [Before (L2459-L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2459-L2491)

```diff
-         atrule(mm) {
-           let Hm, Um, xm, Am = new dm;
-           Am.name = mm[1].slice(1), "" === Am.name && this.unnamedAtrule(Am, mm), this.init(Am, mm[2]);
-           let Dm = !1,
-             Bm = !1,
-             Pm = [],
-             Lm = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (Hm = (mm = this.tokenizer.nextToken())[0], "(" === Hm || "[" === Hm ? Lm.push("(" === Hm ? ")" : "]") : "{" === Hm && Lm.length > 0 ? Lm.push("}") : Hm === Lm[Lm.length - 1] && Lm.pop(), 0 === Lm.length) {
-               if (";" === Hm) {
-                 Am.source.end = this.zN(mm[2]), Am.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === Hm) {
-                 Bm = !0;
-                 break
- ... (17 more removed lines; see GitHub link above)
+         set wheelYRotateRelative(mm) {
+           null === mm && this._wheelYAction !== rm.RotateRelative || (this._wheelYAction = rm.RotateRelative, this._wheelYActionCoordinate = mm)
```

#### 150. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2493-L2498` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2036-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2036-L2037) · [Before (L2493-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2493-L2498)

```diff
-         checkMissedSemicolon(mm) {
-           let Hm = this.colon(mm);
-           if (!1 === Hm) return;
-           let Um, dm = 0;
-           for (let xm = Hm - 1; xm >= 0 && (Um = mm[xm], "space" === Um[0] || (dm += 1, 2 !== dm)); xm--);
-           throw this.input.error("Missed semicolon", "word" === Um[0] ? Um[3] + 1 : Um[2])
+         get wheelYRotateRelative() {
+           return this._wheelYAction !== rm.RotateRelative ? null : this._wheelYActionCoordinate
```

#### 151. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2500-L2512` → after: `L2039-L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2039-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2039-L2040) · [Before (L2500-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2500-L2512)

```diff
-         colon(mm) {
-           let Hm, Um, dm, xm = 0;
-           for (let [Am, Dm] of mm.entries()) {
-             if (Hm = Dm, Um = Hm[0], "(" === Um && (xm += 1), ")" === Um && (xm -= 1), 0 === xm && ":" === Um) {
-               if (dm) {
-                 if ("word" === dm[0] && "progid" === dm[1]) continue;
-                 return Am
-               }
-               this.doubleColon(Hm)
-             }
-             dm = Hm
-           }
-           return !1
+         set wheelZRotateRelative(mm) {
+           null === mm && this._wheelZAction !== rm.RotateRelative || (this._wheelZAction = rm.RotateRelative, this._wheelZActionCoordinate = mm)
```

#### 152. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2514-L2574` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2042-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2042-L2043) · [Before (L2514-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2514-L2574)

```diff
-         comment(mm) {
-           let Hm = new Um;
-           this.init(Hm, mm[2]), Hm.source.end = this.zN(mm[3] || mm[2]), Hm.source.end.offset++;
-           let dm = mm[1].slice(2, -2);
-           if (/^\s*$/.test(dm)) Hm.text = "", Hm.raws.left = dm, Hm.raws.right = "";
-           else {
-             let mm = dm.match(/^(\s*)([^]*\S)(\s*)$/);
-             Hm.text = mm[2], Hm.raws.left = mm[1], Hm.raws.right = mm[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = Hm(this.input)
-         }
-         decl(Hm, Um) {
-           let dm = new mm;
-           this.init(dm, Hm[0][2]);
- ... (45 more removed lines; see GitHub link above)
+         get wheelZRotateRelative() {
+           return this._wheelZAction !== rm.RotateRelative ? null : this._wheelZActionCoordinate
```

#### 153. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2576-L2581` → after: `L2045-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2045-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2045-L2046) · [Before (L2576-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2576-L2581)

```diff
-         doubleColon(mm) {
-           throw this.input.error("Double colon", {
-             offset: mm[2]
-           }, {
-             offset: mm[2] + mm[1].length
-           })
+         set wheelXMoveScene(mm) {
+           null === mm && this._wheelXAction !== rm.MoveScene || (this._wheelXAction = rm.MoveScene, this._wheelXActionCoordinate = mm)
```

#### 154. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2583-L2585` → after: `L2048-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2048-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2048-L2049) · [Before (L2583-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2583-L2585)

```diff
-         emptyRule(mm) {
-           let Hm = new Am;
-           this.init(Hm, mm[2]), Hm.selector = "", Hm.raws.between = "", this.current = Hm
+         get wheelXMoveScene() {
+           return this._wheelXAction !== rm.MoveScene ? null : this._wheelXActionCoordinate
```

#### 155. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2587-L2588` → after: `L2051-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2051-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2051-L2052) · [Before (L2587-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2587-L2588)

```diff
-         end(mm) {
-           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.zN(mm … [truncated]
+         set wheelYMoveScene(mm) {
+           null === mm && this._wheelYAction !== rm.MoveScene || (this._wheelYAction = rm.MoveScene, this._wheelYActionCoordinate = mm)
```

#### 156. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2590-L2591` → after: `L2054-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2054-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2054-L2055) · [Before (L2590-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2590-L2591)

```diff
-         endFile() {
-           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.zN(this.tokenizer.positio … [truncated]
+         get wheelYMoveScene() {
+           return this._wheelYAction !== rm.MoveScene ? null : this._wheelYActionCoordinate
```

#### 157. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2593-L2597` → after: `L2057-L2058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2057-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2057-L2058) · [Before (L2593-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2593-L2597)

```diff
-         freeSemicolon(mm) {
-           if (this.spaces += mm[1], this.current.nodes) {
-             let mm = this.current.nodes[this.current.nodes.length - 1];
-             mm && "rule" === mm.type && !mm.raws.ownSemicolon && (mm.raws.ownSemicolon = this.spaces, this.spaces = "")
-           }
+         set wheelZMoveScene(mm) {
+           null === mm && this._wheelZAction !== rm.MoveScene || (this._wheelZAction = rm.MoveScene, this._wheelZActionCoordinate = mm)
```

#### 158. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2599-L2605` → after: `L2060-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2060-L2061) · [Before (L2599-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2599-L2605)

```diff
-         zN(mm) {
-           let Hm = this.input.fromOffset(mm);
-           return {
-             column: Hm.col,
-             line: Hm.line,
-             offset: mm
-           }
+         get wheelZMoveScene() {
+           return this._wheelZAction !== rm.MoveScene ? null : this._wheelZActionCoordinate
```

#### 159. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2607-L2611` → after: `L2063-L2069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2063-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2063-L2069) · [Before (L2607-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2607-L2611)

```diff
-         init(mm, Hm) {
-           this.current.push(mm), mm.source = {
-             input: this.input,
-             start: this.zN(Hm)
-           }, mm.raws.before = this.spaces, this.spaces = "", "comment" !== mm.type && (this.semicolon = !1)
+         checkInputs() {
+           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
+           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.Vxm().useRightHandedSystem && (this._moveRelative.z *= -1);
+           const mm = Om.b.Zero();
+           this.camera.getViewMatrix().invertToRef(mm);
+           const xm = Om.n.Zero();
+           Om.n.TransformNormalToRef(this._moveRelative, mm, xm), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(xm), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
```

#### 160. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2613-L2643` → after: `L2071-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2071-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2071-L2072) · [Before (L2613-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2613-L2643)

```diff
-         other(mm) {
-           let Hm = !1,
-             Um = null,
-             dm = !1,
-             xm = null,
-             Am = [],
-             Dm = mm[1].startsWith("--"),
-             Bm = [],
-             Pm = mm;
-           for (; Pm;) {
-             if (Um = Pm[0], Bm.push(Pm), "(" === Um || "[" === Um) xm || (xm = Pm), Am.push("(" === Um ? ")" : "]");
-             else if (Dm && dm && "{" === Um) xm || (xm = Pm), Am.push("}");
-             else if (0 === Am.length) {
-               if (";" === Um) {
-                 if (dm) return void this.decl(Bm, Dm);
-                 break
- ... (15 more removed lines; see GitHub link above)
+         _updateCamera() {
+           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
```

#### 161. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2645-L2649` → after: `L2074-L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2074-L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2074-L2080) · [Before (L2645-L2649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2645-L2649)

```diff
-         parse() {
-           let mm;
-           for (; !this.tokenizer.endOfFile();) switch (mm = this.tokenizer.nextToken(), mm[0]) {
-             case "space":
-               this.spaces += mm[1];
+         _updateCameraProperty(mm, xm, Qm) {
+           if (0 === mm) return;
+           if (null === xm || null === Qm) return;
+           let am = null;
+           switch (xm) {
+             case rm.MoveRelative:
+               am = this._moveRelative;
```

#### 162. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2651-L2652` → after: `L2082-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2082-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2082-L2083) · [Before (L2651-L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2651-L2652)

```diff
-             case ";":
-               this.freeSemicolon(mm);
+             case rm.RotateRelative:
+               am = this._rotateRelative;
```

#### 163. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2654-L2661` → after: `L2085-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2085-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2085-L2090) · [Before (L2654-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2654-L2661)

```diff
-             case "}":
-               this.end(mm);
-               break;
-             case "comment":
-               this.comment(mm);
-               break;
-             case "at-word":
-               this.atrule(mm);
+             case rm.MoveScene:
+               am = this._moveScene
+           }
+           switch (Qm) {
+             case 0:
+               am.set(mm, 0, 0);
```

#### 164. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2663-L2664` → after: `L2092-L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2092-L2093) · [Before (L2663-L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2663-L2664)

```diff
-             case "{":
-               this.emptyRule(mm);
+             case 1:
+               am.set(0, mm, 0);
```

#### 165. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2666-L2667` → after: `L2095-L2096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2095-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2095-L2096) · [Before (L2666-L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2666-L2667)

```diff
-             default:
-               this.other(mm)
+             case 2:
+               am.set(0, 0, mm)
```

#### 166. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2671-L2681` → after: `L2099-L2121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2099-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2099-L2121) · [Before (L2671-L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2671-L2681)

```diff
-         precheckMissedSemicolon() {}
-         raw(mm, Hm, Um, dm) {
-           let xm, Am, Bm, Pm, Lm = Um.length,
-             Fm = "",
-             hm = !0;
-           for (let bm = 0; bm < Lm; bm += 1) xm = Um[bm], Am = xm[0], "space" !== Am || bm !== Lm - 1 || dm ? "comment" === Am ? (Pm = Um[bm - 1] ? Um[bm - 1][0] : "empty", Bm = Um[bm + 1] ? Um[bm + 1][0] : "empty", Dm[Pm] || Dm[Bm] || "," === Fm.slice(-1) ? hm = !1 : Fm += xm[1] … [truncated]
-           if (!hm) {
-             let dm = Um.reduce(((mm, Hm) => mm + Hm[1]), "");
-             mm.raws[Hm] = {
-               raw: dm,
-               value: Fm
+       }, (() => {
+         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fm[Symbol.metadata] ?? null) : void 0;
+         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], (0, am.i)(mm, null, xm, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelXMoveRelative" in mm,
+             set: (mm, xm) => {
+               mm.wheelXMoveRelative = xm
+             }
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, Qm, {
+           kind: "setter",
+ ... (7 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2706-L2734` → after: `L2260-L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2260-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2260-L2267) · [Before (L2706-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2706-L2734)

```diff
-         stringFrom(mm, Hm) {
-           let Um = "";
-           for (let dm = Hm; dm < mm.length; dm++) Um += mm[dm][1];
-           return mm.splice(Hm, mm.length - Hm), Um
-         }
-         unclosedBlock() {
-           let mm = this.current.source.start;
-           throw this.input.error("Unclosed block", mm.line, mm.column)
-         }
-         unclosedBracket(mm) {
-           throw this.input.error("Unclosed bracket", {
-             offset: mm[2]
-           }, {
-             offset: mm[2] + 1
-           })
-         }
- ... (13 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.Vxm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const mm = this.camera.mD().getInputElement();
+               mm && mm.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
```

#### 168. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2736-L2741` → after: `L2269-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2269-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2269-L2287) · [Before (L2736-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2736-L2741)

```diff
-         unnamedAtrule(mm, Hm) {
-           throw this.input.error("At-rule without name", {
-             offset: Hm[2]
-           }, {
-             offset: Hm[2] + Hm[1].length
-           })
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const mm = this.camera,
+             xm = mm.movement.input,
+             Qm = xm.getEntry("touch", "rotate"),
+             am = xm.getEntry("touch", "translate"),
+             Xm = mm._calculateHandednessMultiplier(),
+             nm = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (Qm) {
+             const xm = Qm.sensitivity ?? 1 / this.touchAngularSensibility;
+             mm.cameraRotation.y = this._offsetX * Xm * xm, nm && (mm.cameraRotation.x = -this._offsetY * Xm * xm)
+           }
+           if (!nm && am) {
+             const xm = mm._computeLocalCameraSpeed(),
+               Qm = am.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
+ ... (3 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2744-L2761` → after: `L2337-L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2337-L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2337-L2338) · [Before (L2744-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2744-L2761)

```diff
-     }
- 
-     function VU() {
-       if (bU) return hU;
-       bU = 1;
-       let mm = zU(),
-         Hm = EU(),
-         Um = CU();
- 
-       function dm(mm, dm) {
-         let xm = new Um(mm, dm),
-           Am = new Hm(xm);
-         try {
-           Am.parse()
-         } catch (Dm) {
-           throw Dm
- ... (2 more removed lines; see GitHub link above)
+       addKeyboard() {
+         return this.add(new Am), this
```

#### 170. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2763-L2806` → after: `L2340-L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2340-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2340-L2342) · [Before (L2763-L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2763-L2806)

```diff
-       return hU = dm, dm.default = dm, mm.registerParse(dm), hU
-     }
- 
-     function WU() {
-       if (kU) return aU;
-       kU = 1;
-       let {
-         isClean: mm,
-         my: Hm
-       } = qU(), Um = nU(), dm = vU(), xm = zU(), Am = JU(), Dm = (uU(), eU()), Bm = VU(), Pm = rU();
-       const Lm = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       addMouse() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new om(mm), this.add(this._mouseInput)), this
```

#### 171. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2808-L2812` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2344-L2345) · [Before (L2808-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2808-L2812)

```diff
- 
-       function am(mm) {
-         let Hm = !1,
-           Um = Lm[mm.type];
-         return "decl" === mm.type ? Hm = mm.prop.toLowerCase() : "atrule" === mm.type && (Hm = mm.name.toLowerCase()), Hm && mm.append ? [Um, Um + "-" + Hm, 0, Um + "Exit", Um + "Exit-" + Hm] : Hm ? [Um, Um + "-" + Hm, Um + "Exit", Um + "Exit-" + Hm] : mm.append ? [Um, 0, Um + "E … [truncated]
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 172. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2814-L2824` → after: `L2347-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2347-L2348) · [Before (L2814-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2814-L2824)

```diff
- 
-       function km(mm) {
-         let Hm;
-         return Hm = "document" === mm.type ? ["Document", 0, "DocumentExit"] : "root" === mm.type ? ["Root", 0, "RootExit"] : am(mm), {
-           eventIndex: 0,
-           events: Hm,
-           iterator: 0,
-           node: mm,
-           visitorIndex: 0,
-           visitors: []
-         }
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new dm, this.add(this._mouseWheelInput)), this
```

#### 173. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2826-L2828` → after: `L2350-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2350-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2350-L2351) · [Before (L2826-L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2826-L2828)

```diff
- 
-       function Rm(Hm) {
-         return Hm[mm] = !1, Hm.nodes && Hm.nodes.forEach((mm => Rm(mm))), Hm
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 174. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2830-L2871` → after: `L2353-L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2353-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2353-L2376) · [Before (L2830-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2830-L2871)

```diff
-       let lm = {};
-       class Im {
-         constructor(mm, Um, dm) {
-           let Am;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Um || null === Um || "root" !== Um.type && "document" !== Um.type)
-             if (Um instanceof Im || Um instanceof Dm) Am = Rm(Um.root), Um.map && ("undefined" === typeof dm.map && (dm.map = {}), dm.map.inline || (dm.map.inline = !1), dm.map.prev = Um.map);
-             else {
-               let mm = Bm;
-               dm.syntax && (mm = dm.syntax.parse), dm.parser && (mm = dm.parser), mm.parse && (mm = mm.parse);
-               try {
-                 Am = mm(Um, dm)
-               } catch (Pm) {
-                 this.processed = !0, this.error = Pm
-               }
-               Am && !Am[Hm] && xm.rebuild(Am)
-             }
- ... (26 more removed lines; see GitHub link above)
+       addTouch() {
+         return this.add(new sm), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
+       }
+     }(Gm = Nm.prototype).addDeviceOrientation ?? (Gm.addDeviceOrientation = (0, Um.h)("FreeCameraInputsManager", "addDeviceOrientation")), (fm = Nm.prototype).addVirtualJoystick ?? (fm.addVirtualJoystick = (0, Um.h)("FreeCameraInputsManager", "addVirtualJoystick")), (hm = Nm.prot … [truncated]
+     var wm = Qm(43796),
+       Im = Qm(43903);
+     let Em = (() => {
+         var mm;
+         let xm, Qm, nm, gm, Ym = bm,
+           cm = [],
+           Km = [],
+           ym = [],
+           em = [],
+ ... (8 more added lines; see GitHub link above)
```

#### 175. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2873-L2928` → after: `L2378-L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2378-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2378-L2380) · [Before (L2873-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2873-L2928)

```diff
-           return mm
-         }
-         prepareVisitors() {
-           this.listeners = {};
-           let mm = (mm, Hm, Um) => {
-             this.listeners[Hm] || (this.listeners[Hm] = []), this.listeners[Hm].push([mm, Um])
-           };
-           for (let Hm of this.plugins)
-             if ("object" === typeof Hm)
-               for (let Um in Hm) {
-                 if (!Fm[Um] && /^[A-Z]/.test(Um)) throw new Error(`Unknown event ${Um} in ${Hm.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!hm[Um])
-                   if ("object" === typeof Hm[Um])
-                     for (let dm in Hm[Um]) mm(Hm, "*" === dm ? Um : Um + "-" + dm.toLowerCase(), Hm[Um][dm]);
-                   else "function" === typeof Hm[Um] && mm(Hm, Um, Hm[Um])
-               }
- ... (40 more removed lines; see GitHub link above)
+           set angularSensibility(mm) {
+             const xm = this.inputs.attached.mouse;
+             xm && (xm.angularSensibility = mm)
```

#### 176. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2930-L2944` → after: `L2382-L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2382-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2382-L2384) · [Before (L2930-L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2930-L2944)

```diff
-           return this.processed = !0, this.stringify()
-         }
-         runOnRoot(mm) {
-           this.result.lastPlugin = mm;
-           try {
-             if ("object" === typeof mm && mm.Once) {
-               if ("document" === this.result.root.type) {
-                 let Hm = this.result.root.nodes.map((Hm => mm.Once(Hm, this.helpers)));
-                 return bm(Hm[0]) ? Promise.all(Hm) : Hm
-               }
-               return mm.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof mm) return mm(this.result.root, this.result)
-           } catch (Hm) {
-             throw this.handleError(Hm)
+           get keysUp() {
+             const mm = this.inputs.attached.keyboard;
+             return mm ? mm.keysUp : []
```

#### 177. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2946-L2990` → after: `L2386-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2386-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2386-L2388) · [Before (L2946-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2946-L2990)

```diff
-         }
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let mm = this.result.opts,
-             Hm = dm;
-           mm.syntax && (Hm = mm.syntax.stringify), mm.stringifier && (Hm = mm.stringifier), Hm.stringify && (Hm = Hm.stringify);
-           let xm = new Um(Hm, this.result.root, this.result.opts).generate();
-           return this.result.css = xm[0], this.result.map = xm[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let mm of this.plugins) {
- ... (29 more removed lines; see GitHub link above)
+           set keysUp(mm) {
+             const xm = this.inputs.attached.keyboard;
+             xm && (xm.keysUp = mm)
```

#### 178. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L2992-L3007` → after: `L2390-L2496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2390-L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2390-L2496) · [Before (L2992-L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L2992-L3007)

```diff
-         }
-         visitTick(Hm) {
-           let Um = Hm[Hm.length - 1],
-             {
-               node: dm,
-               visitors: xm
-             } = Um;
-           if ("root" !== dm.type && "document" !== dm.type && !dm.parent) return void Hm.pop();
-           if (xm.length > 0 && Um.visitorIndex < xm.length) {
-             let [mm, Hm] = xm[Um.visitorIndex];
-             Um.visitorIndex += 1, Um.visitorIndex === xm.length && (Um.visitors = [], Um.visitorIndex = 0), this.result.lastPlugin = mm;
-             try {
-               return Hm(dm.toProxy(), this.helpers)
-             } catch (Dm) {
-               throw this.handleError(Dm, dm)
-             }
+           get keysUpward() {
+             const mm = this.inputs.attached.keyboard;
+             return mm ? mm.keysUpward : []
+           }
+           set keysUpward(mm) {
+             const xm = this.inputs.attached.keyboard;
+             xm && (xm.keysUpward = mm)
+           }
+           get keysDown() {
+             const mm = this.inputs.attached.keyboard;
+             return mm ? mm.keysDown : []
+           }
+           set keysDown(mm) {
+             const xm = this.inputs.attached.keyboard;
+             xm && (xm.keysDown = mm)
+           }
+ ... (91 more added lines; see GitHub link above)
```

#### 179. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3009-L3013` → after: `L2498-L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2498-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2498-L2499) · [Before (L3009-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3009-L3013)

```diff
-           if (0 !== Um.iterator) {
-             let xm, Am = Um.iterator;
-             for (; xm = dm.nodes[dm.indexes[Am]];)
-               if (dm.indexes[Am] += 1, !xm[mm]) return xm[mm] = !0, void Hm.push(km(xm));
-             Um.iterator = 0, delete dm.indexes[Am]
+           _decideIfNeedsToMove() {
+             return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
```

#### 180. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3015-L3019` → after: `L2501-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2501-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2501-L2502) · [Before (L3015-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3015-L3019)

```diff
-           let Am = Um.events;
-           for (; Um.eventIndex < Am.length;) {
-             let Hm = Am[Um.eventIndex];
-             if (Um.eventIndex += 1, 0 === Hm) return void(dm.nodes && dm.nodes.length && (dm[mm] = !0, Um.iterator = dm.getIterator()));
-             if (this.listeners[Hm]) return void(Um.visitors = this.listeners[Hm])
+           _updatePosition() {
+             this.checkCollisions && this.Vxm().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
```

#### 181. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3021` → after: `L2504-L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2504-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2504-L2607) · [Before (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3021)

```diff
-           Hm.pop()
+           dispose() {
+             this.inputs.clear(), super.dispose()
+           }
+           getClassName() {
+             return "FreeCamera"
+           }
+         }, (() => {
+           const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ym[Symbol.metadata] ?? null) : void 0;
+           xm = [(0, Xm.B)()], Qm = [(0, Xm.B)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], (0, am.i)(null, null, xm, {
+             kind: "field",
+             name: "ellipsoid",
+             static: !1,
+             private: !1,
+             access: {
+               has: mm => "ellipsoid" in mm,
+               get: mm => mm.ellipsoid,
+ ... (88 more added lines; see GitHub link above)
```

#### 182. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3023-L3032` → after: `L2609-L2615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2609-L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2609-L2615) · [Before (L3023-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3023-L3032)

```diff
-         walkSync(Hm) {
-           Hm[mm] = !0;
-           let Um = am(Hm);
-           for (let dm of Um)
-             if (0 === dm) Hm.nodes && Hm.each((Hm => {
-               Hm[mm] || this.walkSync(Hm)
-             }));
-             else {
-               let mm = this.listeners[dm];
-               if (mm && this.visitSync(mm, Hm.toProxy())) return
+         const cm = (mm, xm) => {
+           if (-1 !== this.thinInstanceIndex) {
+             const Qm = mm._thinInstanceDataStorage.matrixData,
+               Xm = this.thinInstanceIndex << 4;
+             if (Qm && Qm.length > Xm) {
+               const mm = am.l.Matrix[0];
+               am.b.FromArrayToRef(Qm, Xm, mm), am.n.TransformNormalToRef(xm, mm, xm)
```

#### 183. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3035-L3061` → after: `L2625-L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2625-L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2625-L2637) · [Before (L3035-L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3035-L3061)

```diff
-         warnings() {
-           return this.sync().warnings()
-         }
-         get content() {
-           return this.stringify().content
-         }
-         get css() {
-           return this.stringify().css
-         }
-         get map() {
-           return this.stringify().map
-         }
-         get messages() {
-           return this.sync().messages
-         }
-         get opts() {
- ... (11 more removed lines; see GitHub link above)
+         return Qm.normalize(), Qm
+       }
+       getTextureCoordinates() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.j.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(mm)) return null;
+         const xm = this.pickedMesh.sxm();
+         if (!xm) return null;
+         const Qm = this.pickedMesh.getVerticesData(mm);
+         if (!Qm) return null;
+         let Om = am.m.FromArray(Qm, 2 * xm[3 * this.faceId]),
+           nm = am.m.FromArray(Qm, 2 * xm[3 * this.faceId + 1]),
+           gm = am.m.FromArray(Qm, 2 * xm[3 * this.faceId + 2]);
+         return Om = Om.scale(this.bu), nm = nm.scale(this.bv), gm = gm.scale(1 - this.bu - this.bv), new am.m(Om.x + nm.x + gm.x, Om.y + nm.y + gm.y)
```

#### 184. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3067-L3164` → after: `L2640-L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2640-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2640-L2696) · [Before (L3067-L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3067-L3164)

```diff
- 
-     function OU() {
-       if (NU) return IU;
-       NU = 1;
-       let mm = function() {
-           if (lU) return RU;
-           lU = 1;
-           let mm = nU(),
-             Hm = vU(),
-             Um = (uU(), VU());
-           const dm = eU();
-           class xm {
-             constructor(Um, xm, Am) {
-               let Dm;
-               xm = xm.toString(), this.stringified = !1, this._processor = Um, this._css = xm, this._opts = Am, this._map = void 0;
-               let Bm = Hm;
- ... (82 more removed lines; see GitHub link above)
+   },
+   44243: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     let am = !1
+   },
+   44158: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => em
+     });
+     var am = Qm(43888),
+       Xm = Qm(43874),
+       Om = Qm(43881);
+     class nm {
+       constructor(mm, xm, Qm) {
+ ... (41 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3166-L3170` → after: `L2698-L2758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2698-L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2698-L2758) · [Before (L3166-L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3166-L3170)

```diff
-           return Hm
-         }
-         process(Um) {
-           let dm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           return this.plugins.length || dm.parser || dm.stringifier || dm.syntax ? new Hm(this, Um, dm) : new mm(this, Um, dm)
+           Qm.subtractToRef(xm, this.extendSizeWorld).scaleInPlace(.5), Qm.addToRef(xm, this.centerWorld).scaleInPlace(.5)
+         }
+         Xm.n.FromArrayToRef(mm.m, 0, am[0]), Xm.n.FromArrayToRef(mm.m, 4, am[1]), Xm.n.FromArrayToRef(mm.m, 8, am[2]), this._worldMatrix = mm
+       }
+       isInFrustum(mm) {
+         return nm.IsInFrustum(this.vectorsWorld, mm)
+       }
+       isCompletelyInFrustum(mm) {
+         return nm.IsCompletelyInFrustum(this.vectorsWorld, mm)
+       }
+       intersectsPoint(mm) {
+         const xm = this.minimumWorld,
+           Qm = this.maximumWorld,
+           am = xm.x,
+           Xm = xm.y,
+           nm = xm.z,
+ ... (45 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3172-L3173` → after: `L2760-L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2760-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2760-L2770) · [Before (L3172-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3172-L3173)

```diff
-         use(mm) {
-           return this.plugins = this.plugins.concat(this.normalize([mm])), this
+         return !0
+       }
+       static IsInFrustum(mm, xm) {
+         for (let Qm = 0; Qm < 6; ++Qm) {
+           let am = !0;
+           const Xm = xm[Qm];
+           for (let xm = 0; xm < 8; ++xm)
+             if (Xm.dotCoordinate(mm[xm]) >= 0) {
+               am = !1;
+               break
+             } if (am) return !1
```

#### 187. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3178-L3247` → after: `L2775-L2805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2775-L2805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2775-L2805) · [Before (L3178-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3178-L3247)

```diff
-     const fU = aH(function() {
-       if (KU) return MU;
-       KU = 1;
-       let mm = MH(),
-         Hm = tU(),
-         Um = WU(),
-         dm = zU(),
-         xm = OU(),
-         Am = vU(),
-         Dm = function() {
-           if (pU) return sU;
-           pU = 1;
-           let mm = tU(),
-             Hm = ZU(),
-             Um = oU(),
-             dm = SU(),
- ... (54 more removed lines; see GitHub link above)
+     nm._TmpVector3 = (0, am.e)(3, Xm.n.Zero);
+     class gm {
+       constructor(mm, xm, Qm) {
+         this.center = Xm.n.Zero(), this.centerWorld = Xm.n.Zero(), this.minimum = Xm.n.Zero(), this.maximum = Xm.n.Zero(), this.reConstruct(mm, xm, Qm)
+       }
+       reConstruct(mm, xm, Qm) {
+         this.minimum.Dmm(mm), this.maximum.Dmm(xm);
+         const am = Xm.n.Distance(mm, xm);
+         xm.addToRef(mm, this.center).scaleInPlace(.5), this.radius = .5 * am, this._update(Qm || Xm.b.IdentityReadOnly)
+       }
+       scale(mm) {
+         const xm = gm._TmpVector3,
+           Qm = this.maximum.subtractToRef(this.minimum, xm[0]),
+           am = Qm.length();
+         Qm.normalizeFromLength(am);
+         const Xm = am * mm,
+ ... (15 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3249-L3328` → after: `L2807-L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2807-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2807-L2812) · [Before (L3249-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3249-L3328)

```diff
-       return Nm.plugin = function(mm, Hm) {
-         let Um, dm = !1;
- 
-         function Am() {
-           console && console.warn && !dm && (dm = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
-             WDS_SOCKET_PORT: void 0,
-             FAST_REFRESH: !0,
-             REACT_APP_DEV_URLS: "false"
-           }.LANG && {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
- ... (64 more removed lines; see GitHub link above)
+       isInFrustum(mm) {
+         const xm = this.centerWorld,
+           Qm = this.radiusWorld;
+         for (let am = 0; am < 6; am++)
+           if (mm[am].dotCoordinate(xm) <= -Qm) return !1;
+         return !0
```

#### 189. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3330-L3335` → after: `L2814-L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2814-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2814-L2818) · [Before (L3330-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3330-L3335)

```diff
-       return null == Hm || Hm.stylesWithHoverClass.set(mm, dm), dm
-     }
- 
-     function YU() {
-       return {
-         stylesWithHoverClass: new Map
+       isCenterInFrustum(mm) {
+         const xm = this.centerWorld;
+         for (let Qm = 0; Qm < 6; Qm++)
+           if (mm[Qm].dotCoordinate(xm) < 0) return !1;
+         return !0
```

#### 190. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3337-L3478` → after: `L2820-L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2820-L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2820-L2832) · [Before (L3337-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3337-L3478)

```diff
-     }
-     const iU = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       md = new WeakSet;
- 
-     function Hd(mm) {
-       if (mm.UNSAFE_allowUnprotectedRebuild) return;
-       const Hm = mm.doc.defaultView;
-       if (Hm && (!md.has(mm.doc) || ! function(mm) {
-           if (!mm || "IFRAME" !== mm.tagName) return !1;
-           if (!("sandbox" in mm)) return !1;
-           const Hm = Array.from(mm.sandbox);
-           return 1 === Hm.length && "allow-same-origin" === Hm[0]
-         }(Hm.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
-     }
- 
-     function Ud(mm, Hm, Um, dm) {
- ... (126 more removed lines; see GitHub link above)
+       intersectsPoint(mm) {
+         const xm = Xm.n.DistanceSquared(this.centerWorld, mm);
+         return !(this.radiusWorld * this.radiusWorld < xm)
+       }
+       static Intersects(mm, xm) {
+         const Qm = Xm.n.DistanceSquared(mm.centerWorld, xm.centerWorld),
+           am = mm.radiusWorld + xm.radiusWorld;
+         return !(am * am < Qm)
+       }
+       static CreateFromCenterAndRadius(mm, xm, Qm) {
+         this._TmpVector3[0].Dmm(mm), this._TmpVector3[1].copyFromFloats(0, 0, xm), this._TmpVector3[2].Dmm(mm), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].subtractInPlace(this._TmpVector3[1]);
+         const am = new gm(this._TmpVector3[0], this._TmpVector3[2]);
+         return am._worldMatrix = Qm || Xm.b.Identity(), am
```

#### 191. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3481-L3579` → after: `L2835-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2835-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2835-L2852) · [Before (L3481-L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3481-L3579)

```diff
- 
-     function xd(mm, Hm) {
-       const {
-         doc: Um,
-         mirror: dm,
-         skipChild: xm = !1,
-         hackCss: Am = !0,
-         afterAppend: Dm,
-         cache: Bm
-       } = Hm;
-       if (dm.has(mm.id)) {
-         const Hm = dm.getNode(mm.id),
-           Um = dm.getMeta(Hm);
-         if (Fm = mm, (Lm = Um) && Fm && Lm.type === Fm.type && (Lm.type === Pm.Document ? Lm.compatMode === Fm.compatMode : Lm.type === Pm.DocumentType ? Lm.name === Fm.name && Lm.publicId === Fm.publicId && Lm.systemId === Fm.systemId : Lm.type === Pm.Comment || Lm.type === Pm.T … [truncated]
-       }
-       var Lm, Fm;
- ... (83 more removed lines; see GitHub link above)
+     gm._TmpVector3 = (0, am.e)(3, Xm.n.Zero);
+     const Ym = {
+         min: 0,
+         max: 0
+       },
+       cm = {
+         min: 0,
+         max: 0
+       },
+       Km = (mm, xm, Qm) => {
+         const am = Xm.n.Dot(xm.centerWorld, mm),
+           Om = Math.abs(Xm.n.Dot(xm.directions[0], mm)) * xm.extendSize.x + Math.abs(Xm.n.Dot(xm.directions[1], mm)) * xm.extendSize.y + Math.abs(Xm.n.Dot(xm.directions[2], mm)) * xm.extendSize.z;
+         Qm.min = am - Om, Qm.max = am + Om
+       },
+       ym = (mm, xm, Qm) => (Km(mm, xm, Ym), Km(mm, Qm, cm), !(Ym.min > cm.max || cm.min > Ym.max));
+     class em {
+ ... (2 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3581-L3584` → after: `L2854-L2855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2854-L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2854-L2855) · [Before (L3581-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3581-L3584)

```diff
-       getId(mm) {
-         var Hm;
-         if (!mm) return -1;
-         return (null == (Hm = this.getMeta(mm)) ? void 0 : Hm.id) ?? -1
+       reConstruct(mm, xm, Qm) {
+         this.boundingBox.reConstruct(mm, xm, Qm), this.boundingSphere.reConstruct(mm, xm, Qm)
```

#### 193. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3586-L3587` → after: `L2857-L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2857-L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2857-L2858) · [Before (L3586-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3586-L3587)

```diff
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
+       get minimum() {
+         return this.boundingBox.minimum
```

#### 194. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3589-L3590` → after: `L2860-L2861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2860-L2861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2860-L2861) · [Before (L3589-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3589-L3590)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get maximum() {
+         return this.boundingBox.maximum
```

#### 195. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3592-L3593` → after: `L2863-L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2863-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2863-L2864) · [Before (L3592-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3592-L3593)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       get isLocked() {
+         return this._isLocked
```

#### 196. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3595-L3597` → after: `L2866-L2867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2866-L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2866-L2867) · [Before (L3595-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3595-L3597)

```diff
-       removeNodeFromMap(mm) {
-         const Hm = this.getId(mm);
-         this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       set isLocked(mm) {
+         this._isLocked = mm
```

#### 197. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3599-L3600` → after: `L2869-L2870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2869-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2869-L2870) · [Before (L3599-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3599-L3600)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       update(mm) {
+         this._isLocked || (this.boundingBox._update(mm), this.boundingSphere._update(mm))
```

#### 198. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3602-L3603` → after: `L2872-L2875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2872-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2872-L2875) · [Before (L3602-L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3602-L3603)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       centerOn(mm, xm) {
+         const Qm = em._TmpVector3[0].Dmm(mm).subtractInPlace(xm),
+           am = em._TmpVector3[1].Dmm(mm).addInPlace(xm);
+         return this.boundingBox.reConstruct(Qm, am, this.boundingBox.getWorldMatrix()), this.boundingSphere.reConstruct(Qm, am, this.boundingBox.getWorldMatrix()), this
```

#### 199. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3605-L3607` → after: `L2877-L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2877-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2877-L2880) · [Before (L3605-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3605-L3607)

```diff
-       add(mm, Hm) {
-         const Um = Hm.id;
-         this.idNodeMap.set(Um, mm), this.nodeMetaMap.set(mm, Hm)
+       encapsulate(mm) {
+         const xm = Xm.n.Minimize(this.minimum, mm),
+           Qm = Xm.n.Maximize(this.maximum, mm);
+         return this.reConstruct(xm, Qm, this.boundingBox.getWorldMatrix()), this
```

#### 200. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3609-L3615` → after: `L2882-L2886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2882-L2886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2882-L2886) · [Before (L3609-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3609-L3615)

```diff
-       replace(mm, Hm) {
-         const Um = this.getNode(mm);
-         if (Um) {
-           const mm = this.nodeMetaMap.get(Um);
-           mm && this.nodeMetaMap.set(Hm, mm)
-         }
-         this.idNodeMap.set(mm, Hm)
+       encapsulateBoundingInfo(mm) {
+         const xm = Xm.l.Matrix[0];
+         this.boundingBox.getWorldMatrix().invertToRef(xm);
+         const Qm = Xm.l.JG[0];
+         return Xm.n.TransformCoordinatesToRef(mm.boundingBox.minimumWorld, xm, Qm), this.encapsulate(Qm), Xm.n.TransformCoordinatesToRef(mm.boundingBox.maximumWorld, xm, Qm), this.encapsulate(Qm), this
```

#### 201. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3617-L3618` → after: `L2888-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2888-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2888-L2916) · [Before (L3617-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3617-L3618)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       scale(mm) {
+         return this.boundingBox.scale(mm), this.boundingSphere.scale(mm), this
+       }
+       isInFrustum(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if ((2 === xm || 3 === xm) && this.boundingSphere.isCenterInFrustum(mm)) return !0;
+         if (!this.boundingSphere.isInFrustum(mm)) return !1;
+         return !(1 !== xm && 3 !== xm) || this.boundingBox.isInFrustum(mm)
+       }
+       get diagonalLength() {
+         const mm = this.boundingBox;
+         return mm.maximumWorld.subtractToRef(mm.minimumWorld, em._TmpVector3[0]).length()
+       }
+       isCompletelyInFrustum(mm) {
+         return this.boundingBox.isCompletelyInFrustum(mm)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3647-L3649` → after: `L2919-L2926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2919-L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2919-L2926) · [Before (L3647-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3647-L3649)

```diff
-     var kd, Rd = {
-       exports: {}
-     };
+     em._TmpVector3 = (0, am.e)(2, Xm.n.Zero)
+   },
+   43861: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Om
+     });
+     var am = Qm(43796);
+     let Xm = !1;
```

#### 203. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3652-L3682` → after: `L2929-L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2929-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2929-L2945) · [Before (L3652-L3682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3652-L3682)

```diff
-       if (kd) return Rd.exports;
-       kd = 1;
-       var mm = String,
-         Hm = function() {
-           return {
-             isColorSupported: !1,
-             reset: mm,
-             bold: mm,
-             dim: mm,
-             italic: mm,
-             underline: mm,
-             inverse: mm,
-             hidden: mm,
-             strikethrough: mm,
-             black: mm,
-             red: mm,
- ... (15 more removed lines; see GitHub link above)
+       Xm || (Xm = !0, am.d.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, am.d.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, am.d.prototype.createRenderPassId = function(mm) {
+         const xm = ++am.d._RenderPassIdCounter;
+         return this._renderPassNames[xm] = mm ?? "NONAME", xm
+       }, am.d.prototype.releaseRenderPassId = function(mm) {
+         this._renderPassNames[mm] = void 0;
+         for (let xm = 0; xm < this.scenes.length; ++xm) {
+           const Qm = this.scenes[xm];
+           for (let xm = 0; xm < Qm.meshes.length; ++xm) {
+             const am = Qm.meshes[xm];
+             if (am._releaseRenderPassId(mm), am.uxm)
+               for (let xm = 0; xm < am.uxm.length; ++xm) {
+                 am.uxm[xm]._removeDrawWrapper(mm)
+ ... (1 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3684-L3685` → after: `L2947-L2949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2947-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2947-L2949) · [Before (L3684-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3684-L3685)

```diff
-         };
-       return Rd.exports = Hm(), Rd.exports.createColors = Hm, Rd.exports
+         }
+         this._onReleaseRenderPassObservable?.notifyObservers(mm)
+       })
```

#### 205. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3687-L3693` → after: `L2951-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2951-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2951-L2957) · [Before (L3687-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3687-L3693)

```diff
-     const Id = bd(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var Nd, sd;
+   },
+   43863: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om
+     });
+     var am = Qm(43745);
+     let Xm = !1;
```

#### 206. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3696-L3743` → after: `L2960-L2967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2960-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2960-L2967) · [Before (L3696-L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3696-L3743)

```diff
-       if (sd) return Nd;
-       sd = 1;
-       let mm = ld(),
-         Hm = Id;
-       class Um extends Error {
-         constructor(mm, Hm, dm, xm, Am, Dm) {
-           super(mm), this.name = "CssSyntaxError", this.reason = mm, Am && (this.file = Am), xm && (this.source = xm), Dm && (this.plugin = Dm), "undefined" !== typeof Hm && "undefined" !== typeof dm && ("number" === typeof Hm ? (this.line = Hm, this.column = dm) : (this.line = H … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(Um) {
-           if (!this.source) return "";
-           let dm = this.source;
-           null == Um && (Um = mm.isColorSupported), Hm && Um && (dm = Hm(dm));
-           let xm, Am, Dm = dm.split(/\r?\n/),
- ... (32 more removed lines; see GitHub link above)
+       Xm || (Xm = !0, am.ThinEngine.prototype.updateDynamicIndexBuffer = function(mm, xm) {
+         let Qm;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(mm), Qm = mm.is32Bits ? xm instanceof Uint32Array ? xm : new Uint32Array(xm) : xm instanceof Uint16Array ? xm : new Uint16Array(xm), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Qm, … [truncated]
+       }, am.ThinEngine.prototype.updateDynamicVertexBuffer = function(mm, xm, Qm, am) {
+         this.bindArrayBuffer(mm), void 0 === Qm && (Qm = 0);
+         const Xm = xm.byteLength || xm.length;
+         void 0 === am || am >= Xm && 0 === Qm ? xm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qm, new Float32Array(xm)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qm, xm) : xm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qm, new Floa … [truncated]
+       })
```

#### 207. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3745-L3785` → after: `L2969-L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2969-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2969-L3002) · [Before (L3745-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3745-L3785)

```diff
- 
-     function cx() {
-       if (Qd) return Kd;
-       Qd = 1;
-       const mm = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
- ... (25 more removed lines; see GitHub link above)
+   },
+   43788: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => om,
+       e: () => Zm,
+       j: () => km,
+       h: () => fm,
+       n: () => hm
+     });
+     class am {
+       constructor() {
+         this.children = []
+       }
+       isValid(mm) {
+         return !0
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3787-L3791` → after: `L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3004) · [Before (L3787-L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3787-L3791)

```diff
-           return Um
-         }
-         block(mm, Hm) {
-           let Um, dm = this.raw(mm, "between", "beforeOpen");
-           this.builder(Hm + dm + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Um = this.raw(mm, "after")) : Um = this.raw(mm, "after", "emptyBody"), Um && this.builder(Um), this.builder("}", mm, "end")
+           am += Qm + "\n"
```

#### 209. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3793-L3800` → after: `L3006-L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3006-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3006-L3026) · [Before (L3793-L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3793-L3800)

```diff
-         body(mm) {
-           let Hm = mm.nodes.length - 1;
-           for (; Hm > 0 && "comment" === mm.nodes[Hm].type;) Hm -= 1;
-           let Um = this.raw(mm, "semicolon");
-           for (let dm = 0; dm < mm.nodes.length; dm++) {
-             let xm = mm.nodes[dm],
-               Am = this.raw(xm, "before");
-             Am && this.builder(Am), this.stringify(xm, Hm !== dm || Um)
+         for (const Xm of this.children) am += Xm.process(mm, xm, Qm);
+         return this.additionalDefineKey && (mm[this.additionalDefineKey] = this.additionalDefineValue || "true", Qm[this.additionalDefineKey] = mm[this.additionalDefineKey]), am
+       }
+     }
+     class Xm {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(mm) {
+         this._lines.length = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3802-L3832` → after: `L3028-L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3028-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3028-L3032) · [Before (L3802-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3802-L3832)

```diff
-         }
-         comment(mm) {
-           let Hm = this.raw(mm, "left", "commentLeft"),
-             Um = this.raw(mm, "right", "commentRight");
-           this.builder("/*" + Hm + mm.text + Um + "*/", mm)
-         }
-         decl(mm, Hm) {
-           let Um = this.raw(mm, "between", "colon"),
-             dm = mm.prop + Um + this.rawValue(mm, "value");
-           mm.important && (dm += mm.raws.important || " !important"), Hm && (dm += ";"), this.builder(dm, mm)
-         }
-         document(mm) {
-           this.body(mm)
-         }
-         raw(Hm, Um, dm) {
-           let xm;
- ... (15 more removed lines; see GitHub link above)
+           const mm = xm.trim();
+           if (!mm) continue;
+           if (mm.startsWith("//")) {
+             this._lines.push(xm);
+             continue
```

#### 211. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3834-L3886` → after: `L3034-L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3034-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3034-L3041) · [Before (L3834-L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3834-L3886)

```diff
-           var Bm;
-           return "undefined" === typeof xm && (xm = mm[dm]), Dm.rawCache[dm] = xm, xm
-         }
-         rawBeforeClose(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return Hm = mm.raws.after, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
-           })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
-         }
-         rawBeforeComment(mm, Hm) {
-           let Um;
-           return mm.walkComments((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeDecl") : Um && (Um = Um.replace(/\S/g, "")), Um
-         }
-         rawBeforeDecl(mm, Hm) {
- ... (37 more removed lines; see GitHub link above)
+           const Qm = mm.indexOf(";");
+           if (-1 === Qm) this._lines.push(mm);
+           else if (Qm === mm.length - 1) mm.length > 1 && this._lines.push(mm);
+           else {
+             const mm = xm.split(";");
+             for (let xm = 0; xm < mm.length; xm++) {
+               let Qm = mm[xm];
+               Qm && (Qm = Qm.trim(), Qm && this._lines.push(Qm + (xm !== mm.length - 1 ? ";" : "")))
```

#### 212. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3888-L3905` → after: `L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3043) · [Before (L3888-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3888-L3905)

```diff
-           })), Hm
-         }
-         rawSemicolon(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (Hm = mm.raws.semicolon, "undefined" !== typeof Hm)) return !1
-           })), Hm
-         }
-         rawValue(mm, Hm) {
-           let Um = mm[Hm],
-             dm = mm.raws[Hm];
-           return dm && dm.value === Um ? dm.raw : Um
-         }
-         root(mm) {
-           this.body(mm), mm.raws.after && this.builder(mm.raws.after)
-         }
- ... (2 more removed lines; see GitHub link above)
+           }
```

#### 213. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3907-L3909` → after: `L3045-L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3045-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3045-L3051) · [Before (L3907-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3907-L3909)

```diff
-         stringify(mm, Hm) {
-           if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
-           this[mm.type](mm, Hm)
+       }
+     }
+     class Om extends am {
+       process(mm, xm, Qm) {
+         for (let am = 0; am < this.children.length; am++) {
+           const Xm = this.children[am];
+           if (Xm.isValid(mm)) return Xm.process(mm, xm, Qm)
```

#### 214. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3914-L3921` → after: `L3056-L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3056-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3056-L3058) · [Before (L3914-L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3914-L3921)

```diff
- 
-     function vx() {
-       if (cd) return qd;
-       cd = 1;
-       let mm = cx();
- 
-       function Hm(Hm, Um) {
-         new mm(Um).stringify(Hm)
+     class nm extends am {
+       isValid(mm) {
+         return this.testExpression.isTrue(mm)
```

#### 215. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3925-L3941` → after: `L3061-L3170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3061-L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3061-L3170) · [Before (L3925-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3925-L3941)

```diff
- 
-     function Xx() {
-       if (Xd) return vd;
-       Xd = 1;
-       let {
-         isClean: mm,
-         my: Hm
-       } = qx(), Um = pd(), dm = cx(), xm = vx();
- 
-       function Am(mm, Hm) {
-         let Um = new mm.constructor;
-         for (let dm in mm) {
-           if (!Object.prototype.hasOwnProperty.call(mm, dm)) continue;
-           if ("proxyCache" === dm) continue;
-           let xm = mm[dm],
-             Dm = typeof xm;
- ... (1 more removed lines; see GitHub link above)
+     class gm {
+       isTrue(mm) {
+         return !0
+       }
+       static postfixToInfix(mm) {
+         const xm = [];
+         for (const Qm of mm)
+           if (void 0 === gm._OperatorPriority[Qm]) xm.push(Qm);
+           else {
+             const mm = xm[xm.length - 1],
+               am = xm[xm.length - 2];
+             xm.length -= 2, xm.push(`(${am}${Qm}${mm})`)
+           } return xm[xm.length - 1]
+       }
+       static infixToPostfix(mm) {
+         const xm = gm._InfixToPostfixCache.get(mm);
+ ... (94 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3945-L4098` → after: `L3174-L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3174-L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3174-L3208) · [Before (L3945-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L3945-L4098)

```diff
-       class Dm {
-         constructor() {
-           let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[mm] = !1, this[Hm] = !0;
-           for (let mm in Um)
-             if ("nodes" === mm) {
-               this.nodes = [];
-               for (let Hm of Um[mm]) "function" === typeof Hm.clone ? this.append(Hm.clone()) : this.append(Hm)
-             } else this[mm] = Um[mm]
-         }
-         addToError(mm) {
-           if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
-             let Hm = this.source;
-             mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${Hm.input.from}:${Hm.start.line}:${Hm.start.column}$&`)
-           }
-           return mm
- ... (138 more removed lines; see GitHub link above)
+     }
+     var em = Qm(43785),
+       Fm = Qm(43782);
+     const bm = /defined\s*?\((.+?)\)/g,
+       Vm = /defined\s*?\[(.+?)\]/g,
+       Dm = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       um = /__decl__/,
+       Pm = /light\{X\}.(\w*)/g,
+       tm = /\{X\}/g,
+       Jm = [],
+       Am = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function Zm(mm) {
+       mm.processor && mm.processor.initializeShaders && mm.processor.initializeShaders(mm.processingContext)
+     }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4100-L4145` → after: `L3210-L3212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3210-L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3210-L3212) · [Before (L4100-L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4100-L4145)

```diff
-         }
-         toJSON(mm, Hm) {
-           let Um = {},
-             dm = null == Hm;
-           Hm = Hm || new Map;
-           let xm = 0;
-           for (let Am in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, Am)) continue;
-             if ("parent" === Am || "proxyCache" === Am) continue;
-             let mm = this[Am];
-             if (Array.isArray(mm)) Um[Am] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, Hm) : mm));
-             else if ("object" === typeof mm && mm.toJSON) Um[Am] = mm.toJSON(null, Hm);
-             else if ("source" === Am) {
-               let dm = Hm.get(mm.input);
-               null == dm && (dm = xm, Hm.set(mm.input, xm), xm++), Um[Am] = {
-                 end: mm.end,
- ... (30 more removed lines; see GitHub link above)
+         }(mm, xm, am);
+         Qm(Xm, mm)
+       }))
```

#### 218. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4148-L4161` → after: `L3215-L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3215-L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3215-L3218) · [Before (L4148-L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4148-L4161)

```diff
-     function tx() {
-       if (jd) return td;
-       jd = 1;
-       let mm = Xx();
-       class Hm extends mm {
-         constructor(mm) {
-           mm && "undefined" !== typeof mm.value && "string" !== typeof mm.value && (mm = {
-             ...mm,
-             value: String(mm.value)
-           }), super(mm), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
+     function om(mm, xm, Qm) {
+       return Qm.processor && Qm.processor.finalizeShaders ? Qm.processor.finalizeShaders(mm, xm, Qm.processingContext) : {
+         vertexCode: mm,
+         fragmentCode: xm
```

#### 219. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4166-L4185` → after: `L3222-L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3222-L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3222-L3233) · [Before (L4166-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4166-L4185)

```diff
-     function jx() {
-       if (Cd) return Zd;
-       Cd = 1;
-       return Zd = {
-         nanoid: function() {
-           let mm = "",
-             Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Hm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return mm
-         },
-         customAlphabet: function(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let Um = "",
-               dm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hm;
-             for (; dm--;) Um += mm[Math.random() * mm.length | 0];
- ... (4 more removed lines; see GitHub link above)
+     function Sm(mm) {
+       const xm = /defined\((.+)\)/.exec(mm);
+       if (xm && xm.length) return new Ym(xm[1].trim(), "!" === mm[0]);
+       const Qm = ["==", "!=", ">=", "<=", "<", ">"];
+       let am = "",
+         Xm = 0;
+       for (am of Qm)
+         if (Xm = mm.indexOf(am), Xm > -1) break;
+       if (-1 === Xm) return new Ym(mm);
+       const Om = mm.substring(0, Xm).trim(),
+         nm = mm.substring(Xm + am.length).trim();
+       return new ym(Om, am, nm)
```

#### 220. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4188-L4230` → after: `L3236-L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3236-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3236-L3265) · [Before (L4188-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4188-L4230)

```diff
-     function Zx() {
-       if (od) return nd;
-       od = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = Id, {
-         existsSync: Um,
-         readFileSync: dm
-       } = Id, {
-         dirname: xm,
-         join: Am
-       } = Id;
-       class Dm {
-         constructor(mm, Hm) {
-           if (!1 === Hm.map) return;
- ... (27 more removed lines; see GitHub link above)
+     function Tm(mm, xm) {
+       const Qm = new nm,
+         am = mm.substring(0, xm);
+       let Xm = mm.substring(xm);
+       return Xm = Xm.substring(0, (Xm.indexOf("//") + 1 || Xm.length + 1) - 1).trim(), Qm.testExpression = "#ifdef" === am ? new Ym(Xm) : "#ifndef" === am ? new Ym(Xm, !0) : function(mm) {
+         mm = mm.replace(bm, "defined[$1]");
+         const xm = gm.infixToPostfix(mm),
+           Qm = [];
+         for (const Xm of xm)
+           if ("||" !== Xm && "&&" !== Xm) Qm.push(Xm);
+           else if (Qm.length >= 2) {
+           let mm = Qm[Qm.length - 1],
+             xm = Qm[Qm.length - 2];
+           Qm.length -= 2;
+           const am = "&&" == Xm ? new Km : new cm;
+           "string" === typeof mm && (mm = mm.replace(Vm, "defined($1)")), "string" === typeof xm && (xm = xm.replace(Vm, "defined($1)")), am.leftOperand = "string" === typeof xm ? Sm(xm) : xm, am.rightOperand = "string" === typeof mm ? Sm(mm) : mm, Qm.push(am)
+ ... (14 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4232-L4233` → after: `L3267-L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3267-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3267-L3269) · [Before (L4232-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4232-L4233)

```diff
-         loadFile(mm) {
-           if (this.root = xm(mm), Um(mm)) return this.mapFile = mm, dm(mm, "utf-8").toString().trim()
+         if ("#elif" === nm) {
+           const mm = Tm(Om, 5);
+           xm.children.push(mm), Qm = mm
```

#### 222. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4235-L4249` → after: `L3271-L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3271-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3271-L3305) · [Before (L4235-L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4235-L4249)

```diff
-         loadMap(Um, dm) {
-           if (!1 === dm) return !1;
-           if (dm) {
-             if ("string" === typeof dm) return dm;
-             if ("function" !== typeof dm) {
-               if (dm instanceof mm) return Hm.fromSourceMap(dm).toString();
-               if (dm instanceof Hm) return dm.toString();
-               if (this.isMap(dm)) return JSON.stringify(dm);
-               throw new Error("Unsupported previous source map format: " + dm.toString())
-             } {
-               let mm = dm(Um);
-               if (mm) {
-                 let Hm = this.loadFile(mm);
-                 if (!Hm) throw new Error("Unable to load previous source map: " + mm.toString());
-                 return Hm
+       }
+     }
+ 
+     function dm(mm, xm, Qm) {
+       for (; mm.canRead;) {
+         mm.lineIndex++;
+         const Xm = mm.currentLine;
+         if (Xm.indexOf("#") >= 0) {
+           const am = Am.exec(Xm);
+           if (am && am.length) {
+             switch (am[0]) {
+               case "#ifdef": {
+                 const am = new Om;
+                 xm.children.push(am);
+                 const nm = Tm(Xm, 6);
+                 am.children.push(nm), rm(mm, am, nm, Qm);
+ ... (19 more added lines; see GitHub link above)
```

#### 223. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4252-L4257` → after: `L3308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3308) · [Before (L4252-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4252-L4257)

```diff
-           } else {
-             if (this.inline) return this.decodeInline(this.annotation);
-             if (this.annotation) {
-               let mm = this.annotation;
-               return Um && (mm = Am(xm(Um), mm)), this.loadFile(mm)
-             }
+             continue
```

#### 224. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4260-L4264` → after: `L3311-L3314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3311-L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3311-L3314) · [Before (L4260-L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4260-L4264)

```diff
-         startWith(mm, Hm) {
-           return !!mm && mm.substr(0, Hm.length) === Hm
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         const nm = new am;
+         if (nm.line = Xm, xm.children.push(nm), "#" === Xm[0] && "d" === Xm[1]) {
+           const mm = Xm.replace(";", "").split(" ");
+           nm.additionalDefineKey = mm[1], 3 === mm.length && (nm.additionalDefineValue = mm[2])
```

#### 225. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4267` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3317) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4267)

```diff
-       return nd = Dm, Dm.default = Dm, nd
+       return !1
```

#### 226. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4270-L4294` → after: `L3320-L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3320-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3320-L3355) · [Before (L4270-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4270-L4294)

```diff
-     function Cx() {
-       if (Jd) return zd;
-       Jd = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = Id, {
-         fileURLToPath: Um,
-         pathToFileURL: dm
-       } = Id, {
-         isAbsolute: xm,
-         resolve: Am
-       } = Id, {
-         nanoid: Dm
-       } = jx(), Bm = Id, Pm = pd(), Lm = Zx(), Fm = Symbol("fromOffsetCache"), hm = Boolean(mm && Hm), bm = Boolean(Am && xm);
-       class am {
- ... (9 more removed lines; see GitHub link above)
+     function sm(mm, xm, Qm, Om) {
+       const nm = new am,
+         gm = new Xm;
+       return gm.lineIndex = -1, gm.lines = mm.split("\n"), dm(gm, nm, Om), nm.process(xm, Qm, Om)
+     }
+ 
+     function Gm(mm, xm) {
+       const Qm = mm.defines,
+         am = {};
+       for (const Xm of Qm) {
+         const mm = Xm.replace("#define", "").replace(";", "").trim().split(" ");
+         am[mm[0]] = mm.length > 1 ? mm[1] : ""
+       }
+       return 0 === mm.processor?.shaderLanguage && (am.GL_ES = "true"), am.__VERSION__ = mm.version, am[mm.platformName] = "true", (0, Fm.h)(am, xm?.isNDCHalfZRange, xm?.useReverseDepthBuffer, xm?.useExactSrgbConversions), am
+     }
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4297-L4345` → after: `L3358-L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3358-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3358-L3367) · [Before (L4297-L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4297-L4345)

```diff
-           this.file || (this.id = "<input css " + Dm(6) + ">"), this.map && (this.map.file = this.from)
-         }
-         error(mm, Hm, Um) {
-           let xm, Am, Dm, Bm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (Hm && "object" === typeof Hm) {
-             let mm = Hm,
-               dm = Um;
-             if ("number" === typeof mm.offset) {
-               let dm = this.fromOffset(mm.offset);
-               Hm = dm.line, Um = dm.col
-             } else Hm = mm.line, Um = mm.column;
-             if ("number" === typeof dm.offset) {
-               let mm = this.fromOffset(dm.offset);
-               Am = mm.line, Dm = mm.col
-             } else Am = dm.line, Dm = dm.column
-           } else if (!Um) {
- ... (33 more removed lines; see GitHub link above)
+           if (gm[4]) {
+             const mm = gm[5];
+             if (-1 !== mm.indexOf("..")) {
+               const am = mm.split(".."),
+                 Xm = parseInt(am[0]);
+               let Om = parseInt(am[1]),
+                 nm = Qm.slice(0);
+               Qm = "", isNaN(Om) && (Om = xm.indexParameters[am[1]]);
+               for (let mm = Xm; mm < Om; mm++) xm.supportsUniformBuffers || (nm = nm.replace(Pm, ((mm, xm) => xm + "{X}"))), Qm += nm.replace(tm, mm.toString()) + "\n"
+             } else xm.supportsUniformBuffers || (Qm = Qm.replace(Pm, ((mm, xm) => xm + "{X}"))), Qm = Qm.replace(tm, mm)
```

#### 228. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4347-L4391` → after: `L3369-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3369-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3369-L3373) · [Before (L4347-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4347-L4391)

```diff
-           Hm = Um[Um.length - 1];
-           let dm = 0;
-           if (mm >= Hm) dm = Um.length - 1;
-           else {
-             let Hm, xm = Um.length - 2;
-             for (; dm < xm;)
-               if (Hm = dm + (xm - dm >> 1), mm < Um[Hm]) xm = Hm - 1;
-               else {
-                 if (!(mm >= Um[Hm + 1])) {
-                   dm = Hm;
-                   break
-                 }
-                 dm = Hm + 1
-               }
-           }
-           return {
- ... (29 more removed lines; see GitHub link above)
+           const am = [];
+           for (const mm of Xm) {
+             const xm = mm.split(gm[0]);
+             for (let mm = 0; mm < xm.length - 1; mm++) am.push(xm[mm]), am.push(Qm);
+             am.push(xm[xm.length - 1])
```

#### 229. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4393-L4404` → after: `L3375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3375) · [Before (L4393-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4393-L4404)

```diff
-           let bm = Lm.sourceContentFor(Fm.source);
-           return bm && (hm.source = bm), hm
-         }
-         toJSON() {
-           let mm = {};
-           for (let Hm of ["hasBOM", "css", "file", "id"]) null != this[Hm] && (mm[Hm] = this[Hm]);
-           return this.map && (mm.map = {
-             ...this.map
-           }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
-         }
-         get from() {
-           return this.file || this.id
+           Xm = am, Om = Om || Qm.indexOf("#include<") >= 0 || Qm.indexOf("#include <") >= 0
```

#### 230. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4407` → after: `L3378-L3380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3378-L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3378-L3380) · [Before (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4407)

```diff
-       return zd = am, am.default = am, Bm && Bm.registerInput && Bm.registerInput(am), zd
+       Jm.length = 0;
+       const nm = Xm.join("");
+       Om ? fm(nm.toString(), xm, Qm) : Qm(nm)
```

#### 231. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4409-L4587` → after: `L3382-L3384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3382-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3382-L3384) · [Before (L4409-L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4409-L4587)

```diff
- 
-     function nx() {
-       if (Td) return ud;
-       Td = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = Id, {
-         dirname: Um,
-         relative: dm,
-         resolve: xm,
-         sep: Am
-       } = Id, {
-         pathToFileURL: Dm
-       } = Id, Bm = Cx(), Pm = Boolean(mm && Hm), Lm = Boolean(Um && xm && dm && Am);
-       return ud = class {
- ... (163 more removed lines; see GitHub link above)
+     const hm = {
+       loadFile: (mm, xm, Qm, am, Xm, Om) => {
+         throw (0, em.j)("FileTools")
```

#### 232. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4590-L4598` → after: `L3387-L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3387-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3387-L3394) · [Before (L4590-L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4590-L4598)

```diff
- 
-     function ox() {
-       if (Sd) return ed;
-       Sd = 1;
-       let mm = Xx();
-       class Hm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "comment"
-         }
+   },
+   43844: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => am
+     });
+     class am {
+       get underlyingResource() {
+         return this._webGLTexture
```

#### 233. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4600-L4615` → after: `L3396-L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3396-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3396-L3400) · [Before (L4600-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4600-L4615)

```diff
-       return ed = Hm, Hm.default = Hm, ed
-     }
- 
-     function zx() {
-       if (gd) return rd;
-       gd = 1;
-       let mm, Hm, Um, dm, {
-           isClean: xm,
-           my: Am
-         } = qx(),
-         Dm = tx(),
-         Bm = ox(),
-         Pm = Xx();
- 
-       function Lm(mm) {
-         return mm.map((mm => (mm.nodes && (mm.nodes = Lm(mm.nodes)), delete mm.source, mm)))
+       constructor() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           xm = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._MSAARenderBuffers = null, this._context = xm, !mm && (mm = xm.createTexture(), !mm)) throw new Error("Unable to create webGL texture");
+         this.set(mm)
```

#### 234. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4617-L4620` → after: `L3402-L3404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3402-L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3402-L3404) · [Before (L4617-L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4617-L4620)

```diff
- 
-       function Fm(mm) {
-         if (mm[xm] = !1, mm.proxyOf.nodes)
-           for (let Hm of mm.proxyOf.nodes) Fm(Hm)
+       setUsage() {}
+       set(mm) {
+         this._webGLTexture = mm
```

#### 235. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4622-L4781` → after: `L3406-L3407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3406-L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3406-L3407) · [Before (L4622-L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4622-L4781)

```diff
-       class hm extends Pm {
-         append() {
-           for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-           for (let dm of Hm) {
-             let mm = this.normalize(dm, this.last);
-             for (let Hm of mm) this.proxyOf.nodes.push(Hm)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(mm) {
-           if (super.cleanRaws(mm), this.nodes)
-             for (let Hm of this.nodes) Hm.cleanRaws(mm)
-         }
-         each(mm) {
-           if (!this.proxyOf.nodes) return;
-           let Hm, Um, dm = this.getIterator();
- ... (144 more removed lines; see GitHub link above)
+       reset() {
+         this._webGLTexture = null, this._MSAARenderBuffers = null
```

#### 236. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4783-L4811` → after: `L3409-L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3409-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3409-L3415) · [Before (L4783-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4783-L4811)

```diff
-       return hm.registerParse = Hm => {
-         mm = Hm
-       }, hm.registerRule = mm => {
-         Hm = mm
-       }, hm.registerAtRule = mm => {
-         Um = mm
-       }, hm.registerRoot = mm => {
-         dm = mm
-       }, rd = hm, hm.default = hm, hm.rebuild = mm => {
-         "atrule" === mm.type ? Object.setPrototypeOf(mm, Um.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, Hm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, Dm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, Bm.prototype) : "root" === mm.t … [truncated]
-           hm.rebuild(mm)
-         }))
-       }, rd
-     }
- 
-     function Jx() {
- ... (13 more removed lines; see GitHub link above)
+       addMSAARenderBuffer(mm) {
+         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(mm)
+       }
+       releaseMSAARenderBuffers() {
+         if (this._MSAARenderBuffers) {
+           for (const mm of this._MSAARenderBuffers) this._context.deleteRenderbuffer(mm);
+           this._MSAARenderBuffers = null
```

#### 237. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4814-L4826` → after: `L3418-L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3418-L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3418-L3420) · [Before (L4814-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4814-L4826)

```diff
-       return dm.registerLazyResult = Hm => {
-         mm = Hm
-       }, dm.registerProcessor = mm => {
-         Hm = mm
-       }, yd = dm, dm.default = dm, yd
-     }
- 
-     function ux() {
-       if (Wd) return Vd;
-       Wd = 1;
-       let mm = {};
-       return Vd = function(Hm) {
-         mm[Hm] || (mm[Hm] = !0, "undefined" !== typeof console && console.warn && console.warn(Hm))
+       getMSAARenderBuffer() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[mm] ?? null
```

#### 238. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4828-L4848` → after: `L3422-L3423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3422-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3422-L3423) · [Before (L4828-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4828-L4848)

```diff
-     }
- 
-     function Tx() {
-       if (fd) return Od;
-       fd = 1;
-       class mm {
-         constructor(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = mm, Hm.node && Hm.node.source) {
-             let mm = Hm.node.rangeBy(Hm);
-             this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
-           }
-           for (let Um in Hm) this[Um] = Hm[Um]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
- ... (5 more removed lines; see GitHub link above)
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
```

#### 239. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4853-L4877` → after: `L3438-L3439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3438-L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3438-L3439) · [Before (L4853-L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4853-L4877)

```diff
-     function ex() {
-       if (wd) return Gd;
-       wd = 1;
-       let mm = Tx();
-       class Hm {
-         constructor(mm, Hm, Um) {
-           this.processor = mm, this.messages = [], this.root = Hm, this.opts = Um, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(Hm) {
-           let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Um.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Um.plugin = this.lastPlugin.postcssPlugin);
-           let dm = new mm(Hm, Um);
-           return this.messages.push(dm), dm
- ... (9 more removed lines; see GitHub link above)
+     function Om(mm, xm) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (xm ? xm + "\n" : "") + mm
```

#### 240. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4880-L4895` → after: `L3442-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3442-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3442-L3445) · [Before (L4880-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4880-L4895)

```diff
-     function Sx() {
-       if (Ux) return Hx;
-       Ux = 1;
-       let mm = zx();
-       class Hm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
-         }
-       }
-       return Hx = Hm, Hm.default = Hm, mm.registerAtRule(Hm), Hx
+     function nm(mm, xm, Qm, Om, nm, gm, Ym) {
+       const cm = Ym || Xm.loadFile;
+       if (!cm) throw (0, am.j)("FileTools");
+       return cm(mm, xm, Qm, Om, nm, gm)
```

#### 241. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4898-L4921` → after: `L3448-L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3448-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3448-L3452) · [Before (L4898-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4898-L4921)

```diff
-     function rx() {
-       if (xx) return dx;
-       xx = 1;
-       let mm, Hm, Um = zx();
-       class dm extends Um {
-         constructor(mm) {
-           super(mm), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(mm, Hm, Um) {
-           let dm = super.normalize(mm);
-           if (Hm)
-             if ("prepend" === Um) this.nodes.length > 1 ? Hm.raws.before = this.nodes[1].raws.before : delete Hm.raws.before;
-             else if (this.first !== Hm)
-             for (let xm of dm) xm.raws.before = Hm.raws.before;
-           return dm
-         }
- ... (8 more removed lines; see GitHub link above)
+     function gm(mm, xm, Qm, am) {
+       if (mm) return xm ? mm.IS_NDC_HALF_ZRANGE = "" : delete mm.IS_NDC_HALF_ZRANGE, Qm ? mm.USE_REVERSE_DEPTHBUFFER = "" : delete mm.USE_REVERSE_DEPTHBUFFER, void(am ? mm.USE_EXACT_SRGB_CONVERSIONS = "" : delete mm.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let mm = "";
+         return xm && (mm += "#define IS_NDC_HALF_ZRANGE"), Qm && (mm && (mm += "\n"), mm += "#define USE_REVERSE_DEPTHBUFFER"), am && (mm && (mm += "\n"), mm += "#define USE_EXACT_SRGB_CONVERSIONS"), mm
```

#### 242. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4930-L4948` → after: `L3456-L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3456-L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3456-L3499) · [Before (L4930-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4930-L4948)

```diff
-     function gx() {
-       if (Dx) return Ax;
-       Dx = 1;
-       let mm = {
-         comma: Hm => mm.split(Hm, [","], !0),
-         space: Hm => mm.split(Hm, [" ", "\n", "\t"]),
-         split(mm, Hm, Um) {
-           let dm = [],
-             xm = "",
-             Am = !1,
-             Dm = 0,
-             Bm = !1,
-             Pm = "",
-             Lm = !1;
-           for (let Fm of mm) Lm ? Lm = !1 : "\\" === Fm ? Lm = !0 : Bm ? Fm === Pm && (Bm = !1) : '"' === Fm || "'" === Fm ? (Bm = !0, Pm = Fm) : "(" === Fm ? Dm += 1 : ")" === Fm ? Dm > 0 && (Dm -= 1) : 0 === Dm && Hm.includes(Fm) && (Am = !0), Am ? ("" !== xm && dm.push(xm.trim … [truncated]
-           return (Um || "" !== xm) && dm.push(xm.trim()), dm
- ... (3 more removed lines; see GitHub link above)
+     function Ym(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         am = arguments.length > 3 ? arguments[3] : void 0;
+       switch (mm) {
+         case 3: {
+           const mm = new Int8Array(xm);
+           return am && mm.set(new Int8Array(am)), mm
+         }
+         case 0: {
+           const mm = new Uint8Array(xm);
+           return am && mm.set(new Uint8Array(am)), mm
+         }
+         case 4: {
+           const mm = "number" !== typeof xm ? new Int16Array(xm) : new Int16Array(Qm ? xm / 2 : xm);
+           return am && mm.set(new Int16Array(am)), mm
+         }
+ ... (28 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4950-L4967` → after: `L3501-L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3501-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3501-L3572) · [Before (L4950-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4950-L4967)

```diff
- 
-     function yx() {
-       if (Px) return Bx;
-       Px = 1;
-       let mm = zx(),
-         Hm = gx();
-       class Um extends mm {
-         constructor(mm) {
-           super(mm), this.type = "rule", this.nodes || (this.nodes = [])
-         }
-         get selectors() {
-           return Hm.comma(this.selector)
-         }
-         set selectors(mm) {
-           let Hm = this.selector ? this.selector.match(/,\s*/) : null,
-             Um = Hm ? Hm[0] : "," + this.raw("between", "beforeOpen");
- ... (2 more removed lines; see GitHub link above)
+   },
+   43796: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Pm
+     });
+     var am = Qm(43736),
+       Xm = Qm(43753),
+       Om = Qm(43742),
+       nm = Qm(43756),
+       gm = Qm(43803),
+       Ym = Qm(43812);
+     class cm {
+       constructor() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, mm && this.reset()
+       }
+ ... (56 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4971-L5403` → after: `L3575-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3575-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3575-L3577) · [Before (L4971-L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L4971-L5403)

```diff
- 
-     function Ex() {
-       if (Fx) return Lx;
-       Fx = 1;
-       let mm = tx(),
-         Hm = function() {
-           if (mx) return Yd;
-           mx = 1;
-           const mm = "'".charCodeAt(0),
-             Hm = '"'.charCodeAt(0),
-             Um = "\\".charCodeAt(0),
-             dm = "/".charCodeAt(0),
-             xm = "\n".charCodeAt(0),
-             Am = " ".charCodeAt(0),
-             Dm = "\f".charCodeAt(0),
-             Bm = "\t".charCodeAt(0),
- ... (417 more removed lines; see GitHub link above)
+     class Km {
+       get isDirty() {
+         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
```

#### 245. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5405-L5422` → after: `L3579-L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3579-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3579-L3580) · [Before (L5405-L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5405-L5422)

```diff
-     }
- 
-     function Vx() {
-       if (bx) return hx;
-       bx = 1;
-       let mm = zx(),
-         Hm = Ex(),
-         Um = Cx();
- 
-       function dm(mm, dm) {
-         let xm = new Um(mm, dm),
-           Am = new Hm(xm);
-         try {
-           Am.parse()
-         } catch (Dm) {
-           throw Dm
- ... (2 more removed lines; see GitHub link above)
+       get func() {
+         return this._func
```

#### 246. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5424-L5467` → after: `L3582-L3583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3582-L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3582-L3583) · [Before (L5424-L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5424-L5467)

```diff
-       return hx = dm, dm.default = dm, mm.registerParse(dm), hx
-     }
- 
-     function Wx() {
-       if (kx) return ax;
-       kx = 1;
-       let {
-         isClean: mm,
-         my: Hm
-       } = qx(), Um = nx(), dm = vx(), xm = zx(), Am = Jx(), Dm = (ux(), ex()), Bm = Vx(), Pm = rx();
-       const Lm = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       set func(mm) {
+         this._func !== mm && (this._func = mm, this._isStencilFuncDirty = !0)
```

#### 247. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5469-L5473` → after: `L3585-L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3585-L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3585-L3586) · [Before (L5469-L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5469-L5473)

```diff
- 
-       function am(mm) {
-         let Hm = !1,
-           Um = Lm[mm.type];
-         return "decl" === mm.type ? Hm = mm.prop.toLowerCase() : "atrule" === mm.type && (Hm = mm.name.toLowerCase()), Hm && mm.append ? [Um, Um + "-" + Hm, 0, Um + "Exit", Um + "Exit-" + Hm] : Hm ? [Um, Um + "-" + Hm, Um + "Exit", Um + "Exit-" + Hm] : mm.append ? [Um, 0, Um + "E … [truncated]
+       get backFunc() {
+         return this._func
```

#### 248. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5475-L5485` → after: `L3588-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3588-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3588-L3589) · [Before (L5475-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5475-L5485)

```diff
- 
-       function km(mm) {
-         let Hm;
-         return Hm = "document" === mm.type ? ["Document", 0, "DocumentExit"] : "root" === mm.type ? ["Root", 0, "RootExit"] : am(mm), {
-           eventIndex: 0,
-           events: Hm,
-           iterator: 0,
-           node: mm,
-           visitorIndex: 0,
-           visitors: []
-         }
+       set backFunc(mm) {
+         this._backFunc !== mm && (this._backFunc = mm, this._isStencilFuncDirty = !0)
```

#### 249. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5487-L5489` → after: `L3591-L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3591-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3591-L3592) · [Before (L5487-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5487-L5489)

```diff
- 
-       function Rm(Hm) {
-         return Hm[mm] = !1, Hm.nodes && Hm.nodes.forEach((mm => Rm(mm))), Hm
+       get funcRef() {
+         return this._funcRef
```

#### 250. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5491-L5722` → after: `L3594-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3594-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3594-L3595) · [Before (L5491-L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5491-L5722)

```diff
-       let lm = {};
-       class Im {
-         constructor(mm, Um, dm) {
-           let Am;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Um || null === Um || "root" !== Um.type && "document" !== Um.type)
-             if (Um instanceof Im || Um instanceof Dm) Am = Rm(Um.root), Um.map && ("undefined" === typeof dm.map && (dm.map = {}), dm.map.inline || (dm.map.inline = !1), dm.map.prev = Um.map);
-             else {
-               let mm = Bm;
-               dm.syntax && (mm = dm.syntax.parse), dm.parser && (mm = dm.parser), mm.parse && (mm = mm.parse);
-               try {
-                 Am = mm(Um, dm)
-               } catch (Pm) {
-                 this.processed = !0, this.error = Pm
-               }
-               Am && !Am[Hm] && xm.rebuild(Am)
-             }
- ... (216 more removed lines; see GitHub link above)
+       set funcRef(mm) {
+         this._funcRef !== mm && (this._funcRef = mm, this._isStencilFuncDirty = !0)
```

#### 251. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5724-L5835` → after: `L3597-L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3597-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3597-L3598) · [Before (L5724-L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5724-L5835)

```diff
-       return Im.registerPostcss = mm => {
-         lm = mm
-       }, ax = Im, Im.default = Im, Pm.registerLazyResult(Im), Am.registerLazyResult(Im), ax
-     }
- 
-     function Ox() {
-       if (Nx) return Ix;
-       Nx = 1;
-       let mm = function() {
-           if (lx) return Rx;
-           lx = 1;
-           let mm = nx(),
-             Hm = vx(),
-             Um = (ux(), Vx());
-           const dm = ex();
-           class xm {
- ... (96 more removed lines; see GitHub link above)
+       get funcMask() {
+         return this._funcMask
```

#### 252. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5837-L5908` → after: `L3600-L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3600-L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3600-L3601) · [Before (L5837-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5837-L5908)

```diff
-       return Ix = xm, xm.default = xm, dm.registerProcessor(xm), Um.registerProcessor(xm), Ix
-     }
-     const fx = hd(function() {
-       if (Kx) return Mx;
-       Kx = 1;
-       let mm = pd(),
-         Hm = tx(),
-         Um = Wx(),
-         dm = zx(),
-         xm = Ox(),
-         Am = vx(),
-         Dm = function() {
-           if (px) return sx;
-           px = 1;
-           let mm = tx(),
-             Hm = Zx(),
- ... (56 more removed lines; see GitHub link above)
+       set funcMask(mm) {
+         this._funcMask !== mm && (this._funcMask = mm, this._isStencilFuncDirty = !0)
```

#### 253. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5910-L5950` → after: `L3603-L3604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3603-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3603-L3604) · [Before (L5910-L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5910-L5950)

```diff
-       return Nm.plugin = function(mm, Hm) {
-         let Um, dm = !1;
- 
-         function Am() {
-           console && console.warn && !dm && (dm = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
-             WDS_SOCKET_PATH: void 0,
-             WDS_SOCKET_PORT: void 0,
-             FAST_REFRESH: !0,
-             REACT_APP_DEV_URLS: "false"
-           }.LANG && {
-             NODE_ENV: "production",
-             PUBLIC_URL: "",
-             WDS_SOCKET_HOST: void 0,
- ... (25 more removed lines; see GitHub link above)
+       get opStencilFail() {
+         return this._opStencilFail
```

#### 254. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5952-L5961` → after: `L3606-L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3606-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3606-L3607) · [Before (L5952-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5952-L5961)

```diff
-       return Hm.join(" ")
-     }
-     const Yx = /-([a-z])/g,
-       ix = /^--[a-zA-Z0-9-]+$/,
-       mA = mm => ix.test(mm) ? mm : mm.replace(Yx, ((mm, Hm) => Hm ? Hm.toUpperCase() : "")),
-       HA = /\B([A-Z])/g,
-       UA = mm => mm.replace(HA, "-$1").toLowerCase();
-     class dA {
-       constructor() {
-         Bd(this, "parentElement", null), Bd(this, "parentNode", null), Bd(this, "ownerDocument"), Bd(this, "firstChild", null), Bd(this, "lastChild", null), Bd(this, "previousSibling", null), Bd(this, "nextSibling", null), Bd(this, "ELEMENT_NODE", 1), Bd(this, "TEXT_NODE", 3), Bd … [truncated]
+       set opStencilFail(mm) {
+         this._opStencilFail !== mm && (this._opStencilFail = mm, this._isStencilOpDirty = !0)
```

#### 255. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5963-L5967` → after: `L3609-L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3609-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3609-L3610) · [Before (L5963-L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5963-L5967)

```diff
-       get childNodes() {
-         const mm = [];
-         let Hm = this.firstChild;
-         for (; Hm;) mm.push(Hm), Hm = Hm.nextSibling;
-         return mm
+       get opDepthFail() {
+         return this._opDepthFail
```

#### 256. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5969-L5977` → after: `L3612-L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3612-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3612-L3613) · [Before (L5969-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5969-L5977)

```diff
-       contains(mm) {
-         if (!(mm instanceof dA)) return !1;
-         if (mm.ownerDocument !== this.ownerDocument) return !1;
-         if (mm === this) return !0;
-         for (; mm.parentNode;) {
-           if (mm.parentNode === this) return !0;
-           mm = mm.parentNode
-         }
-         return !1
+       set opDepthFail(mm) {
+         this._opDepthFail !== mm && (this._opDepthFail = mm, this._isStencilOpDirty = !0)
```

#### 257. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5979-L5980` → after: `L3615-L3616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3615-L3616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3615-L3616) · [Before (L5979-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5979-L5980)

```diff
-       appendChild(mm) {
-         throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
+       get opStencilDepthPass() {
+         return this._opStencilDepthPass
```

#### 258. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5982-L5983` → after: `L3618-L3619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3618-L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3618-L3619) · [Before (L5982-L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5982-L5983)

```diff
-       insertBefore(mm, Hm) {
-         throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
+       set opStencilDepthPass(mm) {
+         this._opStencilDepthPass !== mm && (this._opStencilDepthPass = mm, this._isStencilOpDirty = !0)
```

#### 259. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5985-L5986` → after: `L3621-L3622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3621-L3622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3621-L3622) · [Before (L5985-L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5985-L5986)

```diff
-       removeChild(mm) {
-         throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
+       get backOpStencilFail() {
+         return this._backOpStencilFail
```

#### 260. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5988-L5989` → after: `L3624-L3625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3624-L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3624-L3625) · [Before (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5988-L5989)

```diff
-       toString() {
-         return "RRNode"
+       set backOpStencilFail(mm) {
+         this._backOpStencilFail !== mm && (this._backOpStencilFail = mm, this._isStencilOpDirty = !0)
```

#### 261. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5991-L5995` → after: `L3627-L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3627-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3627-L3628) · [Before (L5991-L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5991-L5995)

```diff
-     }
-     class xA extends dA {
-       constructor() {
-         for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-         super(Hm), Bd(this, "nodeType", 9), Bd(this, "nodeName", "#document"), Bd(this, "compatMode", "CSS1Compat"), Bd(this, "RRNodeType", Gx.Document), Bd(this, "textContent", null), this.ownerDocument = this
+       get backOpDepthFail() {
+         return this._backOpDepthFail
```

#### 262. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5997-L5998` → after: `L3630-L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3630-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3630-L3631) · [Before (L5997-L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L5997-L5998)

```diff
-       get documentElement() {
-         return this.childNodes.find((mm => mm.RRNodeType === Gx.Element && "HTML" === mm.tagName)) || null
+       set backOpDepthFail(mm) {
+         this._backOpDepthFail !== mm && (this._backOpDepthFail = mm, this._isStencilOpDirty = !0)
```

#### 263. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6000-L6002` → after: `L3633-L3634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3633-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3633-L3634) · [Before (L6000-L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6000-L6002)

```diff
-       get body() {
-         var mm;
-         return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === Gx.Element && "BODY" === mm.tagName))) || null
+       get backOpStencilDepthPass() {
+         return this._backOpStencilDepthPass
```

#### 264. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6004-L6006` → after: `L3636-L3637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3636-L3637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3636-L3637) · [Before (L6004-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6004-L6006)

```diff
-       get head() {
-         var mm;
-         return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === Gx.Element && "HEAD" === mm.tagName))) || null
+       set backOpStencilDepthPass(mm) {
+         this._backOpStencilDepthPass !== mm && (this._backOpStencilDepthPass = mm, this._isStencilOpDirty = !0)
```

#### 265. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6008-L6009` → after: `L3639-L3640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3639-L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3639-L3640) · [Before (L6008-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6008-L6009)

```diff
-       get implementation() {
-         return this
+       get mask() {
+         return this._mask
```

#### 266. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6011-L6012` → after: `L3642-L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3642-L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3642-L3643) · [Before (L6011-L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6011-L6012)

```diff
-       get firstElementChild() {
-         return this.documentElement
+       set mask(mm) {
+         this._mask !== mm && (this._mask = mm, this._isStencilMaskDirty = !0)
```

#### 267. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6014-L6018` → after: `L3645-L3646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3645-L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3645-L3646) · [Before (L6014-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6014-L6018)

```diff
-       appendChild(mm) {
-         const Hm = mm.RRNodeType;
-         if ((Hm === Gx.Element || Hm === Gx.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === Hm))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Hm===Gx.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const Um = aA(this, mm);
-         return Um.parentElement = null, Um
+       get enabled() {
+         return this._enabled
```

#### 268. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6020-L6024` → after: `L3648-L3649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3648-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3648-L3649) · [Before (L6020-L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6020-L6024)

```diff
-       insertBefore(mm, Hm) {
-         const Um = mm.RRNodeType;
-         if ((Um === Gx.Element || Um === Gx.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === Um))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Um===Gx.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const dm = kA(this, mm, Hm);
-         return dm.parentElement = null, dm
+       set enabled(mm) {
+         this._enabled !== mm && (this._enabled = mm, this._isStencilTestDirty = !0)
```

#### 269. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6026-L6027` → after: `L3651-L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3651-L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3651-L3653) · [Before (L6026-L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6026-L6027)

```diff
-       removeChild(mm) {
-         return RA(this, mm)
+       constructor() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, mm && this.reset()
```

#### 270. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6029-L6030` → after: `L3655-L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3655-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3655-L3656) · [Before (L6029-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6029-L6030)

```diff
-       open() {
-         this.firstChild = null, this.lastChild = null
+       reset() {
+         this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
```

#### 271. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6032-L6038` → after: `L3658-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3658-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3658-L3661) · [Before (L6032-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6032-L6038)

```diff
-       close() {}
-       write(mm) {
-         let Hm;
-         if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === mm ? Hm = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === mm && (Hm = "-//W3C//DTD HTML 4.0 Transitional//EN"), Hm) {
-           const mm = this.createDocumentType("html", Hm, "");
-           this.open(), this.appendChild(mm)
-         }
+       apply(mm) {
+         if (!mm) return;
+         const xm = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
+         this.enabled = xm ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = xm ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = xm ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = xm ? this.stencilMaterial. … [truncated]
```

#### 272. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6040-L6041` → after: `L3663-L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3663-L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3663-L3666) · [Before (L6040-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6040-L6041)

```diff
-       createDocument(mm, Hm, Um) {
-         return new xA
+     }
+     class ym {
+       constructor() {
+         this.reset()
```

#### 273. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6043-L6045` → after: `L3668-L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3668-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3668-L3669) · [Before (L6043-L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6043-L6045)

```diff
-       createDocumentType(mm, Hm, Um) {
-         const dm = new AA(mm, Hm, Um);
-         return dm.ownerDocument = this, dm
+       reset() {
+         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = ym.ALWAYS, this.opStencilFail = ym.KEEP, this.opDepthFail = ym.KEEP, this.opStencilDepthPass = ym.REPLACE, this.backFunc = ym.ALWAYS, this.backOpStencilFail = ym.KEEP, this.backOpDepthF … [truncated]
```

#### 274. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6047-L6049` → after: `L3671-L3672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3671-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3671-L3672) · [Before (L6047-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6047-L6049)

```diff
-       createElement(mm) {
-         const Hm = new DA(mm);
-         return Hm.ownerDocument = this, Hm
+       get stencilFunc() {
+         return this.func
```

#### 275. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6051-L6052` → after: `L3674-L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3674-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3674-L3675) · [Before (L6051-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6051-L6052)

```diff
-       createElementNS(mm, Hm) {
-         return this.createElement(Hm)
+       set stencilFunc(mm) {
+         this.func = mm
```

#### 276. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6054-L6056` → after: `L3677-L3678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3677-L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3677-L3678) · [Before (L6054-L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6054-L6056)

```diff
-       createTextNode(mm) {
-         const Hm = new LA(mm);
-         return Hm.ownerDocument = this, Hm
+       get stencilBackFunc() {
+         return this.backFunc
```

#### 277. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6058-L6060` → after: `L3680-L3681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3680-L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3680-L3681) · [Before (L6058-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6058-L6060)

```diff
-       createComment(mm) {
-         const Hm = new FA(mm);
-         return Hm.ownerDocument = this, Hm
+       set stencilBackFunc(mm) {
+         this.backFunc = mm
```

#### 278. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6062-L6064` → after: `L3683-L3684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3683-L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3683-L3684) · [Before (L6062-L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6062-L6064)

```diff
-       createCDATASection(mm) {
-         const Hm = new hA(mm);
-         return Hm.ownerDocument = this, Hm
+       get stencilFuncRef() {
+         return this.funcRef
```

#### 279. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6066-L6067` → after: `L3686-L3687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3686-L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3686-L3687) · [Before (L6066-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6066-L6067)

```diff
-       toString() {
-         return "RRDocument"
+       set stencilFuncRef(mm) {
+         this.funcRef = mm
```

#### 280. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6069-L6072` → after: `L3689-L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3689-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3689-L3690) · [Before (L6069-L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6069-L6072)

```diff
-     }
-     class AA extends dA {
-       constructor(mm, Hm, Um) {
-         super(), Bd(this, "nodeType", 10), Bd(this, "RRNodeType", Gx.DocumentType), Bd(this, "name"), Bd(this, "publicId"), Bd(this, "systemId"), Bd(this, "textContent", null), this.name = mm, this.publicId = Hm, this.systemId = Um, this.nodeName = mm
+       get stencilFuncMask() {
+         return this.funcMask
```

#### 281. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6074-L6075` → after: `L3692-L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3692-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3692-L3693) · [Before (L6074-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6074-L6075)

```diff
-       toString() {
-         return "RRDocumentType"
+       set stencilFuncMask(mm) {
+         this.funcMask = mm
```

#### 282. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6077-L6080` → after: `L3695-L3696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3695-L3696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3695-L3696) · [Before (L6077-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6077-L6080)

```diff
-     }
-     class DA extends dA {
-       constructor(mm) {
-         super(), Bd(this, "nodeType", 1), Bd(this, "RRNodeType", Gx.Element), Bd(this, "tagName"), Bd(this, "attributes", {}), Bd(this, "shadowRoot", null), Bd(this, "scrollLeft"), Bd(this, "scrollTop"), this.tagName = mm.toUpperCase(), this.nodeName = mm.toUpperCase()
+       get stencilOpStencilFail() {
+         return this.opStencilFail
```

#### 283. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6082-L6084` → after: `L3698-L3699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3698-L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3698-L3699) · [Before (L6082-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6082-L6084)

```diff
-       get textContent() {
-         let mm = "";
-         return this.childNodes.forEach((Hm => mm += Hm.textContent)), mm
+       set stencilOpStencilFail(mm) {
+         this.opStencilFail = mm
```

#### 284. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6086-L6087` → after: `L3701-L3702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3701-L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3701-L3702) · [Before (L6086-L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6086-L6087)

```diff
-       set textContent(mm) {
-         this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(mm))
+       get stencilOpDepthFail() {
+         return this.opDepthFail
```

#### 285. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6089-L6092` → after: `L3704-L3705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3704-L3705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3704-L3705) · [Before (L6089-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6089-L6092)

```diff
-       get classList() {
-         return new bA(this.attributes.class, (mm => {
-           this.attributes.class = mm
-         }))
+       set stencilOpDepthFail(mm) {
+         this.opDepthFail = mm
```

#### 286. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6094-L6095` → after: `L3707-L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3707-L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3707-L3708) · [Before (L6094-L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6094-L6095)

```diff
-       get id() {
-         return this.attributes.id || ""
+       get stencilOpStencilDepthPass() {
+         return this.opStencilDepthPass
```

#### 287. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6097-L6098` → after: `L3710-L3711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3710-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3710-L3711) · [Before (L6097-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6097-L6098)

```diff
-       get className() {
-         return this.attributes.class || ""
+       set stencilOpStencilDepthPass(mm) {
+         this.opStencilDepthPass = mm
```

#### 288. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6100-L6121` → after: `L3713-L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3713-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3713-L3714) · [Before (L6100-L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6100-L6121)

```diff
-       get style() {
-         const mm = this.attributes.style ? function(mm) {
-             const Hm = {},
-               Um = /:(.+)/;
-             return mm.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(mm) {
-               if (mm) {
-                 const dm = mm.split(Um);
-                 dm.length > 1 && (Hm[mA(dm[0].trim())] = dm[1].trim())
-               }
-             })), Hm
-           }(this.attributes.style) : {},
-           Hm = /\B([A-Z])/g;
-         return mm.setProperty = (Um, dm, xm) => {
-           if (Hm.test(Um)) return;
-           const Am = mA(Um);
-           dm ? mm[Am] = dm : delete mm[Am], "important" === xm && (mm[Am] += " !important"), this.attributes.style = wx(mm)
- ... (6 more removed lines; see GitHub link above)
+       get stencilBackOpStencilFail() {
+         return this.backOpStencilFail
```

#### 289. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6123-L6124` → after: `L3716-L3717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3716-L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3716-L3717) · [Before (L6123-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6123-L6124)

```diff
-       getAttribute(mm) {
-         return void 0 === this.attributes[mm] ? null : this.attributes[mm]
+       set stencilBackOpStencilFail(mm) {
+         this.backOpStencilFail = mm
```

#### 290. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6126-L6127` → after: `L3719-L3720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3719-L3720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3719-L3720) · [Before (L6126-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6126-L6127)

```diff
-       setAttribute(mm, Hm) {
-         this.attributes[mm] = Hm
+       get stencilBackOpDepthFail() {
+         return this.backOpDepthFail
```

#### 291. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6129-L6130` → after: `L3722-L3723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3722-L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3722-L3723) · [Before (L6129-L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6129-L6130)

```diff
-       setAttributeNS(mm, Hm, Um) {
-         this.setAttribute(Hm, Um)
+       set stencilBackOpDepthFail(mm) {
+         this.backOpDepthFail = mm
```

#### 292. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6132-L6133` → after: `L3725-L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3725-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3725-L3726) · [Before (L6132-L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6132-L6133)

```diff
-       removeAttribute(mm) {
-         delete this.attributes[mm]
+       get stencilBackOpStencilDepthPass() {
+         return this.backOpStencilDepthPass
```

#### 293. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6135-L6136` → after: `L3728-L3729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3728-L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3728-L3729) · [Before (L6135-L6136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6135-L6136)

```diff
-       appendChild(mm) {
-         return aA(this, mm)
+       set stencilBackOpStencilDepthPass(mm) {
+         this.backOpStencilDepthPass = mm
```

#### 294. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6138-L6139` → after: `L3731-L3732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3731-L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3731-L3732) · [Before (L6138-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6138-L6139)

```diff
-       insertBefore(mm, Hm) {
-         return kA(this, mm, Hm)
+       get stencilMask() {
+         return this.mask
```

#### 295. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6141-L6142` → after: `L3734-L3735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3734-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3734-L3735) · [Before (L6141-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6141-L6142)

```diff
-       removeChild(mm) {
-         return RA(this, mm)
+       set stencilMask(mm) {
+         this.mask = mm
```

#### 296. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6144-L6146` → after: `L3737-L3738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3737-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3737-L3738) · [Before (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6144-L6146)

```diff
-       attachShadow(mm) {
-         const Hm = this.ownerDocument.createElement("SHADOWROOT");
-         return this.shadowRoot = Hm, Hm
+       get stencilTest() {
+         return this.enabled
```

#### 297. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6148-L6149` → after: `L3740-L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3740-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3740-L3741) · [Before (L6148-L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6148-L6149)

```diff
-       dispatchEvent(mm) {
-         return !0
+       set stencilTest(mm) {
+         this.enabled = mm
```

#### 298. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6151-L6154` → after: `L3743-L3756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3743-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3743-L3756) · [Before (L6151-L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6151-L6154)

```diff
-       toString() {
-         let mm = "";
-         for (const Hm in this.attributes) mm += `${Hm}="${this.attributes[Hm]}" `;
-         return `${this.tagName} ${mm}`
+     }
+     ym.ALWAYS = 519, ym.KEEP = 7680, ym.REPLACE = 7681;
+     var em = Qm(43820),
+       Fm = Qm(43785),
+       bm = Qm(43734),
+       Vm = Qm(43769),
+       Dm = Qm(43782);
+ 
+     function um(mm, xm) {
+       if (xm) {
+         const {
+           requestAnimationFrame: Qm
+         } = xm;
+         if ("function" === typeof Qm) return Qm(mm)
```

#### 299. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6157-L6159` → after: `L3766-L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3766-L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3766-L3768) · [Before (L6157-L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6157-L6159)

```diff
-     class BA extends DA {
-       constructor() {
-         super(...arguments), Bd(this, "currentTime"), Bd(this, "volume"), Bd(this, "paused"), Bd(this, "muted"), Bd(this, "playbackRate"), Bd(this, "loop")
+     class Pm {
+       get frameId() {
+         return this._frameId
```

#### 300. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6161-L6162` → after: `L3770-L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3770-L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3770-L3771) · [Before (L6161-L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6161-L6162)

```diff
-       attachShadow(mm) {
-         throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
+       get isWebGPU() {
+         return this._isWebGPU
```

#### 301. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6164-L6165` → after: `L3773-L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3773-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3773-L3774) · [Before (L6164-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6164-L6165)

```diff
-       play() {
-         this.paused = !1
+       _getShaderProcessor(mm) {
+         return this._shaderProcessor
```

#### 302. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6167-L6168` → after: `L3776-L3777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3776-L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3776-L3777) · [Before (L6167-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6167-L6168)

```diff
-       pause() {
-         this.paused = !0
+       _resetAlphaMode() {
+         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
```

#### 303. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6170-L6173` → after: `L3779-L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3779-L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3779-L3780) · [Before (L6170-L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6170-L6173)

```diff
-     }
-     class PA extends DA {
-       constructor() {
-         super(...arguments), Bd(this, "tagName", "DIALOG"), Bd(this, "nodeName", "DIALOG")
+       get shaderPlatformName() {
+         return this._shaderPlatformName
```

#### 304. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6175-L6176` → after: `L3782-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3782-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3782-L3783) · [Before (L6175-L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6175-L6176)

```diff
-       get isModal() {
-         return "modal" === this.getAttribute("rr_open_mode")
+       _clearEmptyResources() {
+         this._emptyTexture = null, this._emptyCubeTexture = null, this._emptyTexture3D = null, this._emptyTexture2DArray = null
```

#### 305. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6178-L6179` → after: `L3785-L3786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3785-L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3785-L3786) · [Before (L6178-L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6178-L6179)

```diff
-       get open() {
-         return null !== this.getAttribute("open")
+       get useReverseDepthBuffer() {
+         return this._useReverseDepthBuffer
```

#### 306. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6181-L6182` → after: `L3788-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3788-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3788-L3789) · [Before (L6181-L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6181-L6182)

```diff
-       close() {
-         this.removeAttribute("open"), this.removeAttribute("rr_open_mode")
+       set useReverseDepthBuffer(mm) {
+         mm !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = mm, this._depthCullingState.depthFunc = mm ? 518 : 515)
```

#### 307. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6184-L6185` → after: `L3791-L3792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3791-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3791-L3792) · [Before (L6184-L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6184-L6185)

```diff
-       show() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "non-modal")
+       setColorWrite(mm) {
+         mm !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = mm)
```

#### 308. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6187-L6188` → after: `L3794-L3795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3794-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3794-L3795) · [Before (L6187-L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6187-L6188)

```diff
-       showModal() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "modal")
+       getColorWrite() {
+         return this._colorWrite
```

#### 309. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6190-L6193` → after: `L3797-L3798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3797-L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3797-L3798) · [Before (L6190-L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6190-L6193)

```diff
-     }
-     class LA extends dA {
-       constructor(mm) {
-         super(), Bd(this, "nodeType", 3), Bd(this, "nodeName", "#text"), Bd(this, "RRNodeType", Gx.Text), Bd(this, "data"), this.data = mm
+       get depthCullingState() {
+         return this._depthCullingState
```

#### 310. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6195-L6196` → after: `L3800-L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3800-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3800-L3801) · [Before (L6195-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6195-L6196)

```diff
-       get textContent() {
-         return this.data
+       get alphaState() {
+         return this._alphaState
```

#### 311. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6198-L6199` → after: `L3803-L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3803-L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3803-L3804) · [Before (L6198-L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6198-L6199)

```diff
-       set textContent(mm) {
-         this.data = mm
+       get stencilState() {
+         return this._stencilState
```

#### 312. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6201-L6202` → after: `L3806-L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3806-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3806-L3807) · [Before (L6201-L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6201-L6202)

```diff
-       toString() {
-         return `RRText text=${JSON.stringify(this.data)}`
+       get stencilStateComposer() {
+         return this._stencilStateComposer
```

#### 313. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6204-L6207` → after: `L3809-L3814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3809-L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3809-L3814) · [Before (L6204-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6204-L6207)

```diff
-     }
-     class FA extends dA {
-       constructor(mm) {
-         super(), Bd(this, "nodeType", 8), Bd(this, "nodeName", "#comment"), Bd(this, "RRNodeType", Gx.Comment), Bd(this, "data"), this.data = mm
+       _getGlobalDefines(mm) {
+         if (mm) return this.isNDCHalfZRange ? mm.IS_NDC_HALF_ZRANGE = "" : delete mm.IS_NDC_HALF_ZRANGE, this.useReverseDepthBuffer ? mm.USE_REVERSE_DEPTHBUFFER = "" : delete mm.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? mm.USE_EXACT_SRGB_CONVERSIONS = "" : dele … [truncated]
+         {
+           let mm = "";
+           return this.isNDCHalfZRange && (mm += "#define IS_NDC_HALF_ZRANGE"), this.useReverseDepthBuffer && (mm && (mm += "\n"), mm += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (mm && (mm += "\n"), mm += "#define USE_EXACT_SRGB_CONVERSIONS"), mm
+         }
```

#### 314. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6209-L6210` → after: `L3816-L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3816-L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3816-L3818) · [Before (L6209-L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6209-L6210)

```diff
-       get textContent() {
-         return this.data
+       _rebuildInternalTextures() {
+         const mm = this._internalTexturesCache.slice();
+         for (const xm of mm) xm._rebuild()
```

#### 315. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6212-L6213` → after: `L3820-L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3820-L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3820-L3822) · [Before (L6212-L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6212-L6213)

```diff
-       set textContent(mm) {
-         this.data = mm
+       _rebuildRenderTargetWrappers() {
+         const mm = this._renderTargetWrapperCache.slice();
+         for (const xm of mm) xm.textures?.some((mm => 15 === mm.source)) || xm._rebuild()
```

#### 316. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6215-L6216` → after: `L3824-L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3824-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3824-L3829) · [Before (L6215-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6215-L6216)

```diff
-       toString() {
-         return `RRComment text=${JSON.stringify(this.data)}`
+       _rebuildEffects() {
+         for (const mm in this._compiledEffects) {
+           const xm = this._compiledEffects[mm];
+           xm._pipelineContext = null, xm._prepareEffect()
+         }
+         Xm.b.ResetCache()
```

#### 317. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6218-L6221` → after: `L3831-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3831-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3831-L3832) · [Before (L6218-L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6218-L6221)

```diff
-     }
-     class hA extends dA {
-       constructor(mm) {
-         super(), Bd(this, "nodeName", "#cdata-section"), Bd(this, "nodeType", 4), Bd(this, "RRNodeType", Gx.CDATA), Bd(this, "data"), this.data = mm
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
```

#### 318. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6223-L6224` → after: `L3834-L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3834-L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3834-L3835) · [Before (L6223-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6223-L6224)

```diff
-       get textContent() {
-         return this.data
+       _flagContextRestored() {
+         nm.c.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
```

#### 319. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6226-L6227` → after: `L3837-L3845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3837-L3845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3837-L3845) · [Before (L6226-L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6226-L6227)

```diff
-       set textContent(mm) {
-         this.data = mm
+       _restoreEngineAfterContextLost(mm) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const xm = this._depthCullingState.depthTest,
+             Qm = this._depthCullingState.depthFunc,
+             am = this._depthCullingState.depthMask,
+             Xm = this._stencilState.stencilTest;
+           mm(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = xm, this._depthCullingState.depthFunc = Qm, this._depthCullingState.depthMask = am, this._stencilState.stencilTest = Xm, this._flagContextRestored()
+         }), 0)
```

#### 320. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6229-L6230` → after: `L3847-L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3847-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3847-L3848) · [Before (L6229-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6229-L6230)

```diff
-       toString() {
-         return `RRCDATASection data=${JSON.stringify(this.data)}`
+       get Pxm() {
+         return this._isDisposed
```

#### 321. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6232-L6248` → after: `L3850-L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3850-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3850-L3874) · [Before (L6232-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6232-L6248)

```diff
-     }
-     class bA {
-       constructor(mm, Hm) {
-         var Um = this;
-         if (Bd(this, "onChange"), Bd(this, "classes", []), Bd(this, "add", (function() {
-             for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
-             for (const xm of Hm) {
-               const mm = String(xm);
-               Um.classes.indexOf(mm) >= 0 || Um.classes.push(mm)
-             }
-             Um.onChange && Um.onChange(Um.classes.join(" "))
-           })), Bd(this, "remove", (function() {
-             for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
-             Um.classes = Um.classes.filter((mm => -1 === Hm.indexOf(mm))), Um.onChange && Um.onChange(Um.classes.join(" "))
-           })), mm) {
-           const Hm = mm.trim().split(/\s+/);
- ... (1 more removed lines; see GitHub link above)
+       get snapshotRendering() {
+         return !1
+       }
+       set snapshotRendering(mm) {}
+       get snapshotRenderingMode() {
+         return 0
+       }
+       set snapshotRenderingMode(mm) {}
+       getClassName() {
+         return "AbstractEngine"
+       }
+       get emptyTexture() {
+         return this._emptyTexture || (this._emptyTexture = this.createRawTexture(new Uint8Array(4), 1, 1, 5, !1, !1, 1)), this._emptyTexture
+       }
+       get emptyTexture3D() {
+         return this._emptyTexture3D || (this._emptyTexture3D = this.createRawTexture3D(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture3D
+ ... (9 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6250` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3876) · [Before (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6250)

```diff
-         this.onChange = Hm
+         return this._emptyCubeTexture
```

#### 323. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6252-L6375` → after: `L3878-L3896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3878-L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3878-L3896) · [Before (L6252-L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6252-L6375)

```diff
-     }
- 
-     function aA(mm, Hm) {
-       return Hm.parentNode && Hm.parentNode.removeChild(Hm), mm.lastChild ? (mm.lastChild.nextSibling = Hm, Hm.previousSibling = mm.lastChild) : (mm.firstChild = Hm, Hm.previousSibling = null), mm.lastChild = Hm, Hm.nextSibling = null, Hm.parentNode = mm, Hm.parentElement = mm, H … [truncated]
-     }
- 
-     function kA(mm, Hm, Um) {
-       if (!Um) return aA(mm, Hm);
-       if (Um.parentNode !== mm) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
-       return Hm === Um || (Hm.parentNode && Hm.parentNode.removeChild(Hm), Hm.previousSibling = Um.previousSibling, Um.previousSibling = Hm, Hm.nextSibling = Um, Hm.previousSibling ? Hm.previousSibling.nextSibling = Hm : mm.firstChild = Hm, Hm.parentElement = mm, Hm.parentNode =  … [truncated]
-     }
- 
-     function RA(mm, Hm) {
-       if (Hm.parentNode !== mm) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
-       return Hm.previousSibling ? Hm.previousSibling.nextSibling = Hm.nextSibling : mm.firstChild = Hm.nextSibling, Hm.nextSibling ? Hm.nextSibling.previousSibling = Hm.previousSibling : mm.lastChild = Hm.previousSibling, Hm.previousSibling = null, Hm.nextSibling = null, Hm.paren … [truncated]
-     }
- ... (108 more removed lines; see GitHub link above)
+       set framebufferDimensionsObject(mm) {
+         this._framebufferDimensionsObject = mm
+       }
+       get activeRenderLoops() {
+         return this._activeRenderLoops
+       }
+       stopRenderLoop(mm) {
+         if (!mm) return this._activeRenderLoops.length = 0, void this._cancelFrame();
+         const xm = this._activeRenderLoops.indexOf(mm);
+         xm >= 0 && (this._activeRenderLoops.splice(xm, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       }
+       _cancelFrame() {
+         if (this.customAnimationFrameRequester) {
+           if (0 !== this._frameHandler) {
+             this._frameHandler = 0;
+             const {
+ ... (3 more added lines; see GitHub link above)
```

#### 324. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6377-L6470` → after: `L3898-L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3898-L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3898-L3906) · [Before (L6377-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6377-L6470)

```diff
-           return mm
-         }(mm, Hm, Um, dm), MA(mm, Hm, Um, dm),
-         function(mm, Hm, Um) {
-           var dm;
-           switch (Hm.RRNodeType) {
-             case Gx.Document: {
-               const mm = Hm.scrollData;
-               mm && Um.applyScroll(mm, !0);
-               break
-             }
-             case Gx.Element: {
-               const dm = mm,
-                 Am = Hm;
-               switch (Am.scrollData && Um.applyScroll(Am.scrollData, !0), Am.inputData && Um.applyInput(Am.inputData), Am.tagName) {
-                 case "AUDIO":
-                 case "VIDEO": {
- ... (78 more removed lines; see GitHub link above)
+         } else if (0 !== this._frameHandler) {
+           const mm = this._frameHandler;
+           if (this._frameHandler = 0, (0, Vm.m)()) {
+             const {
+               cancelAnimationFrame: xm
+             } = this.getHostWindow() || window;
+             if ("function" === typeof xm) return xm(mm)
+           } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(mm);
+           return clearTimeout(mm)
```

#### 325. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6472-L6479` → after: `L3908-L3929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3908-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3908-L3929) · [Before (L6472-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6472-L6479)

```diff
-         am = xm[--Lm], km = Am[++Fm]
-       } else {
-         if (!Dm) {
-           Dm = {};
-           for (let mm = Pm; mm <= Lm; mm++) {
-             const Hm = xm[mm];
-             Hm && Um.mirror.hasNode(Hm) && (Dm[Um.mirror.getId(Hm)] = mm)
-           }
+       }
+       beginFrame() {
+         this.onBeginFrameObservable.notifyObservers(this)
+       }
+       endFrame() {
+         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
+       }
+       get maxFPS() {
+         return this._maxFPS
+       }
+       set maxFPS(mm) {
+         this._maxFPS = mm, void 0 !== mm && (this._minFrameTime = mm <= 0 ? Number.MAX_VALUE : 1e3 / mm)
+       }
+       _isOverFrameTime(mm) {
+         if (!mm || void 0 === this._maxFPS) return !1;
+         const xm = mm - this._lastFrameTime;
+ ... (6 more added lines; see GitHub link above)
```

#### 326. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6481-L6497` → after: `L3931-L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3931-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3931-L3937) · [Before (L6481-L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6481-L6497)

```diff
-         Bm = Dm[dm.getId(km)];
-         const Hm = xm[Bm];
-         if (void 0 !== Bm && Hm && qA(Hm, km, Um.mirror, dm)) {
-           try {
-             mm.insertBefore(Hm, bm)
-           } catch (Nm) {
-             console.warn(Nm)
-           }
-           xm[Bm] = void 0
-         } else {
-           const Hm = KA(km, Um.mirror, dm);
-           "#document" === mm.nodeName && bm && (Hm.nodeType === Hm.DOCUMENT_TYPE_NODE && bm.nodeType === bm.DOCUMENT_TYPE_NODE || Hm.nodeType === Hm.ELEMENT_NODE && bm.nodeType === bm.ELEMENT_NODE) && (mm.removeChild(bm), Um.mirror.removeNodeFromMap(bm), bm = xm[++Pm]);
-           try {
-             mm.insertBefore(Hm, bm || null)
-           } catch (Nm) {
-             console.warn(Nm)
- ... (1 more removed lines; see GitHub link above)
+       }
+       _renderLoop(mm) {
+         this._processFrame(mm), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       }
+       _renderFrame() {
+         for (let mm = 0; mm < this._activeRenderLoops.length; mm++) {
+           (0, this._activeRenderLoops[mm])()
```

#### 327. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6501-L6502` → after: `L3940-L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3940-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3940-L4032) · [Before (L6501-L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6501-L6502)

```diff
-       if (Pm > Lm) {
-         const Hm = Am[hm + 1];
+       _renderViews() {
+         return !1
+       }
+       _queueNewFrame(mm, xm) {
+         return um(mm, xm)
+       }
+       _queueNewFrameForRenderLoop() {
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Gxm = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
+       }
+       runRenderLoop(mm) {
+         -1 === this._activeRenderLoops.indexOf(mm) && (this._activeRenderLoops.push(mm), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+       }
+       getDepthBuffer() {
+         return this._depthCullingState.depthTest
+       }
+       setDepthBuffer(mm) {
+ ... (77 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6504-L6541` → after: `L4034-L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4034-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4034-L4076) · [Before (L6504-L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6504-L6541)

```diff
-         for (Hm && (xm = Um.mirror.getNode(dm.getId(Hm))); Fm <= hm; ++Fm) {
-           const Hm = KA(Am[Fm], Um.mirror, dm);
-           try {
-             mm.insertBefore(Hm, xm)
-           } catch (Nm) {
-             console.warn(Nm)
-           }
-         }
-       } else if (Fm > hm)
-         for (; Pm <= Lm; Pm++) {
-           const Hm = xm[Pm];
-           if (Hm && Hm.parentNode === mm) try {
-             mm.removeChild(Hm), Um.mirror.removeNodeFromMap(Hm)
-           } catch (Nm) {
-             console.warn(Nm)
-           }
- ... (22 more removed lines; see GitHub link above)
+         gm && !em && (dm = km.onLoadedObservable.add(gm)), em || this._internalTexturesCache.push(km);
+         const sm = (Qm, em) => {
+           am && am.removePendingData(km), mm === om ? (dm && km.onLoadedObservable.remove(dm), Om.b.UseFallbackTexture && mm !== Om.b.FallbackTexture && this._createTextureBase(Om.b.FallbackTexture, xm, km.invertY, am, Xm, null, Ym, cm, Km, ym, km), Qm = (Qm || "Unknown error") + … [truncated]
+             message: Qm,
+             exception: em
+           }), Ym && Ym(Qm, em)) : (nm.c.Warn(`Failed to load ${mm}, falling back to ${om}`), this._createTextureBase(om, xm, km.invertY, am, Xm, gm, Ym, cm, Km, ym, km, Fm, Vm, Dm, um, tm))
+         };
+         if (rm) {
+           const xm = async mm => {
+             (await rm).loadData(mm, km, ((mm, xm, Qm, Om, nm, gm) => {
+               gm ? sm("TextureLoader failed to load data") : cm(km, Tm, am, {
+                 width: mm,
+                 height: xm
+               }, km.invertY, !Qm, Om, (() => (nm(), !1)), Xm)
+             }), um)
+           };
+ ... (27 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6543-L6550` → after: `L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4078) · [Before (L6543-L6550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6543-L6550)

```diff
-         case Gx.Text:
-           Am = document.createTextNode(mm.data);
-           break;
-         case Gx.Comment:
-           Am = document.createComment(mm.data);
-           break;
-         case Gx.CDATA:
-           Am = document.createCDATASection(mm.data)
+         return km
```

#### 330. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6552-L6572` → after: `L4080-L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4080-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4080-L4081) · [Before (L6552-L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6552-L6572)

```diff
-       xm && Hm.add(Am, {
-         ...xm
-       });
-       try {
-         null == sA || sA.add(Am)
-       } catch (Dm) {}
-       return Am
-     }
- 
-     function QA(mm, Hm) {
-       return mm.nodeType === Hm.nodeType && (mm.nodeType !== mm.ELEMENT_NODE || mm.tagName.toUpperCase() === Hm.tagName)
-     }
- 
-     function qA(mm, Hm, Um, dm) {
-       const xm = Um.getId(mm),
-         Am = dm.getId(Hm);
- ... (5 more removed lines; see GitHub link above)
+       _rebuildBuffers() {
+         for (const mm of this._uniformBuffers) mm._rebuildAfterContextLost()
```

#### 331. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6574-L6575` → after: `L4083-L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4083-L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4083-L4084) · [Before (L6574-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6574-L6575)

```diff
-       get unserializedId() {
-         return this._unserializedId--
+       get _shouldUseHighPrecisionShader() {
+         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
```

#### 332. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6577-L6578` → after: `L4086-L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4086-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4086-L4087) · [Before (L6577-L6578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6577-L6578)

```diff
-       createDocument(mm, Hm, Um) {
-         return new cA
+       getHostDocument() {
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Vm.h)() ? document : null
```

#### 333. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6580-L6582` → after: `L4089-L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4089-L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4089-L4090) · [Before (L6580-L6582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6580-L6582)

```diff
-       createDocumentType(mm, Hm, Um) {
-         const dm = new vA(mm, Hm, Um);
-         return dm.ownerDocument = this, dm
+       getLoadedTexturesCache() {
+         return this._internalTexturesCache
```

#### 334. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6584-L6607` → after: `L4092-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4092-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4092-L4093) · [Before (L6584-L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6584-L6607)

```diff
-       createElement(mm) {
-         const Hm = mm.toUpperCase();
-         let Um;
-         switch (Hm) {
-           case "AUDIO":
-           case "VIDEO":
-             Um = new tA(Hm);
-             break;
-           case "IFRAME":
-             Um = new nA(Hm, this.mirror);
-             break;
-           case "CANVAS":
-             Um = new ZA(Hm);
-             break;
-           case "STYLE":
-             Um = new CA(Hm);
- ... (8 more removed lines; see GitHub link above)
+       clearInternalTexturesCache() {
+         this._internalTexturesCache.length = 0
```

#### 335. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6609-L6611` → after: `L4095-L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4095-L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4095-L4096) · [Before (L6609-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6609-L6611)

```diff
-       createComment(mm) {
-         const Hm = new zA(mm);
-         return Hm.ownerDocument = this, Hm
+       getCaps() {
+         return this._caps
```

#### 336. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6613-L6615` → after: `L4098-L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4098-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4098-L4100) · [Before (L6613-L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6613-L6615)

```diff
-       createCDATASection(mm) {
-         const Hm = new JA(mm);
-         return Hm.ownerDocument = this, Hm
+       resetTextureCache() {
+         for (const mm in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, mm) && (this._boundTexturesCache[mm] = null);
+         this._currentTextureChannel = -1
```

#### 337. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6617-L6619` → after: `L4102-L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4102-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4102-L4103) · [Before (L6617-L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6617-L6619)

```diff
-       createTextNode(mm) {
-         const Hm = new oA(mm);
-         return Hm.ownerDocument = this, Hm
+       get name() {
+         return this._name
```

#### 338. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6621-L6622` → after: `L4105-L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4105-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4105-L4106) · [Before (L6621-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6621-L6622)

```diff
-       destroyTree() {
-         this.firstChild = null, this.lastChild = null, this.mirror.reset()
+       set name(mm) {
+         this._name = mm
```

#### 339. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6624-L6625` → after: `L4108-L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4108-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4108-L4109) · [Before (L6624-L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6624-L6625)

```diff
-       open() {
-         super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
+       static get NpmPackage() {
+         return "babylonjs@9.28.0"
```

#### 340. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6627-L6631` → after: `L4111-L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4111-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4111-L4112) · [Before (L6627-L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6627-L6631)

```diff
-     }
-     const vA = AA;
-     class XA extends DA {
-       constructor() {
-         super(...arguments), Bd(this, "inputData", null), Bd(this, "scrollData", null)
+       static get Version() {
+         return "9.28.0"
```

#### 341. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6633-L6638` → after: `L4114-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4114-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4114-L4115) · [Before (L6633-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6633-L6638)

```diff
-     }
-     class tA extends BA {}
-     class jA extends PA {}
-     class ZA extends XA {
-       constructor() {
-         super(...arguments), Bd(this, "rr_dataURL", null), Bd(this, "canvasMutations", [])
+       getRenderingCanvas() {
+         return this._renderingCanvas
```

#### 342. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6640-L6641` → after: `L4117-L4118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4117-L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4117-L4118) · [Before (L6640-L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6640-L6641)

```diff
-       getContext() {
-         return null
+       getAudioContext() {
+         return this._audioContext
```

#### 343. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6643-L6646` → after: `L4120-L4121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4120-L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4120-L4121) · [Before (L6643-L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6643-L6646)

```diff
-     }
-     class CA extends XA {
-       constructor() {
-         super(...arguments), Bd(this, "rules", [])
+       getAudioDestination() {
+         return this._audioDestination
```

#### 344. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6648-L6651` → after: `L4123-L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4123-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4123-L4124) · [Before (L6648-L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6648-L6651)

```diff
-     }
-     class nA extends XA {
-       constructor(mm, Hm) {
-         super(mm), Bd(this, "contentDocument", new cA), this.contentDocument.mirror = Hm
+       setHardwareScalingLevel(mm) {
+         this._hardwareScalingLevel = mm, this.resize()
```

#### 345. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6653-L6676` → after: `L4126-L4177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4126-L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4126-L4177) · [Before (L6653-L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6653-L6676)

```diff
-     }
-     const oA = LA,
-       zA = FA,
-       JA = hA;
- 
-     function uA(mm, Hm, Um, dm) {
-       let xm;
-       switch (mm.nodeType) {
-         case lA.DOCUMENT_NODE:
-           dm && "IFRAME" === dm.nodeName ? xm = dm.contentDocument : (xm = Hm, xm.compatMode = mm.compatMode);
-           break;
-         case lA.DOCUMENT_TYPE_NODE: {
-           const Um = mm;
-           xm = Hm.createDocumentType(Um.name, Um.publicId, Um.systemId);
-           break
-         }
- ... (8 more removed lines; see GitHub link above)
+       getHardwareScalingLevel() {
+         return this._hardwareScalingLevel
+       }
+       get doNotHandleContextLost() {
+         return this._doNotHandleContextLost
+       }
+       set doNotHandleContextLost(mm) {
+         this._doNotHandleContextLost = mm
+       }
+       get isStencilEnable() {
+         return this._isStencilEnable
+       }
+       getCreationOptions() {
+         return this._creationOptions
+       }
+       constructor(mm, xm, Qm) {
+ ... (36 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6678-L6680` → after: `L4179-L4180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4179-L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4179-L4180) · [Before (L6678-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6678-L6680)

```diff
-             of Array.from(Um.attributes)) Dm.attributes[mm] = Hm;
-           Um.scrollLeft && (Dm.scrollLeft = Um.scrollLeft), Um.scrollTop && (Dm.scrollTop = Um.scrollTop);
-           break
+           }
+           this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
```

#### 347. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6682-L6697` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4182) · [Before (L6682-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6682-L6697)

```diff
-         case lA.TEXT_NODE:
-           xm = Hm.createTextNode(mm.textContent || "");
-           break;
-         case lA.CDATA_SECTION_NODE:
-           xm = Hm.createCDATASection(mm.data);
-           break;
-         case lA.COMMENT_NODE:
-           xm = Hm.createComment(mm.textContent || "");
-           break;
-         case lA.DOCUMENT_FRAGMENT_NODE:
-           xm = dm.attachShadow({
-             mode: "open"
-           });
-           break;
-         default:
-           return null
+         return !0
```

#### 348. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6699-L6720` → after: `L4184-L4185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4184-L4185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4184-L4185) · [Before (L6699-L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6699-L6720)

```diff
-       var Am;
-       let Dm = Um.getMeta(mm);
-       return Hm instanceof cA && (Dm || (Dm = SA(xm, Hm.unserializedId), Um.add(mm, Dm)), Hm.mirror.add(xm, {
-         ...Dm
-       })), xm
-     }
- 
-     function TA(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Fd,
-         Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cA;
-       return function mm(dm, xm) {
-         const Am = uA(dm, Um, Hm, xm);
-         if (null !== Am)
-           if ("IFRAME" !== (null == xm ? void 0 : xm.nodeName) && dm.nodeType !== lA.DOCUMENT_FRAGMENT_NODE && (null == xm || xm.appendChild(Am), Am.parentNode = xm, Am.parentElement = xm), "IFRAME" === dm.nodeName) {
-             const Hm = dm.contentDocument;
-             Hm && mm(Hm, Am)
- ... (6 more removed lines; see GitHub link above)
+       createRawTexture(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 349. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6722-L6725` → after: `L4187-L4188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4187-L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4187-L4188) · [Before (L6722-L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6722-L6725)

```diff
-       getId(mm) {
-         var Hm;
-         if (!mm) return -1;
-         return (null == (Hm = this.getMeta(mm)) ? void 0 : Hm.id) ?? -1
+       createRawCubeTexture(mm, xm, Qm, am, Xm, Om, nm, gm) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 350. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6727-L6728` → after: `L4190-L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4190-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4190-L4191) · [Before (L6727-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6727-L6728)

```diff
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
+       createRawTexture3D(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 351. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6730-L6731` → after: `L4193-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4193-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4193-L4194) · [Before (L6730-L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6730-L6731)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       createRawTexture2DArray(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 352. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6733-L6734` → after: `L4196-L4197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4196-L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4196-L4197) · [Before (L6733-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6733-L6734)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       _sharedInit(mm) {
+         this._renderingCanvas = mm
```

#### 353. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6736-L6738` → after: `L4199-L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4199-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4199-L4203) · [Before (L6736-L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6736-L6738)

```diff
-       removeNodeFromMap(mm) {
-         const Hm = this.getId(mm);
-         this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       _setupMobileChecks() {
+         navigator && navigator.userAgent && (this._checkForMobile = () => {
+           const mm = navigator.userAgent;
+           this.hostInformation.isMobile = -1 !== mm.indexOf("Mobile") || -1 !== mm.indexOf("Mac") && (0, Vm.h)() && "ontouchend" in document
+         }, this._checkForMobile(), (0, Vm.m)() && window.addEventListener("resize", this._checkForMobile))
```

#### 354. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6740-L6741` → after: `L4205-L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4205-L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4205-L4206) · [Before (L6740-L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6740-L6741)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       createVideoElement(mm) {
+         return document.createElement("video")
```

#### 355. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6743-L6744` → after: `L4208-L4210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4208-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4208-L4210) · [Before (L6743-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6743-L6744)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       _reportDrawCall() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         this._drawCalls?.addCount(mm, !1)
```

#### 356. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6746-L6748` → after: `L4212-L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4212-L4213) · [Before (L6746-L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6746-L6748)

```diff
-       add(mm, Hm) {
-         const Um = Hm.id;
-         this.idNodeMap.set(Um, mm), this.nodeMetaMap.set(mm, Hm)
+       getFps() {
+         return this._fps
```

#### 357. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6750-L6756` → after: `L4215-L4216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4215-L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4215-L4216) · [Before (L6750-L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6750-L6756)

```diff
-       replace(mm, Hm) {
-         const Um = this.getNode(mm);
-         if (Um) {
-           const mm = this.nodeMetaMap.get(Um);
-           mm && this.nodeMetaMap.set(Hm, mm)
-         }
-         this.idNodeMap.set(mm, Hm)
+       getDeltaTime() {
+         return this._deltaTime
```

#### 358. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6758-L6759` → after: `L4218-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4218-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4218-L4219) · [Before (L6758-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6758-L6759)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       isDeterministicLockStep() {
+         return this._deterministicLockstep
```

#### 359. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6761-L6777` → after: `L4221-L4277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4221-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4221-L4277) · [Before (L6761-L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6761-L6777)

```diff
-     }
- 
-     function SA(mm, Hm) {
-       switch (mm.RRNodeType) {
-         case Gx.Document:
-           return {
-             id: Hm, type: mm.RRNodeType, childNodes: []
-           };
-         case Gx.DocumentType: {
-           const Um = mm;
-           return {
-             id: Hm,
-             type: mm.RRNodeType,
-             name: Um.name,
-             publicId: Um.publicId,
-             systemId: Um.systemId
- ... (1 more removed lines; see GitHub link above)
+       getLockstepMaxSteps() {
+         return this._lockstepMaxSteps
+       }
+       getTimeStep() {
+         return 1e3 * this._timeStep
+       }
+       _createImageBitmapFromSource(mm, xm) {
+         throw new Error("createImageBitmapFromSource is not implemented")
+       }
+       createImageBitmap(mm, xm) {
+         return createImageBitmap(mm, xm)
+       }
+       resizeImageBitmap(mm, xm, Qm) {
+         throw new Error("resizeImageBitmap is not implemented")
+       }
+       getFontOffset(mm) {
+ ... (41 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6793-L6834` → after: `L4280-L4281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4280-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4280-L4281) · [Before (L6793-L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6793-L6834)

```diff
-     }
-     const rA = {
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       gA = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       yA = {},
-       EA = {};
- 
- ... (26 more removed lines; see GitHub link above)
+       static GetCompatibleTextureLoader(mm, xm) {
+         return null
```

#### 361. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6837-L6869` → after: `L4284-L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4284-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4284-L4304) · [Before (L6837-L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6837-L6869)

```diff
-     const WA = {};
- 
-     function OA(mm, Hm, Um) {
-       var dm, xm;
-       const Am = null == (dm = WA[mm]) ? void 0 : dm[Um];
-       if (Am) return Am.call(Hm);
-       const Dm = VA(mm),
-         Bm = null == (xm = Object.getOwnPropertyDescriptor(Dm, Um)) ? void 0 : xm.get;
-       return Bm ? ((WA[mm] || (WA[mm] = {}))[Um] = Bm, Bm.call(Hm)) : Hm[Um]
-     }
-     const fA = {};
- 
-     function GA(mm, Hm, Um) {
-       const dm = `${mm}.${String(Um)}`;
-       if (fA[dm]) return fA[dm].bind(Hm);
-       const xm = VA(mm)[Um];
- ... (17 more removed lines; see GitHub link above)
+     Pm._RenderPassIdCounter = 0, Pm._RescalePostProcessFactory = null, Pm.CollisionsEpsilon = .001, Pm.QueueNewFrame = um
+   },
+   43725: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Zm
+     });
+     var am = Qm(43734),
+       Xm = Qm(43742),
+       Om = Qm(43745),
+       nm = Qm(43812);
+     class gm {
+       constructor() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
+         this._enabled = !0, this._rollingFrameTime = new Ym(mm)
+       }
+       sampleFrame() {
+ ... (5 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6871-L6872` → after: `L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4306) · [Before (L6871-L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6871-L6872)

```diff
-         })), mm[Hm] = xm, () => {
-           mm[Hm] = dm
+           this._lastFrameTimeMs = mm
```

#### 363. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6874-L6875` → after: `L4308-L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4308-L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4308-L4338) · [Before (L6874-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6874-L6875)

```diff
-       } catch {
-         return () => {}
+       }
+       get averageFrameTime() {
+         return this._rollingFrameTime.average
+       }
+       get averageFrameTimeVariance() {
+         return this._rollingFrameTime.variance
+       }
+       get instantaneousFrameTime() {
+         return this._rollingFrameTime.history(0)
+       }
+       get averageFPS() {
+         return 1e3 / this._rollingFrameTime.average
+       }
+       get instantaneousFPS() {
+         const mm = this._rollingFrameTime.history(0);
+         return 0 === mm ? 0 : 1e3 / mm
+ ... (15 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6878-L6949` → after: `L4341-L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4341-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4341-L4360) · [Before (L6878-L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6878-L6949)

```diff
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (YA = () => (new Date).getTime());
-     const mD = {
-       ownerDocument: function(mm) {
-         return OA("Node", mm, "ownerDocument")
-       },
-       childNodes: function(mm) {
-         return OA("Node", mm, "childNodes")
-       },
-       parentNode: function(mm) {
-         return OA("Node", mm, "parentNode")
-       },
-       parentElement: function(mm) {
-         return OA("Node", mm, "parentElement")
-       },
-       textContent: function(mm) {
-         return OA("Node", mm, "textContent")
- ... (56 more removed lines; see GitHub link above)
+     class Ym {
+       constructor(mm) {
+         this._samples = new Array(mm), this.reset()
+       }
+       add(mm) {
+         let xm;
+         if (this.isSaturated()) {
+           const mm = this._samples[this._pos];
+           xm = mm - this.average, this.average -= xm / (this._sampleCount - 1), this._m2 -= xm * (mm - this.average)
+         } else this._sampleCount++;
+         xm = mm - this.average, this.average += xm / this._sampleCount, this._m2 += xm * (mm - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = mm, this._pos++, this._pos %= this._samples.length
+       }
+       history(mm) {
+         if (mm >= this._sampleCount || mm >= this._samples.length) return 0;
+         const xm = this._wrapPosition(this._pos - 1);
+         return this._samples[this._wrapPosition(xm - mm)]
+ ... (4 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6951` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4362) · [Before (L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6951)

```diff
-         console.error(UD)
+         this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
```

#### 366. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6953-L6967` → after: `L4364-L4366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4364-L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4364-L4366) · [Before (L6953-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6953-L6967)

```diff
-     };
- 
-     function xD(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         dm = null,
-         xm = 0;
-       return function() {
-         for (var Am = arguments.length, Dm = new Array(Am), Bm = 0; Bm < Am; Bm++) Dm[Bm] = arguments[Bm];
-         const Pm = Date.now();
-         xm || !1 !== Um.leading || (xm = Pm);
-         const Lm = Hm - (Pm - xm),
-           Fm = this;
-         Lm <= 0 || Lm > Hm ? (dm && (clearTimeout(dm), dm = null), xm = Pm, mm.apply(Fm, Dm)) : dm || !1 === Um.trailing || (dm = setTimeout((() => {
-           xm = !1 === Um.leading ? 0 : Date.now(), dm = null, mm.apply(Fm, Dm)
-         }), Lm))
+       _wrapPosition(mm) {
+         const xm = this._samples.length;
+         return (mm % xm + xm) % xm
```

#### 367. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6971-L6978` → after: `L4375-L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4375-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4375-L4431) · [Before (L6971-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6971-L6978)

```diff
-     function AD(mm, Hm, Um, dm) {
-       let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
-       const Am = xm.Object.getOwnPropertyDescriptor(mm, Hm);
-       return xm.Object.defineProperty(mm, Hm, dm ? Um : {
-         set(mm) {
-           setTimeout((() => {
-             Um.set.call(this, mm)
-           }), 0), Am && Am.set && Am.set.call(this, mm)
+     function bm(mm) {
+       const xm = function(mm) {
+         if (!(0, Fm.h)() || !document.body) return null;
+         const xm = document.createElement("span");
+         xm.textContent = "Hg", xm.style.font = mm;
+         const Qm = document.createElement("div");
+         Qm.style.display = "inline-block", Qm.style.width = "1px", Qm.style.height = "0px", Qm.style.verticalAlign = "bottom";
+         const am = document.createElement("div");
+         let Xm, Om;
+         am.style.whiteSpace = "nowrap", am.appendChild(xm), am.appendChild(Qm), document.body.appendChild(am);
+         try {
+           Om = Qm.getBoundingClientRect().top - xm.getBoundingClientRect().top, Qm.style.verticalAlign = "baseline", Xm = Qm.getBoundingClientRect().top - xm.getBoundingClientRect().top
+         } finally {
+           document.body.removeChild(am)
+         }
+         const nm = {
+ ... (41 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6980` → after: `L4433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4433) · [Before (L6980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6980)

```diff
-       }), () => AD(mm, Hm, Am || {}, !0)
+       }(mm)
```

#### 369. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6984-L6997` → after: `L4437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4437) · [Before (L6984-L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L6984-L6997)

```diff
-       var Hm, Um, dm, xm;
-       const Am = mm.document;
-       return {
-         left: Am.scrollingElement ? Am.scrollingElement.scrollLeft : void 0 !== mm.pageXOffset ? mm.pageXOffset : Am.documentElement.scrollLeft || (null == Am ? void 0 : Am.body) && (null == (Hm = mD.parentElement(Am.body)) ? void 0 : Hm.scrollLeft) || (null == (Um = null == Am ? … [truncated]
-         top: Am.scrollingElement ? Am.scrollingElement.scrollTop : void 0 !== mm.pageYOffset ? mm.pageYOffset : (null == Am ? void 0 : Am.documentElement.scrollTop) || (null == Am ? void 0 : Am.body) && (null == (dm = mD.parentElement(Am.body)) ? void 0 : dm.scrollTop) || (null = … [truncated]
-       }
-     }
- 
-     function BD() {
-       return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
-     }
- 
-     function PD() {
-       return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
+       return Number.isFinite(mm.ascent) && Number.isFinite(mm.height) && Number.isFinite(mm.descent) && mm.height > 0
```

#### 370. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7001-L7017` → after: `L4441-L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4441-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4441-L4445) · [Before (L7001-L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7001-L7017)

```diff
-       if (!mm) return null;
-       return mm.nodeType === mm.ELEMENT_NODE ? mm : mD.parentElement(mm)
-     }
- 
-     function FD(mm, Hm, Um, dm) {
-       if (!mm) return !1;
-       const xm = LD(mm);
-       if (!xm) return !1;
-       try {
-         if ("string" === typeof Hm) {
-           if (xm.classList.contains(Hm)) return !0;
-           if (dm && null !== xm.closest("." + Hm)) return !0
-         } else if (xH(xm, Hm, dm)) return !0
-       } catch (Am) {}
-       if (Um) {
-         if (xm.matches(Um)) return !0;
- ... (1 more removed lines; see GitHub link above)
+       if (mm.requestPointerLock) {
+         const xm = mm.requestPointerLock();
+         xm instanceof Promise ? xm.then((() => {
+           mm.focus()
+         })).catch((() => {})) : mm.focus()
```

#### 371. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7043-L7044` → after: `L4453-L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4453-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4453-L4467) · [Before (L7043-L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7043-L7044)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       "NodeList" in mm && !mm.NodeList.prototype.forEach && (mm.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in mm && !mm.DOMTokenList.prototype.forEach && (mm.DOMTokenList.prototype.forEach = Array.prototype.forEach)
+       tm || (tm = !0, em.d.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, em.d.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, em.d.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, em.d.prototype.getAspectRatio = function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = mm.viewport;
+         return this.getRenderWidth(xm) * Qm.width / (this.getRenderHeight(xm) * Qm.height)
+       }, em.d.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+       }, em.d.prototype._verifyPointerLock = function() {
+         this._onPointerLockChange?.()
+       })
```

#### 372. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7046-L7075` → after: `L4469-L4472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4469-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4469-L4472) · [Before (L7046-L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7046-L7075)

```diff
- 
-     function lD(mm) {
-       const Hm = {},
-         Um = (mm, Um) => {
-           const dm = {
-             value: mm,
-             parent: Um,
-             children: []
-           };
-           return Hm[mm.node.id] = dm, dm
-         },
-         dm = [];
-       for (const xm of mm) {
-         const {
-           nextId: mm,
-           parentId: Am
- ... (14 more removed lines; see GitHub link above)
+     var Am = Qm(43861);
+     class Zm extends Om.ThinEngine {
+       static get NpmPackage() {
+         return em.d.NpmPackage
```

#### 373. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7077-L7109` → after: `L4474-L4475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4474-L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4474-L4475) · [Before (L7077-L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7077-L7109)

```diff
-       return dm
-     }
- 
-     function ID(mm, Hm) {
-       Hm(mm.value);
-       for (let Um = mm.children.length - 1; Um >= 0; Um--) ID(mm.children[Um], Hm)
-     }
- 
-     function ND(mm, Hm) {
-       return Boolean("IFRAME" === mm.nodeName && Hm.getMeta(mm))
-     }
- 
-     function sD(mm, Hm) {
-       return Boolean("LINK" === mm.nodeName && mm.nodeType === mm.ELEMENT_NODE && mm.getAttribute && "stylesheet" === mm.getAttribute("rel") && Hm.getMeta(mm))
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+       static get Version() {
+         return em.d.Version
```

#### 374. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7111-L7127` → after: `L4477-L4478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4477-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4477-L4478) · [Before (L7111-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7111-L7127)

```diff
-     }
- 
-     function MD(mm) {
-       return !!mm && (mm instanceof dA && "shadowRoot" in mm ? Boolean(mm.shadowRoot) : Boolean(mD.shadowRoot(mm)))
-     }
- 
-     function KD(mm, Hm) {
-       const Um = null == mm ? void 0 : mm[Hm[0]];
-       return Um ? 1 === Hm.length ? Um : KD(Um.cssRules, Hm.slice(1)) : null
-     }
- 
-     function QD(mm) {
-       const Hm = [...mm],
-         Um = Hm.pop();
-       return {
-         positions: Hm,
- ... (1 more removed lines; see GitHub link above)
+       static get Instances() {
+         return Xm.b.Instances
```

#### 375. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7129-L7136` → after: `L4480-L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4480-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4480-L4481) · [Before (L7129-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7129-L7136)

```diff
-     }
- 
-     function qD(mm) {
-       const Hm = new Set,
-         Um = [];
-       for (let dm = mm.length; dm--;) {
-         const xm = mm[dm];
-         Hm.has(xm.id) || (Um.push(xm), Hm.add(xm.id))
+       static get LastCreatedEngine() {
+         return Xm.b.LastCreatedEngine
```

#### 376. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7138-L7145` → after: `L4483-L4484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4483-L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4483-L4484) · [Before (L7138-L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7138-L7145)

```diff
-       return Um
-     }
-     "undefined" !== typeof window && window.Proxy && window.Reflect && (dD = new Proxy(dD, {
-       get: (mm, Hm, Um) => ("map" === Hm && console.error(UD), Reflect.get(mm, Hm, Um))
-     }));
-     class cD {
-       constructor() {
-         Am(this, "id", 1), Am(this, "styleIDMap", new WeakMap), Am(this, "idStyleMap", new Map)
+       static get LastCreatedScene() {
+         return Xm.b.LastCreatedScene
```

#### 377. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7147-L7148` → after: `L4486-L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4486-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4486-L4487) · [Before (L7147-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7147-L7148)

```diff
-       getId(mm) {
-         return this.styleIDMap.get(mm) ?? -1
+       static DefaultLoadingScreenFactory(mm) {
+         return em.d.DefaultLoadingScreenFactory(mm)
```

#### 378. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7150-L7151` → after: `L4489-L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4489-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4489-L4490) · [Before (L7150-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7150-L7151)

```diff
-       has(mm) {
-         return this.styleIDMap.has(mm)
+       get _supportsHardwareTextureRescaling() {
+         return !!Zm._RescalePostProcessFactory
```

#### 379. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7153-L7156` → after: `L4492-L4493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4492-L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4492-L4493) · [Before (L7153-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7153-L7156)

```diff
-       add(mm, Hm) {
-         if (this.has(mm)) return this.getId(mm);
-         let Um;
-         return Um = void 0 === Hm ? this.id++ : Hm, this.styleIDMap.set(mm, Um), this.idStyleMap.set(Um, mm), Um
+       _measureFps() {
+         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
```

#### 380. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7158-L7159` → after: `L4495-L4496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4495-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4495-L4496) · [Before (L7158-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7158-L7159)

```diff
-       getStyle(mm) {
-         return this.idStyleMap.get(mm) || null
+       get performanceMonitor() {
+         return this._performanceMonitor
```

#### 381. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7161-L7162` → after: `L4498-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4498-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4498-L4552) · [Before (L7161-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7161-L7162)

```diff
-       reset() {
-         this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
+       constructor(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         Jm(), (0, Am.c)(), super(mm, xm, Qm, am), this._performanceMonitor = new gm, this._drawCalls = new um.e, mm && (this._features.supportRenderPasses = !0)
+       }
+       _initGLContext() {
+         super._initGLContext(), this._rescalePostProcess = null
+       }
+       _sharedInit(mm) {
+         super._sharedInit(mm),
+           function(mm, xm, Qm) {
+             mm._onCanvasFocus = () => {
+               mm.onCanvasFocusObservable.notifyObservers(mm)
+             }, mm._onCanvasBlur = () => {
+               mm.onCanvasBlurObservable.notifyObservers(mm)
+             }, mm._onCanvasContextMenu = xm => {
+               mm.disableContextMenu && xm.preventDefault()
+ ... (39 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7164-L7165` → after: `L4554-L4750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4554-L4750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4554-L4750) · [Before (L7164-L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7164-L7165)

```diff
-       generateId() {
-         return this.id++
+       switchFullscreen(mm) {
+         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(mm)
+       }
+       enterFullscreen(mm) {
+         this.isFullscreen || (this._pointerLockRequested = mm, this._renderingCanvas && function(mm) {
+           const xm = mm.requestFullscreen || mm.webkitRequestFullscreen;
+           xm && xm.call(mm)
+         }(this._renderingCanvas))
+       }
+       exitFullscreen() {
+         this.isFullscreen && function() {
+           const mm = document;
+           document.exitFullscreen ? document.exitFullscreen() : mm.webkitCancelFullScreen && mm.webkitCancelFullScreen()
+         }()
+       }
+       setDitheringState(mm) {
+ ... (181 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7169-L7186` → after: `L4803-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4803-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4803-L4814) · [Before (L7169-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7169-L7186)

```diff
-     function vD(mm) {
-       var Hm;
-       let Um = null;
-       return "getRootNode" in mm && (null == (Hm = mD.getRootNode(mm)) ? void 0 : Hm.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && mD.host(mD.getRootNode(mm)) && (Um = mD.host(mD.getRootNode(mm))), Um
-     }
- 
-     function XD(mm) {
-       let Hm, Um = mm;
-       for (; Hm = vD(Um);) Um = Hm;
-       return Um
-     }
- 
-     function tD(mm) {
-       const Hm = mD.ownerDocument(mm);
-       if (!Hm) return !1;
-       const Um = XD(mm);
- ... (2 more removed lines; see GitHub link above)
+       function xm(mm) {
+         return function(xm, Qm, Xm, Om, nm, gm, Ym, cm) {
+           let Km = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             ym = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
+           const em = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             Fm = mm ? 10 : 11,
+             bm = new am.c(this, Fm);
+           bm.baseWidth = Qm, bm.baseHeight = Xm, bm.baseDepth = Om, bm.width = Qm, bm.height = Xm, bm.depth = Om, bm.format = nm, bm.type = ym, bm.generateMipMaps = gm, bm.samplingMode = cm, mm ? bm.is3D = !0 : bm.is2DArray = !0, this._doNotHandleContextLost || (bm._bufferView =  … [truncated]
+           const Vm = this._getSamplingParameters(cm, gm);
+           return this._gl.texParameteri(em, this._gl.TEXTURE_MAG_FILTER, Vm.mag), this._gl.texParameteri(em, this._gl.TEXTURE_MIN_FILTER, Vm.min), gm && this._gl.generateMipmap(em), this._bindTextureDirectly(em, null), this._internalTexturesCache.push(bm), bm
+         }
+       }
```

#### 384. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7188-L7234` → after: `L4816-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4816-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4816-L4908) · [Before (L7188-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7188-L7234)

```diff
-     function jD(mm) {
-       const Hm = mD.ownerDocument(mm);
-       return !!Hm && (mD.contains(Hm, mm) || tD(mm))
-     }
-     Symbol.toStringTag;
-     var ZD = (mm => (mm[mm.DomContentLoaded = 0] = "DomContentLoaded", mm[mm.Load = 1] = "Load", mm[mm.FullSnapshot = 2] = "FullSnapshot", mm[mm.IncrementalSnapshot = 3] = "IncrementalSnapshot", mm[mm.Meta = 4] = "Meta", mm[mm.Custom = 5] = "Custom", mm[mm.Plugin = 6] = "Plugin", … [truncated]
-       CD = (mm => (mm[mm.Mutation = 0] = "Mutation", mm[mm.MouseMove = 1] = "MouseMove", mm[mm.MouseInteraction = 2] = "MouseInteraction", mm[mm.Scroll = 3] = "Scroll", mm[mm.ViewportResize = 4] = "ViewportResize", mm[mm.Input = 5] = "Input", mm[mm.TouchMove = 6] = "TouchMove", m … [truncated]
-       nD = (mm => (mm[mm.MouseUp = 0] = "MouseUp", mm[mm.MouseDown = 1] = "MouseDown", mm[mm.Click = 2] = "Click", mm[mm.ContextMenu = 3] = "ContextMenu", mm[mm.DblClick = 4] = "DblClick", mm[mm.Focus = 5] = "Focus", mm[mm.Blur = 6] = "Blur", mm[mm.TouchStart = 7] = "TouchStart", … [truncated]
-       oD = (mm => (mm[mm.Mouse = 0] = "Mouse", mm[mm.Pen = 1] = "Pen", mm[mm.Touch = 2] = "Touch", mm))(oD || {}),
-       zD = (mm => (mm[mm["2D"] = 0] = "2D", mm[mm.WebGL = 1] = "WebGL", mm[mm.WebGL2 = 2] = "WebGL2", mm))(zD || {}),
-       JD = (mm => (mm[mm.Play = 0] = "Play", mm[mm.Pause = 1] = "Pause", mm[mm.Seeked = 2] = "Seeked", mm[mm.VolumeChange = 3] = "VolumeChange", mm[mm.RateChange = 4] = "RateChange", mm))(JD || {}),
-       uD = (mm => (mm.Start = "start", mm.Pause = "pause", mm.Resume = "resume", mm.Resize = "resize", mm.Finish = "finish", mm.FullsnapshotRebuilded = "fullsnapshot-rebuilded", mm.LoadStylesheetStart = "load-stylesheet-start", mm.LoadStylesheetEnd = "load-stylesheet-end", mm.Ski … [truncated]
-       TD = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(TD || {});
-     const eD = (mm, Hm) => `${mm}@${Hm}`;
-     class SD {
-       constructor() {
- ... (31 more removed lines; see GitHub link above)
+       function Qm(mm) {
+         return function(xm, Qm, am, Xm) {
+           let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+             nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+           const gm = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             Ym = this._getWebGLTextureType(nm),
+             cm = this._getInternalFormat(am),
+             Km = this._getRGBABufferInternalSizedFormat(nm, am);
+           this._bindTextureDirectly(gm, xm, !0), this._unpackFlipY(void 0 === Xm || !!Xm), this._doNotHandleContextLost || (xm._bufferView = Qm, xm.format = am, xm.invertY = Xm, xm._compression = Om), xm.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Om && … [truncated]
+         }
+       }
+       Tm || (Tm = !0, Om.ThinEngine.prototype.updateRawTexture = function(mm, xm, Qm, am) {
+         let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+           nm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (!mm) return;
+ ... (77 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7237-L7316` → after: `L4911-L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4911-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4911-L4913) · [Before (L7237-L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7237-L7316)

```diff
-             }
-             if (this.addedSet.delete(Um), !dm || -1 === xm) {
-               Bm.add(Um);
-               continue
-             }
-             if (Dm) {
-               this.droppedSet.add(Um);
-               continue
-             }
-             let Fm = !1;
-             if (Um.nodeType === Node.TEXT_NODE) {
-               const mm = dm.tagName;
-               if ("TEXTAREA" === mm) continue;
-               "STYLE" === mm && Hm.has(xm) && (Fm = !0)
-             }
-             let hm = Am ? this.mirror.getId(Am) : null;
- ... (64 more removed lines; see GitHub link above)
+               this._bindTextureDirectly(Fm.TEXTURE_CUBE_MAP, null)
+             } else this.updateRawCubeTexture(bm, nm, Xm, Om, em);
+             bm.isReady = !0, Qm?.removePendingData(bm), bm.onLoadedObservable.notifyObservers(bm), bm.onLoadedObservable.clear(), cm && cm()
```

#### 386. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7318-L7344` → after: `L4915-L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4915-L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4915-L5143) · [Before (L7318-L7344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7318-L7344)

```diff
-           (Fm.texts.length || Fm.attributes.length || Fm.removes.length || Fm.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTr … [truncated]
-         })), Am(this, "genTextAreaValueMutation", (mm => {
-           let Hm = this.attributeMap.get(mm);
-           Hm || (Hm = {
-             node: mm,
-             attributes: {},
-             styleDiff: {},
-             _unchangedStyles: {}
-           }, this.attributes.push(Hm), this.attributeMap.set(mm, Hm));
-           const Um = Array.from(mD.childNodes(mm), (mm => mD.textContent(mm) || "")).join("");
-           Hm.attributes.value = tm({
-             element: mm,
-             maskInputOptions: this.maskInputOptions,
-             tagName: mm.tagName,
-             type: Cm(mm),
-             value: Um,
- ... (11 more removed lines; see GitHub link above)
+         return this._loadFile(xm, (mm => {
+           Dm(mm).catch((mm => {
+             Vm(void 0, mm)
+           }))
+         }), void 0, Qm?.offlineProvider, !0, Vm), bm
+       }, Om.ThinEngine.prototype.createRawTexture2DArray = xm(!1), Om.ThinEngine.prototype.createRawTexture3D = xm(!0), Om.ThinEngine.prototype.updateRawTexture2DArray = Qm(!1), Om.ThinEngine.prototype.updateRawTexture3D = Qm(!0))
+     }();
+     var rm = Qm(43782);
+     let dm = !1;
+     dm || (dm = !0, Om.ThinEngine.prototype._readTexturePixelsSync = function(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
+         Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         nm = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         gm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         Ym = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
+ ... (213 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7346-L7389` → after: `L5145-L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5145-L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5145-L5170) · [Before (L7346-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7346-L7389)

```diff
-             case "attributes": {
-               const Um = mm.target,
-                 dm = jm(Um.tagName);
-               let xm = mm.attributeName,
-                 Am = mm.target.getAttribute(xm);
-               if ("value" === xm) {
-                 const mm = Cm(Um);
-                 Am = tm({
-                   element: Um,
-                   maskInputOptions: this.maskInputOptions,
-                   tagName: Um.tagName,
-                   type: mm,
-                   value: Am,
-                   maskInputFn: this.maskInputFn
-                 })
-               }
- ... (28 more removed lines; see GitHub link above)
+             const bm = {
+                 samplingModes: nm,
+                 generateMipMaps: xm[0].generateMipMaps,
+                 generateDepthBuffer: this._generateDepthBuffer,
+                 generateStencilBuffer: this._generateStencilBuffer,
+                 generateDepthTexture: Qm,
+                 depthTextureFormat: Xm,
+                 types: gm,
+                 formats: Ym,
+                 textureCount: am,
+                 targetTypes: cm,
+                 faceIndex: Km,
+                 layerIndex: ym,
+                 layerCounts: em,
+                 label: this.label
+               },
+ ... (10 more added lines; see GitHub link above)
```

#### 388. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7410-L7420` → after: `L5173-L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5173-L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5173-L5182) · [Before (L7410-L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7410-L7420)

```diff
-         })), Am(this, "genAdds", ((mm, Hm) => {
-           if (!this.processedNodeManager.inOtherBuffer(mm, this) && !this.addedSet.has(mm) && !this.movedSet.has(mm)) {
-             if (this.mirror.hasNode(mm)) {
-               if (bD(mm, this.mirror, this.slimDOMOptions)) return;
-               this.movedSet.add(mm);
-               let Um = null;
-               Hm && this.mirror.hasNode(Hm) && (Um = this.mirror.getId(Hm)), Um && -1 !== Um && (this.movedMap[eD(this.mirror.getId(mm), Um)] = !0)
-             } else this.addedSet.add(mm), this.droppedSet.delete(mm);
-             FD(mm, this.blockClass, this.blockSelector, !1) || (mD.childNodes(mm).forEach((mm => this.genAdds(mm))), MD(mm) && mD.childNodes(mD.shadowRoot(mm)).forEach((Hm => {
-               this.processedNodeManager.add(Hm, this), this.genAdds(Hm, mm)
-             })))
+         } else {
+           const xm = {};
+           if (xm.generateDepthBuffer = this._generateDepthBuffer, xm.generateMipMaps = this.texture?.generateMipMaps ?? !1, xm.generateStencilBuffer = this._generateStencilBuffer, xm.samplingMode = this.texture?.samplingMode, xm.type = this.texture?.type, xm.format = this.texture … [truncated]
+           else {
+             const Qm = {
+               width: this.width,
+               height: this.height,
+               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
+             };
+             mm = this._engine.createRenderTargetTexture(Qm, xm)
```

#### 389. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7422` → after: `L5184-L5186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5184-L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5184-L5186) · [Before (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7422)

```diff
-         }))
+           mm.texture && (mm.texture.isReady = !0)
+         }
+         return mm
```

#### 390. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7424-L7427` → after: `L5188-L5191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5188-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5188-L5191) · [Before (L7424-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7424-L7427)

```diff
-       init(mm) {
-         ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", … [truncated]
-           this[Hm] = mm[Hm]
-         }))
+       _swapRenderTargetWrapper(mm) {
+         if (this._textures && mm._textures)
+           for (let xm = 0; xm < this._textures.length; ++xm) this._textures[xm]._swapAndDie(mm._textures[xm], !1), mm._textures[xm].isReady = !0;
+         this._depthStencilTexture && mm._depthStencilTexture && (this._depthStencilTexture._swapAndDie(mm._depthStencilTexture), mm._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
```

#### 391. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7429-L7430` → after: `L5193-L5203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5193-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5193-L5203) · [Before (L7429-L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7429-L7430)

```diff
-       freeze() {
-         this.frozen = !0, this.canvasManager.freeze()
+       _rebuild() {
+         const mm = this._cloneRenderTargetWrapper();
+         if (mm) {
+           if (this._depthStencilTexture) {
+             const xm = this._depthStencilTexture.samplingMode,
+               Qm = this._depthStencilTexture.format,
+               am = 2 === xm || 3 === xm || 11 === xm;
+             mm.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, am, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Qm, this._depthStencilTextureLabel)
+           }
+           this.samples > 1 && mm.setSamples(this.samples), mm._swapRenderTargetWrapper(this), mm.dispose()
+         }
```

#### 392. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7432-L7433` → after: `L5205-L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5205-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5205-L5208) · [Before (L7432-L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7432-L7433)

```diff
-       unfreeze() {
-         this.frozen = !1, this.canvasManager.unfreeze(), this.emit()
+       releaseTextures() {
+         if (this._textures)
+           for (let mm = 0; mm < this._textures.length; ++mm) this._textures[mm].dispose();
+         this._textures = null
```

#### 393. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7435-L7436` → after: `L5210-L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5210-L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5210-L5211) · [Before (L7435-L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7435-L7436)

```diff
-       isFrozen() {
-         return this.frozen
+       dispose() {
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
```

#### 394. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7438-L7439` → after: `L5213-L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5213-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5213-L5224) · [Before (L7438-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7438-L7439)

```diff
-       lock() {
-         this.locked = !0, this.canvasManager.lock()
+     }
+     class hm extends fm {
+       setDepthStencilTexture(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(mm, xm), !mm) return;
+         const Qm = this._engine,
+           am = this._context,
+           Xm = mm._hardwareTexture;
+         if (Xm && mm._autoMSAAManagement && this._MSAAFramebuffer) {
+           const xm = Qm._currentFramebuffer;
+           Qm._bindUnboundFramebuffer(this._MSAAFramebuffer), am.framebufferRenderbuffer(am.FRAMEBUFFER, (0, Gm.c)(mm.format) ? am.DEPTH_STENCIL_ATTACHMENT : am.DEPTH_ATTACHMENT, am.RENDERBUFFER, Xm.getMSAARenderBuffer()), Qm._bindUnboundFramebuffer(xm)
+         }
```

#### 395. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7441-L7442` → after: `L5226-L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5226-L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5226-L5227) · [Before (L7441-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7441-L7442)

```diff
-       unlock() {
-         this.locked = !1, this.canvasManager.unlock(), this.emit()
+       constructor(mm, xm, Qm, am, Xm) {
+         super(mm, xm, Qm, am), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Xm
```

#### 396. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7444-L7445` → after: `L5229-L5315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5229-L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5229-L5315) · [Before (L7444-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7444-L7445)

```diff
-       reset() {
-         this.shadowDomManager.reset(), this.canvasManager.reset()
+       _cloneRenderTargetWrapper() {
+         let mm;
+         return this._colorTextureArray && this._depthStencilTextureArray ? (mm = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), mm.texture.isReady = !0) : mm = super._cloneRenderTargetWrapper(), mm
+       }
+       _swapRenderTargetWrapper(mm) {
+         super._swapRenderTargetWrapper(mm), mm._framebuffer = this._framebuffer, mm._depthStencilBuffer = this._depthStencilBuffer, mm._MSAAFramebuffer = this._MSAAFramebuffer, mm._colorTextureArray = this._colorTextureArray, mm._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       }
+       createDepthStencilTexture() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           Om = arguments.length > 5 ? arguments[5] : void 0;
+         if (this._depthStencilBuffer) {
+           const mm = this._engine,
+ ... (71 more added lines; see GitHub link above)
```

#### 397. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7450` → after: `L5616-L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5616-L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5616-L5618) · [Before (L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7450)

```diff
-       mm.delete(Hm), mD.childNodes(Hm).forEach((Hm => rD(mm, Hm)))
+       (function(mm) {
+         return zm.delete(mm)
+       })(mm) && Km.c.Warn(`Extension with the name '${mm}' already exists`), zm.set(mm, xm)
```

#### 398. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7454` → after: `L5622-L5624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5622-L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5622-L5624) · [Before (L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7454)

```diff
-       return 0 !== mm.size && yD(mm, Hm)
+       "image/ktx" !== xm && "image/ktx2" !== xm || (mm = ".ktx"), zm.has(mm) || (mm.endsWith(".ies") && Lm(".ies", (async () => await Qm.e(378).then((() => Qm(55511))).then((mm => new mm._IESTextureLoader)))), mm.endsWith(".dds") && Lm(".dds", (async () => await Qm.e(376).then((( … [truncated]
+       const am = zm.get(mm);
+       return am ? Promise.resolve(am(xm)) : null
```

#### 399. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7456-L7460` → after: `L5626-L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5626-L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5626-L5648) · [Before (L7456-L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7456-L7460)

```diff
- 
-     function yD(mm, Hm) {
-       if (mm.has(Hm)) return !0;
-       const Um = mD.parentNode(Hm);
-       return !!Um && yD(mm, Um)
+     let Rm = !1;
+     Rm || (Rm = !0, em.d.GetCompatibleTextureLoader = Cm);
+     let Hm = !1;
+     Hm || (Hm = !0, Om.ThinEngine.prototype.enableScissor = function(mm, xm, Qm, am) {
+       const Xm = this._gl;
+       Xm.enable(Xm.SCISSOR_TEST), Xm.scissor(mm, xm, Qm, am)
+     }, Om.ThinEngine.prototype.disableScissor = function() {
+       const mm = this._gl;
+       mm.disable(mm.SCISSOR_TEST)
+     })
+   },
+   43742: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(43736);
+ ... (7 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7462-L7470` → after: `L5650-L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5650-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5650-L5663) · [Before (L7462-L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7462-L7470)

```diff
-     let ED;
-     const VD = mm => {
-         if (!ED) return mm;
-         return function() {
-           try {
-             return mm(...arguments)
-           } catch (Hm) {
-             if (ED && !0 === ED(Hm)) return;
-             throw Hm
+     Xm.Instances = [], Xm.OnEnginesDisposedObservable = new am.b, Xm._LastCreatedScene = null, Xm.UseFallbackTexture = !0, Xm.FallbackTexture = ""
+   },
+   43803: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     class am {
+       static SetMatrixPrecision(mm) {
+         if (am.MatrixTrackPrecisionChange = !1, mm && !am.MatrixUse64Bits && am.MatrixTrackedMatrices)
+           for (let xm = 0; xm < am.MatrixTrackedMatrices.length; ++xm) {
+             const mm = am.MatrixTrackedMatrices[xm],
+               Qm = mm._m;
+             mm._m = new Array(16);
+             for (let xm = 0; xm < 16; ++xm) mm._m[xm] = Qm[xm]
```

#### 401. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7473-L7474` → after: `L5727-L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5727-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5727-L5889) · [Before (L7473-L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7473-L7474)

```diff
-       },
-       WD = [];
+         Xm.forEach(((mm, xm) => {
+           Om[mm] = xm
+         }));
+         for (const Km of Ym.getAttributes(this, nm)) gm.push(Km)
+       }
+       dispose() {
+         this._uniforms = {}, this._isDisposed = !0
+       }
+       _cacheMatrix(mm, xm) {
+         const Qm = this._valueCache[mm],
+           am = xm.updateFlag;
+         if (void 0 !== Qm && Qm === am) return !1;
+         const Xm = xm.bxm();
+         let Om = this._matrixValueCache[mm];
+         if (void 0 !== Qm && null !== Qm && void 0 !== Om) {
+           let xm = !0;
+ ... (147 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7477-L7483` → after: `L5892-L5921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5892-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5892-L5921) · [Before (L7477-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7477-L7483)

```diff
-       try {
-         if ("composedPath" in mm) {
-           const Hm = mm.composedPath();
-           if (Hm.length) return Hm[0]
-         } else if ("path" in mm && mm.path.length) return mm.path[0]
-       } catch {}
-       return mm && mm.target
+       let xm = Om.get(mm);
+       if (!xm) {
+         if (!mm) return nm;
+         xm = {
+           _webGLVersion: mm.TEXTURE_BINDING_3D ? 2 : 1,
+           _context: mm,
+           parallelShaderCompile: mm.getExtension("KHR_parallel_shader_compile") || void 0,
+           cachedPipelines: {}
+         }, Om.set(mm, xm)
+       }
+       return xm
+     }
+ 
+     function Ym(mm) {
+       Om.delete(mm)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7487-L7497` → after: `L5925-L5927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5925-L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5925-L5927) · [Before (L7487-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7487-L7497)

```diff
-       const Um = new SD;
-       WD.push(Um), Um.init(mm);
-       const [dm, xm] = wA(), Am = new dm(VD(Um.processMutations.bind(Um)));
-       return Am.observe(Hm, {
-         attributes: !0,
-         attributeOldValue: !0,
-         characterData: !0,
-         characterDataOldValue: !0,
-         childList: !0,
-         subtree: !0
-       }), [Am, xm]
+       const Qm = new am,
+         Xm = gm(mm);
+       return Xm.parallelShaderCompile && !Xm.disableParallelShaderCompile && (Qm.isParallelCompiled = !0), Qm.context = Xm._context, Qm
```

#### 404. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7500-L7563` → after: `L5930-L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5930-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5930-L5934) · [Before (L7500-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7500-L7563)

```diff
-     function GD(mm) {
-       let {
-         mouseInteractionCb: Hm,
-         doc: Um,
-         mirror: dm,
-         blockClass: xm,
-         blockSelector: Am,
-         sampling: Dm
-       } = mm;
-       if (!1 === Dm.mouseInteraction) return () => {};
-       const Bm = !0 === Dm.mouseInteraction || void 0 === Dm.mouseInteraction ? {} : Dm.mouseInteraction,
-         Pm = [];
-       let Lm = null;
-       return Object.keys(nD).filter((mm => Number.isNaN(Number(mm)) && !mm.endsWith("_Departed") && !1 !== Bm[mm])).forEach((mm => {
-         let Dm = jm(mm);
-         const Bm = (mm => Um => {
- ... (48 more removed lines; see GitHub link above)
+     function em(mm, xm, Qm, am) {
+       let Xm = arguments.length > 5 ? arguments[5] : void 0;
+       const Om = am.createProgram();
+       if (mm.program = Om, !Om) throw new Error("Unable to create program");
+       return am.attachShader(Om, xm), am.attachShader(Om, Qm), am.linkProgram(Om), mm.context = am, mm.vertexShader = xm, mm.fragmentShader = Qm, mm.isParallelCompiled || bm(mm, am, Xm), Om
```

#### 405. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7566-L7592` → after: `L5937-L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5937-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5937-L5941) · [Before (L7566-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7566-L7592)

```diff
-     function wD(mm) {
-       let {
-         scrollCb: Hm,
-         doc: Um,
-         mirror: dm,
-         blockClass: xm,
-         blockSelector: Am,
-         sampling: Dm
-       } = mm;
-       const Bm = VD(xD(VD((mm => {
-         const Dm = OD(mm);
-         if (!Dm || FD(Dm, xm, Am, !0)) return;
-         const Bm = dm.getId(Dm);
-         if (Dm === Um && Um.defaultView) {
-           const mm = DD(Um.defaultView);
-           Hm({
- ... (11 more removed lines; see GitHub link above)
+     function Fm(mm, xm, Qm) {
+       const am = mm;
+       if (am._isDisposed) return !1;
+       const Xm = gm(xm);
+       return !!(Xm && Xm.parallelShaderCompile && Xm.parallelShaderCompile.COMPLETION_STATUS_KHR && am.program && xm.getProgramParameter(am.program, Xm.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (bm(am, xm, Qm), !0)
```

#### 406. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7597-L7605` → after: `L5944-L5965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5944-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5944-L5965) · [Before (L7597-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7597-L7605)

```diff
-     function mB(mm) {
-       return function mm(Hm, Um) {
-         if (xB("CSSGroupingRule") && Hm.parentRule instanceof CSSGroupingRule || xB("CSSMediaRule") && Hm.parentRule instanceof CSSMediaRule || xB("CSSSupportsRule") && Hm.parentRule instanceof CSSSupportsRule || xB("CSSConditionRule") && Hm.parentRule instanceof CSSConditionRule … [truncated]
-           const dm = Array.from(Hm.parentRule.cssRules).indexOf(Hm);
-           return Um.unshift(dm), mm(Hm.parentRule, Um)
-         }
-         if (Hm.parentStyleSheet) {
-           const mm = Array.from(Hm.parentStyleSheet.cssRules).indexOf(Hm);
-           Um.unshift(mm)
+     function bm(mm, xm, Qm) {
+       const am = mm.context,
+         Xm = mm.vertexShader,
+         Om = mm.fragmentShader,
+         nm = mm.program;
+       if (!am.getProgramParameter(nm, am.LINK_STATUS)) {
+         if (!xm.getShaderParameter(Xm, xm.COMPILE_STATUS)) {
+           const Qm = xm.getShaderInfoLog(Xm);
+           if (Qm) throw mm.vertexCompilationError = Qm, new Error("VERTEX SHADER " + Qm)
+         }
+         if (!xm.getShaderParameter(Om, xm.COMPILE_STATUS)) {
+           const Qm = xm.getShaderInfoLog(Om);
+           if (Qm) throw mm.fragmentCompilationError = Qm, new Error("FRAGMENT SHADER " + Qm)
+         }
+         const Qm = am.getProgramInfoLog(nm);
+         if (Qm) throw mm.programLinkError = Qm, new Error(Qm)
+ ... (6 more added lines; see GitHub link above)
```

#### 407. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7607-L7608` → after: `L5967-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5967-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5967-L5968) · [Before (L7607-L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7607-L7608)

```diff
-         return Um
-       }(mm, [])
+       }
+       am.deleteShader(Xm), am.deleteShader(Om), mm.vertexShader = void 0, mm.fragmentShader = void 0, mm.onCompiled && (mm.onCompiled(), mm.onCompiled = void 0)
```

#### 408. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7611-L7616` → after: `L5971-L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5971-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5971-L5993) · [Before (L7611-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7611-L7616)

```diff
-     function HB(mm, Hm, Um) {
-       let dm, xm;
-       return mm ? (mm.ownerNode ? dm = Hm.getId(mm.ownerNode) : xm = Um.getId(mm), {
-         styleId: xm,
-         id: dm
-       }) : {}
+     function Vm(mm, xm, Qm, am, Xm, Om, nm, Ym, ym) {
+       let em = arguments.length > 10 ? arguments[10] : void 0,
+         Fm = arguments.length > 11 ? arguments[11] : void 0,
+         bm = arguments.length > 12 ? arguments[12] : void 0;
+       const Vm = gm(mm.context);
+       Fm || (Fm = Vm.createRawShaderProgramInjection ?? cm), bm || (bm = Vm.createShaderProgramInjection ?? Km);
+       const Dm = mm;
+       Dm.program = am ? Fm(Dm, xm, Qm, Dm.context, ym) : bm(Dm, xm, Qm, Ym, Dm.context, ym), Dm.program.__SPECTOR_rebuildProgram = nm, em()
+     }
+ 
+     function Dm(mm, xm, Qm, am, Om, nm) {
+       return um((0, Xm.e)(mm, Qm, am), xm, Om, nm)
+     }
+ 
+     function um(mm, xm, Qm, am) {
+       const Xm = Qm.createShader("vertex" === xm ? Qm.VERTEX_SHADER : Qm.FRAGMENT_SHADER);
+ ... (7 more added lines; see GitHub link above)
```

#### 409. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7620-L7651` → after: `L5997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5997) · [Before (L7620-L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7620-L7651)

```diff
-       let {
-         mirror: Um,
-         stylesheetManager: dm
-       } = mm;
-       var xm, Am, Dm;
-       let Bm = null;
-       Bm = "#document" === Hm.nodeName ? Um.getId(Hm) : Um.getId(mD.host(Hm));
-       const Pm = "#document" === Hm.nodeName ? null == (xm = Hm.defaultView) ? void 0 : xm.Document : null == (Dm = null == (Am = Hm.ownerDocument) ? void 0 : Am.defaultView) ? void 0 : Dm.ShadowRoot,
-         Lm = (null == Pm ? void 0 : Pm.prototype) ? Object.getOwnPropertyDescriptor(null == Pm ? void 0 : Pm.prototype, "adoptedStyleSheets") : void 0;
-       return null !== Bm && -1 !== Bm && Pm && Lm ? (Object.defineProperty(Hm, "adoptedStyleSheets", {
-         configurable: Lm.configurable,
-         enumerable: Lm.enumerable,
-         get() {
-           var mm;
-           return null == (mm = Lm.get) ? void 0 : mm.call(this)
-         },
- ... (16 more removed lines; see GitHub link above)
+       xm.useProgram(mm)
```

#### 410. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7654-L7700` → after: `L6000-L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6000-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6000-L6026) · [Before (L7654-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7654-L7700)

```diff
-     function dB(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Um = mm.doc.defaultView;
-       if (!Um) return () => {};
-       let dm;
-       ! function(mm, Hm) {
-         const {
-           mutationCb: Um,
-           mousemoveCb: dm,
-           mouseInteractionCb: xm,
-           scrollCb: Am,
-           viewportResizeCb: Dm,
-           inputCb: Bm,
-           mediaInteractionCb: Pm,
-           styleSheetRuleCb: Lm,
-           styleDeclarationCb: Fm,
- ... (31 more removed lines; see GitHub link above)
+     function tm(mm, xm) {
+       const Qm = mm;
+       if (!Qm.isParallelCompiled) return void xm(mm);
+       const am = Qm.onCompiled;
+       Qm.onCompiled = () => {
+         am?.(), xm(mm)
+       }
+     }
+   },
+   43745: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       ThinEngine: () => Am
+     });
+     var am = Qm(43753),
+       Xm = Qm(43776),
+       Om = Qm(43796),
+ ... (11 more added lines; see GitHub link above)
```

#### 411. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7702-L7809` → after: `L6028-L6127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6028-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6028-L6127) · [Before (L7702-L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7702-L7809)

```diff
-       }(mm, Hm);
-       let xm = () => {};
-       mm.recordDOM && ([dm, xm] = fD(mm, mm.doc));
-       const Am = function(mm) {
-           let {
-             mousemoveCb: Hm,
-             sampling: Um,
-             doc: dm,
-             mirror: xm
-           } = mm;
-           if (!1 === Um.mousemove) return () => {};
-           const Am = "number" === typeof Um.mousemove ? Um.mousemove : 50,
-             Dm = "number" === typeof Um.mousemoveCallback ? Um.mousemoveCallback : 500;
-           let Bm, Pm = [];
-           const Lm = xD(VD((mm => {
-               const Um = Date.now() - Bm;
- ... (92 more removed lines; see GitHub link above)
+         return mm
+       }
+     }
+     const Km = /(flat\s)?\s*varying\s*.*/;
+     class ym {
+       constructor() {
+         this.shaderLanguage = 0
+       }
+       attributeProcessor(mm) {
+         return mm.replace("attribute", "in")
+       }
+       varyingCheck(mm, xm) {
+         return Km.test(mm)
+       }
+       varyingProcessor(mm, xm) {
+         return mm.replace("varying", xm ? "in" : "out")
+ ... (84 more added lines; see GitHub link above)
```

#### 412. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7811` → after: `L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6129) · [Before (L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7811)

```diff
-             }))
+             }
```

#### 413. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7813-L7821` → after: `L6131-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6131-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6131-L6146) · [Before (L7813-L7821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7813-L7821)

```diff
- 
-           function am(mm, Um) {
-             const xm = iD.get(mm);
-             if (!xm || xm.text !== Um.text || xm.isChecked !== Um.isChecked) {
-               iD.set(mm, Um);
-               const xm = dm.getId(mm);
-               VD(Hm)({
-                 ...Um,
-                 id: xm
+           if (this._doNotHandleContextLost ? this._onContextLost = () => {
+               (0, Xm.A)(this._gl)
+             } : (this._onContextLost = mm => {
+               mm.preventDefault(), this._contextWasLost = !0, (0, Xm.A)(this._gl), gm.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
+             }, this._onContextRestored = () => {
+               this._restoreEngineAfterContextLost((() => this._initGLContext()))
+             }, Om.addEventListener("webglcontextrestored", this._onContextRestored, !1), Qm.powerPreference = Qm.powerPreference || "high-performance"), Om.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Qm.xrCompatible = !1), !Qm.disableWebG … [truncated]
+             this._gl = Om.getContext("webgl2", Qm) || Om.getContext("experimental-webgl2", Qm), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
+           } catch (Km) {}
+           if (!this._gl) {
+             if (!Om) throw new Error("The provided canvas is null or undefined.");
+             try {
+               this._gl = Om.getContext("webgl", Qm) || Om.getContext("experimental-webgl", Qm)
+             } catch (Km) {
+               throw new Error("WebGL not supported", {
+                 cause: Km
```

#### 414. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7825-L7828` → after: `L6150-L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6150-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6150-L6287) · [Before (L7825-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7825-L7828)

```diff
-           const km = ("last" === Fm.input ? ["change"] : ["input", "change"]).map((mm => HD(mm, VD(bm), Um))),
-             Rm = Um.defaultView;
-           if (!Rm) return () => {
-             km.forEach((mm => mm()))
+           if (!this._gl) throw new Error("WebGL not supported")
+         } else {
+           this._gl = mm, Om = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
+           const xm = this._gl.getContextAttributes();
+           xm && (Qm.stencil = xm.stencil)
+         }
+         this._sharedInit(Om), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Qm.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Qm.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
+         for (let Xm = 0; Xm < this._caps.maxVertexAttribs; Xm++) this._currentBufferPointers[Xm] = new Jm;
+         this._shaderProcessor = this.webGLVersion > 1 ? new ym : new cm;
+         const nm = `Babylon.js v${Am.Version}`;
+         gm.c.Log(nm + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", nm);
+         const Ym = (0, Xm.D)(this._gl);
+         Ym.validateShaderPrograms = this.validateShaderPrograms, Ym.parallelShaderCompile = this._caps.parallelShaderCompile
+       }
+       _clearEmptyResources() {
+         this._dummyFramebuffer = null, super._clearEmptyResources()
+ ... (122 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7830-L8086` → after: `L6289-L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6289-L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6289-L6295) · [Before (L7830-L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L7830-L8086)

```diff
-           const lm = Rm.Object.getOwnPropertyDescriptor(Rm.HTMLInputElement.prototype, "value"),
-             Im = [
-               [Rm.HTMLInputElement.prototype, "value"],
-               [Rm.HTMLInputElement.prototype, "checked"],
-               [Rm.HTMLSelectElement.prototype, "value"],
-               [Rm.HTMLTextAreaElement.prototype, "value"],
-               [Rm.HTMLSelectElement.prototype, "selectedIndex"],
-               [Rm.HTMLOptionElement.prototype, "selected"]
-             ];
-           return lm && lm.set && km.push(...Im.map((mm => AD(mm[0], mm[1], {
-             set() {
-               VD(bm)({
-                 target: this,
-                 isTrusted: !1
-               })
-             }
- ... (241 more removed lines; see GitHub link above)
+           else {
+             const mm = this._gl.getExtension("EXT_sRGB");
+             null != mm && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
+               SRGB: mm.SRGB_EXT,
+               SRGB8: mm.SRGB_ALPHA_EXT,
+               SRGB8_ALPHA8: mm.SRGB_ALPHA_EXT
+             })
```

#### 416. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8088-L8102` → after: `L6297-L6374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6297-L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6297-L6374) · [Before (L8088-L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/340.js#L8088-L8102)

```diff
-         }));
-         return xm.push((() => {
-           dm.FontFace = Dm
-         })), xm.push(Bm), VD((() => {
-           xm.forEach((mm => mm()))
-         }))
-       }(mm)));
-       const Rm = function(mm) {
-           const {
-             doc: Hm,
-             mirror: Um,
-             blockClass: dm,
-             blockSelector: xm,
-             selectionCb: Am
-           } = mm;
+           if (this._creationOptions) {
+             const mm = this._creationOptions.forceSRGBBufferSupportState;
+             void 0 !== mm && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && mm)
+           }
+         }
+         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
+         for (let Qm = 0; Qm < this._maxSimultaneousTextures; Qm++) this._nextFreeTextureSlots.push(Qm);
+         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
+       }
+       _initFeatures() {
+         this._features = {
+           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
+           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
+           supportDepthStencilTexture: 1 !== this._webGLVersion,
+           supportShadowSamplers: 1 !== this._webGLVersion,
+           uniformBufferHardCheckMatrix: !1,
+ ... (62 more added lines; see GitHub link above)
```
