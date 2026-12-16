# Changed — Bundle Modifications Report (Part 019 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `19 / 80` (**261** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 35. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1078-L1121` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L379-L380) · [Before (L1078-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1078-L1121)

```diff
-     }
-     const SF = 3,
-       fF = 250,
-       nF = new WeakMap,
-       qF = ZD.C.define(),
-       IF = ZD.C.define();
- 
-     function cF(DD, JD, FD) {
-       return JD.notes.flatMap((kD => {
-         const sD = function(DD, JD, FD) {
-           if (FD < 1 || FD > DD.lines) return null;
-           const {
-             from: kD,
-             to: sD
-           } = DD.line(FD);
-           return {
- ... (28 more removed lines; see GitHub link above)
+       affects(II) {
+         return this.handles(II)
```

#### 36. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1123-L1125` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L382-L383) · [Before (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1123-L1125)

```diff
-       eq(DD) {
-         const [JD, FD] = [this.note, DD.note];
-         return JD.line === FD.line && JD.kind === FD.kind && JD.anchor === FD.anchor && JD.text === FD.text && JD.count === FD.count && JD.stale === FD.stale
+       placedBy(II) {
+         return pI.e[II].meta.rootName === rI.o ? null : rI.o
```

#### 37. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1127` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L385) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1127)

```diff
-       toDOM() {
+       shape(II, JI, iI, mI, EI) {
```

#### 38. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1129-L1143` → after: `L387-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L387-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L387-L397) · [Before (L1129-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1129-L1143)

```diff
-           note: DD
-         } = this, JD = document.createElement("span");
-         JD.className = `cm-codeNoteChip cm-codeNote-${DD.kind}`, JD.classList.toggle("cm-codeNoteSomewhere", "callback" === DD.anchor), JD.classList.toggle("cm-codeNoteStale", DD.stale), JD.setAttribute("role", "button"), JD.title = DD.text;
-         const FD = document.createElement("span");
-         if (FD.className = "cm-codeNoteChipText", FD.textContent = function(DD) {
-             return "log" === DD.kind ? DD.text : (0, kF.d)(DD.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
-           }(DD), JD.appendChild(FD), DD.count > 1) {
-           const FD = document.createElement("span");
-           FD.className = "cm-codeNoteChipCount", FD.textContent = `\xd7${DD.count}`, JD.appendChild(FD)
-         }
-         return JD.addEventListener("mousedown", (DD => {
-           DD.preventDefault()
-         })), JD.addEventListener("click", (() => {
-           this.toggle(DD.line)
-         })), JD
+           rootId: gI,
+           rootName: wI,
+           rot: MI
+         } = pI.e[EI].meta;
+         let uI = 0;
+         return rI.w[MI].forEach(((rI, EI) => {
+           var wI;
+           let [xI, kI, eI] = rI;
+           const PI = null === (wI = pI.e[II(JI + xI, iI + kI, mI + eI)]) || void 0 === wI ? void 0 : wI.meta;
+           (null === PI || void 0 === PI ? void 0 : PI.rootId) === gI && PI.rot === MI && (uI |= 1 << EI)
+         })), (0, pI.g)((0, rI.e)(wI, MI, uI))
```

#### 39. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1145-L1148` → after: `L399-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L399-L401) · [Before (L1145-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1145-L1148)

```diff
-     }
-     class VF extends VD.j {
-       constructor(DD) {
-         super(), this.note = DD
+     }, ...EI.b.map((II => new gI.e(II))), new class {
+       constructor() {
+         this.reshapeOffsets = ZI
```

#### 40. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1150-L1152` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L403-L405) · [Before (L1150-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1150-L1152)

```diff
-       eq(DD) {
-         var JD, FD, kD, sD, UD, xD;
-         return (null === (JD = this.note) || void 0 === JD ? void 0 : JD.kind) === (null === (FD = DD.note) || void 0 === FD ? void 0 : FD.kind) && (null === (kD = this.note) || void 0 === kD ? void 0 : kD.anchor) === (null === (sD = DD.note) || void 0 === sD ? void 0 : sD.anchor … [truncated]
+       handles(II) {
+         const JI = KI(II);
+         return HI.has(JI) || JI === PI.f
```

#### 41. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1154-L1159` → after: `L407-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L407-L409) · [Before (L1154-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1154-L1159)

```diff
-       toDOM() {
-         const DD = document.createElement("span"),
-           {
-             note: JD
-           } = this;
-         return DD.className = JD ? `cm-codeNoteDot cm-codeNote-${JD.kind}` : "cm-codeNoteDot", DD.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === JD || void 0 === JD ? void 0 : JD.anchor)), DD.classList.toggle("cm-codeNoteStale", !0 === (null === JD || void 0 == … [truncated]
+       affects(II) {
+         const JI = KI(II);
+         return qI.has(JI) || hI.has(JI) || JI === LI || JI === PI.f || void 0 !== PI.b[JI]
```

#### 42. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1161-L1259` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L411-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L411-L420) · [Before (L1161-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1161-L1259)

```diff
-     }
- 
-     function bF(DD, JD, FD) {
-       var kD;
-       if (!JD.errors && !JD.logs) return [];
-       const sD = null !== (kD = nF.get(FD)) && void 0 !== kD ? kD : new Map;
-       nF.set(FD, sD);
-       const UD = ZD.G.define({
-           create(kD) {
-             const UD = FD.getState(),
-               xD = tF(UD),
-               dD = sD.get(DD),
-               uD = {
-                 ran: kD.doc,
-                 changes: ZD.ChangeSet.empty(kD.doc.length),
-                 lostEdits: !1
- ... (83 more removed lines; see GitHub link above)
+       shape(II, JI, iI, rI, mI, EI) {
+         const {
+           rootName: gI,
+           rot: wI
+         } = pI.e[mI].meta;
+         return gI === PI.f ? EI ? mI : function(II, JI, iI, rI, mI) {
+           const [EI, gI] = PI.e[mI - 1];
+           for (let wI = 1; wI <= PI.D; wI++) {
+             const [MI, uI] = [JI - EI * wI, rI - gI * wI], xI = II(MI, iI, uI);
+             if (KI(xI) === PI.f && pI.e[xI].meta.rot === mI && DI(JI, iI, rI, MI, uI)) return (0, pI.g)((0, PI._)(mI, !yI(xI)))
```

#### 43. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1261` → after: `L422-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L422-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L422-L449) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1261)

```diff
-         }, xD.set(DD, JD)), JD
+           return (0, pI.g)((0, PI._)(mI, !1))
+         }(II, JI, iI, rI, wI) : (0, pI.g)((0, PI.J)(gI, wI, function(II, JI, iI, rI, mI) {
+           const [EI, gI] = PI.e[mI - 1], wI = (mI, EI) => function(II, JI, iI) {
+             var rI;
+             const mI = null === (rI = pI.e[II]) || void 0 === rI ? void 0 : rI.meta;
+             if (!mI) return !1;
+             const EI = mI.rootName,
+               gI = qI.has(EI) || yI(II);
+             if (!gI && !hI.has(EI) && EI !== LI) return !1;
+             const [wI, MI] = PI.e[mI.rot - 1];
+             if (gI && wI === -JI && MI === -iI) return !0;
+             if (hI.has(EI)) return wI === JI && MI === iI;
+             const uI = pI.e[II].name;
+             return (EI === LI ? (0, PI.W)(uI, wI, MI) : EI === XI ? [(0, PI.K)(uI, wI, MI)] : []).some((II => {
+               let [pI, rI] = II;
+               return pI === -JI && rI === -iI
+ ... (12 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1263-L1412` → after: `L451-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L451-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L451-L471) · [Before (L1263-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1263-L1412)

```diff
-       const uD = VD.m.fromClass(class {
-         constructor(DD) {
-           this.view = DD, this.wD = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = DD => {
-             const JD = this.view.state.field(UD).openLine;
-             this.view.dispatch({
-               effects: IF.of(JD === DD ? null : DD)
-             })
-           }, this.wD = this.chips(), this.unsubscribe = FD.subscribe((() => {
-             this.schedule()
-           }))
-         }
-         update(JD) {
-           const FD = JD.state.field(UD);
-           (JD.docChanged || JD.viewportChanged || JD.startState.field(UD) !== FD) && (this.wD = this.chips()), JD.docChanged && this.schedule(), sD.set(DD, FD)
-         }
-         destroy() {
- ... (134 more removed lines; see GitHub link above)
+       handles(II) {
+         var JI;
+         return (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta.rootId) === this.rootId
+       }
+       affects(II) {
+         return this.handles(II)
+       }
+       shape(II, JI, iI, rI, mI, EI, gI) {
+         const wI = FI(mI);
+         return EI ? (0, pI.g)(AI(wI.rot, this.reshapedHalf(II, JI, iI, rI, wI))) : (0, pI.g)(AI(wI.rot, gI ? null : this.placedHalf(II, JI, iI, rI, wI.rot)))
+       }
+       placedHalf(II, JI, iI, pI, rI) {
+         const [mI, EI] = cI.c[rI];
+         for (const [gI, wI] of [
+             ["right", 1],
+             ["left", -1]
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1415-L1428` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L475-L481) · [Before (L1415-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1415-L1428)

```diff
-     }
-     const EF = {
-       position: 80,
-       render(DD) {
-         const JD = mF.get(DD);
-         if (!JD) return null;
-         const FD = document.createElement("span");
-         return FD.className = "cm-completionDetail", FD.textContent = JD.knownType.get(JD.typeKey) || "\xa0", JD.whenVisible(FD, (() => {
-           const DD = JD.details();
-           if (DD) {
-             const kD = hD().displayPartsToString(DD.displayParts);
-             JD.knownType.set(JD.typeKey, kD), FD.textContent = kD || "\xa0"
-           }
-         })), FD
+       reshapedHalf(II, JI, iI, pI, rI) {
+         if (null !== rI.half && VI(II, JI, iI, pI, rI)) return rI.half;
+         for (const mI of ["right", "left"]) {
+           const [EI, gI] = (0, nI.h)(rI.rot, mI), wI = NI(II, JI + EI, iI, pI + gI);
+           if (null !== wI && wI.rot === rI.rot && wI.half === nI.l[mI]) return mI
+         }
+         return null
```

#### 46. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1430-L1431` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L483) · [Before (L1430-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1430-L1431)

```diff
-     };
-     class YF {
+     }, new class {
```

#### 47. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1433-L1440` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L485) · [Before (L1433-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1433-L1440)

```diff
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((DD => {
-           for (const kD of DD) {
-             var JD, FD;
-             if (kD.isIntersecting) null === (JD = this.observer) || void 0 === JD || JD.unobserve(kD.target), null === (FD = this.callbacks.get(kD.target)) || void 0 === FD || FD()
-           }
-         })), this.whenVisible = (DD, JD) => {
-           this.observer ? (this.callbacks.set(DD, JD), this.observer.observe(DD)) : JD()
-         }
+         this.reshapeOffsets = []
```

#### 48. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1442` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L487) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1442)

```diff
-       disconnect() {
+       handles(II) {
```

#### 49. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1444` → after: `L489-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L489-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L489-L511) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1444)

```diff
-         null === (DD = this.observer) || void 0 === DD || DD.disconnect()
+         const iI = null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta;
+         return void 0 !== iI && (0, bI.g)(iI.rootName, pI.e)
+       }
+       affects() {
+         return !1
+       }
+       shape(II, JI, iI, rI, mI, EI, gI) {
+         if (EI) return mI;
+         const {
+           rootId: wI,
+           rootName: MI
+         } = pI.e[mI].meta;
+         return gI ? (0, pI.g)((0, bI.k)(MI)) : wI
+       }
+     }, new WI.c, new class {
+       constructor() {
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1459-L1474` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L533-L535) · [Before (L1459-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1459-L1474)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
- 
-       function FD(DD, JD) {
-         let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const kD = [];
-         for (const sD of DD) {
-           let DD;
-           DD = "punctuation" === sD.kind ? RF.text : "parameterName" === sD.kind ? RF.parameterName : JD, kD.push({
-             str: sD.text,
-             style: {
-               color: DD,
-               opacity: FD ? .5 : void 0
-             }
-           })
-         }
-         return kD
+       for (const pI of fI) {
+         var JI, iI;
+         if (pI.handles(II)) return null !== (JI = null === (iI = pI.placedBy) || void 0 === iI ? void 0 : iI.call(pI, II)) && void 0 !== JI ? JI : null
```

#### 51. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1476-L1482` → after: `L537-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L537-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L537-L560) · [Before (L1476-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1476-L1482)

```diff
-       const kD = [];
-       if (kD.push(...FD(DD.prefixDisplayParts, RF.text)), DD.parameters.length > 0) {
-         kD.push("\n");
-         for (let sD = 0; sD < DD.parameters.length; sD++) {
-           const UD = DD.parameters[sD];
-           kD.push("\t"), kD.push(...FD(UD.displayParts, RF.parameter, null !== JD && sD !== JD)), kD.push("\n")
-         }
+       return null
+     }
+   },
+   46110: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => nI,
+       e: () => hI,
+       i: () => qI
+     });
+     var pI = iI(12989),
+       rI = iI(13011),
+       mI = iI(13077),
+       EI = iI(46114),
+       gI = iI(13065);
+     const wI = (0, EI.Q)("pipe"),
+       MI = (0, EI.Q)("tank"),
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1486-L1492` → after: `L563-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L563-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L563-L583) · [Before (L1486-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1486-L1492)

```diff
-     var oF = function(DD) {
-       return DD[DD.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", DD[DD.DuplicateIdentifier = 2300] = "DuplicateIdentifier", DD
-     }(oF || {});
-     const gF = new Set([oF.DuplicateIdentifier]),
-       vF = new Set([oF.VariableDefinedElsewhere]),
-       PF = new Set([]),
-       lF = "/index.js";
+     const eI = {
+         water: kI(!0, ["Condenser"], ["Centrifuge", "Synthesizer", EI.d]),
+         cryo: kI(!1, [EI.d], [])
+       },
+       PI = new Set([...eI.water.roots, ...eI.cryo.roots]),
+       DI = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+         py: [0, 1, 0],
+         pz: [0, 0, 1]
+       },
+       LI = rI.h.map((II => DI[II])),
+       XI = LI.map((II => {
+         let [JI, iI, pI] = II;
+ ... (5 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1495` → after: `L586-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L586-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L586-L595) · [Before (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1495)

```diff
-       return "/" + DD
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const iI = pI.e[II],
+         rI = null === iI || void 0 === iI ? void 0 : iI.meta.rootName,
+         kI = eI[JI];
+       if (!rI || !kI.roots.has(rI)) return null;
+       if ((0, mI.m)(rI)) return (0, EI.M)(iI.name) === JI ? wI : null;
+       if (rI === EI.p) return MI;
+       if (rI === xI) return iI.name.endsWith("|Water") ? uI : null;
+       const [PI, DI] = gI.e[(iI.meta.rot || 1) - 1];
+       return (0, EI.Q)(kI.makers.has(rI) ? "maker" : "user", [-PI, 0, -DI])
```

#### 54. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1498-L1499` → after: `L598-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L598-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L598-L609) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1498-L1499)

```diff
-     function QF(DD) {
-       return !!DD && ((0, fD.n)(DD) || (0, fD.l)(DD))
+     function qI(II, JI, iI, rI) {
+       let mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+         makers: gI
+       } = eI[mI];
+       return LI.some(((MI, uI) => {
+         var xI, kI;
+         let [eI, PI, DI] = MI;
+         const LI = II(JI + eI, iI + PI, rI + DI),
+           qI = HI(LI, mI);
+         return null !== qI && gI.has(null !== (xI = null === (kI = pI.e[LI]) || void 0 === kI ? void 0 : kI.meta.rootName) && void 0 !== xI ? xI : "") && !(0, EI.T)(wI, qI, XI[uI])
+       }))
```

#### 55. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1502-L1511` → after: `L612-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L612-L614) · [Before (L1502-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1502-L1511)

```diff
-     function XF(DD, JD, FD) {
-       return () => {
-         let kD = [...JD.languageService.getSemanticDiagnostics(FD), ...JD.languageService.getSyntacticDiagnostics(FD)];
-         return kD = kD.filter((DD => !(0, ID.B)(DD.start) && !(0, ID.B)(DD.length) && !gF.has(DD.code))), DD || (kD = kD.filter((DD => !vF.has(DD.code)))), kD.map((DD => ({
-           from: DD.start,
-           to: DD.start + DD.length,
-           message: "string" === typeof DD.messageText ? DD.messageText : DD.messageText.messageText,
-           severity: PF.has(DD.code) ? "warning" : "error"
-         })))
-       }
+     function hI(II) {
+       const JI = pI.e[II];
+       return JI ? (0, EI.M)(JI.name) : null
```

#### 56. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1515-L1530` → after: `L619-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L619-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L619-L627) · [Before (L1515-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1515-L1530)

```diff
-       return JD => {
-         const FD = document.createElement("div");
-         FD.className = "CodeEditorTooltip";
-         let kD = !1;
-         return queueMicrotask((() => {
-           kD || (dD.render((0, MF.jsx)(tD.d, {
-             text: DD
-           }), FD), JD.requestMeasure())
-         })), {
-           dom: FD,
-           destroy() {
-             kD = !0, queueMicrotask((() => {
-               dD.unmountComponentAtNode(FD)
-             }))
-           }
-         }
+       if (!ZI) {
+         ZI = new Map;
+         for (const II of ["water", "cryo"])
+           for (let JI = 0; JI < 64; JI++)
+             for (const iI of [!1, !0]) ZI.set((0, mI.n)(II, JI, iI), {
+               Pk: II,
+               mask: JI,
+               full: iI
+             })
```

#### 57. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1534-L1535` → after: `L635-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L635-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L635-L659) · [Before (L1534-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1534-L1535)

```diff
-     function WF(DD, JD, FD) {
-       return kD => {
+     function cI(II, JI, iI, rI, mI, EI) {
+       return LI.some(((gI, wI) => {
+         var MI, uI, xI;
+         let [kI, eI, PI] = gI;
+         if (0 === (EI >> wI & 1)) return !1;
+         const DI = null !== (MI = null === (uI = pI.e[II(JI + kI, iI + eI, rI + PI)]) || void 0 === uI ? void 0 : uI.name) && void 0 !== MI ? MI : "",
+           LI = KI(DI);
+         return LI ? LI.Pk === mI && LI.full : (null !== (xI = function(II) {
+           var JI;
+           return null !== (JI = yI.get(II)) && void 0 !== JI ? JI : null
+         }(DI)) && void 0 !== xI ? xI : 0) > 0
+       }))
+     }
+     class nI {
+       constructor() {
+         this.reshapeOffsets = LI
+ ... (9 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1537-L1553` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L661) · [Before (L1537-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1537-L1553)

```diff
-         if (!JD) return [];
-         const UD = null === (sD = kD.selection.xt[0]) || void 0 === sD ? void 0 : sD.head;
-         if (void 0 === UD) return [];
-         const xD = DD.languageService.getSignatureHelpItems(FD, UD, {});
-         if (!xD || !xD.items.length) return [];
-         const dD = xD.applicableSpan.start - xD.items[0].prefixDisplayParts.map((DD => DD.text)).join("").length,
-           uD = xD.applicableSpan.start,
-           pD = kD.doc.lineAt(UD),
-           zD = pD.from,
-           jD = Math.min(pD.to, UD);
-         let tD, eD;
-         return dD < zD ? (tD = zD, eD = jD) : (tD = dD, eD = uD), [{
-           pos: tD,
-           end: eD,
-           above: !1,
-           create: wF(HF(xD.items[0], xD.argumentIndex))
- ... (1 more removed lines; see GitHub link above)
+         return (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta.rootName) === mI.c ? mI.f : null
```

#### 59. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1555-L1618` → after: `L663-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L663-L686) · [Before (L1555-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1555-L1618)

```diff
-     }
- 
-     function AF(DD, JD) {
-       return (FD, kD, sD) => {
-         const UD = DD.languageService.getQuickInfoAtPosition(JD, kD);
-         if (!UD) return [];
-         const xD = UD.textSpan.start,
-           dD = UD.textSpan.start + UD.textSpan.length;
-         if (kD < xD || kD >= dD) return [];
-         if (UD.kind === hD().ScriptElementKind.memberFunctionElement || UD.kind === hD().ScriptElementKind.variableElement && "declare" === UD.kindModifiers) {
-           const DD = UD.displayParts.findIndex((DD => "space" === DD.kind)); - 1 !== DD && (UD.displayParts = UD.displayParts.slice(DD));
-           const JD = {
-               prefixDisplayParts: [],
-               parameters: [],
-               suffixDisplayParts: [],
-               documentation: []
- ... (48 more removed lines; see GitHub link above)
+       shape(II, JI, iI, rI, gI, MI) {
+         var uI, xI, kI;
+         const eI = null !== (uI = null === (xI = pI.e[gI]) || void 0 === xI ? void 0 : xI.name) && void 0 !== uI ? uI : "",
+           PI = MI || eI !== mI.f ? null !== (kI = (0, EI.M)(eI)) && void 0 !== kI ? kI : "water" : function(II, JI, iI, pI) {
+             return LI.some(((rI, mI) => {
+               let [gI, MI, uI] = rI;
+               const xI = HI(II(JI + gI, iI + MI, pI + uI), "cryo");
+               return null !== xI && "port" !== xI.kind && (0, EI.T)(wI, xI, XI[mI])
+             })) ? "cryo" : "water"
+           }(II, JI, iI, rI),
+           DI = function(II, JI, iI, pI) {
+             let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+               mI = 0;
+             return LI.forEach(((gI, MI) => {
+               let [uI, xI, kI] = gI;
+               const eI = HI(II(JI + uI, iI + xI, pI + kI), rI);
+ ... (8 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1621-L1646` → after: `L689-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L689-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L689-L714) · [Before (L1621-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1621-L1646)

```diff
-     const Dk = {
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
-       insertSpaceAfterSemicolonInForStatements: !0,
-       insertSpaceBeforeAndAfterBinaryOperators: !0,
-       insertSpaceAfterKeywordsInControlFlowStatements: !0,
-       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
-       insertSpaceBeforeFunctionParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
-       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
-       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
- ... (10 more removed lines; see GitHub link above)
+   },
+   45910: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => pI,
+       g: () => mI
+     });
+     const pI = ["Chest", "Loot Chest", "Moonstone Chest"],
+       rI = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L1649-L2088` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/363.js#L717) · [Before (L1649-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/363.js#L1649-L2088)

```diff
-       let {
-         isLobbyCode: JD,
-         code: FD,
-         onChange: dD,
-         canEditCode: tD,
-         setTemporaryMessage: yD,
-         onEscape: ID,
-         showTooltips: PD,
-         lightMode: lD,
-         collabState: QD,
-         onRemoteDocChange: XD,
-         files: wD,
-         activePath: WD,
-         pluginName: DJ,
-         pluginFile: JJ,
-         pluginSource: FJ,
- ... (424 more removed lines; see GitHub link above)
+       return rI.find((JI => JI.exactMatch ? II === JI.name : II.includes(JI.name)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L4)

```diff
-   55423: (DD, JD, FD) => {
+   45935: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L6-L8)

```diff
-       b: () => mJ,
-       d: () => IJ,
-       h: () => BJ,
+       c: () => XI,
+       e: () => eI,
+       g: () => xI,
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L10)

```diff
-       n: () => KJ,
+       m: () => qI,
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L12-L505` → after: `L12-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L12-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L12-L47) · [Before (L12-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L12-L505)

```diff
-       t: () => tJ
-     });
-     var kD = FD(55429),
-       sD = FD(55436),
-       UD = FD(55459);
-     class xD {
-       constructor(DD, JD, FD, kD) {
-         this.state = DD, this.pos = JD, this.explicit = FD, this.view = kD, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(DD) {
-         let JD = (0, UD.tb)(this.state).resolveInner(this.pos, -1);
-         for (; JD && DD.indexOf(JD.name) < 0;) JD = JD.parent;
-         return JD ? {
-           from: JD.from,
-           to: this.pos,
-           text: this.state.sliceDoc(JD.from, this.pos),
- ... (478 more removed lines; see GitHub link above)
+       q: () => kI
+     });
+     var pI = iI(13081),
+       rI = iI(12989);
+     const mI = pI.r.map((II => {
+         const JI = (0, pI.m)(II.source, II.reach).map((II => rI.e[II].id)),
+           iI = "water" === II.family;
+         return Object.freeze({
+           name: II.kind,
+           family: II.family,
+           reach: II.reach,
+           stepTicks: iI ? 5 : 10,
+           slopeDistance: iI ? 4 : 2,
+           sourceId: rI.e[II.source].id,
+           fallingId: rI.e[(0, pI.k)(II.source)].id,
+           flowingIds: Object.freeze(JI),
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L508-L723` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L50) · [Before (L508-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L508-L723)

```diff
-       return 100 * (DD.boost || 0) + (DD.apply ? 10 : 0) + (DD.info ? 5 : 0) + (DD.type ? 1 : 0)
-     }
-     class bD {
-       constructor(DD, JD, FD, kD, sD, UD) {
-         this.options = DD, this.attrs = JD, this.tooltip = FD, this.timestamp = kD, this.selected = sD, this.disabled = UD
-       }
-       setSelected(DD, JD) {
-         return DD == this.selected || DD >= this.options.length ? this : new bD(this.options, KD(JD, DD), this.tooltip, this.timestamp, DD, this.disabled)
-       }
-       static build(DD, JD, FD, kD, sD, UD) {
-         if (kD && !UD && DD.some((DD => DD.isPending))) return kD.setDisabled();
-         let xD = function(DD, JD) {
-           let FD = [],
-             kD = null,
-             sD = null,
-             UD = DD => {
- ... (200 more removed lines; see GitHub link above)
+       return mI.find((JI => JI.name === II))
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L745-L1161` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L54) · [Before (L745-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L745-L1161)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
-       return FD => {
-         let kD = FD.state.field(RD, !1);
-         if (!kD || !kD.open || kD.open.disabled || Date.now() - kD.open.timestamp < FD.state.facet(fD).interactionDelay) return !1;
-         let UD, xD = 1;
-         "page" == JD && (UD = (0, sD.C)(FD, kD.open.tooltip)) && (xD = Math.max(2, Math.floor(UD.dom.offsetHeight / UD.dom.querySelector("li").offsetHeight) - 1));
-         let {
-           length: dD
-         } = kD.open.options, uD = kD.open.selected > -1 ? kD.open.selected + xD * (DD ? 1 : -1) : DD ? 0 : dD - 1;
-         return uD < 0 ? uD = "page" == JD ? 0 : dD - 1 : uD >= dD && (uD = "page" == JD ? dD - 1 : 0), FD.dispatch({
-           effects: ID.of(uD)
-         }), !0
-       }
-     }
-     const vD = DD => !!DD.state.field(RD, !1) && (DD.dispatch({
-       effects: GD.of(!0)
- ... (401 more removed lines; see GitHub link above)
+       return null === II ? void 0 : EI.get(II)
```

#### 7. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1165-L1187` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L62-L63) · [Before (L1165-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L1165-L1187)

```diff
-       let JD = AD.parse(DD);
-       return (DD, FD, sD, UD) => {
-         let {
-           text: xD,
-           xt: dD
-         } = JD.instantiate(DD.state, sD), {
-           main: uD
-         } = DD.state.selection, pD = {
-           changes: {
-             from: sD,
-             to: UD == uD.from ? uD.to : UD,
-             insert: kD.I.of(xD)
-           },
-           scrollIntoView: !0,
-           annotations: FD ? [eD.of(FD), kD.J.userEvent.of("input.complete")] : void 0
-         };
- ... (7 more removed lines; see GitHub link above)
+       var JI, iI;
+       return null !== (JI = null === (iI = wI(II)) || void 0 === iI ? void 0 : iI.kind.family) && void 0 !== JI ? JI : kI(II)
```

#### 8. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1191-L1278` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L67-L68) · [Before (L1191-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L1191-L1278)

```diff
-       return JD => {
-         let {
-           state: FD,
-           dispatch: kD
-         } = JD, sD = FD.field(UJ, !1);
-         if (!sD || DD < 0 && 0 == sD.active) return !1;
-         let UD = sD.active + DD,
-           xD = DD > 0 && !sD.xt.some((JD => JD.field == UD + DD));
-         return kD(FD.update({
-           selection: xJ(sD.xt, UD),
-           effects: kJ.of(xD ? null : new FJ(sD.xt, UD)),
-           scrollIntoView: !0
-         })), !0
-       }
-     }
-     const pJ = [{
- ... (72 more removed lines; see GitHub link above)
+       var JI;
+       return null === II ? null : null !== (JI = uI.get(II)) && void 0 !== JI ? JI : null
```

#### 9. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1280` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L70) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L1280)

```diff
-     const LJ = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+     rI.e.Obsidian.id, rI.e["Messy Stone"].id;
```

#### 10. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1283-L1487` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L73) · [Before (L1283-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L1283-L1487)

```diff
-       for (let JD = 0; JD < 16; JD += 2)
-         if (LJ.charCodeAt(JD) == DD) return LJ.charAt(JD + 1);
-       return (0, kD._)(DD < 128 ? DD : DD + 1)
-     }
- 
-     function fJ(DD, JD) {
-       return DD.languageDataAt("closeBrackets", JD)[0] || yJ
-     }
-     const nJ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
-       qJ = sD.h.inputHandler.of(((DD, JD, FD, sD) => {
-         if ((nJ ? DD.composing : DD.compositionStarted) || DD.state.readOnly) return !1;
-         let UD = DD.state.selection.main;
-         if (sD.length > 2 || 2 == sD.length && 1 == (0, kD.O)((0, kD.M)(sD, 0)) || JD != UD.from || FD != UD.to) return !1;
-         let xD = function(DD, JD) {
-           let FD = fJ(DD, DD.selection.main.head),
-             sD = FD.brackets || yJ.brackets;
- ... (189 more removed lines; see GitHub link above)
+       return mI.filter((JI => JI.family === II)).flatMap((II => [II.stillId, II.sourceId, II.fallingId, ...II.flowingIds]))
```

#### 11. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1491-L1502` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L78) · [Before (L1491-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L1491-L1502)

```diff
-       let FD = (0, UD.tb)(DD).resolveInner(JD + 1);
-       return FD.parent && FD.from == JD
-     }
- 
-     function iJ(DD, JD, FD) {
-       let sD = DD.charCategorizer(JD);
-       if (sD(DD.sliceDoc(JD - 1, JD)) != kD.i.Word) return JD;
-       for (let UD of FD) {
-         let FD = JD - UD.length;
-         if (DD.sliceDoc(FD, JD) == UD && sD(DD.sliceDoc(FD - 1, FD)) != kD.i.Word) return FD
-       }
-       return -1
+       return JI && "water" === II ? PI : 0
```

#### 12. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1506-L1562` → after: `L85-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L85-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L85-L94) · [Before (L1506-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L1506-L1562)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       return [QD, RD, fD.of(DD), lD, EJ, XD]
-     }
-     const KJ = [{
-         key: "Ctrl-Space",
-         run: vD
-       }, {
-         mac: "Alt-`",
-         run: vD
-       }, {
-         mac: "Alt-i",
-         run: vD
-       }, {
-         key: "Escape",
-         run: DD => {
-           let JD = DD.state.field(RD, !1);
- ... (41 more removed lines; see GitHub link above)
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hI() + 1,
+         JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.g,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
+       const rI = new Uint8Array(II);
+       for (const pI of mI) {
+         const mI = ("water" === pI.family ? 1 : 2) << 4,
+           wI = JI && "water" === pI.family ? HI : 0,
+           MI = mI | wI | DI(pI.family, JI);
+         for (const JI of [pI.stillId, pI.sourceId]) JI < II && (rI[JI] = MI);
+         for (const JI of [pI.fallingId, ...pI.flowingIds]) JI < II && (rI[JI] = iI ? mI | wI | LI | ("flowing" !== (gI = EI.get(JI)).state ? 0 : 2 + Math.round(12 * gI.distance / gI.kind.reach)) : MI)
```

#### 13. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1592-L1943` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/364.js#L101-L102) · [Before (L1592-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/364.js#L1592-L1943)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       return [uD, xD.of(Object.assign({
-         generatedID: Math.floor(1e9 * Math.random()).toString(36)
-       }, DD))]
-     }
- 
-     function zD(DD, JD) {
-       let {
-         version: FD,
-         unconfirmed: pD
-       } = DD.field(uD), {
-         clientID: zD
-       } = DD.facet(xD);
-       FD += JD.length;
-       let jD = [],
-         tD = null,
- ... (336 more removed lines; see GitHub link above)
+       let II = 0;
+       for (const JI of mI) II = Math.max(II, JI.stillId, JI.sourceId, JI.fallingId, ...JI.flowingIds);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L4)

```diff
-   55429: (DD, JD, FD) => {
+   46174: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L7-L28` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L7) · [Before (L7-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L7-L28)

```diff
-       g: () => iD,
-       ChangeSet: () => mD,
-       i: () => bJ,
-       j: () => HD,
-       l: () => KJ,
-       o: () => vD,
-       r: () => TD,
-       s: () => sJ,
-       w: () => HJ,
-       u: () => oJ,
-       z: () => YJ,
-       C: () => fJ,
-       G: () => WD,
-       I: () => hD,
-       J: () => nJ,
-       M: () => CD,
- ... (6 more removed lines; see GitHub link above)
+       h: () => qI
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L30-L52` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L9-L19) · [Before (L30-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L30-L52)

```diff
-     let kD = [],
-       sD = [];
- 
-     function UD(DD) {
-       if (DD < 768) return !1;
-       for (let JD = 0, FD = kD.length;;) {
-         let UD = JD + FD >> 1;
-         if (DD < kD[UD]) FD = UD;
-         else {
-           if (!(DD >= sD[UD])) return !0;
-           JD = UD + 1
-         }
-         if (JD == FD) return !1
-       }
-     }
- 
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(43640),
+       rI = iI(43642),
+       mI = iI(43440),
+       EI = iI(43596),
+       gI = iI(43635),
+       wI = iI(43627),
+       MI = iI(43498),
+       uI = iI(43515),
+       xI = iI(43744),
+       kI = iI(43845),
+       eI = iI(43693);
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L55-L73` → after: `L22-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L22-L30) · [Before (L55-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L55-L73)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? pD : zD)(DD, JD, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
- 
-     function pD(DD, JD, FD) {
-       if (JD == DD.length) return JD;
-       JD && tD(DD.charCodeAt(JD)) && eD(DD.charCodeAt(JD - 1)) && JD--;
-       let kD = jD(DD, JD);
-       for (JD += yD(kD); JD < DD.length;) {
-         let sD = jD(DD, JD);
-         if (kD == dD || sD == dD || FD && UD(sD)) JD += yD(sD), kD = sD;
-         else {
-           if (!xD(sD)) break;
-           {
-             let FD = 0,
-               kD = JD - 2;
-             for (; kD >= 0 && xD(jD(DD, kD));) FD++, kD -= 2;
- ... (3 more removed lines; see GitHub link above)
+       let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const pI = JI.width,
+         rI = JI.height;
+       if (II instanceof Float32Array) {
+         let JI = II.byteLength / II.BYTES_PER_ELEMENT;
+         const iI = new Uint8Array(JI);
+         for (; --JI >= 0;) {
+           let pI = II[JI];
+           pI < 0 ? pI = 0 : pI > 1 && (pI = 1), iI[JI] = 255 * pI
```

#### 5. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L76-L83` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L34-L43) · [Before (L76-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L76-L83)

```diff
-       return JD
-     }
- 
-     function zD(DD, JD, FD) {
-       for (; JD > 0;) {
-         let kD = pD(DD, JD - 2, FD);
-         if (kD < JD) return kD;
-         JD--
+       const mI = document.createElement("canvas");
+       mI.width = pI, mI.height = rI;
+       const EI = mI.getContext("2d");
+       if (!EI) return null;
+       const gI = EI.createImageData(pI, rI);
+       if (gI.data.set(II), EI.putImageData(gI, 0, 0), iI) {
+         const II = document.createElement("canvas");
+         II.width = pI, II.height = rI;
+         const JI = II.getContext("2d");
+         return JI ? (JI.translate(0, rI), JI.scale(1, -1), JI.drawImage(mI, 0, 0), II.toDataURL("image/png")) : null
```

#### 6. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L85-L92` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L45) · [Before (L85-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L85-L92)

```diff
-       return 0
-     }
- 
-     function jD(DD, JD) {
-       let FD = DD.charCodeAt(JD);
-       if (!eD(FD) || JD + 1 == DD.length) return FD;
-       let kD = DD.charCodeAt(JD + 1);
-       return tD(kD) ? kD - 56320 + (FD - 55296 << 10) + 65536 : FD
+       return mI.toDataURL("image/png")
```

#### 7. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L96-L319` → after: `L49-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L49-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L49-L91) · [Before (L96-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L96-L319)

```diff
-       return DD >= 56320 && DD < 57344
-     }
- 
-     function eD(DD) {
-       return DD >= 55296 && DD < 56320
-     }
- 
-     function yD(DD) {
-       return DD < 65536 ? 1 : 2
-     }
-     class hD {
-       lineAt(DD) {
-         if (DD < 0 || DD > this.length) throw new RangeError(`Invalid position ${DD} in document of length ${this.length}`);
-         return this.lineInner(DD, !1, 1, 0)
-       }
-       line(DD) {
- ... (208 more removed lines; see GitHub link above)
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const pI = II.getInternalTexture();
+       if (!pI) return null;
+       const rI = II._readPixelsSync(JI, iI);
+       return rI ? PI(rI, II.getSize(), pI.invertY) : null
+     }
+     async function LI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const pI = II.getInternalTexture();
+       if (!pI) return null;
+       const rI = await II.readPixels(JI, iI);
+       return rI ? PI(rI, II.getSize(), pI.invertY) : null
+     }
+     var XI = iI(44053),
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L324-L379` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L94-L97) · [Before (L324-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L324-L379)

```diff
- 
-         function zD(DD) {
-           let JD;
-           if (DD.lines > sD && DD instanceof GD)
-             for (let FD of DD.children) zD(FD);
-           else DD.lines > UD && (dD > UD || !dD) ? (jD(), xD.push(DD)) : DD instanceof rD && dD && (JD = pD[pD.length - 1]) instanceof rD && DD.lines + JD.lines <= 32 ? (dD += DD.lines, uD += DD.length + 1, pD[pD.length - 1] = new rD(JD.text.concat(DD.text), JD.length + 1 + DD.le … [truncated]
-         }
- 
-         function jD() {
-           0 != dD && (xD.push(1 == pD.length ? pD[0] : GD.from(pD, uD)), uD = -1, dD = pD.length = 0)
-         }
-         for (let tD of DD) zD(tD);
-         return jD(), 1 == xD.length ? xD[0] : new GD(xD, JD)
-       }
-     }
- 
- ... (40 more removed lines; see GitHub link above)
+         return II = class extends AI {
+           static _CreateVideoTexture(JI, iI, pI) {
+             arguments.length > 5 && void 0 !== arguments[5] || II.TRILINEAR_SAMPLINGMODE;
+             throw (0, MI.j)("VideoTexture")
```

#### 9. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L381-L531` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L99-L100) · [Before (L381-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L381-L531)

```diff
-         }
-       }
-       next() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return DD < 0 && (this.nextInner(-DD, -this.dir), DD = this.value.length), this.nextInner(DD, this.dir)
-       }
-     }
-     class fD {
-       constructor(DD, JD, FD) {
-         this.value = "", this.done = !1, this.cursor = new SD(DD, JD > FD ? -1 : 1), this.pos = JD > FD ? DD.length : 0, this.from = Math.min(JD, FD), this.to = Math.max(JD, FD)
-       }
-       nextInner(DD, JD) {
-         if (JD < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         DD += Math.max(0, JD < 0 ? this.pos - this.to : this.from - this.pos);
-         let FD = JD < 0 ? this.pos - this.from : this.to - this.pos;
-         DD > FD && (DD = FD), FD -= DD;
- ... (135 more removed lines; see GitHub link above)
+           get noMipmap() {
+             return this._noMipmap
```

#### 10. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L533-L588` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L102-L103) · [Before (L533-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L533-L588)

```diff
-           kD = uD
-         }
-         if (DD > kD) throw new RangeError(`Position ${DD} is out of range for changeset of length ${kD}`);
-         return sD
-       }
-       touchesRange(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
-         for (let FD = 0, kD = 0; FD < this.sections.length && kD <= JD;) {
-           let sD = kD + this.sections[FD++];
-           if (this.sections[FD++] >= 0 && kD <= JD && sD >= DD) return !(kD < DD && sD > JD) || "cover";
-           kD = sD
-         }
-         return !1
-       }
-       toString() {
-         let DD = "";
- ... (40 more removed lines; see GitHub link above)
+           get mimeType() {
+             return this._mimeType
```

#### 11. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L590-L619` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L105-L106) · [Before (L590-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L590-L619)

```diff
-           sD += UD
-         }
-         return new mD(JD, FD)
-       }
-       compose(DD) {
-         return this.empty ? DD : DD.empty ? this : ND(this, DD, !0)
-       }
-       map(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return DD.empty ? this : MD(this, DD, JD, !0)
-       }
-       iterChanges(DD) {
-         YD(this, DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
-       }
-       get desc() {
-         return iD.create(this.sections)
- ... (14 more removed lines; see GitHub link above)
+           set isBlocking(II) {
+             this._isBlocking = II
```

#### 12. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L621-L625` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L108-L109) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L621-L625)

```diff
-           let uD = DD[UD++];
-           for (; xD < uD;) {
-             if (sD.done) break DD;
-             let DD = Math.min(sD.len, uD - xD);
-             KD(JD, DD, -1), KD(kD, DD, -1 == sD.ins ? -1 : 0 == sD.off ? sD.ins : 0), sD.forward(DD), xD += DD
+           get isBlocking() {
+             return this._isBlocking
```

#### 13. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L627-L670` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L111-L112) · [Before (L627-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L627-L670)

```diff
-         }
-         return {
-           changes: new mD(JD, FD),
-           filtered: iD.create(kD)
-         }
-       }
-       toJSON() {
-         let DD = [];
-         for (let JD = 0; JD < this.sections.length; JD += 2) {
-           let FD = this.sections[JD],
-             kD = this.sections[JD + 1];
-           kD < 0 ? DD.push(FD) : 0 == kD ? DD.push([FD]) : DD.push([FD].concat(this.inserted[JD >> 1].toJSON()))
-         }
-         return DD
-       }
-       static of (DD, JD, FD) {
- ... (28 more removed lines; see GitHub link above)
+           get invertY() {
+             return this._invertY
```

#### 14. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L672-L686` → after: `L114-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L114-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L114-L152) · [Before (L672-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L672-L686)

```diff
-         }(DD), dD(!xD), xD
-       }
-       static empty(DD) {
-         return new mD(DD ? [DD, -1] : [], [])
-       }
-       static fromJSON(DD) {
-         if (!Array.isArray(DD)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let JD = [],
-           FD = [];
-         for (let kD = 0; kD < DD.length; kD++) {
-           let sD = DD[kD];
-           if ("number" == typeof sD) JD.push(sD, -1);
-           else {
-             if (!Array.isArray(sD) || "number" != typeof sD[0] || sD.some(((DD, JD) => JD && "string" != typeof DD))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == sD.length) JD.push(sD[0], 0);
+           constructor(JI, iI, rI, EI) {
+             let gI, wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.TRILINEAR_SAMPLINGMODE,
+               MI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               xI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               kI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               eI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               PI = arguments.length > 9 ? arguments[9] : void 0,
+               DI = arguments.length > 10 ? arguments[10] : void 0,
+               LI = arguments.length > 11 ? arguments[11] : void 0,
+               HI = arguments.length > 12 ? arguments[12] : void 0,
+               qI = arguments.length > 13 ? arguments[13] : void 0;
+             super(iI), this.url = ((0, pI.i)(this, VI), (0, pI.i)(this, bI, null)), this.uOffset = ((0, pI.i)(this, WI), (0, pI.i)(this, GI, 0)), this.vOffset = ((0, pI.i)(this, jI), (0, pI.i)(this, oI, 0)), this.uScale = ((0, pI.i)(this, fI), (0, pI.i)(this, sI, 1)), this.vScale … [truncated]
+             let hI = !1,
+               ZI = null,
+               KI = !0;
+             "object" === typeof rI && null !== rI ? (gI = rI.noMipmap ?? !1, EI = rI.invertY ?? !XI.d, wI = rI.samplingMode ?? II.TRILINEAR_SAMPLINGMODE, MI = rI.onLoad ?? null, xI = rI.onError ?? null, kI = rI.buffer ?? null, eI = rI.deleteBuffer ?? !1, PI = rI.format, DI = rI.m … [truncated]
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L688-L689` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L154-L159) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L688-L689)

```diff
-               for (; FD.length < kD;) FD.push(hD.empty);
-               FD[kD] = hD.of(sD.slice(1)), JD.push(sD[0], FD[kD].length)
+               try {
+                 this._texture = cI.createTexture(this.url, gI, this._invertY, yI, wI, nI, CI, this._buffer, void 0, this._format, this._forcedExtension, DI, LI, HI, hI)
+               } catch (FI) {
+                 throw CI("error loading", FI), FI
+               }
+               eI && (this._buffer = null)
```

#### 16. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L692-L750` → after: `L162-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L162-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L162-L170) · [Before (L692-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L692-L750)

```diff
-         }
-         return new mD(JD, FD)
-       }
-       static createSet(DD, JD) {
-         return new mD(DD, JD)
-       }
-     }
- 
-     function KD(DD, JD, FD) {
-       let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == JD && FD <= 0) return;
-       let sD = DD.length - 2;
-       sD >= 0 && FD <= 0 && FD == DD[sD + 1] ? DD[sD] += JD : sD >= 0 && 0 == JD && 0 == DD[sD] ? DD[sD + 1] += FD : kD ? (DD[sD] += JD, DD[sD + 1] += FD) : DD.push(JD, FD)
-     }
- 
-     function ED(DD, JD, FD) {
- ... (43 more removed lines; see GitHub link above)
+           updateURL(II) {
+             let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               iI = arguments.length > 2 ? arguments[2] : void 0,
+               pI = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.k_().markAllMaterialsAsDirty(1, (II => II.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = II), this.url = II, this._buffer = JI, this._forcedExtension = pI, this.delayLoadState = 4;
+             const rI = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               rI ? rI() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), iI && iI()
+             }, this.delayLoad()
```

#### 17. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L752-L767` → after: `L172-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L172-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L172-L208) · [Before (L752-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L752-L767)

```diff
-           xD.next()
-         } else {
-           if (!(UD.ins >= 0)) {
-             if (UD.done && xD.done) return sD ? mD.createSet(kD, sD) : iD.create(kD);
-             throw new Error("Mismatched change set lengths")
-           } {
-             let DD = 0,
-               JD = UD.len;
-             for (; JD;) {
-               if (++dD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
-               if (-1 == xD.ins) {
-                 let FD = Math.min(JD, xD.len);
-                 DD += FD, JD -= FD, xD.forward(FD)
-               } else {
-                 if (!(0 == xD.ins && xD.len < JD)) break;
-                 JD -= xD.len, xD.next()
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const II = this.k_();
+             if (!II) return;
+             let JI = this.url;
+             !JI && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (JI = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(JI, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
+           }
+           _prepareRowForTextureGeneration(II, JI, iI, pI) {
+             II *= this._cachedUScale, JI *= this._cachedVScale, II -= this.uRotationCenter * this._cachedUScale, JI -= this.vRotationCenter * this._cachedVScale, iI -= this.wRotationCenter, EI.v.TransformCoordinatesFromFloatsToRef(II, JI, iI, this._rowGenerationMatrix, pI), pI.x  … [truncated]
+           }
+           getTextureMatrix() {
+             let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+             if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * II === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && t … [truncated]
+             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * II, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
+             const JI = this.k_();
+             if (!JI) return this._cachedTextureMatrix;
+ ... (21 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L770` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L213) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L770)

```diff
-             KD(kD, DD, uD < UD.i ? UD.ins : 0), sD && uD < UD.i && ED(sD, kD, UD.text), uD = UD.i, UD.forward(UD.len - JD)
+             return iI && JI.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))), this._cachedReflectionTextureMatrix
```

#### 19. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L772-L795` → after: `L215-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L215-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L215-L230) · [Before (L772-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L772-L795)

```diff
-         }
-       }
-     }
- 
-     function ND(DD, JD) {
-       let FD = [],
-         kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         sD = new aD(DD),
-         UD = new aD(JD),
-         xD = 0;
-       for (let dD = !1;;) {
-         if (++xD > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (sD.done && UD.done) return kD ? mD.createSet(FD, kD) : iD.create(FD);
-         if (0 == sD.ins) KD(FD, sD.len, 0, dD), sD.next();
-         else if (0 != UD.len || UD.done) {
-           if (sD.done || UD.done) throw new Error("Mismatched change set lengths");
- ... (8 more removed lines; see GitHub link above)
+           clone() {
+             const JI = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return HI.c.Clone((() => new II(this._texture ? this._texture.url : null, this.k_(), JI)), this)
```

#### 20. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L797-L962` → after: `L232-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L232-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L232-L243) · [Before (L797-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L797-L962)

```diff
-         } else KD(FD, 0, UD.ins, dD), kD && ED(kD, FD, UD.text), UD.next()
-       }
-     }
-     class aD {
-       constructor(DD) {
-         this.set = DD, this.i = 0, this.next()
-       }
-       next() {
-         let {
-           sections: DD
-         } = this.set;
-         this.i < DD.length ? (this.len = DD[this.i++], this.ins = DD[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
-       }
-       get done() {
-         return -2 == this.ins
-       }
- ... (150 more removed lines; see GitHub link above)
+           serialize() {
+             const JI = this.name;
+             II.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+             const iI = super.serialize(II._SerializeInternalTextureUniqueId);
+             if (!iI) return null;
+             if (II.SerializeBuffers || II.ForceSerializeBuffers)
+               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) iI.base64String = this._buffer, iI.name = iI.name.replace("data:", "");
+               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+               const II = this.mimeType || "image/png";
+               iI.base64String = `data:${II};base64,${(0,eI.h)(this._buffer)}`
+             } else(II.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (iI.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? DI(this) : LI(this));
+             return iI.invertY = this._invertY, iI.samplingMode = this.samplingMode, iI._creationFlags = this._creationFlags, iI._useSRGBBuffer = this._useSRGBBuffer, II._SerializeInternalTextureUniqueId && (iI.internalTextureUniqueId = this._texture?.uniqueId), iI.internalTexture … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L964-L1034` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L245-L246) · [Before (L964-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L964-L1034)

```diff
-         }
-         return new HD(DD, JD)
-       }
-     }
- 
-     function oD(DD, JD) {
-       for (let FD of DD.xt)
-         if (FD.to > JD) throw new RangeError("Selection points outside of document")
-     }
-     let gD = 0;
-     class vD {
-       constructor(DD, JD, FD, kD, sD) {
-         this.combine = DD, this.compareInput = JD, this.compare = FD, this.isStatic = kD, this.id = gD++, this.default = DD([]), this.extensions = "function" == typeof sD ? sD(this) : sD
-       }
-       get reader() {
-         return this
- ... (55 more removed lines; see GitHub link above)
+           getClassName() {
+             return "Texture"
```

#### 22. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L1036-L1116` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L248-L249) · [Before (L1036-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L1036-L1116)

```diff
-         }
-       }
-     }
- 
-     function OD(DD, JD, FD) {
-       if (DD.length != JD.length) return !1;
-       for (let kD = 0; kD < DD.length; kD++)
-         if (!FD(DD[kD], JD[kD])) return !1;
-       return !0
-     }
- 
-     function QD(DD, JD) {
-       let FD = !1;
-       for (let kD of JD) 1 & pJ(DD, kD) && (FD = !0);
-       return FD
-     }
- ... (65 more removed lines; see GitHub link above)
+           dispose() {
+             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
```

#### 23. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L1118-L1228` → after: `L251-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L251-L254) · [Before (L1118-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L1118-L1228)

```diff
-         }
-       }
-       init(DD) {
-         return [this, wD.of({
-           field: this,
-           create: DD
-         })]
-       }
-       get extension() {
-         return this
-       }
-     }
-     const AD = 4,
-       DJ = 3,
-       JJ = 2,
-       FJ = 1;
- ... (95 more removed lines; see GitHub link above)
+           static Parse(JI, iI, pI) {
+             if (JI.customType) {
+               const II = xI.b.Instantiate(JI.customType).Parse(JI, iI, pI);
+               return JI.samplingMode && II.updateSamplingMode && II._samplingMode && II._samplingMode !== JI.samplingMode && II.updateSamplingMode(JI.samplingMode), II
```

#### 24. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L1230-L1451` → after: `L256-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L256-L266) · [Before (L1230-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L1230-L1451)

```diff
-           else {
-             for (let JD of DD) 0 == JD.type ? (xD[JD.id] = dD.length << 1 | 1, dD.push(JD.value)) : (xD[JD.id] = uD.length << 1, uD.push((DD => JD.dynamicSlot(DD))));
-             xD[JD.id] = uD.length << 1, uD.push((FD => XD(FD, JD, DD)))
-           }
-         }
-         let zD = uD.map((DD => DD(xD)));
-         return new uJ(DD, UD, zD, xD, dD, sD)
-       }
-     }
- 
-     function pJ(DD, JD) {
-       if (1 & JD) return 2;
-       let FD = JD >> 1,
-         kD = DD.status[FD];
-       if (4 == kD) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & kD) return kD;
- ... (206 more removed lines; see GitHub link above)
+             if (JI.isCube && !JI.isRenderTarget) return II._CubeTextureParser(JI, iI, pI);
+             const rI = void 0 !== JI.internalTextureUniqueId;
+             if (!JI.name && !JI.isRenderTarget && !rI) return null;
+             let mI;
+             if (rI) {
+               const II = iI.DH().getLoadedTexturesCache();
+               for (const iI of II)
+                 if (iI.uniqueId === JI.internalTextureUniqueId) {
+                   mI = iI;
+                   break
+                 }
```

#### 25. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L1453-L1635` → after: `L268-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L268-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L268-L336) · [Before (L1453-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L1453-L1635)

```diff
-             return !1
-           }(JD)) return bJ.Word;
-         for (let FD = 0; FD < DD.length; FD++)
-           if (JD.indexOf(DD[FD]) > -1) return bJ.Word;
-         return bJ.Other
-       }
-     }
-     class KJ {
-       constructor(DD, JD, FD, kD, sD, UD) {
-         this.config = DD, this.doc = JD, this.selection = FD, this.values = kD, this.status = DD.statusTemplate.slice(), this.computeSlot = sD, UD && (UD._state = this);
-         for (let xD = 0; xD < this.config.dynamicSlots.length; xD++) pJ(this, xD << 1);
-         this.computeSlot = null
-       }
-       field(DD) {
-         let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           FD = this.config.address[DD.id];
- ... (167 more removed lines; see GitHub link above)
+             const EI = II => {
+               if (II && II._texture && (II._texture._cachedWrapU = null, II._texture._cachedWrapV = null, II._texture._cachedWrapR = null), JI.samplingMode) {
+                 const iI = JI.samplingMode;
+                 II && II.samplingMode !== iI && II.updateSamplingMode(iI)
+               }
+               if (II && JI.animations)
+                 for (let iI = 0; iI < JI.animations.length; iI++) {
+                   const pI = JI.animations[iI],
+                     rI = (0, wI.e)("BABYLON.Animation");
+                   rI && II.animations.push(rI.Parse(pI))
+                 }
+               II && II._texture && (rI && !mI && II._texture._setUniqueId(JI.internalTextureUniqueId), II._texture.label = JI.internalTextureLabel)
+             };
+             return HI.c.Parse((() => {
+               let rI = !0;
+               if (JI.noMipmap && (rI = !1), JI.mirrorPlane) {
+ ... (53 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L1637-L1781` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L338-L340) · [Before (L1637-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L1637-L1781)

```diff
-         }
-       for (let sD in JD) void 0 === kD[sD] && (kD[sD] = JD[sD]);
-       return kD
-     }
-     KJ.allowMultipleSelections = tJ, KJ.tabSize = vD.define({
-       combine: DD => DD.length ? DD[0] : 4
-     }), KJ.lineSeparator = eJ, KJ.readOnly = GJ, KJ.phrases = vD.define({
-       compare(DD, JD) {
-         let FD = Object.keys(DD),
-           kD = Object.keys(JD);
-         return FD.length == kD.length && FD.every((FD => DD[FD] == JD[FD]))
-       }
-     }), KJ.languageData = jJ, KJ.changeFilter = yJ, KJ.transactionFilter = hJ, KJ.transactionExtender = rJ, xJ.reconfigure = fJ.define();
-     class YJ {
-       eq(DD) {
-         return this == DD
- ... (129 more removed lines; see GitHub link above)
+           static CreateFromBase64String(JI, iI, pI, rI, mI) {
+             let EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II.TRILINEAR_SAMPLINGMODE;
+             return new II("data:" + iI, pI, rI, mI, EI, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, JI, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L1783-L1792` → after: `L342-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L342-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L342-L352) · [Before (L1783-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L1783-L1792)

```diff
-         }
-         let sD = this.nextLayer.map(DD);
-         return 0 == JD.length ? sD : new HJ(FD, JD, sD || HJ.empty, kD)
-       }
-       between(DD, JD, FD) {
-         if (!this.isEmpty) {
-           for (let kD = 0; kD < this.chunk.length; kD++) {
-             let sD = this.chunkPos[kD],
-               UD = this.chunk[kD];
-             if (JD >= sD && DD <= sD + UD.length && !1 === UD.between(sD, DD - sD, JD - sD, FD)) return
+           static LoadFromDataString(JI, iI, pI) {
+             let rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               mI = arguments.length > 4 ? arguments[4] : void 0,
+               EI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+               gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : II.TRILINEAR_SAMPLINGMODE,
+               wI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+               uI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+               xI = arguments.length > 10 ? arguments[10] : void 0,
+               kI = arguments.length > 11 ? arguments[11] : void 0;
+             return "data:" !== JI.substring(0, 5) && (JI = "data:" + JI), new II(JI, pI, mI, EI, gI, wI, MI, iI, rI, uI, void 0, void 0, xI, kI)
```

#### 28. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L1794-L1857` → after: `L354-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L354-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L354-L375) · [Before (L1794-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L1794-L1857)

```diff
-           this.nextLayer.between(DD, JD, FD)
-         }
-       }
-       iter() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return PJ.from([this]).goto(DD)
-       }
-       get isEmpty() {
-         return this.nextLayer == this
-       }
-       static iter(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return PJ.from(DD).goto(JD)
-       }
-       static compare(DD, JD, FD, kD) {
-         let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
- ... (48 more removed lines; see GitHub link above)
+         }, (() => {
+           const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(AI[Symbol.metadata] ?? null) : void 0;
+           JI = [(0, rI.L)()], iI = [(0, rI.L)()], PI = [(0, rI.L)()], qI = [(0, rI.L)()], hI = [(0, rI.L)()], ZI = [(0, rI.L)()], KI = [(0, rI.L)()], yI = [(0, rI.L)()], cI = [(0, rI.L)()], nI = [(0, rI.L)()], CI = [(0, rI.L)()], FI = [(0, rI.L)()], NI = [(0, rI.L)()], (0, pI.g)( … [truncated]
+             kind: "getter",
+             name: "isBlocking",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "isBlocking" in II,
+               get: II => II.isBlocking
+             },
+             metadata: mI
+           }, null, VI), (0, pI.g)(null, null, JI, {
+             kind: "field",
+             name: "url",
+             static: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L1859-L2145` → after: `L377-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L377-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/365.js#L377-L539) · [Before (L1859-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/365.js#L1859-L2145)

```diff
-             return DD
-           }(DD) : DD) FD.add(kD.from, kD.to, kD.value);
-         return FD.finish()
-       }
-       static join(DD) {
-         if (!DD.length) return HJ.empty;
-         let JD = DD[DD.length - 1];
-         for (let FD = DD.length - 2; FD >= 0; FD--)
-           for (let kD = DD[FD]; kD != HJ.empty; kD = kD.nextLayer) JD = new HJ(kD.chunkPos, kD.chunk, JD, Math.max(kD.rFD, JD.rFD));
-         return JD
-       }
-     }
-     HJ.empty = new HJ([], [], null, -1), HJ.empty.nextLayer = HJ.empty;
-     class oJ {
-       finishChunk(DD) {
-         this.chunks.push(new RJ(this.from, this.to, this.value, this.rFD)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.rFD), this.rFD = -1, DD && (this.from = [], this.to = [], this.value = [])
- ... (271 more removed lines; see GitHub link above)
+             },
+             metadata: mI
+           }, bI, WI), (0, pI.g)(null, null, iI, {
+             kind: "field",
+             name: "uOffset",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "uOffset" in II,
+               get: II => II.uOffset,
+               set: (II, JI) => {
+                 II.uOffset = JI
+               }
+             },
+             metadata: mI
+           }, GI, jI), (0, pI.g)(null, null, PI, {
+ ... (147 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/366.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/366.js#L4)

```diff
-   55524: (DD, JD, FD) => {
+   46264: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/366.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/366.js#L6)

```diff
-       e: () => kD
+       b: () => YI
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L7378` → after: `L8-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L8-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/366.js#L8-L786) · [Before (L8-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/366.js#L8-L7378)

```diff
-     const kD = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7355 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(42073),
+       gI = iI(1566),
+       wI = iI(1908),
+       MI = iI(7136),
+       uI = iI(45023),
+       xI = iI(468),
+       kI = iI(38350),
+       eI = iI(42071),
+       PI = iI(1453);
+     const DI = (0, pI.memo)((function(II) {
+       let {
+         badge: JI,
+         rarities: iI,
+ ... (763 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/367.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/367.js#L4-L16)

```diff
-   55527: (DD, JD, FD) => {
-     function kD() {
-       return kD = Object.assign ? Object.assign.bind() : function(DD) {
-         for (var JD = 1; JD < arguments.length; JD++) {
-           var FD = arguments[JD];
-           for (var kD in FD)({}).hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
-         }
-         return DD
-       }, kD.apply(null, arguments)
-     }
-     FD.d(JD, {
-       b: () => tD,
-       d: () => dD
+   46266: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LegacyShaderPackCategory: () => AI
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L18-L33` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/367.js#L8-L38) · [Before (L18-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/367.js#L18-L33)

```diff
-     var sD = !1;
-     try {
-       sD = "undefined" !== typeof localStorage
-     } catch (yD) {}
-     var UD = "undefined" !== typeof process,
-       xD = sD && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || UD && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(DD) {
-         return ""
-       };
+     var pI = iI(66),
+       rI = iI(2008),
+       mI = iI(1566),
+       EI = iI(114),
+       gI = iI(9864),
+       wI = iI(1042),
+       MI = iI(5828),
+       uI = iI(9895),
+       xI = iI(9885),
+       kI = iI(5850),
+       eI = iI(9891),
+       PI = iI(5853),
+       DI = iI(7938),
+       LI = iI(9932),
+       XI = iI(45150),
+       HI = iI(9853),
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L35-L116` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/367.js#L40-L41) · [Before (L35-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/367.js#L35-L116)

```diff
-     function dD(DD, JD, FD, sD, UD) {
-       void 0 === sD && (sD = {});
-       var xD = kD({}, zD(FD), sD),
-         dD = function(DD, JD, FD, sD, UD) {
-           var xD = [].concat(JD),
-             dD = eD(DD, FD, sD),
-             uD = dD.compilerHost,
-             pD = dD.updateFile,
-             zD = dD.deleteFile,
-             jD = new Map,
-             tD = 0,
-             yD = kD({}, uD, {
-               getProjectVersion: function() {
-                 return tD.toString()
-               },
-               getCompilationSettings: function() {
- ... (66 more removed lines; see GitHub link above)
+     function NI(II) {
+       return null !== II && void 0 === II.preset ? II : null
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L120-L121` → after: `L45-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L45-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/367.js#L45-L62) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/367.js#L120-L121)

```diff
-       throw new Error("Method '" + DD + "' is not implemented.")
-     }
+       var JI;
+       let {
+         setApplySettingsCallback: iI
+       } = II;
+       const {
+         t: AI
+       } = (0, mI.D)(), VI = (0, qI.h)(), [bI, WI] = (0, pI.useState)(null), [GI, jI] = (0, pI.useState)(null), [oI, fI] = (0, pI.useState)(null), [sI, tI] = (0, pI.useState)(null), [SI] = (0, pI.useState)(wI.m), [TI, dI] = (0, pI.useState)(!1), [aI, OI] = (0, pI.useState)(!0), [Y … [truncated]
+         loading: vI,
+         error: zI,
+         setError: BI,
+         onFiles: IJ
+       } = (0, HI.f)((async II => {
+         const JI = await (0, gI.loadPageShaderPackCompiler)();
+         if (!JI) return void BI(AI("shaderPack:compilerUnavailable"));
+         fI(JI);
+         const iI = (0, uI.toStoredShaderPack)(II, await (0, xI.i)(JI, II.files));
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L123-L128` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/367.js#L64-L65) · [Before (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/367.js#L123-L128)

```diff
-     function pD(DD, JD) {
-       return function() {
-         for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
-         var UD = JD.apply(void 0, kD),
-           dD = "string" === typeof UD ? UD.slice(0, 80) + "..." : UD;
-         return xD.apply(void 0, ["> " + DD].concat(kD)), xD("< " + dD), UD
+       function JJ(II, JI, pI) {
+         (0, hI.e)(II, JI, (0, MI.b)(), pI) && ((0, MI.c)(), iI((() => LI.l)))
```

#### 6. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L130-L195` → after: `L67-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/367.js#L67-L74) · [Before (L130-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/367.js#L130-L195)

```diff
-     }
-     var zD = function(DD) {
-         return kD({}, DD.getDefaultCompilerOptions(), {
-           jsx: DD.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: DD.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
-           skipDefaultLibCheck: !0
-         }, DD.versionMajorMinor && Number(DD.versionMajorMinor.split(".")[0]) >= 6 ? {
-           ignoreDeprecations: "6.0"
-         } : {
-           moduleResolution: DD.ModuleResolutionKind.NodeJs
-         })
-       },
- ... (50 more removed lines; see GitHub link above)
+       async function iJ(II, JI) {
+         OI(!0), lI(II), BI(null), (0, PI.noteShaderPackChosen)();
+         try {
+           await JI()
+         } catch (iI) {
+           console.error("Failed to change the shader pack", iI), BI(AI("shaderPack:unexpectedError"))
+         } finally {
+           OI(!1), lI(null)
```

#### 7. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L197-L205` → after: `L76-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L76-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/367.js#L76-L155) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/367.js#L197-L205)

```diff
-       }
-     }
- 
-     function eD(DD, JD, FD) {
-       var sD = new Map;
-       return {
-         compilerHost: kD({}, DD, {
-           getCanonicalFileName: function(DD) {
-             return DD
+       }(0, pI.useEffect)((() => {
+         let II = !1;
+         return async function() {
+           const JI = (0, EI.hasUsableWebGpuAdapter)(),
+             [iI, pI] = await Promise.all([(0, kI.i)(), (0, uI.loadOwnShaderPack)()]);
+           if (II) return;
+           WI(iI), jI(pI), RI(!0), OI(!1);
+           const rI = null !== iI ? (0, gI.loadPageShaderPackCompiler)() : null,
+             mI = await JI;
+           if (II) return;
+           tI(mI), mI || (0, nI.g)().then((JI => {
+             II || dI(JI)
+           }));
+           const wI = await rI;
+           if (II) return;
+           if (fI(wI), null === iI || null === wI) return;
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L207-L208` → after: `L157-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L157-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/367.js#L157-L195) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/367.js#L207-L208)

```diff
-           getDefaultLibFileName: function() {
-             return "/" + FD.getDefaultLibFileName(JD)
+           busy: aI || vI,
+           presetsDisabled: YI || !0 !== sI,
+           onlyNone: QI,
+           ownPackName: null !== (JI = null === mJ || void 0 === mJ ? void 0 : mJ.manifest.name) && void 0 !== JI ? JI : null,
+           t: AI
+         }), QI ? (0, CI.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: AI(null !== bI ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
+         }) : !1 === sI && (0, CI.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: AI(SI ? "shaderPack:needsWebGpuDisabledUntilRestart" : TI ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
+         }), null !== zI && (0, CI.jsxs)("div", {
+           className: "ShaderPackCategoryError",
+           children: [AI("general:error"), ": ", zI]
+         }), (0, eI.isShaderPackPreset)(pJ) && !QI && (0, CI.jsx)("div", {
+           className: "SettingBox ShaderPackSummary",
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L210-L229` → after: `L197-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/367.js#L197-L204) · [Before (L210-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/367.js#L210-L229)

```diff
-           getNewLine: function() {
-             return DD.newLine
-           },
-           getSourceFile: function(kD, UD) {
-             var xD, dD;
-             return sD.get(kD) || (dD = FD.createSourceFile(kD, DD.readFile(kD), null != (xD = null != UD ? UD : JD.target) ? xD : zD(FD).target, !1), sD.set(dD.fileName, dD), dD)
-           },
-           useCaseSensitiveFileNames: function() {
-             return DD.useCaseSensitiveFileNames
-           }
-         }),
-         updateFile: function(JD) {
-           var FD = sD.has(JD.fileName);
-           return DD.writeFile(JD.fileName, JD.text), sD.set(JD.fileName, JD), FD
-         },
-         deleteFile: function(JD) {
- ... (4 more removed lines; see GitHub link above)
+           paused: QI,
+           ...EJ
+         }), (0, CI.jsx)(HI.d, {
+           busy: aI || vI || YI,
+           disabled: aI || vI || YI || !0 !== sI || QI,
+           onFiles: IJ
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L121316` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/368.js#L4-L42) · [Before (L4-L121316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/368.js#L4-L121316)

```diff
-   55543: (DD, JD, FD) => {
-     var kD = "/index.js",
-       sD = {};
-     (DD => {
-       var JD = Object.defineProperty,
-         sD = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (DD, FD) => {
-           for (var kD in FD) JD(DD, kD, {
-             get: FD[kD],
-             enumerable: !0
-           })
-         }),
-         UD = {};
-       sD(UD, {
-         ANONYMOUS: () => Q8,
-         AccessFlags: () => pU,
-         AssertionLevel: () => LF,
- ... (121297 more removed lines; see GitHub link above)
+   46272: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LegacyLobbyManageView: () => NI
+     });
+     var pI = iI(66),
+       rI = iI(2048),
+       mI = iI(42792),
+       EI = iI(4398),
+       gI = iI(4405),
+       wI = iI(42649),
+       MI = iI(1427),
+       uI = iI.n(MI),
+       xI = iI(1566),
+       kI = iI(1908),
+       eI = iI(2021),
+       PI = iI(5605),
+ ... (23 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L121318-L124949` → after: `L44-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L44-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/368.js#L44-L71) · [Before (L121318-L124949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/368.js#L121318-L124949)

```diff
-         getOrCreateInferredProjectForProjectRootPathIfEnabled(DD, JD) {
-           if (!this.useInferredProjectPerProjectRoot || DD.isDynamic && void 0 === JD) return;
-           if (JD) {
-             const DD = this.toCanonicalFileName(JD);
-             for (const JD of this.inferredProjects)
-               if (JD.projectRootPath === DD) return JD;
-             return this.createInferredProject(JD, !1, JD)
-           }
-           let FD;
-           for (const kD of this.inferredProjects) kD.projectRootPath && Bd(kD.projectRootPath, DD.path, this.host.getCurrentDirectory(), !this.host.useCaseSensitiveFileNames) && (FD && FD.projectRootPath.length > kD.projectRootPath.length || (FD = kD));
-           return FD
-         }
-         getOrCreateSingleInferredProjectIfEnabled() {
-           if (this.useSingleInferredProject) return this.inferredProjects.length > 0 && void 0 === this.inferredProjects[0].projectRootPath ? this.inferredProjects[0] : this.createInferredProject(this.currentDirectory, !0, void 0)
-         }
-         getOrCreateSingleInferredWithoutProjectRoot(DD) {
- ... (3616 more removed lines; see GitHub link above)
+       },
+       yI = 5,
+       cI = (0, pI.memo)((function(II) {
+         let {
+           page: JI,
+           manage: iI,
+           leaderboard: rI,
+           focusRequest: mI,
+           onFocused: EI,
+           ruleRowsShown: gI
+         } = II;
+         return "leaderboard" === JI ? (0, ZI.jsx)(pI.Suspense, {
+           fallback: (0, ZI.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, ZI.jsx)(eI.d, {})
+           }),
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L124951-L125351` → after: `L73-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L73-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/368.js#L73-L126) · [Before (L124951-L125351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/368.js#L124951-L125351)

```diff
-             function dD(DD) {
-               return DD.isLeaf() ? new tqD("") : new jqD
-             }
-             switch (2 === this.state && 1 === sD && (this.state = 1, this.branchNode = UD, this.lineCollectionAtBranch = FD), sD) {
-               case 0:
-                 this.goSubtree = !1, 4 !== this.state && UD.add(FD);
-                 break;
-               case 1:
-                 4 === this.state ? this.goSubtree = !1 : (xD = dD(FD), UD.add(xD), this.startPath.push(xD));
-                 break;
-               case 2:
-                 4 !== this.state ? (xD = dD(FD), UD.add(xD), this.startPath.push(xD)) : FD.isLeaf() || (xD = dD(FD), UD.add(xD), this.endBranch.push(xD));
-                 break;
-               case 3:
-                 this.goSubtree = !1;
-                 break;
- ... (385 more removed lines; see GitHub link above)
+     function nI(II) {
+       let {
+         page: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, xI.D)(), pI = KI[JI];
+       return (0, ZI.jsxs)(ZI.Fragment, {
+         children: [(0, ZI.jsx)(kI.d, {
+           name: pI.icon
+         }), " ", (0, ZI.jsx)("span", {
+           className: "LobbyManagePageTitle",
+           children: iI(pI.title)
+         })]
+       })
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L125353-L125373` → after: `L128-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L128-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/368.js#L128-L223) · [Before (L125353-L125373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/368.js#L125353-L125373)

```diff
-         eqD = class DD {
-           constructor(DD, JD, FD, kD, sD, UD) {
-             this.telemetryEnabled = DD, this.logger = JD, this.host = FD, this.globalTypingsCacheLocation = kD, this.event = sD, this.maxActiveRequestCount = UD, this.activeRequestCount = 0, this.requestQueue = DF(), this.requestMap = new Map, this.requestedRegistry = !1, this.pa … [truncated]
-           }
-           isKnownTypesPackageName(DD) {
-             var JD;
-             return e9.validatePackageName(DD) === e9.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
-               kind: "typesRegistry"
-             })), !!(null == (JD = this.typesRegistryCache) ? void 0 : JD.has(DD)))
-           }
-           installPackage(DD) {
-             this.packageInstallId++;
-             const JD = {
-                 kind: "installPackage",
-                 ...DD,
-                 id: this.packageInstallId
- ... (5 more removed lines; see GitHub link above)
+         OI = () => {
+           var II, JI;
+           const iI = gI.current,
+             pI = iI.getBoundingClientRect().top + (null !== (II = null === (JI = MI.current) || void 0 === JI ? void 0 : JI.offsetHeight) && void 0 !== II ? II : 0),
+             rI = mI.map((II => {
+               var JI, iI;
+               return (null !== (JI = null === (iI = kI.current.get(II)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().top) && void 0 !== JI ? JI : 1 / 0) - pI
+             })),
+             EI = !fI && iI.scrollTop + iI.clientHeight >= iI.scrollHeight - 1;
+           FI(mI[function(II, JI) {
+             if (JI) return II.length - 1;
+             const iI = II.findLastIndex((II => II <= 1));
+             return Math.max(0, iI)
+           }(rI, EI)])
+         },
+         YI = () => {
+ ... (80 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L125375-L125577` → after: `L225-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L225-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/368.js#L225-L235) · [Before (L125375-L125577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/368.js#L125375-L125577)

```diff
-               }));
-             return this.installer.send(JD), FD
-           }
-           attach(DD) {
-             this.projectService = DD, this.installer = this.createInstallerProcess()
-           }
-           onProjectClosed(DD) {
-             this.installer.send({
-               projectName: DD.getProjectName(),
-               kind: "closeProject"
-             })
-           }
-           enqueueInstallTypingsRequest(DD, JD, FD) {
-             const kD = SSD(DD, JD, FD);
-             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${b9(kD)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(kD) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${kD … [truncated]
-           }
- ... (187 more removed lines; see GitHub link above)
+               }), (0, ZI.jsx)(cI, {
+                 page: JI,
+                 manage: II.manage,
+                 leaderboard: II.leaderboard,
+                 focusRequest: II.focusRequest,
+                 onFocused: QI,
+                 ruleRowsShown: "rules" === JI ? sI : 1 / 0
+               })]
+             }, JI)
+           }))
+         })]
```

#### 6. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L125579-L125586` → after: `L237-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L237-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/368.js#L237-L276) · [Before (L125579-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/368.js#L125579-L125586)

```diff
-     })({
-       get exports() {
-         return sD
-       },
-       set exports(JD) {
-         sD = JD, DD.exports && (DD.exports = JD)
-       }
-     })
+     }
+ 
+     function FI(II) {
+       return void 0 === (null === II || void 0 === II ? void 0 : II.page) ? null : {
+         page: II.page,
+         seq: II.seq
+       }
+     }
+ 
+     function NI(II) {
+       let {
+         leaderboard: JI
+       } = II;
+       const iI = (0, wI.b)(),
+         MI = (0, gI.g)((0, mI.d)()),
+         uI = (0, EI.l)(),
+ ... (24 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/369.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/369.js#L4-L6)

```diff
-   55815: (DD, JD, FD) => {
-     FD.d(JD, {
-       collectImportedWorldCodePluginNames: () => pD
+   56135: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => mp
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L8-L11` → after: `L8-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L8-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/369.js#L8-L173) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/369.js#L8-L11)

```diff
-     var kD = FD(4147),
-       sD = FD(42287),
-       UD = FD(55543),
-       xD = FD.n(UD);
+     var pI = iI(56138),
+       rI = iI(56184),
+       mI = iI(56192),
+       EI = iI(66),
+       gI = iI(88),
+       wI = iI(56206),
+       MI = iI(56212),
+       uI = iI(7820),
+       xI = iI(56218),
+       kI = iI(2640),
+       eI = iI(56224),
+       PI = iI(56242),
+       DI = iI.n(PI),
+       LI = iI(56197),
+       XI = iI(56204),
+       HI = iI(2021),
+ ... (150 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L14-L22` → after: `L176-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L176-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/369.js#L176-L440) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/369.js#L14-L22)

```diff
-       return xD().isImportDeclaration(DD) && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
-         const JD = DD.importClause;
-         if (!JD) return !0;
-         if (JD.isTypeOnly) return !1;
-         const FD = JD.namedBindings;
-         return !(FD && !xD().isNamespaceImport(FD)) || !!JD.name || FD.elements.some((DD => !DD.isTypeOnly))
-       }(DD) || xD().isExportDeclaration(DD) && DD.moduleSpecifier && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
-         return !DD.isTypeOnly && (!DD.exportClause || !xD().isNamedExports(DD.exportClause) || 0 === DD.exportClause.elements.length || DD.exportClause.elements.some((DD => !DD.isTypeOnly)))
-       }(DD) ? DD.moduleSpecifier.text : xD().isImportEqualsDeclaration(DD) && !DD.isTypeOnly && xD().isExternalModuleReference(DD.moduleReference) && DD.moduleReference.expression && xD().isStringLiteral(DD.moduleReference.expression) ? DD.moduleReference.expression.text : xD().i … [truncated]
+       return II.field(zI)
+     }
+     const JJ = FI.x.define(),
+       iJ = ["CodeLineFlash", "CodeLineFlashAgain"].map((II => NI.e.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${II} 1500ms ease-out`
+         }
+       }))),
+       pJ = [FI.z.define({
+         create: () => NI.e.none,
+         update(II, JI) {
+           let iI = II.map(JI.changes);
+           for (const pI of JI.effects)
+             if (pI.is(JJ)) {
+               const II = iJ[iI.iter().value === iJ[0] ? 1 : 0];
+ ... (249 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L26-L27` → after: `L444-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L444-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/369.js#L444-L588) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/369.js#L26-L27)

```diff
-       if (!JD.startsWith("./") && !JD.startsWith("../")) return;
-       const sD = ((DD.includes("/") ? DD.slice(0, DD.lastIndexOf("/") + 1) : "") + JD).split("/"),
+       const pI = iI.get(II);
+       return void 0 === pI ? JI("codeEditorWhatRan:waitsForUnknown") : JI("codeEditorWhatRan:waitsFor", {
+         when: pI
+       })
+     }
+     const nJ = 1e3,
+       CJ = 3e3,
+       FJ = FI.x.define(),
+       NJ = FI.z.define({
+         create: () => null,
+         update(II, JI) {
+           for (const iI of JI.effects) iI.is(FJ) && (II = iI.value);
+           return II
+         }
+       });
+ 
+ ... (129 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L29-L79` → after: `L590-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L590-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/369.js#L590-L2090) · [Before (L29-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/369.js#L29-L79)

```diff
-       for (const kD of sD)
-         if ("" !== kD && "." !== kD)
-           if (".." !== kD) UD.push(kD);
-           else {
-             if (0 === UD.length) return;
-             UD.pop()
-           } const xD = UD.join("/");
-       for (const dD of [xD, `${xD}.ts`, `${xD}.js`])
-         if (dD in FD && !(0, kD.l)(dD)) return dD
-     }
- 
-     function pD(DD) {
-       const JD = new Set,
-         FD = (0, sD.c)(DD);
-       if (!FD) return [];
-       const kD = [FD],
- ... (35 more removed lines; see GitHub link above)
+       for (const {
+           callback: MI,
+           from: uI,
+           to: xI
+         }
+         of
+         function(II, JI, iI) {
+           const pI = new Map;
+           for (let rI = II.topNode.firstChild; null !== rI; rI = rI.nextSibling)
+             for (const II of uJ(rI, JI)) {
+               const mI = JI(II.from, II.to);
+               iI.has(mI) && (pI.delete(mI), pI.set(mI, {
+                 callback: mI,
+                 from: rI.from,
+                 to: rI.to
+               }))
+ ... (1485 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L4-L6)

```diff
-   55599: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => nD
+   56138: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => WJ,
+       i: () => cJ,
+       j: () => HJ,
+       n: () => wI,
+       o: () => GJ,
+       p: () => MI,
+       t: () => kJ
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L8-L18` → after: `L14-L15775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L14-L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L14-L15775) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L8-L18)

```diff
-     var kD = FD(66),
-       sD = FD(7461),
-       UD = FD(2204),
-       xD = FD(1319),
-       dD = FD.n(xD),
-       uD = FD(1862),
-       pD = FD(1447),
-       zD = FD(7440),
-       jD = FD(7455),
-       tD = FD(7458),
-       eD = FD(1349);
+     var pI = iI(56141),
+       rI = iI(56148),
+       mI = iI(56160);
+     class EI {
+       constructor(II, JI, iI, pI) {
+         this.state = II, this.pos = JI, this.explicit = iI, this.view = pI, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(II) {
+         let JI = (0, mI.pb)(this.state).resolveInner(this.pos, -1);
+         for (; JI && II.indexOf(JI.name) < 0;) JI = JI.parent;
+         return JI ? {
+           from: JI.from,
+           to: this.pos,
+           text: this.state.sliceDoc(JI.from, this.pos),
+           type: JI.type
+         } : null
+ ... (15746 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L21` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L15778) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L21)

```diff
-       return DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       return II.textDirectionAt(II.state.selection.main.head) == gI.g.LTR
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L23` → after: `L15780-L15781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15780-L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L15780-L15781) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L23)

```diff
-     zD.e.registerLanguage("javascript", jD.e), zD.e.registerLanguage("typescript", tD.e);
+     const QI = II => YI(II, !RI(II)),
+       UI = II => YI(II, RI(II));
```

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L26-L27` → after: `L15784-L15802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15784-L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L15784-L15802) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L26-L27)

```diff
-       const FD = yD(DD).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${JD}" title="${FD}" aria-label="${FD}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+       return aI(II, (iI => iI.empty ? II.moveByGroup(iI, JI) : OI(iI, JI)))
+     }
+     "undefined" != typeof Intl && Intl.Segmenter;
+ 
+     function vI(II, JI, iI) {
+       if (JI.type.prop(iI)) return !0;
+       let pI = JI.to - JI.from;
+       return pI && (pI > 2 || /[^\s,.;:]/.test(II.sliceDoc(JI.from, JI.to))) || JI.firstChild
+     }
+ 
+     function zI(II, JI, iI) {
+       let pI, rI, mI = (0, wI.pb)(II).resolveInner(JI.head),
+         gI = iI ? MI.j.closedBy : MI.j.openedBy;
+       for (let EI = JI.head;;) {
+         let JI = iI ? mI.childAfter(EI) : mI.childBefore(EI);
+         if (!JI) break;
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L31-L39` → after: `L15806-L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15806-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L15806-L15822) · [Before (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L31-L39)

```diff
-       const FD = [],
-         kD = DD.toLowerCase(),
-         sD = JD.toLowerCase();
-       let UD = 0;
-       for (; UD < DD.length;) {
-         const xD = kD.indexOf(sD, UD);
-         if (-1 === xD) {
-           FD.push(DD.slice(UD));
-           break
+       return aI(II, (iI => {
+         if (!iI.empty) return OI(iI, JI);
+         let pI = II.moveVertically(iI, JI);
+         return pI.head != iI.head ? pI : II.moveToLineBoundary(iI, JI)
+       }))
+     }
+     const IJ = II => BI(II, !1),
+       JJ = II => BI(II, !0);
+ 
+     function iJ(II) {
+       let JI, iI = II.scrollDOM.clientHeight < II.scrollDOM.scrollHeight - 2,
+         pI = 0,
+         rI = 0;
+       if (iI) {
+         for (let JI of II.state.facet(gI.k.scrollMargins)) {
+           let iI = JI(II);
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L41-L44` → after: `L15824-L15863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15824-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L15824-L15863) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L41-L44)

```diff
-         xD > UD && FD.push(DD.slice(UD, xD)), FD.push((0, eD.jsx)("mark", {
-           className: "DocsHighlight",
-           children: DD.slice(xD, xD + JD.length)
-         }, xD)), UD = xD + JD.length
+         JI = II.scrollDOM.clientHeight - pI - rI
+       } else JI = (II.dom.ownerDocument.defaultView || window).innerHeight;
+       return {
+         marginTop: pI,
+         marginBottom: rI,
+         selfScroll: iI,
+         height: Math.max(II.defaultLineHeight, JI - 5)
+       }
+     }
+ 
+     function pJ(II, JI) {
+       let iI, pI = iJ(II),
+         {
+           state: rI
+         } = II,
+         mI = TI(rI.selection, (iI => iI.empty ? II.moveVertically(iI, JI, pI.height) : OI(iI, JI)));
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L48-L77` → after: `L15867-L15912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15867-L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L15867-L15912) · [Before (L48-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L48-L77)

```diff
-     var GD = FD(1788),
-       BD = FD(1761),
-       LD = FD(38212),
-       SD = FD(38221);
-     const fD = {
-         clientOptions: {
-           tabStep: "docsClientOptionsTab",
-           tabText: "codeEditor:tutorialClientOptionsTab",
-           pageStep: "docsClientOptions",
-           pageText: "codeEditor:tutorialClientOptions"
-         },
-         apiReference: {
-           tabStep: "docsApiReferenceTab",
-           tabText: "codeEditor:tutorialApiReferenceTab",
-           pageStep: "docsApiReference",
-           pageText: "codeEditor:tutorialApiReference"
- ... (14 more removed lines; see GitHub link above)
+ 
+     function gJ(II, JI, iI) {
+       let pI = !1,
+         rI = TI(II.selection, (JI => {
+           let rI = (0, wI.eb)(II, JI.head, -1) || (0, wI.eb)(II, JI.head, 1) || JI.head > 0 && (0, wI.eb)(II, JI.head - 1, 1) || JI.head < II.doc.length && (0, wI.eb)(II, JI.head + 1, -1);
+           if (!rI || !rI.end) return JI;
+           pI = !0;
+           let mI = rI.start.from == JI.head ? rI.end.to : rI.end.from;
+           return iI ? EI.k.range(JI.anchor, mI) : EI.k.cursor(mI)
+         }));
+       return !!pI && (JI(dI(II, rI)), !0)
+     }
+ 
+     function wJ(II, JI) {
+       let iI = TI(II.state.selection, (II => {
+         let iI = JI(II);
+ ... (30 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L79-L103` → after: `L15914-L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15914-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L15914-L15959) · [Before (L79-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L79-L103)

```diff
-         const [ZD, VD] = (0, kD.useState)(sD.e[0].id), bD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), [iD, mD] = (0, kD.useState)(""), [KD, ED] = (0, kD.useState)(0), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(!1), [RD, HD] = (0, kD.useState)(160), oD = … [truncated]
-         (0, kD.useEffect)((() => {
-           OD && iD.length > 0 && (mD(""), lD((DD => DD + 1)))
-         }), [OD, iD]);
-         const QD = iD.length > 0,
-           XD = (0, kD.useMemo)((() => function(DD) {
-             if (!DD) return [];
-             const JD = DD.toLowerCase(),
-               FD = [];
-             for (const kD of sD.e) {
-               const DD = kD.content.toLowerCase();
-               let sD = 0,
-                 UD = -1,
-                 xD = 0,
-                 dD = DD.indexOf(JD, xD);
-               for (; - 1 !== dD;) - 1 === UD && (UD = dD), sD++, xD = dD + JD.length, dD = DD.indexOf(JD, xD);
- ... (9 more removed lines; see GitHub link above)
+         return iI(dI(JI, {
+           anchor: 0
+         })), !0
+       },
+       hJ = II => {
+         let {
+           state: JI,
+           dispatch: iI
+         } = II;
+         return iI(dI(JI, {
+           anchor: JI.doc.length
+         })), !0
+       },
+       ZJ = II => {
+         let {
+           state: JI,
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L105-L107` → after: `L15961-L16008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15961-L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L15961-L16008) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L105-L107)

```diff
-             return FD.sort(((DD, JD) => JD.matchCount - DD.matchCount)), FD
-           }(iD)), [iD]),
-           wD = QD ? null !== (JD = null !== (FD = null === (xD = XD.find((DD => DD.doc.id === ZD))) || void 0 === xD ? void 0 : xD.doc) && void 0 !== FD ? FD : null === (jD = XD[0]) || void 0 === jD ? void 0 : jD.doc) && void 0 !== JD ? JD : null : null !== (tD = sD.e.find((DD => … [truncated]
+             if (mI.head == iI.head) break;
+             iI = mI
+           }
+       }
+       return rI.length != pI.Lk.length && (II.dispatch(dI(iI, EI.k.create(rI, rI.length - 1))), !0)
+     }
+ 
+     function cJ(II, JI) {
+       if (II.state.readOnly) return !1;
+       let iI = "delete.selection",
+         {
+           state: pI
+         } = II,
+         rI = pI.changeByRange((pI => {
+           let {
+             from: rI,
+ ... (32 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L109-L172` → after: `L16010-L16207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R16010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L16010-L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L16010-L16207) · [Before (L109-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L109-L172)

```diff
-             t: WD
-           } = (0, pD.I)(),
-           AD = WD("codeEditor:copySnippet"),
-           DJ = (0, kD.useMemo)((() => wD ? function(DD, JD, FD, kD) {
-             let sD = JD;
-             sD = sD.replace(/\r\n/g, "\n");
-             const UD = [];
-             sD = sD.replace(/```(\w*)\n([\s\S]*?)```/g, ((DD, JD, kD) => {
-               const sD = UD.length;
-               let xD = yD(kD);
-               try {
-                 xD = zD.e.highlight(kD.trimEnd(), {
-                   language: JD
-                 }).value
-               } catch (dD) {
-                 console.warn("Could not highlight documentation code block", dD)
- ... (48 more removed lines; see GitHub link above)
+             state: MI
+           } = II,
+           uI = MI.doc.lineAt(gI);
+         if (iI && !JI && gI > uI.from && gI < uI.from + 200 && !/[^ \t]/.test(rI = uI.text.slice(0, gI - uI.from))) {
+           if ("\t" == rI[rI.length - 1]) return gI - 1;
+           let II = (0, EI.M)(rI, MI.tabSize) % (0, wI.O)(MI) || (0, wI.O)(MI);
+           for (let JI = 0; JI < II && " " == rI[rI.length - 1 - JI]; JI++) gI--;
+           mI = gI
+         } else mI = (0, EI.Q)(uI.text, gI - uI.from, JI, JI) + uI.from, mI == gI && uI.number != (JI ? MI.doc.lines : 1) ? mI += JI ? 1 : -1 : !JI && /[\ufe00-\ufe0f]/.test(uI.text.slice(mI - uI.from, gI - uI.from)) && (mI = (0, EI.Q)(uI.text, mI - uI.from, !1, !1) + uI.from);
+         return mI
+       })),
+       FJ = II => CJ(II, !1, !0),
+       NJ = II => CJ(II, !0, !1),
+       AJ = (II, JI) => cJ(II, (iI => {
+         let pI = iI.head,
+           {
+ ... (182 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L174-L207` → after: `L16209-L16216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R16209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L16209-L16216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L16209-L16216) · [Before (L174-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L174-L207)

```diff
-           const JD = DD => {
-             var JD, FD, kD, sD, UD;
-             const xD = null === (JD = (FD = DD.target).closest) || void 0 === JD ? void 0 : JD.call(FD, ".DocsCopyButton");
-             if (!xD) return;
-             DD.preventDefault(), DD.stopPropagation();
-             const dD = null !== (kD = null === (sD = xD.parentElement) || void 0 === sD || null === (UD = sD.querySelector("code")) || void 0 === UD ? void 0 : UD.textContent) && void 0 !== kD ? kD : "";
-             navigator.clipboard.writeText(dD.trimEnd()).then((() => {
-               xD.classList.add("Copied"), setTimeout((() => {
-                 xD.classList.remove("Copied")
-               }), 1500)
-             })).catch((DD => {
-               console.warn("Could not copy documentation code", DD)
-             }))
-           };
-           return DD.addEventListener("click", JD, !0), () => {
-             DD.removeEventListener("click", JD, !0)
- ... (18 more removed lines; see GitHub link above)
+           let rI = (0, EI.M)(pI, JI.tabSize),
+             mI = 0,
+             gI = (0, wI._)(JI, Math.max(0, rI - (0, wI.O)(JI)));
+           for (; mI < pI.length && mI < gI.length && pI.charCodeAt(mI) == gI.charCodeAt(mI);) mI++;
+           iI.push({
+             from: II.from + mI,
+             to: II.from + pI.length,
+             insert: gI.slice(mI)
```

#### 13. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L209-L226` → after: `L16218-L16360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R16218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L16218-L16360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L16218-L16360) · [Before (L209-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L209-L226)

```diff
-         }), [YD, DJ]);
-         const kJ = (0, kD.useCallback)((DD => {
-             if (!TD.current) return;
-             const JD = TD.current.querySelectorAll(".DocsHighlight");
-             if (0 === JD.length) return;
-             const FD = (KD + DD + JD.length) % JD.length;
-             ED(FD), MD(FD)
-           }), [KD]),
-           sJ = (0, kD.useCallback)((DD => {
-             var JD;
-             const FD = null === (JD = fD[DD]) || void 0 === JD ? void 0 : JD.tabStep;
-             FD && FD === vD && (0, SD.e)(FD), DD !== ZD ? (aD(!0), VD(DD), ED(0), TD.current && (TD.current.scrollTop = 0), QD && MD(0)) : aD(!ND)
-           }), [QD, ZD, ND, vD]),
-           UJ = (0, kD.useCallback)((DD => {
-             var JD;
-             const FD = Array.from((null === (JD = TD.current) || void 0 === JD ? void 0 : JD.querySelectorAll(".DocsH2, .DocsH3")) || []).find((JD => {
- ... (2 more removed lines; see GitHub link above)
+         })), {
+           userEvent: "delete.dedent"
+         })), !0)
+       },
+       SJ = [{
+         key: "Alt-ArrowLeft",
+         mac: "Ctrl-ArrowLeft",
+         run: II => aI(II, (JI => zI(II.state, JI, !RI(II)))),
+         shift: II => wJ(II, (JI => zI(II.state, JI, !RI(II))))
+       }, {
+         key: "Alt-ArrowRight",
+         mac: "Ctrl-ArrowRight",
+         run: II => aI(II, (JI => zI(II.state, JI, RI(II)))),
+         shift: II => wJ(II, (JI => zI(II.state, JI, RI(II))))
+       }, {
+         key: "Alt-ArrowUp",
+ ... (127 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L228-L252` → after: `L16362-L16628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R16362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L16362-L16628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L16362-L16628) · [Before (L228-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L228-L252)

```diff
-             FD && FD.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
-           }), [TD]),
-           xJ = (0, kD.useCallback)((DD => {
-             var JD, FD;
-             const kD = null !== (JD = null === (FD = bD.current) || void 0 === FD ? void 0 : FD.clientWidth) && void 0 !== JD ? JD : window.innerWidth,
-               sD = Math.max(120, kD - 200);
-             return Math.min(Math.max(DD, 120), sD)
-           }), []),
-           dJ = (0, kD.useCallback)((() => {
-             var DD;
-             oD.current && (oD.current = !1, null === (DD = bD.current) || void 0 === DD || DD.classList.remove("DocsSidebarResizing"))
-           }), []),
-           uJ = (0, kD.useCallback)((DD => {
- ... (9 more removed lines; see GitHub link above)
+           return mI.changes.empty || iI(JI.update(mI, {
+             userEvent: "indent"
+           })), !0
+         }
+       }, {
+         key: "Shift-Mod-k",
+         run: II => {
+           if (II.state.readOnly) return !1;
+           let {
+             state: JI
+           } = II, iI = JI.changes(bJ(JI).map((II => {
+             let {
+               from: iI,
+               to: pI
+             } = II;
+             return iI > 0 ? iI-- : pI < JI.doc.length && pI++, {
+ ... (251 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L254-L264` → after: `L16630-L16768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R16630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L16630-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L16630-L16768) · [Before (L254-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L254-L264)

```diff
-           return window.addEventListener("mousemove", JD), window.addEventListener("mouseup", dJ), () => {
-             window.removeEventListener("mousemove", JD), window.removeEventListener("mouseup", dJ), null === DD || void 0 === DD || DD.classList.remove("DocsSidebarResizing")
-           }
-         }), [xJ, dJ]);
-         const pJ = (0, kD.useCallback)((DD => {
-           if (DD) {
-             const [JD, FD] = DD.slice(1).split("-");
-             FD && (gD.current = {
-               docId: JD,
-               subsection: FD
-             }), JD && sJ(JD)
+             let iI = II.from,
+               pI = JI.doc.lineAt(iI),
+               rI = iI == pI.from ? iI - 1 : (0, EI.Q)(pI.text, iI - pI.from, !1) + pI.from,
+               mI = iI == pI.to ? iI + 1 : (0, EI.Q)(pI.text, iI - pI.from, !0) + pI.from;
+             return {
+               changes: {
+                 from: rI,
+                 to: mI,
+                 insert: JI.doc.slice(iI, mI).append(JI.doc.slice(rI, iI))
+               },
+               range: EI.k.cursor(mI)
+             }
+           }));
+           return !pI.changes.empty && (iI(JI.update(pI, {
+             scrollIntoView: !0,
+             userEvent: "move.character"
+ ... (123 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L266-L277` → after: `L16770-L16846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R16770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L16770-L16846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L16770-L16846) · [Before (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L266-L277)

```diff
-         }), [sJ]);
-         (0, kD.useEffect)((() => {
-           const DD = gD.current;
-           DD && ZD === DD.docId && (setTimeout((() => {
-             UJ(DD.subsection)
-           }), 0), gD.current = null)
-         })), (0, kD.useEffect)((() => {
-           if (!TD.current) return;
-           TD.current.querySelectorAll("a.DocsAnchor").forEach((DD => {
-             DD.addEventListener("click", (JD => {
-               JD.preventDefault(), pJ(DD.dataset.id)
-             }))
+         }
+       }, {
+         dark: !0
+       }),
+       ki = wI.c.define([{
+         tag: RJ.n.keyword,
+         color: ri
+       }, {
+         tag: [RJ.n.name, RJ.n.deleted, RJ.n.character, RJ.n.propertyName, RJ.n.macroName],
+         color: UJ
+       }, {
+         tag: [RJ.n.function(RJ.n.variableName), RJ.n.labelName],
+         color: Ii
+       }, {
+         tag: [RJ.n.color, RJ.n.constant(RJ.n.name), RJ.n.standard(RJ.n.name)],
+         color: ii
+ ... (61 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L279-L421` → after: `L16848-L17010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R16848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L16848-L17010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L16848-L17010) · [Before (L279-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L279-L421)

```diff
-         }), [ZD, pJ]);
-         const zJ = Object.values(fD).find((DD => (null === DD || void 0 === DD ? void 0 : DD.pageStep) === vD));
-         return (0, eD.jsx)(LD.f, {
-           tutorial: "docsOverview",
-           step: null !== (nD = null === zJ || void 0 === zJ ? void 0 : zJ.pageStep) && void 0 !== nD ? nD : "docsPanel",
-           text: WD(null !== (qD = null === zJ || void 0 === zJ ? void 0 : zJ.pageText) && void 0 !== qD ? qD : "codeEditor:tutorialDocsPanel"),
-           enabled: CD,
-           placement: "left",
-           onPrevious: zJ ? void 0 : cD,
-           children: (0, eD.jsxs)("div", {
-             className: "DocsPanel",
-             ref: bD,
-             children: [(0, eD.jsx)("div", {
-               className: "DocsPanelHeader",
-               "data-panel-drag": !0,
-               children: (0, eD.jsx)("span", {
- ... (127 more removed lines; see GitHub link above)
+         }
+       }
+       cancel() {
+         this.isCancelled = !0, this.callbacks.length = 0
+       }
+       reset() {
+         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
+       }
+       get isDone() {
+         return this.isCancelled || this.isTimeExhausted
+       }
+     }
+     class Li {
+       constructor() {
+         this.interval = null, this.latches = new Set
+       }
+ ... (147 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L423` → after: `L17012-L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R17012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L17012-L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/370.js#L17012-L17228) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/370.js#L423)

```diff
-       }))
+       }), [kI, uI, eI, PI, DI, LI, XI, HI, qI, hI, ZI, KI, yI, pI, MI]), (0, mI.useEffect)((() => {
+         if (void 0 !== JI) {
+           var II = NI ? NI.state.doc.toString() : "";
+           if (NI && JI !== II) {
+             var iI = () => {
+               NI && JI !== NI.state.doc.toString() && NI.dispatch({
+                 changes: {
+                   from: 0,
+                   to: NI.state.doc.toString().length,
+                   insert: JI || ""
+                 },
+                 annotations: [Hi.of(!0)]
+               })
+             };
+             WI.current && !WI.current.isDone ? GI.current = iI : iI()
+           }
+ ... (201 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/371.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/371.js#L4-L6)

```diff
-   55808: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       openSeasonPassRewardsCreditedPopup: () => xD
+   56141: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => HJ,
+       h: () => bI,
+       ChangeSet: () => WI,
+       i: () => AJ,
+       k: () => TI,
+       l: () => GJ,
+       n: () => OI,
+       o: () => VI,
+       r: () => rJ,
+       v: () => TJ,
+       u: () => dJ,
+       w: () => oJ,
+       x: () => ZJ,
+       z: () => zI,
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L20` → after: `L30-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L30-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/371.js#L30-L1495) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/371.js#L8-L20)

```diff
-     var kD = FD(1748),
-       sD = FD(1755),
-       UD = FD(1349);
- 
-     function xD(DD) {
-       kD.NotificationProvider.showCustomPopup({
-         body: JD => (0, UD.jsx)(sD.g, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: JD
+     let pI = [],
+       rI = [];
+ 
+     function mI(II) {
+       if (II < 768) return !1;
+       for (let JI = 0, iI = pI.length;;) {
+         let mI = JI + iI >> 1;
+         if (II < pI[mI]) iI = mI;
+         else {
+           if (!(II >= rI[mI])) return !0;
+           JI = mI + 1
+         }
+         if (JI == iI) return !1
+       }
+     }
+ 
+ ... (1450 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L22-L36` → after: `L1497-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1497-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/371.js#L1497-L2145) · [Before (L22-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/371.js#L22-L36)

```diff
-           children: (0, UD.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: DD.map((DD => {
-               let {
-                 name: JD,
-                 amount: FD
-               } = DD;
-               return (0, UD.jsx)("li", {
-                 children: `+${FD.toLocaleString()} ${JD}`
-               }, JD)
-             }))
-           })
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
+           range: TI.cursor(JI.from + II.length)
+         })))
+       }
+       changeByRange(II) {
+         let JI = this.selection,
+           iI = II(JI.Lk[0]),
+           pI = this.changes(iI.changes),
+           rI = [iI.range],
+           mI = NJ(iI.effects);
+         for (let EI = 1; EI < JI.Lk.length; EI++) {
+           let iI = II(JI.Lk[EI]),
+             gI = this.changes(iI.changes),
+             wI = gI.map(pI);
+           for (let II = 0; II < EI; II++) rI[II] = rI[II].map(wI);
+           let MI = pI.mapDesc(gI, !0);
+           rI.push(iI.range.map(MI)), pI = pI.compose(wI), mI = ZJ.mapEffects(mI, wI).concat(ZJ.mapEffects(NJ(iI.effects), MI))
+ ... (633 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/372.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/372.js#L4)

```diff
-   55819: (DD, JD, FD) => {
+   56218: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/372.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/372.js#L6)

```diff
-       ensureLocalBloxdTypes: () => GD
+       b: () => pI
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L108` → after: `L8-L7380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L8-L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/372.js#L8-L7380) · [Before (L8-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/372.js#L8-L108)

```diff
-     var kD = FD(7511),
-       sD = FD(55524),
-       UD = FD(55517),
-       xD = FD(42277),
-       dD = FD(42287),
-       uD = FD(42301);
-     const pD = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
- 
-     function zD(DD) {
-       return DD.replace(/^\//, "")
-     }
- 
-     function jD(DD) {
- ... (85 more removed lines; see GitHub link above)
+     const pI = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (7357 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/373.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/373.js#L4)

```diff
-   56019: (DD, JD, FD) => {
+   56224: (II, JI, iI) => {
+     function pI() {
+       return pI = Object.assign ? Object.assign.bind() : function(II) {
+         for (var JI = 1; JI < arguments.length; JI++) {
+           var iI = arguments[JI];
+           for (var pI in iI)({}).hasOwnProperty.call(iI, pI) && (II[pI] = iI[pI])
+         }
+         return II
+       }, pI.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/373.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/373.js#L6)

```diff
-       d: () => pD
+       e: () => kI,
+       i: () => gI
```

#### 3. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L57` → after: `L18-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L18-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/373.js#L18-L76) · [Before (L8-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/373.js#L8-L57)

```diff
-     var kD = FD(43276),
-       sD = FD(43292),
-       UD = FD(43271),
-       xD = FD(43283),
-       dD = FD(43340);
-     class uD {
-       constructor(DD, JD, FD, kD) {
-         this.name = DD, this.worldAxisForNormal = JD, this.worldAxisForFileX = FD, this.worldAxisForFileY = kD
-       }
-     }
-     class pD {
-       static _NearestPow2Floor(DD) {
-         return DD <= 1 ? 1 : 1 << Math.floor(Math.log2(DD))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(DD) {
-         if (!DD.isCube) return null;
- ... (34 more removed lines; see GitHub link above)
+     var rI = !1;
+     try {
+       rI = "undefined" !== typeof localStorage
+     } catch (PI) {}
+     var mI = "undefined" !== typeof process,
+       EI = rI && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || mI && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(II) {
+         return ""
+       };
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L59` → after: `L78-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L78-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/373.js#L78-L158) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/373.js#L59)

```diff
-             DD(this.ConvertCubeMapToSphericalPolynomial(tD))
+           return DI
+         }(II, JI, EI, iI, mI),
+         wI = gI.languageServiceHost,
+         MI = gI.updateFile,
+         xI = gI.deleteFile,
+         kI = iI.createLanguageService(wI),
+         PI = kI.getCompilerOptionsDiagnostics();
+       if (PI.length) {
+         var DI = eI(II, rI, iI);
+         throw new Error(iI.formatDiagnostics(PI, DI.compilerHost))
+       }
+       return {
+         name: "vfs",
+         sys: II,
+         languageService: kI,
+         getSourceFile: function(II) {
+ ... (65 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L61-L84` → after: `L160-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L160-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/373.js#L160-L218) · [Before (L61-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/373.js#L61-L84)

```diff
-         }))
-       }
-       static _AreaElement(DD, JD) {
-         return Math.atan2(DD * JD, Math.sqrt(DD * DD + JD * JD + 1))
-       }
-       static _DownsampleFace(DD, JD, FD, kD) {
-         const sD = DD instanceof Float32Array ? DD : Float32Array.from(DD),
-           UD = FD * FD * kD,
-           xD = new Float32Array(UD),
-           dD = JD / FD,
-           uD = 1 / (dD * dD);
-         for (let zD = 0; zD < FD; zD++) {
-           const DD = Math.floor(zD * dD),
-             UD = Math.floor((zD + 1) * dD);
-           for (let pD = 0; pD < FD; pD++) {
-             const jD = Math.floor(pD * dD),
- ... (8 more removed lines; see GitHub link above)
+         })),
+         exit: function() {
+           return wI("exit")
+         },
+         fileExists: MI("fileExists", (function(JI) {
+           return II.has(JI) || II.has(xI(JI))
+         })),
+         getCurrentDirectory: function() {
+           return "/"
+         },
+         getDirectories: function() {
+           return []
+         },
+         getExecutingFilePath: function() {
+           return wI("getExecutingFilePath")
+         },
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L86-L429` → after: `L220-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L220-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/373.js#L220-L230) · [Before (L86-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/373.js#L86-L429)

```diff
-         }
-         if (DD instanceof Float32Array) return xD;
-         const pD = new(0, DD.constructor)(UD);
-         for (let zD = 0; zD < UD; zD++) pD[zD] = xD[zD] + .5 | 0;
-         return pD
-       }
-       static ConvertCubeMapToSphericalPolynomial(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const FD = JD > 0 ? this._NearestPow2Floor(JD) : 0;
-         if (FD > 0 && DD.size > FD) {
-           const JD = 5 === DD.format ? 4 : 3,
-             kD = ["right", "left", "up", "down", "front", "back"],
-             sD = {};
-           for (const UD of kD) sD[UD] = this._DownsampleFace(DD[UD], DD.size, FD, JD);
-           DD = {
-             ...DD,
- ... (328 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(JI) {
+           var iI = rI.has(JI.fileName);
+           return II.writeFile(JI.fileName, JI.text), rI.set(JI.fileName, JI), iI
+         },
+         deleteFile: function(JI) {
+           var iI = rI.has(JI.fileName);
+           return rI.delete(JI.fileName), II.deleteFile(JI.fileName), iI
+         }
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L2)

```diff
- export const ids = [373, 374];
+ export const ids = [374];
```

#### 2. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L18` → after: `L4-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L4-L2289) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L4-L18)

```diff
-   56028: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       _DDSTextureLoader: () => UD
-     });
-     var kD = FD(43271),
-       sD = FD(56012);
-     class UD {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(DD, JD, FD, UD) {
-         const xD = JD.vG();
-         let dD, uD = !1,
-           pD = 1e3;
-         if (Array.isArray(DD))
+   56242: (II, JI, iI) => {
+     var pI = "/index.js",
+       rI = {};
+     (II => {
+       var JI = Object.defineProperty,
+         rI = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (II, iI) => {
+           for (var pI in iI) JI(II, pI, {
+             get: iI[pI],
+             enumerable: !0
+           })
+         }),
+         mI = {};
+       rI(mI, {
+         ANONYMOUS: () => R9,
+         AccessFlags: () => Mm,
+         AssertionLevel: () => Zi,
+ ... (2270 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L21-L24` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2337) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L21-L24)

```diff
-             dD = sD.DDSTools.GetDDSInfo(FD), JD.width = dD.width, JD.height = dD.height, uD = (dD.isRGB || dD.isLuminance || dD.mipmapCount > 1) && JD.generateMipMaps, xD._unpackFlipY(dD.isCompressed), sD.DDSTools.UploadDDSLevels(xD, JD, FD, dD, uD, 6, -1, kD), dD.isFourCC || 1 ! … [truncated]
-           } else {
-             const UD = DD;
-             dD = sD.DDSTools.GetDDSInfo(UD), JD.width = dD.width, JD.height = dD.height, FD && (dD.sphericalPolynomial = new kD.c), uD = (dD.isRGB || dD.isLuminance || dD.mipmapCount > 1) && JD.generateMipMaps, xD._unpackFlipY(dD.isCompressed), sD.DDSTools.UploadDDSLevels(xD, JD, … [truncated]
+             if (JI(iI, pI)) return iI
```

#### 4. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L34-L84` → after: `L2340-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2340-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2340-L2395) · [Before (L34-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L34-L84)

```diff
-       loadData(DD, JD, FD) {
-         const kD = sD.DDSTools.GetDDSInfo(DD),
-           UD = (kD.isRGB || kD.isLuminance || kD.mipmapCount > 1) && JD.generateMipMaps && Math.max(kD.width, kD.height) >> kD.mipmapCount - 1 === 1;
-         FD(kD.width, kD.height, UD, kD.isFourCC, (() => {
-           sD.DDSTools.UploadDDSLevels(JD.vG(), JD, DD, kD, UD, 1)
-         }))
-       }
-     }
-   },
-   56019: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => pD
-     });
-     var kD = FD(43276),
-       sD = FD(43292),
-       UD = FD(43271),
- ... (35 more removed lines; see GitHub link above)
+ 
+       function ZI(II, JI, iI) {
+         if (void 0 !== II)
+           for (let pI = iI ?? II.length - 1; pI >= 0; pI--) {
+             const iI = II[pI];
+             if (JI(iI, pI)) return iI
+           }
+       }
+ 
+       function KI(II, JI, iI) {
+         if (void 0 === II) return -1;
+         for (let pI = iI ?? 0; pI < II.length; pI++)
+           if (JI(II[pI], pI)) return pI;
+         return -1
+       }
+ 
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L86-L100` → after: `L2397-L2406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2397-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2397-L2406) · [Before (L86-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L86-L100)

```diff
-             const tD = {
-               size: jD,
-               right: UD,
-               left: sD,
-               up: xD,
-               down: uD,
-               front: pD,
-               back: zD,
-               format: 5,
-               type: sD instanceof Float32Array ? 1 : 0,
-               gammaSpace: yD
-             };
-             DD(this.ConvertCubeMapToSphericalPolynomial(tD))
-           }))
-         }))
+             return rI
+           }
+         }
+         return II
+       }
+ 
+       function NI(II, JI) {
+         let iI = 0;
+         for (let pI = 0; pI < II.length; pI++) JI(II[pI], pI, II) && (II[iI] = II[pI], iI++);
+         II.length = iI
```

#### 6. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L102-L103` → after: `L2408-L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2408-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2408-L2410) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L102-L103)

```diff
-       static _AreaElement(DD, JD) {
-         return Math.atan2(DD * JD, Math.sqrt(DD * DD + JD * JD + 1))
+ 
+       function AI(II) {
+         II.length = 0
```

#### 7. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L105-L122` → after: `L2412-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2412-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2412-L2434) · [Before (L105-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L105-L122)

```diff
-       static _DownsampleFace(DD, JD, FD, kD) {
-         const sD = DD instanceof Float32Array ? DD : Float32Array.from(DD),
-           UD = FD * FD * kD,
-           xD = new Float32Array(UD),
-           dD = JD / FD,
-           uD = 1 / (dD * dD);
-         for (let zD = 0; zD < FD; zD++) {
-           const DD = Math.floor(zD * dD),
-             UD = Math.floor((zD + 1) * dD);
-           for (let pD = 0; pD < FD; pD++) {
-             const jD = Math.floor(pD * dD),
-               tD = Math.floor((pD + 1) * dD),
-               eD = (zD * FD + pD) * kD;
-             for (let FD = 0; FD < kD; FD++) {
-               let dD = 0;
-               for (let xD = DD; xD < UD; xD++)
- ... (2 more removed lines; see GitHub link above)
+ 
+       function VI(II, JI) {
+         let iI;
+         if (void 0 !== II) {
+           iI = [];
+           for (let pI = 0; pI < II.length; pI++) iI.push(JI(II[pI], pI))
+         }
+         return iI
+       }
+ 
+       function* bI(II, JI) {
+         for (const iI of II) yield JI(iI)
+       }
+ 
+       function WI(II, JI) {
+         if (void 0 !== II)
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L131-L142` → after: `L2448-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2448-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2448-L2482) · [Before (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L131-L142)

```diff
-       static ConvertCubeMapToSphericalPolynomial(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const FD = JD > 0 ? this._NearestPow2Floor(JD) : 0;
-         if (FD > 0 && DD.size > FD) {
-           const JD = 5 === DD.format ? 4 : 3,
-             kD = ["right", "left", "up", "down", "front", "back"],
-             sD = {};
-           for (const UD of kD) sD[UD] = this._DownsampleFace(DD[UD], DD.size, FD, JD);
-           DD = {
-             ...DD,
-             ...sD,
-             size: FD
+ 
+       function jI(II, JI) {
+         let iI;
+         if (void 0 !== II)
+           for (let pI = 0; pI < II.length; pI++) {
+             const rI = JI(II[pI], pI);
+             rI && (iI = ii(rI) ? uJ(iI, rI) : gJ(iI, rI))
+           }
+         return iI ?? MI
+       }
+ 
+       function oI(II, JI) {
+         const iI = [];
+         if (void 0 !== II)
+           for (let pI = 0; pI < II.length; pI++) {
+             const rI = JI(II[pI], pI);
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L145-L223` → after: `L2494-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2494-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2494-L2539) · [Before (L145-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L145-L223)

```diff
-         const kD = new UD.b;
-         let uD = 0;
-         const pD = 2 / DD.size,
-           zD = pD,
-           jD = .5 * pD,
-           tD = jD - 1;
-         for (let UD = 0; UD < 6; UD++) {
-           const JD = this._FileFaces[UD],
-             FD = DD[JD.name];
-           let eD = tD;
-           const yD = 5 === DD.format ? 4 : 3;
-           for (let UD = 0; UD < DD.size; UD++) {
-             let hD = tD;
-             for (let zD = 0; zD < DD.size; zD++) {
-               const tD = JD.worldAxisForFileX.scale(hD).add(JD.worldAxisForFileY.scale(eD)).add(JD.worldAxisForNormal);
-               tD.normalize();
- ... (63 more removed lines; see GitHub link above)
+         return iI
+       }
+ 
+       function SI(II, JI) {
+         const iI = [];
+         if (void 0 !== II)
+           for (let pI = 0; pI < II.length; pI++) {
+             const rI = JI(II[pI], pI);
+             void 0 !== rI && iI.push(rI)
+           }
+         return iI
+       }
+ 
+       function* TI(II, JI) {
+         for (const iI of II) {
+           const II = JI(iI);
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L225-L227` → after: `L2541-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2541-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2541-L2543) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L225-L227)

```diff
-             if (2 === UD) {
-               xD = 1;
-               break
+             if (gI < wI) {
+               const JI = iI(II.slice(gI, wI), mI, gI, wI);
+               JI && pI.push(JI), gI = wI
```

#### 11. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L230-L240` → after: `L2548-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2548-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2548-L2564) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L230-L240)

```diff
-         return {
-           width: JD[4],
-           height: JD[3],
-           mipmapCount: kD,
-           isFourCC: 4 === (4 & JD[20]),
-           isRGB: 64 === (64 & JD[20]),
-           isLuminance: (JD[20] & uD) === uD,
-           isCube: 512 === (512 & JD[28]),
-           isCompressed: sD === zD || sD === jD || sD === tD,
-           dxgiFormat: UD,
-           textureType: xD
+         return pI
+       }
+ 
+       function RI(II, JI) {
+         if (void 0 === II) return;
+         const iI = new Map;
+         return II.forEach(((II, pI) => {
+           const [rI, mI] = JI(pI, II);
+           iI.set(rI, mI)
+         })), iI
+       }
+ 
+       function QI(II, JI) {
+         if (void 0 !== II) {
+           if (void 0 === JI) return II.length > 0;
+           for (let iI = 0; iI < II.length; iI++)
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L243-L251` → after: `L2568-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2568-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2568-L2579) · [Before (L243-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L243-L251)

```diff
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
-         const dD = new Float32Array(kD),
-           uD = new Uint16Array(sD, FD);
-         let pD = 0;
-         for (let zD = 0; zD < JD; zD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 4 * (JD + zD * DD);
-             dD[pD] = (0, xD.c)(uD[FD]), dD[pD + 1] = (0, xD.c)(uD[FD + 1]), dD[pD + 2] = (0, xD.c)(uD[FD + 2]), yD.StoreLODInAlphaChannel ? dD[pD + 3] = UD : dD[pD + 3] = (0, xD.c)(uD[FD + 3]), pD += 4
-           }
+ 
+       function UI(II, JI, iI) {
+         let pI;
+         for (let rI = 0; rI < II.length; rI++) JI(II[rI]) ? pI = void 0 === pI ? rI : pI : void 0 !== pI && (iI(pI, rI), pI = void 0);
+         void 0 !== pI && iI(pI, II.length)
+       }
+ 
+       function lI(II, JI) {
+         return void 0 === JI || 0 === JI.length ? II : void 0 === II || 0 === II.length ? JI : [...II, ...JI]
+       }
+ 
+       function vI(II, JI) {
```

#### 13. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L254-L263` → after: `L2582-L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2582-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2582-L2605) · [Before (L254-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L254-L263)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
-         if (yD.StoreLODInAlphaChannel) {
-           const dD = new Uint16Array(kD),
-             uD = new Uint16Array(sD, FD);
-           let pD = 0;
-           for (let FD = 0; FD < JD; FD++)
-             for (let JD = 0; JD < DD; JD++) {
-               const kD = 4 * (JD + FD * DD);
-               dD[pD] = uD[kD], dD[pD + 1] = uD[kD + 1], dD[pD + 2] = uD[kD + 2], dD[pD + 3] = (0, xD.g)(UD), pD += 4
-             }
+ 
+       function zI(II) {
+         return II.map(vI)
+       }
+ 
+       function BI(II, JI, iI) {
+         const pI = zI(II);
+         ! function(II, JI, iI) {
+           JI.sort(((JI, pI) => iI(II[JI], II[pI]) || Ci(JI, pI)))
+         }(II, pI, iI);
+         let rI = II[pI[0]];
+         const mI = [pI[0]];
+         for (let EI = 1; EI < pI.length; EI++) {
+           const iI = pI[EI],
+             gI = II[iI];
+           JI(rI, gI) || (mI.push(iI), rI = gI)
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L266` → after: `L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2625) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L266)

```diff
-         return new Uint16Array(sD, FD, kD)
+         return !!rI && (II.splice(mI, 0, JI), !0)
```

#### 15. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L268-L276` → after: `L2627-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2627-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2627-L2640) · [Before (L268-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L268-L276)

```diff
-       static _GetFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
-         if (yD.StoreLODInAlphaChannel) {
-           const xD = new Float32Array(kD),
-             dD = new Float32Array(sD, FD);
-           let uD = 0;
-           for (let FD = 0; FD < JD; FD++)
-             for (let JD = 0; JD < DD; JD++) {
-               const kD = 4 * (JD + FD * DD);
-               xD[uD] = dD[kD], xD[uD + 1] = dD[kD + 1], xD[uD + 2] = dD[kD + 2], xD[uD + 3] = UD, uD += 4
+ 
+       function pJ(II, JI, iI) {
+         return function(II, JI) {
+           if (0 === II.length) return MI;
+           let iI = II[0];
+           const pI = [iI];
+           for (let rI = 1; rI < II.length; rI++) {
+             const mI = II[rI];
+             switch (JI(mI, iI)) {
+               case !0:
+               case 0:
+                 continue;
+               case -1:
+                 return hp.fail("Array is unsorted.")
```

#### 16. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L279-L280` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2645) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L279-L280)

```diff
-         }
-         return new Float32Array(sD, FD, kD)
+         }(eJ(II, JI), iI ?? JI ?? Wi)
```

#### 17. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L282-L288` → after: `L2647-L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2647-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2647-L2654) · [Before (L282-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L282-L288)

```diff
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(DD, JD, FD, kD, sD, UD) {
-         const dD = new Uint16Array(kD),
-           uD = new Float32Array(sD, FD);
-         let pD = 0;
-         for (let zD = 0; zD < JD; zD++)
-           for (let JD = 0; JD < DD; JD++) dD[pD] = (0, xD.g)(uD[pD]), dD[pD + 1] = (0, xD.g)(uD[pD + 1]), dD[pD + 2] = (0, xD.g)(uD[pD + 2]), yD.StoreLODInAlphaChannel ? dD[pD + 3] = (0, xD.g)(UD) : dD[pD + 3] = (0, xD.g)(uD[pD + 3]), pD += 4;
-         return dD
+ 
+       function rJ(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ki;
+         if (void 0 === II || void 0 === JI) return II === JI;
+         if (II.length !== JI.length) return !1;
+         for (let pI = 0; pI < II.length; pI++)
+           if (!iI(II[pI], JI[pI], pI)) return !1;
+         return !0
```

#### 18. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L290-L297` → after: `L2656-L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2656-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2656-L2662) · [Before (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L290-L297)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(DD, JD, FD, sD, UD, xD) {
-         const dD = new Uint8Array(sD),
-           uD = new Float32Array(UD, FD);
-         let pD = 0;
-         for (let zD = 0; zD < JD; zD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 4 * (JD + zD * DD);
-             dD[pD] = 255 * (0, kD.c)(uD[FD]), dD[pD + 1] = 255 * (0, kD.c)(uD[FD + 1]), dD[pD + 2] = 255 * (0, kD.c)(uD[FD + 2]), yD.StoreLODInAlphaChannel ? dD[pD + 3] = xD : dD[pD + 3] = 255 * (0, kD.c)(uD[FD + 3]), pD += 4
+ 
+       function mJ(II) {
+         let JI;
+         if (void 0 !== II)
+           for (let iI = 0; iI < II.length; iI++) {
+             const pI = II[iI];
+             (JI ?? !pI) && (JI ?? (JI = II.slice(0, iI)), pI && JI.push(pI))
```

#### 19. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L299` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2664) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L299)

```diff
-         return dD
+         return JI ?? II
```

#### 20. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L301-L308` → after: `L2666-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2666-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2666-L2679) · [Before (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L301-L308)

```diff
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(DD, JD, FD, sD, UD, dD) {
-         const uD = new Uint8Array(sD),
-           pD = new Uint16Array(UD, FD);
-         let zD = 0;
-         for (let jD = 0; jD < JD; jD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 4 * (JD + jD * DD);
-             uD[zD] = 255 * (0, kD.c)((0, xD.c)(pD[FD])), uD[zD + 1] = 255 * (0, kD.c)((0, xD.c)(pD[FD + 1])), uD[zD + 2] = 255 * (0, kD.c)((0, xD.c)(pD[FD + 2])), yD.StoreLODInAlphaChannel ? uD[zD + 3] = dD : uD[zD + 3] = 255 * (0, kD.c)((0, xD.c)(pD[FD + 3])), zD += 4
+ 
+       function EJ(II, JI, iI) {
+         if (!JI || !II || 0 === JI.length || 0 === II.length) return JI;
+         const pI = [];
+         II: for (let rI = 0, mI = 0; mI < JI.length; mI++) {
+           mI > 0 && hp.assertGreaterThanOrEqual(iI(JI[mI], JI[mI - 1]), 0);
+           JI: for (const EI = rI; rI < II.length; rI++) switch (rI > EI && hp.assertGreaterThanOrEqual(iI(II[rI], II[rI - 1]), 0), iI(JI[mI], II[rI])) {
+             case -1:
+               pI.push(JI[mI]);
+               continue II;
+             case 0:
+               continue II;
+             case 1:
+               continue JI
```

#### 21. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L312-L320` → after: `L2684-L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2684-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2684-L2701) · [Before (L312-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L312-L320)

```diff
-       static _GetRGBAArrayBuffer(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-         const pD = new Uint8Array(kD),
-           zD = new Uint8Array(sD, FD);
-         let jD = 0;
-         for (let tD = 0; tD < JD; tD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 4 * (JD + tD * DD);
-             pD[jD] = zD[FD + UD], pD[jD + 1] = zD[FD + xD], pD[jD + 2] = zD[FD + dD], pD[jD + 3] = zD[FD + uD], jD += 4
-           }
+ 
+       function gJ(II, JI) {
+         return void 0 === JI ? II : void 0 === II ? [JI] : (II.push(JI), II)
+       }
+ 
+       function wJ(II, JI) {
+         return void 0 === II ? JI : void 0 === JI ? II : ii(II) ? ii(JI) ? lI(II, JI) : gJ(II, JI) : ii(JI) ? gJ(JI, II) : [II, JI]
+       }
+ 
+       function MJ(II, JI) {
+         return JI < 0 ? II.length + JI : JI
+       }
+ 
+       function uJ(II, JI, iI, pI) {
+         if (void 0 === JI || 0 === JI.length) return II;
+         if (void 0 === II) return JI.slice(iI, pI);
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L323-L324` → after: `L2704-L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2704-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2704-L2706) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L323-L324)

```diff
-       static _ExtractLongWordOrder(DD) {
-         return 0 === DD || 255 === DD || -16777216 === DD ? 0 : 1 + yD._ExtractLongWordOrder(DD >> 8)
+ 
+       function xJ(II, JI, iI) {
+         return !cI(II, JI, iI) && (II.push(JI), !0)
```

#### 23. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L326-L333` → after: `L2708-L2792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2708-L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2708-L2792) · [Before (L326-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L326-L333)

```diff
-       static _GetRGBArrayBuffer(DD, JD, FD, kD, sD, UD, xD, dD) {
-         const uD = new Uint8Array(kD),
-           pD = new Uint8Array(sD, FD);
-         let zD = 0;
-         for (let jD = 0; jD < JD; jD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = 3 * (JD + jD * DD);
-             uD[zD] = pD[FD + UD], uD[zD + 1] = pD[FD + xD], uD[zD + 2] = pD[FD + dD], zD += 3
+ 
+       function kJ(II, JI, iI) {
+         return void 0 !== II ? (xJ(II, JI, iI), II) : [JI]
+       }
+ 
+       function eJ(II, JI) {
+         return 0 === II.length ? MI : II.slice().sort(JI)
+       }
+ 
+       function* PJ(II) {
+         for (let JI = II.length - 1; JI >= 0; JI--) yield II[JI]
+       }
+ 
+       function DJ(II, JI, iI, pI) {
+         for (; iI < pI;) {
+           if (II[iI] !== JI[iI]) return !1;
+ ... (69 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L335` → after: `L2794-L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2794-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2794-L2795) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L335)

```diff
-         return uD
+         }
+         return ~mI
```

#### 25. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L337-L344` → after: `L2797-L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2797-L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2797-L2806) · [Before (L337-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L337-L344)

```diff
-       static _GetLuminanceArrayBuffer(DD, JD, FD, kD, sD) {
-         const UD = new Uint8Array(kD),
-           xD = new Uint8Array(sD, FD);
-         let dD = 0;
-         for (let uD = 0; uD < JD; uD++)
-           for (let JD = 0; JD < DD; JD++) {
-             const FD = JD + uD * DD;
-             UD[dD] = xD[FD], dD++
+ 
+       function AJ(II, JI, iI, pI, rI) {
+         if (II && II.length > 0) {
+           const mI = II.length;
+           if (mI > 0) {
+             let EI = void 0 === pI || pI < 0 ? 0 : pI;
+             const gI = void 0 === rI || EI + rI > mI - 1 ? mI - 1 : EI + rI;
+             let wI;
+             for (arguments.length <= 2 ? (wI = II[EI], EI++) : wI = iI; EI <= gI;) wI = JI(wI, II[EI], EI), EI++;
+             return wI
```

#### 26. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L348-L390` → after: `L2811-L122891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2811-L122891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L2811-L122891) · [Before (L348-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L348-L390)

```diff
-       static UploadDDSLevels(DD, JD, FD, kD, xD, uD) {
-         let pD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           hD = arguments.length > 7 ? arguments[7] : void 0,
-           rD = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           GD = null;
-         kD.sphericalPolynomial && (GD = []);
-         const BD = !!DD.getCaps().s3tc;
-         JD.generateMipMaps = xD;
-         const LD = new Int32Array(FD.buffer, FD.byteOffset, 31);
-         let SD, fD, nD, qD, ID, cD, CD, ZD = 0,
-           VD = 0,
-           bD = 1;
-         if (542327876 !== LD[0]) return void sD.b.Error("Invalid magic number in DDS header");
-         if (!kD.isFourCC && !kD.isRGB && !kD.isLuminance) return void sD.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (kD.isCompressed && !BD) return void sD.b.Error("Compressed textures are not supported on this platform.");
-         let TD = LD[22];
- ... (27 more removed lines; see GitHub link above)
+       var VJ = Object.prototype.hasOwnProperty;
+ 
+       function bJ(II, JI) {
+         return VJ.call(II, JI)
+       }
+ 
+       function WJ(II, JI) {
+         return VJ.call(II, JI) ? II[JI] : void 0
+       }
+ 
+       function GJ(II) {
+         const JI = [];
+         for (const iI in II) VJ.call(II, iI) && JI.push(iI);
+         return JI
+       }
+ 
+ ... (120065 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L392-L393` → after: `L122893-L124107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR122893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L122893-L124107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L122893-L124107) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L392-L393)

```diff
-               case 88:
-                 kD.isRGB = !0, kD.isFourCC = !1, TD = 32, DD = !0
+               case hZI:
+                 this.event({
+                   projectName: II.data.project.getProjectName()
+                 }, II.eventName);
+                 break;
+               case ZZI:
+               case CZI:
+               case FZI:
+               case NZI:
+                 this.event(II.data, II.eventName);
+                 break;
+               case KZI:
+                 this.event({
+                   triggerFile: II.data.triggerFile,
+                   configFile: II.data.configFileName,
+                   diagnostics: VI(II.data.diagnostics, (II => AKI(II, !0)))
+ ... (1199 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L397-L398` → after: `L124110-L124817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR124110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L124110-L124817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L124110-L124817) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L397-L398)

```diff
-           default:
-             return void sD.b.Error(["Unsupported FourCC code:", (mD = SD, String.fromCharCode(255 & mD, mD >> 8 & 255, mD >> 16 & 255, mD >> 24 & 255))])
+           getDiagnostics(II, JI, iI) {
+             this.suppressDiagnosticEvents || iI.length > 0 && this.updateErrorCheck(II, iI, JI)
+           }
+           change(II) {
+             const JI = this.projectService.getScriptInfo(II.file);
+             hp.assert(!!JI), JI.textStorage.switchToScriptVersionCache();
+             const iI = JI.lineOffsetToPosition(II.line, II.offset),
+               pI = JI.lineOffsetToPosition(II.endLine, II.endOffset);
+             iI >= 0 && (this.changeSeq++, this.projectService.applyChangesToFile(JI, OI({
+               span: {
+                 start: iI,
+                 length: pI - iI
+               },
+               GE: II.insertString
+             })))
+           }
+ ... (692 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L400-L440` → after: `L124819-L124862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR124819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L124819-L124862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L124819-L124862) · [Before (L400-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L400-L440)

```diff
-         var mD;
-         const KD = yD._ExtractLongWordOrder(LD[23]),
-           ED = yD._ExtractLongWordOrder(LD[24]),
-           YD = yD._ExtractLongWordOrder(LD[25]),
-           MD = yD._ExtractLongWordOrder(LD[26]);
-         iD && (VD = DD._getRGBABufferInternalSizedFormat(kD.textureType)), cD = 1, LD[2] & dD && !1 !== xD && (cD = Math.max(1, LD[7]));
-         const ND = hD || 0,
-           aD = DD.getCaps();
-         for (let sD = ND; sD < uD; sD++) {
-           for (fD = LD[4], nD = LD[3], CD = 0; CD < cD; ++CD) {
-             if (-1 === pD || pD === CD) {
-               const UD = -1 === pD ? CD : 0;
-               if (!kD.isCompressed && kD.isFourCC) {
-                 JD.format = 5, ZD = fD * nD * 4;
-                 let kD = null;
-                 if (DD._badOS || DD._badDesktopOS || !aD.textureHalfFloat && !aD.textureFloat) 128 === TD ? (kD = yD._GetFloatAsUIntRGBAArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, UD), GD && 0 == UD && GD.push(yD._GetFloatRGBAArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, … [truncated]
- ... (25 more removed lines; see GitHub link above)
+       }
+ 
+       function zKI(II, JI) {
+         return {
+           start: JI.positionToLineOffset(II.start),
+           end: JI.positionToLineOffset(Bw(II))
+         }
+       }
+ 
+       function BKI(II, JI, iI) {
+         const pI = zKI(II, iI),
+           rI = JI && zKI(JI, iI);
+         return rI ? {
+           ...pI,
+           contextStart: rI.start,
+           contextEnd: rI.end
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L442-L445` → after: `L124864-L124922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR124864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L124864-L124922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L124864-L124922) · [Before (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L442-L445)

```diff
-                 kD && DD._uploadDataToTextureDirectly(JD, kD, sD, UD)
-               } else if (kD.isRGB) JD.type = 0, 24 === TD ? (JD.format = 4, ZD = fD * nD * 3, ID = yD._GetRGBArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer, KD, ED, YD), DD._uploadDataToTextureDirectly(JD, ID, sD, UD)) : (JD.format = 5, ZD = fD * nD * 4, ID = yD._GetRGBAAr … [truncated]
-               else if (kD.isLuminance) {
-                 const kD = DD._getUnpackAlignement(),
+             return II
+           }(II, JI, pI),
+           {
+             line: mI,
+             character: EI
+           } = mw(Jw(rI), iI);
+         return {
+           line: mI + 1,
+           offset: EI + 1
+         }
+       }
+ 
+       function iyI(II, JI, iI) {
+         let {
+           fileName: pI,
+           textSpan: rI,
+ ... (43 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L447-L465` → after: `L124924-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR124924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L124924-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L124924-L125584) · [Before (L447-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L447-L465)

```diff
-                 ZD = Math.floor((fD + kD - 1) / kD) * kD * (nD - 1) + xD, ID = yD._GetLuminanceArrayBuffer(fD, nD, FD.byteOffset + qD, ZD, FD.buffer), JD.format = 1, JD.type = 0, DD._uploadDataToTextureDirectly(JD, ID, sD, UD)
-               } else ZD = Math.max(4, fD) / 4 * Math.max(4, nD) / 4 * bD, ID = new Uint8Array(FD.buffer, FD.byteOffset + qD, ZD), JD.type = 0, DD._uploadCompressedDataToTextureDirectly(JD, VD, fD, nD, ID, sD, UD)
-             }
-             qD += TD ? fD * nD * (TD / 8) : ZD, fD *= .5, nD *= .5, fD = Math.max(1, fD), nD = Math.max(1, nD)
-           }
-           if (void 0 !== hD) break
-         }
-         GD && GD.length > 0 ? kD.sphericalPolynomial = UD.d.ConvertCubeMapToSphericalPolynomial({
-           size: LD[4],
-           right: GD[0],
-           left: GD[1],
-           up: GD[2],
-           down: GD[3],
-           front: GD[4],
-           back: GD[5],
-           format: 5,
- ... (3 more removed lines; see GitHub link above)
+                 for (let mI = 1; mI < iI.length; mI++) II[mI - 1] = new kyI(iI[mI]);
+                 let pI = this.startPath.length - 2;
+                 for (; pI >= 0;) {
+                   const iI = this.startPath[pI];
+                   II = iI.insertAt(JI, II), pI--, JI = iI
+                 }
+                 let rI = II.length;
+                 for (; rI > 0;) {
+                   const JI = new xyI;
+                   JI.add(this.lineIndex.root), II = JI.insertAt(this.lineIndex.root, II), rI = II.length, this.lineIndex.root = JI
+                 }
+                 this.lineIndex.root.updateCounts()
+               } else
+                 for (let EI = this.startPath.length - 2; EI >= 0; EI--) this.startPath[EI].updateCounts();
+             else {
+               this.startPath[this.startPath.length - 2].remove(mI);
+ ... (645 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L467-L468` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/374.js#L125586) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/374.js#L467-L468)

```diff
-     }
-     yD.StoreLODInAlphaChannel = !1
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/375.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/375.js#L4-L6)

```diff
-   56040: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       _ENVTextureLoader: () => AD
+   56512: (II, JI, iI) => {
+     iI.d(JI, {
+       collectImportedWorldCodePluginNames: () => MI
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L1420` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/375.js#L8-L11) · [Before (L8-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/375.js#L8-L1420)

```diff
-     var kD = FD(43231),
-       sD = FD(43276),
-       UD = FD(43292),
-       xD = FD(43271),
-       dD = FD(43105),
-       uD = FD(43305),
-       pD = (FD(43390), FD(43307)),
-       zD = FD(43410),
-       jD = FD(43112),
-       tD = FD(43122),
-       eD = FD(43310),
-       yD = FD(43329),
-       hD = FD(43300),
-       rD = FD(43182),
-       GD = FD(56049);
-     let BD = (() => {
- ... (1397 more removed lines; see GitHub link above)
+     var pI = iI(4373),
+       rI = iI(42630),
+       mI = iI(56242),
+       EI = iI.n(mI);
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1423-L1468` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/375.js#L14-L22) · [Before (L1423-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/375.js#L1423-L1468)

```diff
-       const JD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
-       let FD = 0;
-       for (let xD = 0; xD < aD.length; xD++)
-         if (JD.getUint8(FD++) !== aD[xD]) return fD.b.Error("Not a babylon environment map"), null;
-       let kD, sD = "";
-       for (; kD = JD.getUint8(FD++);) sD += String.fromCharCode(kD);
-       let UD = JSON.parse(sD);
-       return UD = HD(UD), UD.binaryDataPosition = FD, UD.specular && (UD.specular.lodGenerationScale = UD.specular.lodGenerationScale || .8), UD
-     }
- 
-     function HD(DD) {
-       if (DD.version > 2) throw new Error(`Unsupported babylon environment map version "${DD.version}". Latest supported version is "2".`);
-       return 2 === DD.version ? DD : DD = {
-         ...DD,
-         version: 2,
-         imageType: ND
- ... (30 more removed lines; see GitHub link above)
+       return EI().isImportDeclaration(II) && EI().isStringLiteral(II.moduleSpecifier) && function(II) {
+         const JI = II.importClause;
+         if (!JI) return !0;
+         if (JI.isTypeOnly) return !1;
+         const iI = JI.namedBindings;
+         return !(iI && !EI().isNamespaceImport(iI)) || !!JI.name || iI.elements.some((II => !II.isTypeOnly))
+       }(II) || EI().isExportDeclaration(II) && II.moduleSpecifier && EI().isStringLiteral(II.moduleSpecifier) && function(II) {
+         return !II.isTypeOnly && (!II.exportClause || !EI().isNamedExports(II.exportClause) || 0 === II.exportClause.elements.length || II.exportClause.elements.some((II => !II.isTypeOnly)))
+       }(II) ? II.moduleSpecifier.text : EI().isImportEqualsDeclaration(II) && !II.isTypeOnly && EI().isExternalModuleReference(II.moduleReference) && II.moduleReference.expression && EI().isStringLiteral(II.moduleReference.expression) ? II.moduleReference.expression.text : EI().i … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1472-L1579` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/375.js#L26-L31) · [Before (L1472-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/375.js#L1472-L1579)

```diff
-       const kD = (FD = HD(FD)).specular;
-       if (!kD) return Promise.resolve([]);
-       DD._lodGenerationScale = kD.lodGenerationScale;
-       const UD = [],
-         xD = oD(JD, FD);
-       UD.push(lD(DD, xD, FD.imageType));
-       const dD = FD.irradiance?.irradianceTexture;
-       if (dD) {
-         const kD = gD(JD, FD);
-         let xD = null;
-         FD.irradiance?.irradianceTexture?.dominantDirection && (xD = sD.l.FromArray(FD.irradiance.irradianceTexture.dominantDirection)), UD.push(OD(DD, kD, dD.size, FD.imageType, xD))
-       }
-       return Promise.all(UD)
-     }
-     async function PD(DD, JD, FD, kD, sD, UD, xD, dD, uD, pD, zD) {
-       return await new Promise(((jD, tD) => {
- ... (92 more removed lines; see GitHub link above)
+       if (!JI.startsWith("./") && !JI.startsWith("../")) return;
+       const rI = ((II.includes("/") ? II.slice(0, II.lastIndexOf("/") + 1) : "") + JI).split("/"),
+         mI = [];
+       for (const pI of rI)
+         if ("" !== pI && "." !== pI)
+           if (".." !== pI) mI.push(pI);
```

#### 5. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1581-L1615` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/375.js#L33-L37) · [Before (L1581-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/375.js#L1581-L1615)

```diff
-             const JD = new Image;
-             JD.src = uD, pD = new Promise(((sD, UD) => {
-               JD.onload = () => {
-                 PD(JD, zD, jD, eD, uD, kD, FD, tD, hD, yD, DD).then((() => sD())).catch((DD => {
-                   UD(DD)
-                 }))
-               }, JD.onerror = DD => {
-                 UD(DD)
-               }
-             }))
-           }
-           LD.push(pD)
-         }
-       if (await Promise.all(LD), JD.length < pD) {
-         let FD;
-         const kD = Math.pow(2, pD - 1 - JD.length),
- ... (19 more removed lines; see GitHub link above)
+             if (0 === mI.length) return;
+             mI.pop()
+           } const EI = mI.join("/");
+       for (const gI of [EI, `${EI}.ts`, `${EI}.js`])
+         if (gI in iI && !(0, pI.p)(gI)) return gI
```

#### 6. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1618-L1989` → after: `L40-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L40-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/375.js#L40-L57) · [Before (L1618-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/375.js#L1618-L1989)

```diff
-     function XD(DD, JD) {
-       const FD = (JD = HD(JD)).irradiance;
-       if (!FD) return;
-       const kD = new xD.c;
-       sD.l.FromArrayToRef(FD.x, 0, kD.x), sD.l.FromArrayToRef(FD.y, 0, kD.y), sD.l.FromArrayToRef(FD.z, 0, kD.z), sD.l.FromArrayToRef(FD.xx, 0, kD.xx), sD.l.FromArrayToRef(FD.yy, 0, kD.yy), sD.l.FromArrayToRef(FD.zz, 0, kD.zz), sD.l.FromArrayToRef(FD.yz, 0, kD.yz), sD.l.FromArray … [truncated]
-     }
-     var wD = FD(56019);
-     let WD = !1;
-     class AD {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(DD, JD, FD, kD, sD) {
-         if (Array.isArray(DD)) return;
-         const UD = RD(DD);
-         if (UD) {
- ... (356 more removed lines; see GitHub link above)
+     function MI(II) {
+       const JI = new Set,
+         iI = (0, rI.e)(II);
+       if (!iI) return [];
+       const pI = [iI],
+         mI = new Set;
+       for (; pI.length > 0;) {
+         const iI = pI.pop();
+         if (!iI || mI.has(iI)) continue;
+         mI.add(iI);
+         const MI = EI().createSourceFile(iI, II[iI], EI().ScriptTarget.Latest, !1),
+           uI = MI => {
+             const xI = gI(MI),
+               kI = xI ? (0, rI.q)(xI) : null;
+             if (kI) JI.add(kI);
+             else if (xI) {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1991-L1995` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/375.js#L59-L61) · [Before (L1991-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/375.js#L1991-L1995)

```diff
-             eD += zD
-           }
-         }
-         const eD = 6 * (4 * Math.PI) / 6 / uD;
-         return kD.scaleInPlace(eD), kD.convertIncidentRadianceToIrradiance(), kD.convertIrradianceToLambertianRadiance(), UD.c.FromHarmonics(kD)
+             EI().forEachChild(MI, uI)
+           };
+         uI(MI)
```

#### 8. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L2000-L2146` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/375.js#L66-L69) · [Before (L2000-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/375.js#L2000-L2146)

```diff
-   56054: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       Dispose: () => BD,
-       DumpData: () => GD,
-       DumpDataAsync: () => rD,
-       DumpFramebuffer: () => hD,
-       DumpTools: () => LD,
-       EncodeImageAsync: () => yD,
-       RegisterDumpTools: () => fD
-     });
-     var kD = FD(43307),
-       sD = FD(56049),
-       UD = FD(43397),
-       xD = FD(43292),
-       dD = FD(43115),
-       uD = FD(43127),
- ... (131 more removed lines; see GitHub link above)
+   56284: II => {
+     function JI(II) {
+       var JI = new Error("Cannot find module '" + II + "'");
+       throw JI.code = "MODULE_NOT_FOUND", JI
```

#### 9. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L2148` → after: `L71-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/375.js#L71-L79) · [Before (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/375.js#L2148)

```diff
-   }
+     JI.keys = () => [], JI.resolve = JI, JI.id = 56284, II.exports = JI
+   },
+   56271: () => {},
+   56249: () => {},
+   56289: () => {},
+   56263: () => {},
+   56256: () => {},
+   56247: () => {},
+   56279: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/376.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/376.js#L4)

```diff
-   56022: (DD, JD, FD) => {
+   56309: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/376.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/376.js#L6)

```diff
-       _IESTextureLoader: () => dD
+       default: () => KI
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L8` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/376.js#L8-L18) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/376.js#L8)

```diff
-     var kD = FD(43292);
+     var pI = iI(66),
+       rI = iI(7788),
+       mI = iI(2346),
+       EI = iI(1427),
+       gI = iI.n(EI),
+       wI = iI(2008),
+       MI = iI(1566),
+       uI = iI(7764),
+       xI = iI(7774),
+       kI = iI(7783),
+       eI = iI(1453);
```

#### 4. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L11` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/376.js#L21-L27) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/376.js#L11)

```diff
-       return DD.split(" ").filter((DD => "" !== DD)).map((DD => parseFloat(DD)))
+       return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+     uI.d.registerLanguage("javascript", xI.d), uI.d.registerLanguage("typescript", kI.e);
+ 
+     function DI(II, JI) {
+       const iI = PI(II).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${JI}" title="${iI}" aria-label="${iI}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L14-L17` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/376.js#L30-L44) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/376.js#L14-L17)

```diff
-     function UD(DD, JD, FD) {
-       for (; FD.length !== JD;) {
-         const JD = sD(DD.lines[DD.index++]);
-         FD.push(...JD)
+     function LI(II, JI) {
+       const iI = [],
+         pI = II.toLowerCase(),
+         rI = JI.toLowerCase();
+       let mI = 0;
+       for (; mI < II.length;) {
+         const EI = pI.indexOf(rI, mI);
+         if (-1 === EI) {
+           iI.push(II.slice(mI));
+           break
+         }
+         EI > mI && iI.push(II.slice(mI, EI)), iI.push((0, eI.jsx)("mark", {
+           className: "DocsHighlight",
+           children: II.slice(EI, EI + JI.length)
+         }, EI)), mI = EI + JI.length
```

#### 6. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L20-L65` → after: `L48-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L48-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/376.js#L48-L252) · [Before (L20-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/376.js#L20-L65)

```diff
- 
-     function xD(DD, JD, FD) {
-       let sD = 0,
-         UD = 0,
-         xD = 0,
-         dD = 0,
-         uD = 0,
-         pD = 0;
-       for (let kD = 0; kD < DD.numberOfHorizontalAngles - 1; kD++)
-         if (FD < DD.horizontalAngles[kD + 1] || kD === DD.numberOfHorizontalAngles - 2) {
-           UD = kD, xD = DD.horizontalAngles[kD], dD = DD.horizontalAngles[kD + 1];
-           break
-         } for (let kD = 0; kD < DD.numberOfVerticalAngles - 1; kD++)
-         if (JD < DD.verticalAngles[kD + 1] || kD === DD.numberOfVerticalAngles - 2) {
-           sD = kD, uD = DD.verticalAngles[kD], pD = DD.verticalAngles[kD + 1];
-           break
- ... (30 more removed lines; see GitHub link above)
+     var XI = iI(1908),
+       HI = iI(1868),
+       qI = iI(38574),
+       hI = iI(38581);
+     const ZI = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+ ... (189 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L67-L88` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/376.js#L254-L255) · [Before (L67-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/376.js#L67-L88)

```diff
-           for (JD.index = 1; JD.lines.length > 0 && !JD.lines[JD.index].includes("TILT=");) JD.index++;
-           JD.lines[JD.index].includes("INCLUDE"), JD.index++;
-           const kD = sD(JD.lines[JD.index++]);
-           FD.numberOfLights = kD[0], FD.lumensPerLamp = kD[1], FD.numberOfVerticalAngles = kD[3], FD.numberOfHorizontalAngles = kD[4], FD.photometricType = kD[5], FD.unitsType = kD[6], FD.width = kD[7], FD.length = kD[8], FD.height = kD[9], JD.index++;
-           for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++) FD.candelaValues[sD] = [];
-           UD(JD, FD.numberOfVerticalAngles, FD.verticalAngles), UD(JD, FD.numberOfHorizontalAngles, FD.horizontalAngles);
-           for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++) UD(JD, FD.numberOfVerticalAngles, FD.candelaValues[sD]);
-           let dD = -1;
-           for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++)
-             for (let DD = 0; DD < FD.numberOfVerticalAngles; DD++) dD = Math.max(dD, FD.candelaValues[sD][DD]);
-           if (dD > 0)
-             for (let sD = 0; sD < FD.numberOfHorizontalAngles; sD++)
-               for (let DD = 0; DD < FD.numberOfVerticalAngles; DD++) FD.candelaValues[sD][DD] /= dD;
-           const uD = 180,
-             pD = 360,
-             zD = new Float32Array(64800),
- ... (6 more removed lines; see GitHub link above)
+           return window.addEventListener("mousemove", JI), window.addEventListener("mouseup", gJ), () => {
+             window.removeEventListener("mousemove", JI), window.removeEventListener("mouseup", gJ), null === II || void 0 === II || II.classList.remove("DocsSidebarResizing")
```

#### 8. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L90-L93` → after: `L257-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/376.js#L257-L264) · [Before (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/376.js#L90-L93)

```diff
-           return {
-             width: 180,
-             height: 1,
-             data: zD
+         }), [EJ, gJ]);
+         const MJ = (0, pI.useCallback)((II => {
+           if (II) {
+             const [JI, iI] = II.slice(1).split("-");
+             iI && (aI.current = {
+               docId: JI,
+               subsection: iI
+             }), JI && rJ(JI)
```

#### 9. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L95-L101` → after: `L266-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L266-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/376.js#L266-L423) · [Before (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/376.js#L95-L101)

```diff
-         }(new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength));
-         FD(kD.width, kD.height, !!JD.useMipMaps, !1, (() => {
-           const DD = JD.vG();
-           JD.type = 1, JD.format = 6, JD._gammaSpace = !1, DD._uploadDataToTextureDirectly(JD, kD.data)
-         }))
-       }
-     }
+         }), [rJ]);
+         (0, pI.useEffect)((() => {
+           const II = aI.current;
+           II && FI === II.docId && (setTimeout((() => {
+             mJ(II.subsection)
+           }), 0), aI.current = null)
+         })), (0, pI.useEffect)((() => {
+           if (!VI.current) return;
+           VI.current.querySelectorAll("a.DocsAnchor").forEach((II => {
+             II.addEventListener("click", (JI => {
+               JI.preventDefault(), MJ(II.dataset.id)
+             }))
+           }))
+         }), [FI, MJ]);
+         const uJ = Object.values(ZI).find((II => (null === II || void 0 === II ? void 0 : II.pageStep) === OI));
+         return (0, eI.jsx)(qI.l, {
+ ... (142 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/377.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/377.js#L4)

```diff
-   56036: (DD, JD, FD) => {
+   56497: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/377.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/377.js#L6)

```diff
-       _BasisTextureLoader: () => BD
+       openSeasonPassRewardsCreditedPopup: () => EI
```

#### 3. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L11` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/377.js#L8-L10) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/377.js#L8-L11)

```diff
-     var kD, sD = FD(43397),
-       UD = FD(43127),
-       xD = FD(45703),
-       dD = FD(43105);
+     var pI = iI(1857),
+       rI = iI(1866),
+       mI = iI(1453);
```

#### 4. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L13-L129` → after: `L12-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L12-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/377.js#L12-L32) · [Before (L13-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/377.js#L13-L129)

```diff
-     function uD() {
-       const DD = 0,
-         JD = 1,
-         FD = 2,
-         kD = 3,
-         sD = 6,
-         UD = 8,
-         xD = 9,
-         dD = 10,
-         uD = 14;
-       let pD = null;
- 
-       function zD(DD, JD, FD, kD, sD) {
-         const UD = DD.getImageTranscodedSizeInBytes(JD, FD, kD);
-         let xD = new Uint8Array(UD);
-         if (!DD.transcodeImage(xD, JD, FD, kD, 1, 0)) return null;
- ... (101 more removed lines; see GitHub link above)
+     function EI(II) {
+       pI.NotificationProvider.showCustomPopup({
+         body: JI => (0, mI.jsx)(rI.f, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: JI
+           },
+           children: (0, mI.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: II.map((II => {
+               let {
+                 name: JI,
+                 amount: iI
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L131-L284` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/377.js#L34-L36) · [Before (L131-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/377.js#L131-L284)

```diff
-         }
-       }
-     }! function(DD) {
-       DD[DD.cTFETC1 = 0] = "cTFETC1", DD[DD.cTFETC2 = 1] = "cTFETC2", DD[DD.cTFBC1 = 2] = "cTFBC1", DD[DD.cTFBC3 = 3] = "cTFBC3", DD[DD.cTFBC4 = 4] = "cTFBC4", DD[DD.cTFBC5 = 5] = "cTFBC5", DD[DD.cTFBC7 = 6] = "cTFBC7", DD[DD.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", DD[DD.cTFPVR … [truncated]
-     }(kD || (kD = {}));
-     const pD = {
-       JSModuleURL: `${sD.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${sD.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let zD = null,
-       jD = null,
-       tD = 0;
-     const eD = async () => (zD || (zD = new Promise(((DD, JD) => {
-       jD ? DD(jD) : sD.g.LoadFileAsync(sD.g.GetBabylonScriptURL(pD.WasmModuleURL)).then((FD => {
-         if ("function" !== typeof URL) return JD("Basis transcoder requires an environment with a URL constructor");
-         const kD = URL.createObjectURL(new Blob([`(${uD})()`], {
- ... (138 more removed lines; see GitHub link above)
+         }),
+         unlockPointerKey: "seasonPassRewardsCredited"
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/378.js#L4-L6)

```diff
-   56056: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       _HDRTextureLoader: () => zD
+   56515: (II, JI, iI) => {
+     iI.d(JI, {
+       ensureLocalBloxdTypes: () => XI
```

#### 2. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L29` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/378.js#L8-L42) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/378.js#L8-L29)

```diff
-     var kD = FD(43276);
-     class sD {
-       static ConvertPanoramaToCubemap(DD, JD, FD, kD) {
-         let sD, UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           xD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!DD) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (DD.length != JD * FD * 3) {
-           if (DD.length != JD * FD * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           sD = 4
-         } else sD = 3;
-         return {
-           front: this.CreateCubemapTexture(kD, this.FACE_FRONT, DD, JD, FD, UD, xD, sD),
-           back: this.CreateCubemapTexture(kD, this.FACE_BACK, DD, JD, FD, UD, xD, sD),
-           left: this.CreateCubemapTexture(kD, this.FACE_LEFT, DD, JD, FD, UD, xD, sD),
-           right: this.CreateCubemapTexture(kD, this.FACE_RIGHT, DD, JD, FD, UD, xD, sD),
-           up: this.CreateCubemapTexture(kD, this.FACE_UP, DD, JD, FD, UD, xD, sD),
- ... (6 more removed lines; see GitHub link above)
+     var pI = iI(7820),
+       rI = iI(56218),
+       mI = iI(56212),
+       EI = iI(42622),
+       gI = iI(42630),
+       wI = iI(42644);
+     const MI = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function uI(II) {
+       return II.replace(/^\//, "")
+     }
+ 
+     function xI(II) {
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L31-L54` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/378.js#L44-L59) · [Before (L31-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/378.js#L31-L54)

```diff
-       static CreateCubemapTexture(DD, JD, FD, kD, sD, UD, xD, dD) {
-         const uD = new ArrayBuffer(DD * DD * 4 * 3),
-           pD = new Float32Array(uD),
-           zD = UD ? Math.max(1, Math.round(kD / 4 / DD)) : 1,
-           jD = 1 / zD,
-           tD = jD * jD,
-           eD = JD[1].subtract(JD[0]).scale(jD / DD),
-           yD = JD[3].subtract(JD[2]).scale(jD / DD),
-           hD = 1 / DD;
-         let rD = 0;
-         for (let GD = 0; GD < DD; GD++)
-           for (let UD = 0; UD < zD; UD++) {
-             let UD = JD[0],
-               uD = JD[2];
-             for (let JD = 0; JD < DD; JD++)
-               for (let jD = 0; jD < zD; jD++) {
- ... (8 more removed lines; see GitHub link above)
+       return iI
+     }
+     async function DI(II, JI, iI) {
+       const pI = xI(JI),
+         rI = await (0, wI.j)(II, pI);
+       if (!rI) return;
+       const mI = new Set([kI(JI), "package.json"]);
+       if (iI)
+         for (const wI of Object.keys(JI.files)) mI.add(wI);
+       const EI = await PI(rI),
+         gI = new Set;
+       for (const xI of EI) {
+         if (mI.has(xI)) continue;
+         await (0, wI.B)(II, `${pI}/${xI}`);
+         const JI = xI.split("/");
+         for (let II = 1; II < JI.length; II++) gI.add(JI.slice(0, II).join("/"))
```

#### 4. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L56-L73` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/378.js#L61-L66) · [Before (L56-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/378.js#L56-L73)

```diff
-       static CalcProjectionSpherical(DD, JD, FD, kD, sD, UD) {
-         let xD = Math.atan2(DD.z, DD.x);
-         const dD = Math.acos(DD.y);
-         for (; xD < -Math.PI;) xD += 2 * Math.PI;
-         for (; xD > Math.PI;) xD -= 2 * Math.PI;
-         let uD = xD / Math.PI;
-         const pD = dD / Math.PI;
-         uD = .5 * uD + .5;
-         let zD = Math.round(uD * FD);
-         zD < 0 ? zD = 0 : zD >= FD && (zD = FD - 1);
-         let jD = Math.round(pD * kD);
-         jD < 0 ? jD = 0 : jD >= kD && (jD = kD - 1);
-         const tD = UD ? kD - jD - 1 : jD;
-         return {
-           r: JD[tD * FD * sD + zD * sD + 0],
-           g: JD[tD * FD * sD + zD * sD + 1],
- ... (2 more removed lines; see GitHub link above)
+       const MI = [...gI].sort(((II, JI) => JI.split("/").length - II.split("/").length));
+       for (const xI of MI) try {
+         await (0, wI.B)(II, `${pI}/${xI}`)
+       } catch (uI) {
+         if (uI instanceof DOMException && "InvalidModificationError" === uI.name) continue;
+         throw uI
```

#### 5. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L77-L80` → after: `L70-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L70-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/378.js#L70-L94) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/378.js#L77-L80)

```diff
-     function UD(DD, JD, FD, kD, sD, UD) {
-       sD > 0 ? (sD = function(DD, JD) {
-         return JD > 1023 ? DD * Math.pow(2, 1023) * Math.pow(2, JD - 1023) : JD < -1074 ? DD * Math.pow(2, -1074) * Math.pow(2, JD + 1074) : DD * Math.pow(2, JD)
-       }(1, sD - 136), DD[UD + 0] = JD * sD, DD[UD + 1] = FD * sD, DD[UD + 2] = kD * sD) : (DD[UD + 0] = 0, DD[UD + 1] = 0, DD[UD + 2] = 0)
+     function LI(II) {
+       const JI = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const pI of Object.values(EI.i)) JI[pI.specifier] = [`.${pI.typesVfsPath}`];
+       const iI = [];
+       for (const pI of II)
+         for (const II of Object.keys(pI.files)) iI.push(uI((0, gI.u)(pI.name, II)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L82-L171` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/378.js#L96-L107) · [Before (L82-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/378.js#L82-L171)

```diff
- 
-     function xD(DD, JD) {
-       let FD, kD = "";
-       for (let sD = JD; sD < DD.length - JD && (FD = String.fromCharCode(DD[sD]), "\n" != FD); sD++) kD += FD;
-       return kD
-     }
- 
-     function dD(DD) {
-       let JD = xD(DD, 0);
-       if ("#" != JD[0] || "?" != JD[1]) throw "Bad HDR Format.";
-       let FD = !1,
-         kD = !1,
-         sD = 0;
-       do {
-         sD += JD.length + 1, JD = xD(DD, sD), "FORMAT=32-bit_rle_rgbe" == JD ? kD = !0 : 0 == JD.length && (FD = !0)
-       } while (!FD);
- ... (74 more removed lines; see GitHub link above)
+     async function XI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const iI = new Set(JI.map((II => II.name))),
+         kI = Object.values(EI.i).flatMap((JI => {
+           const pI = uI(JI.typesVfsPath),
+             rI = `${xI(JI)}/package.json`;
+           return [...iI.has(JI.name) ? Object.entries(JI.files).map((iI => {
+             let [pI, rI] = iI;
+             return (0, wI.J)(II, uI((0, gI.u)(JI.name, pI)), rI)
+           })) : [], (0, wI.J)(II, pI, JI.types), (0, wI.J)(II, rI, eI(JI))]
+         }));
+       await Promise.all([(0, wI.J)(II, "node_modules/@bloxd/index.d.ts", pI.default), (0, wI.J)(II, "node_modules/@bloxd/globals.d.ts", mI.c), (0, wI.J)(II, "node_modules/@bloxd/lib.d.ts", rI.b), (0, wI.J)(II, "node_modules/@bloxd/package.json", MI), (0, wI.J)(II, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/379.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/379.js#L4-L6)

```diff
-   56058: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       _KTXTextureLoader: () => hD
+   56709: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => MI
```

#### 2. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/379.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/379.js#L8)

```diff
-     var kD = FD(43127);
+     var pI = iI(43596),
+       rI = iI(43620),
+       mI = iI(43587),
+       EI = iI(43605),
+       gI = iI(43672);
```

#### 3. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L10-L46` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/379.js#L14-L15) · [Before (L10-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/379.js#L10-L46)

```diff
-       constructor(DD, JD) {
-         if (this.data = DD, this.isInvalid = !1, !sD.IsValid(DD)) return this.isInvalid = !0, void kD.b.Error("texture missing KTX identifier");
-         const FD = Uint32Array.BYTES_PER_ELEMENT,
-           UD = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * FD),
-           xD = 67305985 === UD.getUint32(0, !0);
-         return this.glType = UD.getUint32(1 * FD, xD), this.glTypeSize = UD.getUint32(2 * FD, xD), this.glFormat = UD.getUint32(3 * FD, xD), this.glInternalFormat = UD.getUint32(4 * FD, xD), this.glBaseInternalFormat = UD.getUint32(5 * FD, xD), this.pixelWidth = UD.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(DD, JD) {
-         switch (this.loadType) {
-           case sD.COMPRESSED_2D:
-             this._upload2DCompressedLevels(DD, JD);
-           case sD.TEX_2D:
-           case sD.COMPRESSED_3D:
-           case sD.TEX_3D:
-         }
-       }
- ... (21 more removed lines; see GitHub link above)
+       constructor(II, JI, iI, pI) {
+         this.name = II, this.worldAxisForNormal = JI, this.worldAxisForFileX = iI, this.worldAxisForFileY = pI
```

#### 4. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L51-L75` → after: `L19-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L19-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/379.js#L19-L59) · [Before (L51-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/379.js#L51-L75)

```diff
-       constructor(DD) {
-         this._pendingActions = new Array, this._workerInfos = DD.map((DD => ({
-           workerPromise: Promise.resolve(DD),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const DD of this._workerInfos) DD.workerPromise.then((DD => {
-           DD.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(DD) {
-         this._executeOnIdleWorker(DD) || this._pendingActions.push(DD)
-       }
-       _executeOnIdleWorker(DD) {
- ... (9 more removed lines; see GitHub link above)
+       static _NearestPow2Floor(II) {
+         return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(II) {
+         if (!II.isCube) return null;
+         II.k_()?.DH().flushFramebuffer();
+         const JI = II.getSize().width,
+           iI = II._sphericalPolynomialTargetSize,
+           pI = iI > 0 ? this._NearestPow2Floor(iI) : 0,
+           rI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
+           mI = pI > 0 && pI < JI && rI,
+           EI = mI ? Math.max(0, Math.round(Math.log2(JI / pI))) : 0,
+           gI = mI ? Math.max(1, Math.floor(JI / Math.pow(2, EI))) : JI,
+           wI = II.readPixels(0, EI, void 0, !1),
+           MI = II.readPixels(1, EI, void 0, !1);
+         let uI, xI;
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L80-L116` → after: `L145-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L145-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/379.js#L145-L156) · [Before (L80-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/379.js#L80-L116)

```diff
-     class xD extends UD {
-       constructor(DD, JD) {
-         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xD.DefaultOptions;
-         super([]), this._maxWorkers = DD, this._createWorkerAsync = JD, this._options = FD
-       }
-       push(DD) {
-         if (!this._executeOnIdleWorker(DD))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const JD = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(JD), this._execute(JD, DD)
-           } else this._pendingActions.push(DD)
-       }
-       _execute(DD, JD) {
- ... (21 more removed lines; see GitHub link above)
+     MI._FileFaces = [new wI("right", new pI.v(1, 0, 0), new pI.v(0, 0, -1), new pI.v(0, -1, 0)), new wI("left", new pI.v(-1, 0, 0), new pI.v(0, 0, 1), new pI.v(0, -1, 0)), new wI("up", new pI.v(0, 1, 0), new pI.v(1, 0, 0), new pI.v(0, 0, 1)), new wI("down", new pI.v(0, -1, 0), ne … [truncated]
+   },
+   56704: (II, JI, iI) => {
+     iI.d(JI, {
+       DDSTools: () => PI
+     });
+     var pI = iI(43620),
+       rI = iI(43461),
+       mI = iI(56709),
+       EI = iI(43710);
+     const gI = 131072,
+       wI = 131072;
```

#### 6. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L119-L164` → after: `L159-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/379.js#L159-L164) · [Before (L119-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/379.js#L119-L164)

```diff
-       let JD;
-       "undefined" === typeof DD && "undefined" !== typeof KTX2DECODER && (DD = KTX2DECODER), onmessage = FD => {
-         if (FD.data) switch (FD.data.action) {
-           case "init": {
-             const kD = FD.data.urls;
-             kD && (kD.jsDecoderModule && "undefined" === typeof DD && (importScripts(kD.jsDecoderModule), DD = KTX2DECODER), jD(kD)), FD.data.wasmBinaries && jD(void 0, {
-               ...FD.data.wasmBinaries,
-               jsDecoderModule: DD
-             }), JD = new DD.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             DD.KTX2Decoder.DefaultDecoderOptions = FD.data.options;
-             break;
- ... (30 more removed lines; see GitHub link above)
+       return II.charCodeAt(0) + (II.charCodeAt(1) << 8) + (II.charCodeAt(2) << 16) + (II.charCodeAt(3) << 24)
+     }
+     const uI = MI("DXT1"),
+       xI = MI("DXT3"),
+       kI = MI("DXT5"),
+       eI = MI("DX10");
```

#### 7. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L166-L284` → after: `L166-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L166-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/379.js#L166-L357) · [Before (L166-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/379.js#L166-L284)

```diff
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(DD) {
-         if (eD._WorkerPoolPromise || eD._DecoderModulePromise) return;
-         const JD = {
-           wasmBaseUrl: zD.g.ScriptBaseUrl,
-           jsDecoderModule: zD.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
-           wasmUASTCToASTC: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
-           wasmUASTCToBC7: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
-           wasmUASTCToRGBA_UNORM: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
-           wasmUASTCToRGBA_SRGB: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
-           wasmUASTCToR8_UNORM: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
-           wasmUASTCToRG8_UNORM: zD.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
-           jsMSCTranscoder: zD.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
-           wasmMSCTranscoder: zD.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
- ... (103 more removed lines; see GitHub link above)
+       static GetDDSInfo(II) {
+         const JI = new Int32Array(II.buffer, II.byteOffset, 31),
+           iI = new Int32Array(II.buffer, II.byteOffset, 35);
+         let pI = 1;
+         JI[2] & gI && (pI = Math.max(1, JI[7]));
+         const rI = JI[21],
+           mI = rI === eI ? iI[32] : 0;
+         let EI = 0;
+         switch (rI) {
+           case 113:
+             EI = 2;
+             break;
+           case 116:
+             EI = 1;
+             break;
+           case eI:
+ ... (176 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L286-L301` → after: `L359-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L359-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/379.js#L359-L426) · [Before (L286-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/379.js#L286-L301)

```diff
-             JD.format = DD.transcodedFormat, kD = !1
-         }
-         if (JD._gammaSpace = DD.isInGammaSpace, JD.generateMipMaps = DD.mipmaps.length > 1, JD.width = DD.mipmaps[0].width, JD.height = DD.mipmaps[0].height, DD.errors) throw new Error("KTX2 container - could not transcode the data. " + DD.errors);
-         for (let sD = 0; sD < DD.mipmaps.length; ++sD) {
-           const FD = DD.mipmaps[sD];
-           if (!FD || !FD.data) throw new Error("KTX2 container - could not transcode one of the image");
-           kD ? (JD.width = FD.width, JD.height = FD.height, this._engine._uploadDataToTextureDirectly(JD, FD.data, 0, sD, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(JD, DD.transcodedFormat, FD.width, FD.height, FD.data, 0, sD)
-         }
-         JD._extension = ".ktx2", JD.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(DD) {
-         if (DD.byteLength >= 12) {
-           const JD = new Uint8Array(DD.buffer, DD.byteOffset, 12);
-           if (171 === JD[0] && 75 === JD[1] && 84 === JD[2] && 88 === JD[3] && 32 === JD[4] && 50 === JD[5] && 48 === JD[6] && 187 === JD[7] && 13 === JD[8] && 10 === JD[9] && 26 === JD[10] && 10 === JD[11]) return !0
-         }
-         return !1
+             return void rI.e.Error(["Unsupported FourCC code:", (WI = hI, String.fromCharCode(255 & WI, WI >> 8 & 255, WI >> 16 & 255, WI >> 24 & 255))])
+         }
+         var WI;
+         const GI = PI._ExtractLongWordOrder(qI[23]),
+           jI = PI._ExtractLongWordOrder(qI[24]),
+           oI = PI._ExtractLongWordOrder(qI[25]),
+           fI = PI._ExtractLongWordOrder(qI[26]);
+         bI && (NI = II._getRGBABufferInternalSizedFormat(pI.textureType)), nI = 1, qI[2] & gI && !1 !== EI && (nI = Math.max(1, qI[7]));
+         const sI = DI || 0,
+           tI = II.getCaps();
+         for (let rI = sI; rI < wI; rI++) {
+           for (ZI = qI[4], KI = qI[3], CI = 0; CI < nI; ++CI) {
+             if (-1 === MI || MI === CI) {
+               const mI = -1 === MI ? CI : 0;
+               if (!pI.isCompressed && pI.isFourCC) {
+                 JI.format = 5, FI = ZI * KI * 4;
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L304-L452` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/379.js#L429) · [Before (L304-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/379.js#L304-L452)

```diff
- 
-     function yD(DD) {
-       switch (DD) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
- ... (133 more removed lines; see GitHub link above)
+     PI.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/380.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/380.js#L2)

```diff
- export const ids = [380];
+ export const ids = [379, 380];
```

#### 2. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/380.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/380.js#L4)

```diff
-   56065: (DD, JD, FD) => {
+   56725: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/380.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/380.js#L6)

```diff
-       _TGATextureLoader: () => dD
+       _DDSTextureLoader: () => mI
```

#### 4. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/380.js#L8-L195) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/380.js#L8)

```diff
-     var kD = FD(43127);
+     var pI = iI(43587),
+       rI = iI(56704);
+     class mI {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(II, JI, iI, mI) {
+         const EI = JI.DH();
+         let gI, wI = !1,
+           MI = 1e3;
+         if (Array.isArray(II))
+           for (let pI = 0; pI < II.length; pI++) {
+             const iI = II[pI];
+             gI = rI.DDSTools.GetDDSInfo(iI), JI.width = gI.width, JI.height = gI.height, wI = (gI.isRGB || gI.isLuminance || gI.mipmapCount > 1) && JI.generateMipMaps, EI._unpackFlipY(gI.isCompressed), rI.DDSTools.UploadDDSLevels(EI, JI, iI, gI, wI, 6, -1, pI), gI.isFourCC || 1 ! … [truncated]
+           } else {
+             const mI = II;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L11-L24` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/380.js#L198) · [Before (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/380.js#L11-L24)

```diff
-       let JD = 0;
-       return {
-         id_length: DD[JD++],
-         colormap_type: DD[JD++],
-         image_type: DD[JD++],
-         colormap_index: DD[JD++] | DD[JD++] << 8,
-         colormap_length: DD[JD++] | DD[JD++] << 8,
-         colormap_size: DD[JD++],
-         origin: [DD[JD++] | DD[JD++] << 8, DD[JD++] | DD[JD++] << 8],
-         width: DD[JD++] | DD[JD++] << 8,
-         height: DD[JD++] | DD[JD++] << 8,
-         pixel_size: DD[JD++],
-         flags: DD[17]
-       }
+       return II.charCodeAt(0) + (II.charCodeAt(1) << 8) + (II.charCodeAt(2) << 16) + (II.charCodeAt(3) << 24)
```

#### 6. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L26-L85` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/380.js#L200-L466) · [Before (L26-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/380.js#L26-L85)

```diff
- 
-     function UD(DD, JD) {
-       if (JD.length < 19) return void kD.b.Error("Unable to load TGA file - Not enough data to contain header");
-       let FD = 18;
-       const UD = sD(JD);
-       if (UD.id_length + FD > JD.length) return void kD.b.Error("Unable to load TGA file - Not enough data");
-       FD += UD.id_length;
-       let dD, uD = !1,
-         pD = !1,
-         zD = !1;
-       switch (UD.image_type) {
-         case 9:
-           uD = !0;
-         case 1:
-           pD = !0;
-           break;
- ... (44 more removed lines; see GitHub link above)
+     const uI = MI("DXT1"),
+       xI = MI("DXT3"),
+       kI = MI("DXT5"),
+       eI = MI("DX10");
+     class PI {
+       static GetDDSInfo(II) {
+         const JI = new Int32Array(II.buffer, II.byteOffset, 31),
+           iI = new Int32Array(II.buffer, II.byteOffset, 35);
+         let pI = 1;
+         JI[2] & gI && (pI = Math.max(1, JI[7]));
+         const rI = JI[21],
+           mI = rI === eI ? iI[32] : 0;
+         let EI = 0;
+         switch (rI) {
+           case 113:
+             EI = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L87-L172` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/380.js#L468) · [Before (L87-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/380.js#L87-L172)

```diff
-     const xD = {
-       GetTGAHeader: sD,
-       UploadContent: UD,
-       _getImageData8bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-         const pD = FD,
-           zD = JD,
-           jD = DD.width,
-           tD = DD.height;
-         let eD, yD, hD, rD = 0;
-         const GD = new Uint8Array(jD * tD * 4);
-         for (hD = kD; hD !== UD; hD += sD)
-           for (yD = xD; yD !== uD; yD += dD, rD++) eD = pD[rD], GD[4 * (yD + jD * hD) + 3] = 255, GD[4 * (yD + jD * hD) + 2] = zD[3 * eD + 0], GD[4 * (yD + jD * hD) + 1] = zD[3 * eD + 1], GD[4 * (yD + jD * hD) + 0] = zD[3 * eD + 2];
-         return GD
-       },
-       _getImageData16bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-         const pD = FD,
- ... (70 more removed lines; see GitHub link above)
+     PI.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L4)

```diff
-   56067: (DD, JD, FD) => {
+   56732: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L6-L7)

```diff
-       ReadExrDataAsync: () => jJ,
-       _ExrTextureLoader: () => zJ
+       _ENVTextureLoader: () => BI
```

#### 3. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L9-L99` → after: `L8-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L8-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L8-L142) · [Before (L9-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L9-L99)

```diff
-     var kD = FD(43127),
-       sD = FD(43292),
-       UD = FD(43370);
-     const xD = 4,
-       dD = 4,
-       uD = 1,
-       pD = 2,
-       zD = 8,
-       jD = 65536,
-       tD = jD >> 3,
-       eD = 14,
-       yD = 65537,
-       hD = 1 << eD,
-       rD = hD - 1,
-       GD = 59,
-       BD = 63,
- ... (75 more removed lines; see GitHub link above)
+     var pI = iI(43554),
+       rI = iI(43596),
+       mI = iI(43620),
+       EI = iI(43587),
+       gI = iI(43435),
+       wI = iI(43635),
+       MI = (iI(43732), iI(43640)),
+       uI = iI(43747),
+       xI = iI(43440),
+       kI = iI(43454),
+       eI = iI(43642),
+       PI = iI(43662),
+       DI = iI(43627),
+       LI = iI(43520),
+       XI = iI(56740);
+     let HI = (() => {
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L101-L105` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L144-L160) · [Before (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L101-L105)

```diff
-                 pixelType: kD,
-                 pLinear: UD,
-                 xSampling: xD,
-                 ySampling: dD
-               })
+                 useShaderStore: !0,
+                 useAsPostProcess: !0,
+                 fragmentShader: iI,
+                 engine: kI || gI?.k_().DH(),
+                 uniforms: pI,
+                 samplers: mI,
+                 uniformBuffers: CI,
+                 defines: PI,
+                 vertexUrl: LI,
+                 indexParameters: HI,
+                 blockCompilation: !0,
+                 shaderLanguage: KI,
+                 extraInitializations: void 0
+               }), this.name = JI, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != gI ? (this.biI = gI, this._scene = gI.k_(), gI.attachPostProcess(this), this._engine = this._scene.DH(), this._scene.addPostProcess(this), this.uniqueId = thi … [truncated]
+               this._webGPUReady = 1 === this._shaderLanguage;
+               const JI = [];
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L107-L119` → after: `L162-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L162-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L162-L260) · [Before (L107-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L107-L119)

```diff
-             return JD.value += 1, sD
-           }(DD, JD, kD);
-         case "chromaticities":
-           return function(DD, JD) {
-             return {
-               redX: bD(DD, JD),
-               redY: bD(DD, JD),
-               greenX: bD(DD, JD),
-               greenY: bD(DD, JD),
-               blueX: bD(DD, JD),
-               blueY: bD(DD, JD),
-               whiteX: bD(DD, JD),
-               whiteY: bD(DD, JD)
+           }
+           _gatherImports() {
+             let II = arguments.length > 1 ? arguments[1] : void 0;
+             arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && this._webGPUReady ? II.push(Promise.all([iI.e(413).then((() => iI(67550)))])) : II.push(Promise.all([iI.e(414).then((() => iI(67553)))]))
+           }
+           getClassName() {
+             return "PostProcess"
+           }
+           DH() {
+             return this._engine
+           }
+           getEffect() {
+             return this._effectWrapper.drawWrapper.effect
+           }
+           shareOutputWith(II) {
+             return this._disposeTextures(), this._shareOutputWithPostProcess = II, this
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L121-L132` → after: `L262-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L262-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L262-L283) · [Before (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L121-L132)

```diff
-           }(DD, JD);
-         case "compression":
-           return function(DD, JD) {
-             return cD(DD, JD)
-           }(DD, JD);
-         case "box2i":
-           return function(DD, JD) {
-             return {
-               xMin: qD(DD, JD),
-               yMin: qD(DD, JD),
-               xMax: qD(DD, JD),
-               yMax: qD(DD, JD)
+             return II
+           }
+           activate(II) {
+             let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               iI = arguments.length > 2 ? arguments[2] : void 0;
+             const rI = null === II || void 0 !== II.cameraRigMode ? II || this.biI : null,
+               mI = rI?.k_() ?? II,
+               EI = mI.DH(),
+               gI = EI.getCaps().maxTextureSize,
+               wI = (JI ? JI.width : this._engine.getRenderWidth(!0)) * this._options | 0,
+               MI = (JI ? JI.height : this._engine.getRenderHeight(!0)) * this._options | 0;
+             let uI = this._options.width || wI,
+               xI = this._options.height || MI;
+             const kI = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
+             let eI = null;
+             if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L134-L165` → after: `L285-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L285-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L285-L553) · [Before (L134-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L134-L165)

```diff
-           }(DD, JD);
-         case "lineOrder":
-           return function(DD, JD) {
-             const FD = cD(DD, JD);
-             return fD[FD]
-           }(DD, JD);
-         case "float":
-           return bD(DD, JD);
-         case "v2f":
-           return function(DD, JD) {
-             return [bD(DD, JD), bD(DD, JD)]
-           }(DD, JD);
-         case "v3f":
-           return function(DD, JD) {
-             return [bD(DD, JD), bD(DD, JD), bD(DD, JD)]
-           }(DD, JD);
- ... (16 more removed lines; see GitHub link above)
+             return eI || (eI = this._getTarget()), this.enablePixelPerfectMode ? (this._scaleRatio.WiI(wI / uI, MI / xI), this._engine.bindFramebuffer(eI, 0, wI, MI, this.forceFullscreenViewport)) : (this._scaleRatio.WiI(1, 1), this._engine.bindFramebuffer(eI, 0, void 0, void 0,  … [truncated]
+           }
+           get isSupported() {
+             return this._effectWrapper.drawWrapper.effect.isSupported
+           }
+           get aspectRatio() {
+             return this._shareOutputWithPostProcess ? this._shareOutputWithPostProcess.aspectRatio : this._forcedOutputTexture ? this._forcedOutputTexture.width / this._forcedOutputTexture.height : this.width / this.height
+           }
+           isReady() {
+             return this._effectWrapper.isReady()
+           }
+           apply() {
+             if (!this._effectWrapper.isReady()) return null;
+             let II;
+             return this._engine.enableEffect(this._effectWrapper.drawWrapper), this._engine.setState(!1), this._engine.setDepthBuffer(!1), this._engine.setDepthWrite(!1), this.alphaConstants && this.DH().setAlphaConstants(this.alphaConstants.r, this.alphaConstants.g, this.alphaCo … [truncated]
+           }
+ ... (253 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L167-L171` → after: `L555-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L555-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L555-L565) · [Before (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L167-L171)

```diff
-     function KD(DD) {
-       for (let JD = 1; JD < DD.length; JD++) {
-         const FD = DD[JD - 1] + DD[JD] - 128;
-         DD[JD] = FD
-       }
+     function hI() {
+       qI || (qI = !0, LI.d.prototype.setTextureFromPostProcess = function(II, JI, iI) {
+         let pI = null;
+         JI && (JI._forcedOutputTexture ? pI = JI._forcedOutputTexture : JI._textures.data[JI._currentRenderTextureInd] && (pI = JI._textures.data[JI._currentRenderTextureInd])), this._bindTexture(II, pI?.texture ?? null, iI)
+       }, LI.d.prototype.setTextureFromPostProcessOutput = function(II, JI, iI) {
+         this._bindTexture(II, JI?._outputTexture?.texture ?? null, iI)
+       }, kI.b.prototype.setTextureFromPostProcess = function(II, JI) {
+         this._engine.setTextureFromPostProcess(this._samplers[II], JI, II)
+       }, kI.b.prototype.setTextureFromPostProcessOutput = function(II, JI) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[II], JI, II)
+       }, (0, DI.g)("BABYLON.PostProcess", HI))
```

#### 9. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L173-L207` → after: `L567-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L567-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L567-L577) · [Before (L173-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L173-L207)

```diff
- 
-     function ED(DD, JD) {
-       let FD = 0,
-         kD = Math.floor((DD.length + 1) / 2),
-         sD = 0;
-       const UD = DD.length - 1;
-       for (; !(sD > UD) && (JD[sD++] = DD[FD++], !(sD > UD));) JD[sD++] = DD[kD++]
-     }! function(DD) {
-       DD[DD.NO_COMPRESSION = 0] = "NO_COMPRESSION", DD[DD.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", DD[DD.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", DD[DD.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", DD[DD.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", DD[DD.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(SD || (SD = {})),
-     function(DD) {
-       DD[DD.INCREASING_Y = 0] = "INCREASING_Y", DD[DD.DECREASING_Y = 1] = "DECREASING_Y"
-     }(fD || (fD = {}));
-     const YD = 20000630;
- 
-     function MD(DD, JD) {
- ... (19 more removed lines; see GitHub link above)
+     var ZI = iI(43461),
+       KI = iI(46174),
+       yI = iI(43782),
+       cI = iI(43766),
+       nI = iI(43797),
+       CI = iI(43613),
+       FI = iI(43515),
+       NI = iI(43854);
+     class AI {
+       get renderList() {
+         return this._renderList
```

#### 10. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L209-L213` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L579-L580) · [Before (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L209-L213)

```diff
-       if (0 != (-5 & sD)) throw new Error("Unsupported file format");
-       return {
-         version: FD,
-         spec: UD,
-         ...xD
+       set renderList(II) {
+         this._renderList !== II && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), II && (this._unObserveRenderList = (0, CI.k)(II, this._renderListHasChanged)), this._renderList = II)
```

#### 11. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L215-L224` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L582-L583) · [Before (L215-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L215-L224)

```diff
-     }
-     const ND = 32768,
-       aD = 65535;
- 
-     function RD(DD, JD, FD, kD, sD) {
-       for (; FD < DD;) JD = JD << 8 | ZD(kD, sD), FD += 8;
-       return {
-         l: JD >> (FD -= DD) & (1 << DD) - 1,
-         c: JD,
-         lc: FD
+       get disableImageProcessing() {
+         return this._disableImageProcessing
```

#### 12. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L226-L231` → after: `L585-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L585-L586) · [Before (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L226-L231)

```diff
-     }
- 
-     function HD(DD, JD, FD, kD) {
-       return {
-         c: DD = DD << 8 | ZD(FD, kD),
-         lc: JD += 8
+       set disableImageProcessing(II) {
+         II !== this._disableImageProcessing && (this._disableImageProcessing = II, this._scene.markAllMaterialsAsDirty(64))
```

#### 13. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L233-L251` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L588-L589) · [Before (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L233-L251)

```diff
-     }
- 
-     function oD(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-       if (DD == JD) {
-         if (kD < 8) {
-           const DD = HD(FD, kD, sD, UD);
-           FD = DD.c, kD = DD.lc
-         }
-         let DD = FD >> (kD -= 8);
-         if (DD = new Uint8Array([DD])[0], dD.value + DD > uD) return null;
-         const JD = xD[dD.value - 1];
-         for (; DD-- > 0;) xD[dD.value++] = JD
-       } else {
-         if (!(dD.value < uD)) return null;
-         xD[dD.value++] = DD
-       }
- ... (3 more removed lines; see GitHub link above)
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
```

#### 14. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L253-L283` → after: `L591-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L591-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L591-L605) · [Before (L253-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L253-L283)

```diff
-     }
-     const gD = new Array(59);
- 
-     function vD(DD, JD, FD, kD, sD, UD) {
-       const xD = JD;
-       let dD = 0,
-         uD = 0;
-       for (; kD <= sD; kD++) {
-         if (xD.value - JD.value > FD) return;
-         let pD = RD(6, dD, uD, DD, xD);
-         const zD = pD.l;
-         if (dD = pD.c, uD = pD.lc, UD[kD] = zD, zD == BD) {
-           if (xD.value - JD.value > FD) throw new Error("Error in HufUnpackEncTable");
-           pD = RD(8, dD, uD, DD, xD);
-           let zD = pD.l + LD;
-           if (dD = pD.c, uD = pD.lc, kD + zD > sD + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       set disableDepthPrePass(II) {
+         this._disableDepthPrePass = II, this._renderingManager.disableDepthPrePass = II
+       }
+       get name() {
+         return this._name
+       }
+       set name(II) {
+         if (this._name !== II) {
+           if (this._name = II, this._sceneUBOs)
+             for (let II = 0; II < this._sceneUBOs.length; ++II) this._sceneUBOs[II].name = `Scene ubo #${II} for ${this.name}`;
+           if (this._scene)
+             for (let II = 0; II < this._renderPassIds.length; ++II) {
+               const JI = this._renderPassIds[II];
+               this._engine._renderPassNames[JI] = `${this._name}#${II}`
+             }
```

#### 15. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L285-L287` → after: `L607-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L607-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L607-L706) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L285-L287)

```diff
-         for (let FD = 0; FD < yD; ++FD) {
-           const JD = DD[FD];
-           JD > 0 && (DD[FD] = JD | gD[JD]++ << 6)
+       }
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(II, JI) {
+         let iI;
+         iI = Array.isArray(II) ? II : [II];
+         for (let pI = 0; pI < iI.length; ++pI)
+           for (let II = 0; II < this.options.numPasses; ++II) {
+             let rI = iI[pI];
+ ... (84 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L289-L332` → after: `L708-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L708-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L708-L763) · [Before (L289-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L289-L332)

```diff
-       }(UD)
-     }
- 
-     function PD(DD) {
-       return 63 & DD
-     }
- 
-     function lD(DD) {
-       return DD >> 6
-     }
- 
-     function OD(DD, JD, FD, kD, sD, UD) {
-       const xD = FD.value,
-         dD = ID(JD, FD),
-         uD = ID(JD, FD);
-       FD.value += 4;
- ... (28 more removed lines; see GitHub link above)
+         if (this.renderListPredicate) {
+           this.renderList ? this.renderList.length = 0 : this.renderList = [];
+           const II = this._scene.meshes;
+           for (let JI = 0; JI < II.length; JI++) {
+             const iI = II[JI];
+             this.renderListPredicate(iI) && this.renderList.push(iI)
+           }
+         }
+         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
+       }
+       initRender(II, JI) {
+         const iI = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
+       }
+       finishRender() {
+         const II = this._scene;
+ ... (40 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L336-L360` → after: `L784-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L784-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L784-L838) · [Before (L336-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L336-L360)

```diff
-       }(zD, dD, uD, jD),
-       function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
-         let pD = 0,
-           zD = 0;
-         const jD = xD,
-           tD = Math.trunc(kD.value + (sD + 7) / 8);
-         for (; kD.value < tD;) {
-           let sD = HD(pD, zD, FD, kD);
-           for (pD = sD.c, zD = sD.lc; zD >= eD;) {
-             const xD = JD[pD >> zD - eD & rD];
-             if (xD.len) {
-               zD -= xD.len;
-               const DD = oD(xD.lit, UD, pD, zD, FD, kD, dD, uD, jD);
-               DD && (pD = DD.c, zD = DD.lc)
-             } else {
-               if (!xD.p) throw new Error("hufDecode issues");
- ... (9 more removed lines; see GitHub link above)
+         return this._engine.currentRenderPassId = JI, iI
+       }
+       _prepareRenderingManager() {
+         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const iI = this._scene;
+         let pI, rI, mI = null;
+         const EI = this.renderList ? this.renderList : iI.frameGraph ? iI.meshes : iI.getActiveMeshes().data,
+           gI = this.renderList || iI.frameGraph ? EI.length : iI.getActiveMeshes().length;
+         if (this.getCustomRenderList && (mI = this.getCustomRenderList(II, EI, gI)), mI) pI = mI.length, rI = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !JI && !this._engine.isWebGPU) return EI;
+           this._defaultRenderListPrepared = !0, mI = EI, pI = gI, rI = !this.renderList || this.forceLayerMaskCheck
+         }
+         const wI = iI.activeCamera,
+           MI = this.cameraForLOD ?? wI,
+ ... (39 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L367-L374` → after: `L845-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L845-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L845-L848) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L367-L374)

```diff
-         const yD = 8 - sD & 7;
-         for (pD >>= yD, zD -= yD; zD > 0;) {
-           const DD = JD[pD << eD - zD & rD];
-           if (!DD.len) throw new Error("HufDecode issues");
-           {
-             zD -= DD.len;
-             const JD = oD(DD.lit, UD, pD, zD, FD, kD, dD, uD, jD);
-             JD && (pD = JD.c, zD = JD.lc)
+         if (this.enableBoundingBoxRendering && uI && JI)
+           for (let xI = 0; xI < uI.renderList.length; xI++) {
+             const II = uI.renderList.data[xI];
+             this._activeBoundingBoxes.push(II)
```

#### 19. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L377-L379` → after: `L887-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L887-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L887-L896) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L377-L379)

```diff
-       }(zD, jD, DD, FD, pD, uD, UD, sD, {
-         value: 0
-       })
+         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
+           for (const iI of this._sceneUBOs) iI.dispose();
+         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
+       }
+       _rebuild() {
+         this.refreshRate === AI.REFRESHRATE_RENDER_ONCE && (this.refreshRate = AI.REFRESHRATE_RENDER_ONCE)
+       }
+       freeRenderingGroups() {
+         this._renderingManager && this._renderingManager.freeRenderingGroups()
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L381-L383` → after: `L898-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L898-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L898-L1358) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L381-L383)

```diff
- 
-     function QD(DD) {
-       return 65535 & DD
+     AI.REFRESHRATE_RENDER_ONCE = 0, AI.REFRESHRATE_RENDER_ONEVERYFRAME = 1, AI.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var VI = iI(43498);
+     class bI extends KI.h {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(II) {
+         this._objectRenderer.renderListPredicate = II
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(II) {
+         this._objectRenderer.renderList = II
+       }
+       get particleSystemList() {
+ ... (445 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L387-L388` → after: `L1423-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1423-L1430) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L387-L388)

```diff
-       const JD = QD(DD);
-       return JD > 32767 ? JD - 65536 : JD
+       const JI = new DataView(II.buffer, II.byteOffset, II.byteLength);
+       let iI = 0;
+       for (let EI = 0; EI < tI.length; EI++)
+         if (JI.getUint8(iI++) !== tI[EI]) return ZI.e.Error("Not a babylon environment map"), null;
+       let pI, rI = "";
+       for (; pI = JI.getUint8(iI++);) rI += String.fromCharCode(pI);
+       let mI = JSON.parse(rI);
+       return mI = TI(mI), mI.binaryDataPosition = iI, mI.specular && (mI.specular.lodGenerationScale = mI.specular.lodGenerationScale || .8), mI
```

#### 22. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L391-L397` → after: `L1433-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1433-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1433-L1438) · [Before (L391-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L391-L397)

```diff
-     function wD(DD, JD) {
-       const FD = XD(DD),
-         kD = XD(JD),
-         sD = FD + (1 & kD) + (kD >> 1);
-       return {
-         a: sD,
-         b: sD - kD
+     function TI(II) {
+       if (II.version > 2) throw new Error(`Unsupported babylon environment map version "${II.version}". Latest supported version is "2".`);
+       return 2 === II.version ? II : II = {
+         ...II,
+         version: 2,
+         imageType: sI
```

#### 23. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L402-L407` → after: `L1443-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1443-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1443-L1452) · [Before (L402-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L402-L407)

```diff
-       const FD = QD(DD),
-         kD = QD(JD),
-         sD = FD - (kD >> 1) & aD;
-       return {
-         a: kD + sD - ND & aD,
-         b: sD
+       const iI = (JI = TI(JI)).specular;
+       let pI = Math.log2(JI.width);
+       if (pI = Math.round(pI) + 1, iI.mipmaps.length !== 6 * pI) throw new Error(`Unsupported specular mipmaps number "${iI.mipmaps.length}"`);
+       const rI = new Array(pI);
+       for (let mI = 0; mI < pI; mI++) {
+         rI[mI] = new Array(6);
+         for (let pI = 0; pI < 6; pI++) {
+           const EI = iI.mipmaps[6 * mI + pI];
+           rI[mI][pI] = new Uint8Array(II.buffer, II.byteOffset + JI.binaryDataPosition + EI.position, EI.length)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L411-L452` → after: `L1457-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1457-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1457-L1465) · [Before (L411-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L411-L452)

```diff
-     function AD(DD, JD, FD, kD, sD, UD, xD) {
-       const dD = xD < 16384,
-         uD = FD > sD ? sD : FD;
-       let pD, zD, jD = 1;
-       for (; jD <= uD;) jD <<= 1;
-       for (jD >>= 1, pD = jD, jD >>= 1; jD >= 1;) {
-         zD = 0;
-         const xD = zD + UD * (sD - pD),
-           uD = UD * jD,
-           tD = UD * pD,
-           eD = kD * jD,
-           yD = kD * pD;
-         let hD, rD, GD, BD;
-         for (; zD <= xD; zD += tD) {
-           let sD = zD;
-           const UD = zD + kD * (FD - pD);
- ... (26 more removed lines; see GitHub link above)
+     function aI(II, JI) {
+       JI = TI(JI);
+       const iI = new Array(6),
+         pI = JI.irradiance?.irradianceTexture;
+       if (pI) {
+         if (6 !== pI.faces.length) throw new Error(`Incorrect irradiance texture faces number "${pI.faces.length}"`);
+         for (let rI = 0; rI < 6; rI++) {
+           const mI = pI.faces[rI];
+           iI[rI] = new Uint8Array(II.buffer, II.byteOffset + JI.binaryDataPosition + mI.position, mI.length)
```

#### 25. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L459-L460` → after: `L1471-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1471-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1471-L1484) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L459-L460)

```diff
-     function DJ(DD) {
-       return new DataView(DD.array.buffer, DD.offset.value, DD.size)
+     function OI(II, JI, iI) {
+       const pI = (iI = TI(iI)).specular;
+       if (!pI) return Promise.resolve([]);
+       II._lodGenerationScale = pI.lodGenerationScale;
+       const mI = [],
+         EI = dI(JI, iI);
+       mI.push(RI(II, EI, iI.imageType));
+       const gI = iI.irradiance?.irradianceTexture;
+       if (gI) {
+         const pI = aI(JI, iI);
+         let EI = null;
+         iI.irradiance?.irradianceTexture?.dominantDirection && (EI = rI.v.FromArray(iI.irradiance.irradianceTexture.dominantDirection)), mI.push(QI(II, pI, gI.size, iI.imageType, EI))
+       }
+       return Promise.all(mI)
```

#### 26. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L462-L481` → after: `L1486-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1486-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1486-L1502) · [Before (L462-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L462-L481)

```diff
- 
-     function JJ(DD) {
-       const JD = DD.viewer.buffer.slice(DD.offset.value, DD.offset.value + DD.size),
-         FD = new Uint8Array(function(DD) {
-           let JD = DD.byteLength;
-           const FD = [];
-           let kD = 0;
-           const sD = new DataView(DD);
-           for (; JD > 0;) {
-             const DD = sD.getInt8(kD++);
-             if (DD < 0) {
-               const UD = -DD;
-               JD -= UD + 1;
-               for (let DD = 0; DD < UD; DD++) FD.push(sD.getUint8(kD++))
-             } else {
-               const UD = DD;
- ... (4 more removed lines; see GitHub link above)
+     async function YI(II, JI, iI, pI, rI, mI, EI, gI, wI, MI, uI) {
+       return await new Promise(((xI, kI) => {
+         if (iI) {
+           const iI = JI.createTexture(null, !0, !0, null, 1, null, (II => {
+             kI(II)
+           }), II);
+           pI?.onEffectCreatedObservable.addOnce((gI => {
+             gI.executeWhenCompiled((() => {
+               pI.externalTextureSamplerBinding = !0, pI.onApply = pI => {
+                 pI._bindTexture("textureSampler", iI), pI.setFloat2("scale", 1, JI._features.needsInvertingBitmap && II instanceof ImageBitmap ? -1 : 1)
+               }, JI.scenes.length && (JI.scenes[0].postProcessManager.directRender([pI], MI, !0, mI, EI), JI.restoreDefaultFramebuffer(), iI.dispose(), URL.revokeObjectURL(rI), xI())
+             }))
+           }))
+         } else {
+           if (JI._uploadImageToTexture(uI, II, mI, EI), gI) {
+             const iI = wI[EI];
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L483-L486` → after: `L1504-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1504-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1504-L1506) · [Before (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L483-L486)

```diff
-           return FD
-         }(JD)),
-         kD = new Uint8Array(FD.length);
-       return KD(FD), ED(FD, kD), new DataView(kD.buffer)
+           xI()
+         }
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L488-L493` → after: `L1508-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1508-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1508-L1511) · [Before (L488-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L488-L493)

```diff
- 
-     function FJ(DD) {
-       const JD = DD.array.slice(DD.offset.value, DD.offset.value + DD.size),
-         FD = fflate.unzlibSync(JD),
-         kD = new Uint8Array(FD.length);
-       return KD(FD), ED(FD, kD), new DataView(kD.buffer)
+     async function RI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sI;
+       const pI = II.DH();
+       II.format = 5, II.type = 0, II.generateMipMaps = !0, II._cachedAnisotropicFilteringLevel = null, pI.updateTextureSamplingMode(3, II), await UI(II, JI, !0, iI), II.isReady = !0
```

#### 29. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L495-L507` → after: `L1513-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1513-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1513-L1557) · [Before (L495-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L495-L507)

```diff
- 
-     function kJ(DD) {
-       const JD = DD.array.slice(DD.offset.value, DD.offset.value + DD.size),
-         FD = fflate.unzlibSync(JD),
-         kD = DD.lines * DD.channels * DD.width,
-         sD = 1 == DD.type ? new Uint16Array(kD) : new Uint32Array(kD);
-       let UD = 0,
-         xD = 0;
-       const dD = new Array(4);
-       for (let uD = 0; uD < DD.lines; uD++)
-         for (let JD = 0; JD < DD.channels; JD++) {
-           let JD = 0;
-           switch (DD.type) {
+     async function QI(II, JI, iI) {
+       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sI,
+         rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const mI = II.DH(),
+         EI = new gI.d(mI, 5),
+         MI = new wI.c(mI, EI);
+       II._irradianceTexture = MI, MI._dominantDirection = rI, EI.isCube = !0, EI.format = 5, EI.type = 0, EI.generateMipMaps = !0, EI._cachedAnisotropicFilteringLevel = null, EI.generateMipMaps = !0, EI.width = iI, EI.height = iI, mI.updateTextureSamplingMode(3, EI), await UI(EI, … [truncated]
+     }
+     async function UI(II, JI, rI) {
+       let EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sI;
+       if (!(0, pI.l)(II.width)) throw new Error("Texture size must be a power of two");
+       const MI = (0, mI.j)(II.width) + 1,
+         uI = II.DH();
+       let xI = !1,
+         kI = !1,
+         eI = null,
+ ... (29 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L509-L512` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1559) · [Before (L509-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L509-L512)

```diff
-               dD[0] = UD, dD[1] = dD[0] + DD.width, UD = dD[1] + DD.width;
-               for (let kD = 0; kD < DD.width; ++kD) {
-                 JD += FD[dD[0]++] << 8 | FD[dD[1]++], sD[xD] = JD, xD++
-               }
+               II._lodTextureMid = eI;
```

#### 31. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L515-L517` → after: `L1562-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1562-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1562-L1588) · [Before (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L515-L517)

```diff
-               dD[0] = UD, dD[1] = dD[0] + DD.width, dD[2] = dD[1] + DD.width, UD = dD[2] + DD.width;
-               for (let kD = 0; kD < DD.width; ++kD) {
-                 JD += FD[dD[0]++] << 24 | FD[dD[1]++] << 16 | FD[dD[2]++] << 8, sD[xD] = JD, xD++
+               II._lodTextureHigh = eI
+           }
+         }
+       }
+       const qI = [];
+       for (let iI = 0; iI < JI.length; iI++)
+         for (let pI = 0; pI < 6; pI++) {
+           const rI = JI[iI][pI],
+             mI = (0, fI.h)(rI),
+             gI = new Blob([mI], {
+               type: EI
+             }),
+             wI = URL.createObjectURL(gI);
+           let MI;
+           if (uI._features.forceBitmapOverHTMLImageElement) MI = uI.createImageBitmap(gI, {
+             premultiplyAlpha: "none",
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L521` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1608-L1615) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L521)

```diff
-       return new DataView(sD.buffer)
+         for (let mI = JI.length; mI < MI; mI++)
+           for (let JI = 0; JI < 6; JI++) uI._uploadArrayBufferViewToTexture(PI?.texture || II, iI, JI, mI)
+       }
+       if (PI) {
+         const JI = II._irradianceTexture;
+         II._irradianceTexture = null, uI._releaseTexture(II), PI._swapAndDie(II), II._irradianceTexture = JI
+       }
+       eI && eI.dispose(), kI && (II._lodTextureHigh && II._lodTextureHigh._texture && (II._lodTextureHigh._texture.isReady = !0), II._lodTextureMid && II._lodTextureMid._texture && (II._lodTextureMid._texture.isReady = !0), II._lodTextureLow && II._lodTextureLow._texture && (II._ … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L524-L564` → after: `L1618-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1618-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1618-L1622) · [Before (L524-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L524-L564)

```diff
-     function sJ(DD) {
-       const JD = DD.viewer,
-         FD = {
-           value: DD.offset.value
-         },
-         kD = new Uint16Array(DD.width * DD.scanlineBlockSize * (DD.channels * DD.type)),
-         sD = new Uint8Array(tD);
-       let UD = 0;
-       const xD = new Array(DD.channels);
-       for (let pD = 0; pD < DD.channels; pD++) xD[pD] = {}, xD[pD].start = UD, xD[pD].end = xD[pD].start, xD[pD].nx = DD.width, xD[pD].ny = DD.lines, xD[pD].size = DD.type, UD += xD[pD].nx * xD[pD].ny * xD[pD].size;
-       const dD = CD(JD, FD),
-         uD = CD(JD, FD);
-       if (uD >= tD) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (dD <= uD)
-         for (let pD = 0; pD < uD - dD + 1; pD++) sD[pD + dD] = cD(JD, FD);
-       const zD = new Uint16Array(jD),
- ... (25 more removed lines; see GitHub link above)
+     function lI(II, JI) {
+       const iI = (JI = TI(JI)).irradiance;
+       if (!iI) return;
+       const pI = new EI.d;
+       rI.v.FromArrayToRef(iI.x, 0, pI.x), rI.v.FromArrayToRef(iI.y, 0, pI.y), rI.v.FromArrayToRef(iI.z, 0, pI.z), rI.v.FromArrayToRef(iI.xx, 0, pI.xx), rI.v.FromArrayToRef(iI.yy, 0, pI.yy), rI.v.FromArrayToRef(iI.zz, 0, pI.zz), rI.v.FromArrayToRef(iI.yz, 0, pI.yz), rI.v.FromArray … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L566-L683` → after: `L1624-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1624-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1624-L1664) · [Before (L566-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L566-L683)

```diff
-     var UJ, xJ = FD(43397);
-     ! function(DD) {
-       DD[DD.Float = 0] = "Float", DD[DD.HalfFloat = 1] = "HalfFloat"
-     }(UJ || (UJ = {}));
-     class dJ {}
-     async function uJ(DD, JD, FD, kD) {
-       const sD = {
-         size: 0,
-         viewer: JD,
-         array: new Uint8Array(JD.buffer),
-         offset: FD,
-         width: DD.dataWindow.xMax - DD.dataWindow.xMin + 1,
-         height: DD.dataWindow.yMax - DD.dataWindow.yMin + 1,
-         channels: DD.channels.length,
-         channelLineOffsets: {},
-         scanOrder: () => 0,
- ... (102 more removed lines; see GitHub link above)
+     var vI = iI(56709);
+     let zI = !1;
+     class BI {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(II, JI, iI, pI, rI) {
+         if (Array.isArray(II)) return;
+         const mI = SI(II);
+         if (mI) {
+           JI.width = mI.width, JI.height = mI.width;
+           try {
+             zI || (zI = !0, wI.c.prototype._sphericalPolynomialTargetSize = 0, wI.c.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(wI.c.prototype, "sphericalPolynomial", {
+               get: function() {
+ ... (25 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L689-L715` → after: `L1667-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1667-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1667-L1693) · [Before (L689-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L689-L715)

```diff
- 
-     function pJ(DD, JD, FD, kD) {
-       const sD = {
-         value: 0
-       };
-       for (let UD = 0; UD < DD.height / DD.scanlineBlockSize; UD++) {
-         const xD = qD(FD, kD) - JD.dataWindow.yMin;
-         DD.size = ID(FD, kD), DD.lines = xD + DD.scanlineBlockSize > DD.height ? DD.height - xD : DD.scanlineBlockSize;
-         const dD = DD.size < DD.lines * DD.bytesPerLine && DD.uncompress ? DD.uncompress(DD) : DJ(DD);
-         kD.value += DD.size;
-         for (let FD = 0; FD < DD.scanlineBlockSize; FD++) {
-           const kD = UD * DD.scanlineBlockSize,
-             xD = FD + DD.scanOrder(kD);
-           if (xD >= DD.height) continue;
-           const uD = FD * DD.bytesPerLine,
-             pD = (DD.height - 1 - xD) * DD.outLineWidth;
- ... (11 more removed lines; see GitHub link above)
+   },
+   56740: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => MI,
+       h: () => uI
+     });
+     var pI = iI(43780),
+       rI = iI(43884),
+       mI = iI(43440),
+       EI = iI(43454),
+       gI = iI(43962);
+     const wI = {
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class MI {
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L720` → after: `L1855-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1855-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1855-L1865) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L720)

```diff
-     dJ.DefaultOutputType = UJ.HalfFloat, dJ.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     uI.ForceGLSL = !1, uI._CustomShaderCodeProcessing = {}
+   },
+   56709: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => MI
+     });
+     var pI = iI(43596),
+       rI = iI(43620),
+       mI = iI(43587),
+       EI = iI(43605),
+       gI = iI(43672);
```

#### 37. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L722-L723` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1867-L1868) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L722-L723)

```diff
-       constructor() {
-         this.supportCascades = !1
+       constructor(II, JI, iI, pI) {
+         this.name = II, this.worldAxisForNormal = JI, this.worldAxisForFileX = iI, this.worldAxisForFileY = pI
```

#### 38. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L725-L726` → after: `L1870-L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1870-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1870-L1873) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L725-L726)

```diff
-       loadCubeData(DD, JD, FD, kD, sD) {
-         throw ".exr not supported in Cube."
+     }
+     class MI {
+       static _NearestPow2Floor(II) {
+         return II <= 1 ? 1 : 1 << Math.floor(Math.log2(II))
```

#### 39. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L728-L740` → after: `L1875-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1875-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1875-L1912) · [Before (L728-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L728-L740)

```diff
-       loadData(DD, JD, FD) {
-         const sD = new DataView(DD.buffer),
-           UD = {
-             value: 0
-           },
-           xD = MD(sD, UD);
-         uJ(xD, sD, UD, dJ.DefaultOutputType).then((DD => {
-           pJ(DD, xD, sD, UD);
-           const kD = xD.dataWindow.xMax - xD.dataWindow.xMin + 1,
-             dD = xD.dataWindow.yMax - xD.dataWindow.yMin + 1;
-           FD(kD, dD, JD.generateMipMaps, !1, (() => {
-             const FD = JD.vG();
-             JD.format = xD.format, JD.type = DD.textureType, JD.invertY = !1, JD._gammaSpace = !xD.linearSpace, DD.byteArray && FD._uploadDataToTextureDirectly(JD, DD.byteArray, 0, 0, void 0, !0)
+       static ConvertCubeMapTextureToSphericalPolynomial(II) {
+         if (!II.isCube) return null;
+         II.k_()?.DH().flushFramebuffer();
+         const JI = II.getSize().width,
+           iI = II._sphericalPolynomialTargetSize,
+           pI = iI > 0 ? this._NearestPow2Floor(iI) : 0,
+           rI = !II.noMipmap && !0 === II._texture?.generateMipMaps,
+           mI = pI > 0 && pI < JI && rI,
+           EI = mI ? Math.max(0, Math.round(Math.log2(JI / pI))) : 0,
+           gI = mI ? Math.max(1, Math.floor(JI / Math.pow(2, EI))) : JI,
+           wI = II.readPixels(0, EI, void 0, !1),
+           MI = II.readPixels(1, EI, void 0, !1);
+         let uI, xI;
+         II.isRenderTarget ? (uI = II.readPixels(3, EI, void 0, !1), xI = II.readPixels(2, EI, void 0, !1)) : (uI = II.readPixels(2, EI, void 0, !1), xI = II.readPixels(3, EI, void 0, !1));
+         const kI = II.readPixels(4, EI, void 0, !1),
+           eI = II.readPixels(5, EI, void 0, !1),
+ ... (22 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L746-L765` → after: `L1916-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1916-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1916-L1995) · [Before (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L746-L765)

```diff
-     }
-     async function jJ(DD) {
-       const JD = new DataView(DD),
-         FD = {
-           value: 0
-         },
-         sD = MD(JD, FD);
-       try {
-         const DD = await uJ(sD, JD, FD, UJ.Float);
-         return pJ(DD, sD, JD, FD), DD.byteArray ? {
-           width: sD.dataWindow.xMax - sD.dataWindow.xMin + 1,
-           height: sD.dataWindow.yMax - sD.dataWindow.yMin + 1,
-           data: new Float32Array(DD.byteArray)
-         } : (kD.b.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
- ... (4 more removed lines; see GitHub link above)
+       static _AreaElement(II, JI) {
+         return Math.atan2(II * JI, Math.sqrt(II * II + JI * JI + 1))
+       }
+       static _DownsampleFace(II, JI, iI, pI) {
+         const rI = II instanceof Float32Array ? II : Float32Array.from(II),
+           mI = iI * iI * pI,
+           EI = new Float32Array(mI),
+           gI = JI / iI,
+           wI = 1 / (gI * gI);
+         for (let uI = 0; uI < iI; uI++) {
+           const II = Math.floor(uI * gI),
+             mI = Math.floor((uI + 1) * gI);
+           for (let MI = 0; MI < iI; MI++) {
+             const xI = Math.floor(MI * gI),
+               kI = Math.floor((MI + 1) * gI),
+               eI = (uI * iI + MI) * pI;
+ ... (64 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L767-L770` → after: `L1997-L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1997-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/381.js#L1997-L2115) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/381.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+     }
+     MI._FileFaces = [new wI("right", new pI.v(1, 0, 0), new pI.v(0, 0, -1), new pI.v(0, -1, 0)), new wI("left", new pI.v(-1, 0, 0), new pI.v(0, 0, 1), new pI.v(0, -1, 0)), new wI("up", new pI.v(0, 1, 0), new pI.v(1, 0, 0), new pI.v(0, 0, 1)), new wI("down", new pI.v(0, -1, 0), ne … [truncated]
+   },
+   56746: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       Dispose: () => HI,
+       DumpData: () => XI,
+       DumpDataAsync: () => LI,
+       DumpFramebuffer: () => DI,
+       DumpTools: () => qI,
+       EncodeImageAsync: () => PI,
+       RegisterDumpTools: () => ZI
+     });
+     var pI = iI(43640),
+       rI = iI(56740),
+       mI = iI(43740),
+ ... (103 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/382.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/382.js#L4-L6)

```diff
-   56161: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
+   56718: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       _IESTextureLoader: () => gI
```

#### 2. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/382.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/382.js#L8-L14)

```diff
-     var kD = FD(43135);
-     const sD = "bakedVertexAnimation",
-       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+     var pI = iI(43620);
+ 
+     function rI(II) {
+       return II.split(" ").filter((II => "" !== II)).map((II => parseFloat(II)))
```

#### 3. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L16-L27` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/382.js#L13-L18) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/382.js#L16-L27)

```diff
-   },
-   56112: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "bakedVertexAnimationDeclaration",
-       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function mI(II, JI, iI) {
+       for (; iI.length !== JI;) {
+         const JI = rI(II.lines[II.index++]);
+         iI.push(...JI)
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L29-L40` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/382.js#L20-L44) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/382.js#L29-L40)

```diff
-   },
-   56104: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "bonesDeclaration",
-       UD = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function EI(II, JI, iI) {
+       let rI = 0,
+         mI = 0,
+         EI = 0,
+         gI = 0,
+         wI = 0,
+         MI = 0;
+       for (let pI = 0; pI < II.numberOfHorizontalAngles - 1; pI++)
+         if (iI < II.horizontalAngles[pI + 1] || pI === II.numberOfHorizontalAngles - 2) {
+           mI = pI, EI = II.horizontalAngles[pI], gI = II.horizontalAngles[pI + 1];
+           break
+         } for (let pI = 0; pI < II.numberOfVerticalAngles - 1; pI++)
+         if (JI < II.verticalAngles[pI + 1] || pI === II.numberOfVerticalAngles - 2) {
+           rI = pI, wI = II.verticalAngles[pI], MI = II.verticalAngles[pI + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L42-L395` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/382.js#L46-L100) · [Before (L42-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/382.js#L42-L395)

```diff
-   },
-   56153: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "bonesVertex",
-       UD = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56170: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (338 more removed lines; see GitHub link above)
+     class gI {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(II, JI, iI) {
+         const pI = function(II) {
+           const JI = {
+               lines: new TextDecoder("utf-8").decode(II).split("\n"),
+               index: 0
+             },
+             iI = {
+               version: JI.lines[0],
+               candelaValues: [],
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4-L57` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/383.js#L4) · [Before (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/383.js#L4-L57)

```diff
-   56095: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
-     });
-     var kD = FD(43135);
-     FD(56083), FD(56091);
-     const sD = "defaultUboDeclaration",
-       UD = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56121: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (38 more removed lines; see GitHub link above)
+   56729: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L59` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/383.js#L6) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/383.js#L59)

```diff
-       defaultPixelShader: () => KJ
+       _BasisTextureLoader: () => HI
```

#### 3. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L61-L83` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/383.js#L8-L135) · [Before (L61-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/383.js#L61-L83)

```diff
-     var kD = FD(43135);
-     const sD = "decalFragmentDeclaration",
-       UD = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-         name: sD,
-         shader: UD
-       },
-       dD = "defaultFragmentDeclaration",
-       uD = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     kD.b.IncludesShadersStore[dD] || (kD.b.IncludesShadersStore[dD] = uD);
-     const pD = {
-       name: dD,
-       shader: uD
-     };
-     var zD = FD(56083),
- ... (7 more removed lines; see GitHub link above)
+     var pI, rI = iI(43740),
+       mI = iI(43461),
+       EI = iI(46174),
+       gI = iI(43435);
+ 
+     function wI() {
+       const II = 0,
+         JI = 1,
+         iI = 2,
+         pI = 3,
+         rI = 6,
+         mI = 8,
+         EI = 9,
+         gI = 10,
+         wI = 14;
+       let MI = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L85-L86` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/383.js#L137-L138) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/383.js#L85-L86)

```diff
-       name: hD,
-       shader: rD
+       JSModuleURL: `${rI.c._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${rI.c._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
```

#### 5. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L88-L95` → after: `L140-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L140-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/383.js#L140-L234) · [Before (L88-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/383.js#L88-L95)

```diff
-     var BD = FD(56121),
-       LD = FD(56101);
-     const SD = "lightFragmentDeclaration",
-       fD = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     kD.b.IncludesShadersStore[SD] || (kD.b.IncludesShadersStore[SD] = fD);
-     const nD = {
-         name: SD,
-         shader: fD
+     let uI = null,
+       xI = null,
+       kI = 0;
+     const eI = async () => (uI || (uI = new Promise(((II, JI) => {
+       xI ? II(xI) : rI.c.LoadFileAsync(rI.c.GetBabylonScriptURL(MI.WasmModuleURL)).then((iI => {
+         if ("function" !== typeof URL) return JI("Basis transcoder requires an environment with a URL constructor");
+         const pI = URL.createObjectURL(new Blob([`(${wI})()`], {
+           type: "application/javascript"
+         }));
+         xI = new Worker(pI), async function(II, JI, iI) {
+           return await new Promise(((pI, mI) => {
+             const EI = JI => {
+               "init" === JI.data.action ? (II.removeEventListener("message", EI), pI(II)) : "error" === JI.data.action && mI(JI.data.error || "error initializing worker")
+             };
+             II.addEventListener("message", EI), II.postMessage({
+               action: "init",
+ ... (79 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L97-L151` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/383.js#L236-L237) · [Before (L97-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/383.js#L97-L151)

```diff
-       qD = "lightUboDeclaration",
-       ID = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     kD.b.IncludesShadersStore[qD] || (kD.b.IncludesShadersStore[qD] = ID);
-     const cD = {
-         name: qD,
-         shader: ID
-       },
-       CD = "ltcHelperFunctions",
-       ZD = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
-     kD.b.IncludesShadersStore[CD] || (kD.b.IncludesShadersStore[CD] = ZD);
-     const VD = {
-         name: CD,
-         shader: ZD
-       },
-       bD = "clusteredLightingFunctions",
-       TD = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
- ... (39 more removed lines; see GitHub link above)
+       TranscodeAsync: PI,
+       LoadTextureFromTranscodeResult: LI
```

#### 7. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L153-L231` → after: `L239-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L239-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/383.js#L239-L284) · [Before (L153-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/383.js#L153-L231)

```diff
-     var QD = FD(56210),
-       XD = FD(56219);
-     const wD = "textureRepetitionFunctions",
-       WD = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
-     kD.b.IncludesShadersStore[wD] || (kD.b.IncludesShadersStore[wD] = WD);
-     const AD = {
-         name: wD,
-         shader: WD
-       },
-       DJ = "bumpFragmentMainFunctions",
-       JJ = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
-     kD.b.IncludesShadersStore[DJ] || (kD.b.IncludesShadersStore[DJ] = JJ);
-     const FJ = {
-         name: DJ,
-         shader: JJ
-       },
- ... (63 more removed lines; see GitHub link above)
+     class HI {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(II, JI, iI, pI, mI) {
+         if (Array.isArray(II)) return;
+         const EI = JI.DH().getCaps(),
+           gI = {
+             supportedCompressionFormats: {
+               etc1: !!EI.etc1,
+               s3tc: !!EI.s3tc,
+               pvrtc: !!EI.pvrtc,
+               etc2: !!EI.etc2,
+               astc: !!EI.astc,
+               bc7: !!EI.bptc
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/384.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/384.js#L4-L6)

```diff
-   56234: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
+   56750: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       _HDRTextureLoader: () => uI
```

#### 2. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/384.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/384.js#L8-L14)

```diff
-     var kD = FD(43135);
-     const sD = "clipPlaneFragment",
-       UD = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+     var pI = iI(43596);
+     class rI {
+       static ConvertPanoramaToCubemap(II, JI, iI, pI) {
+         let rI, mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           EI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!II) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (II.length != JI * iI * 3) {
+           if (II.length != JI * iI * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           rI = 4
+         } else rI = 3;
+         return {
+           front: this.CreateCubemapTexture(pI, this.FACE_FRONT, II, JI, iI, mI, EI, rI),
+           back: this.CreateCubemapTexture(pI, this.FACE_BACK, II, JI, iI, mI, EI, rI),
+           left: this.CreateCubemapTexture(pI, this.FACE_LEFT, II, JI, iI, mI, EI, rI),
+           right: this.CreateCubemapTexture(pI, this.FACE_RIGHT, II, JI, iI, mI, EI, rI),
+           up: this.CreateCubemapTexture(pI, this.FACE_UP, II, JI, iI, mI, EI, rI),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/384.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/384.js#L16-L27)

```diff
-   },
-   56222: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "clipPlaneFragmentDeclaration",
-       UD = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function mI(II, JI, iI, pI, rI, mI) {
+       rI > 0 ? (rI = function(II, JI) {
+         return JI > 1023 ? II * Math.pow(2, 1023) * Math.pow(2, JI - 1023) : JI < -1074 ? II * Math.pow(2, -1074) * Math.pow(2, JI + 1074) : II * Math.pow(2, JI)
+       }(1, rI - 136), II[mI + 0] = JI * rI, II[mI + 1] = iI * rI, II[mI + 2] = pI * rI) : (II[mI + 0] = 0, II[mI + 1] = 0, II[mI + 2] = 0)
```

#### 4. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/384.js#L82-L86) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/384.js#L29-L40)

```diff
-   },
-   56249: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "fogFragment",
-       UD = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function EI(II, JI) {
+       let iI, pI = "";
+       for (let rI = JI; rI < II.length - JI && (iI = String.fromCharCode(II[rI]), "\n" != iI); rI++) pI += iI;
+       return pI
```

#### 5. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/384.js#L88-L109) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/384.js#L42-L53)

```diff
-   },
-   56226: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "fogFragmentDeclaration",
-       UD = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function gI(II) {
+       let JI = EI(II, 0);
+       if ("#" != JI[0] || "?" != JI[1]) throw "Bad HDR Format.";
+       let iI = !1,
+         pI = !1,
+         rI = 0;
+       do {
+         rI += JI.length + 1, JI = EI(II, rI), "FORMAT=32-bit_rle_rgbe" == JI ? pI = !0 : 0 == JI.length && (iI = !0)
+       } while (!iI);
+       if (!pI) throw "HDR Bad header format, unsupported FORMAT";
+       rI += JI.length + 1, JI = EI(II, rI);
+       const mI = /^-Y (.*) \+X (.*)$/g.exec(JI);
+       if (!mI || mI.length < 3) throw "HDR Bad header format, no size";
+       const gI = parseInt(mI[2]),
+         wI = parseInt(mI[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L55-L66` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/384.js#L111-L137) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/384.js#L55-L66)

```diff
-   },
-   56101: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "helperFunctions",
-       UD = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function wI(II, JI) {
+       return function(II, JI) {
+         let iI = JI.height;
+         const pI = JI.width;
+         let rI, EI, gI, wI, uI, xI, kI, eI, PI = JI.dataPosition;
+         const DI = new ArrayBuffer(4 * pI),
+           LI = new Uint8Array(DI),
+           XI = new ArrayBuffer(JI.width * JI.height * 4 * 3),
+           HI = new Float32Array(XI);
+         for (; iI > 0;) {
+           if (rI = II[PI++], EI = II[PI++], gI = II[PI++], wI = II[PI++], 2 != rI || 2 != EI || 128 & gI || JI.width < 8 || JI.width > 32767) return MI(II, JI);
+           if ((gI << 8 | wI) != pI) throw "HDR Bad header format, wrong scan line width";
+           for (xI = 0, eI = 0; eI < 4; eI++)
+             for (kI = (eI + 1) * pI; xI < kI;)
+               if (rI = II[PI++], EI = II[PI++], rI > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L68-L79` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/384.js#L139-L150) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/384.js#L68-L79)

```diff
-   },
-   56210: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "imageProcessingDeclaration",
-       UD = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
+ 
+     function MI(II, JI) {
+       let iI = JI.height;
+       const pI = JI.width;
+       let rI, EI, gI, wI, MI, uI = JI.dataPosition;
+       const xI = new ArrayBuffer(JI.width * JI.height * 4 * 3),
+         kI = new Float32Array(xI);
+       for (; iI > 0;) {
+         for (MI = 0; MI < JI.width; MI++) rI = II[uI++], EI = II[uI++], gI = II[uI++], wI = II[uI++], mI(kI, rI, EI, gI, wI, (JI.height - iI) * pI * 3 + 3 * MI);
+         iI--
+       }
+       return kI
```

#### 8. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L81-L145` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/384.js#L152-L171) · [Before (L81-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/384.js#L81-L145)

```diff
-   },
-   56219: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD
-     });
-     var kD = FD(43135);
-     const sD = "imageProcessingFunctions",
-       UD = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
-     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
-     const xD = {
-       name: sD,
-       shader: UD
-     }
-   },
-   56139: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (49 more removed lines; see GitHub link above)
+     rI.FACE_LEFT = [new pI.v(-1, -1, -1), new pI.v(1, -1, -1), new pI.v(-1, 1, -1), new pI.v(1, 1, -1)], rI.FACE_RIGHT = [new pI.v(1, -1, 1), new pI.v(-1, -1, 1), new pI.v(1, 1, 1), new pI.v(-1, 1, 1)], rI.FACE_FRONT = [new pI.v(1, -1, -1), new pI.v(1, -1, 1), new pI.v(1, 1, -1), … [truncated]
+     class uI {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(II, JI, iI) {
+         const pI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
+           rI = gI(pI),
+           mI = wI(pI, rI),
+           EI = rI.width * rI.height,
+           MI = new Float32Array(4 * EI);
+         for (let gI = 0; gI < EI; gI += 1) MI[4 * gI] = mI[3 * gI], MI[4 * gI + 1] = mI[3 * gI + 1], MI[4 * gI + 2] = mI[3 * gI + 2], MI[4 * gI + 3] = 1;
+         iI(rI.width, rI.height, JI.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/385.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/385.js#L4-L6)

```diff
-   56234: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD
+   56757: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       _KTXTextureLoader: () => DI
```
