# Changed — Bundle Modifications Report (Part 056 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `56 / 134` (**337** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 055](part-055.md) · [Part 057 →](part-057.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L21-L24` → after: `L252-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L252-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L252-L271) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L21-L24)

```diff
-       remove(FF) {
-         for (const jF in this.attached) {
-           const pF = this.attached[jF];
-           if (pF === FF) return pF.detachControl(), pF.camera = null, delete this.attached[jF], void this.rebuildInputCheck()
+       process(VV, XV, PV) {
+         let tV = "";
+         if (this.line) {
+           let PV = this.line;
+           const pV = XV.processor;
+           if (pV) {
+             pV.lineProcessor && (PV = pV.lineProcessor(PV, XV.isFragment, XV.processingContext));
+             const tV = XV.processor?.attributeKeywordName ?? "attribute",
+               fV = XV.isFragment && XV.processor?.varyingFragmentKeywordName ? XV.processor?.varyingFragmentKeywordName : !XV.isFragment && XV.processor?.varyingVertexKeywordName ? XV.processor?.varyingVertexKeywordName : "varying";
+             if (!XV.isFragment && pV.attributeProcessor && this.line.startsWith(tV)) PV = pV.attributeProcessor(this.line, VV, XV.processingContext);
+             else if (pV.varyingProcessor && (pV.varyingCheck?.(this.line, XV.isFragment) || !pV.varyingCheck && this.line.startsWith(fV))) PV = pV.varyingProcessor(this.line, XV.isFragment, VV, XV.processingContext);
+             else if (pV.uniformProcessor && pV.uniformRegexp && pV.uniformRegexp.test(this.line)) XV.lookForClosingBracketForUniformBuffer || (PV = pV.uniformProcessor(this.line, XV.isFragment, VV, XV.processingContext));
+             else if (pV.uniformBufferProcessor && pV.uniformBufferRegexp && pV.uniformBufferRegexp.test(this.line)) XV.lookForClosingBracketForUniformBuffer || (PV = pV.uniformBufferProcessor(this.line, XV.isFragment, XV.processingContext), XV.lookForClosingBracketForUniformBuffe … [truncated]
+             else if (pV.textureProcessor && pV.textureRegexp && pV.textureRegexp.test(this.line)) PV = pV.textureProcessor(this.line, XV.isFragment, VV, XV.processingContext);
+             else if ((pV.uniformProcessor || pV.uniformBufferProcessor) && this.line.startsWith("uniform") && !XV.lookForClosingBracketForUniformBuffer) {
+               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? pV.uniformProcessor && (PV = pV.uniformProcessor(this.line, XV.isFragment, VV, XV.processingContext)) : pV.uniformBufferProcessor && (PV = pV.uniformBufferProcessor(this.line, XV.isFragment,  … [truncated]
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L27-L30` → after: `L284-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L284-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L284-L310) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L27-L30)

```diff
-       removeByType(FF) {
-         for (const jF in this.attached) {
-           const pF = this.attached[jF];
-           pF.getClassName() === FF && (pF.detachControl(), pF.camera = null, delete this.attached[jF], this.rebuildInputCheck())
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(VV) {
+         this._lines.length = 0;
+         for (const XV of VV) {
+           if (!XV || "\r" === XV) continue;
+           if ("#" === XV[0]) {
+             this._lines.push(XV);
+             continue
+           }
+           const VV = XV.trim();
+           if (!VV) continue;
+           if (VV.startsWith("//")) {
+             this._lines.push(XV);
+             continue
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L33-L36` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L313-L318) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L33-L36)

```diff
-       _addCheckInputs(FF) {
-         const jF = this.checkInputs;
-         return () => {
-           jF(), FF()
+     }
+     class fV extends tV {
+       process(VV, XV, PV) {
+         for (let tV = 0; tV < this.children.length; tV++) {
+           const pV = this.children[tV];
+           if (pV.isValid(VV)) return pV.process(VV, XV, PV)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L39-L40` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L322-L325) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L39-L40)

```diff
-       attachInput(FF) {
-         this.attachedToElement && FF.attachControl(this.noPreventDefault)
+     }
+     class IV extends tV {
+       isValid(VV) {
+         return this.testExpression.isTrue(VV)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L42-L46` → after: `L327-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L327-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L327-L369) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L42-L46)

```diff
-       attachElement() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           FF = !vF.e.ForceAttachControlToAlwaysPreventDefault && FF, this.attachedToElement = !0, this.noPreventDefault = FF;
-           for (const jF in this.attached) this.attached[jF].attachControl(FF)
+     }
+     class SV {
+       isTrue(VV) {
+         return !0
+       }
+       static postfixToInfix(VV) {
+         const XV = [];
+         for (const PV of VV)
+           if (void 0 === SV._OperatorPriority[PV]) XV.push(PV);
+           else {
+             const VV = XV[XV.length - 1],
+               tV = XV[XV.length - 2];
+             XV.length -= 2, XV.push(`(${tV}${PV}${VV})`)
+           } return XV[XV.length - 1]
+       }
+       static infixToPostfix(VV) {
+ ... (27 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L49-L52` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L407-L413) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L49-L52)

```diff
-       detachElement() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const jF in this.attached) this.attached[jF].detachControl(), FF && (this.attached[jF].camera = null);
-         this.attachedToElement = !1
+     }
+     class cV extends SV {
+       constructor(VV, XV, PV) {
+         super(), this.define = VV, this.operand = XV, this.testValue = PV
+       }
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L54-L58` → after: `L415-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L415-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L415-L437) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L54-L58)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const FF in this.attached) {
-           const jF = this.attached[FF];
-           jF.checkInputs && (this.checkInputs = this._addCheckInputs(jF.checkInputs.bind(jF)))
+       isTrue(VV) {
+         let XV = !1;
+         const PV = parseInt(void 0 != VV[this.define] ? VV[this.define] : this.define),
+           tV = parseInt(void 0 != VV[this.testValue] ? VV[this.testValue] : this.testValue);
+         if (isNaN(PV) || isNaN(tV)) return !1;
+         switch (this.operand) {
+           case ">":
+             XV = PV > tV;
+             break;
+           case "<":
+             XV = PV < tV;
+             break;
+           case "<=":
+             XV = PV <= tV;
+             break;
+           case ">=":
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L61-L62` → after: `L441-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L441-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L441-L485) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+     }
+     var bV = PV(43221),
+       kV = PV(43212);
+     const LV = /defined\s*?\((.+?)\)/g,
+       TV = /defined\s*?\[(.+?)\]/g,
+       wV = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       nV = /__decl__/,
+       eV = /light\{X\}.(\w*)/g,
+       sV = /\{X\}/g,
+       YV = [],
+       UV = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function CV(VV) {
+       VV.processor && VV.processor.initializeShaders && VV.processor.initializeShaders(VV.processingContext)
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L64-L69` → after: `L487-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L487-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L487-L536) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L64-L69)

```diff
-       serialize(FF) {
-         const jF = {};
-         for (const pF in this.attached) {
-           const FF = this.attached[pF],
-             HF = oF.b.Serialize(FF);
-           jF[FF.getClassName()] = HF
+     }
+ 
+     function OV(VV) {
+       const XV = /defined\((.+)\)/.exec(VV);
+       if (XV && XV.length) return new gV(XV[1].trim(), "!" === VV[0]);
+       const PV = ["==", "!=", ">=", "<=", "<", ">"];
+       let tV = "",
+         pV = 0;
+       for (tV of PV)
+         if (pV = VV.indexOf(tV), pV > -1) break;
+       if (-1 === pV) return new gV(VV);
+       const fV = VV.substring(0, pV).trim(),
+         IV = VV.substring(pV + tV.length).trim();
+       return new cV(fV, tV, IV)
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L73-L82` → after: `L539-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L539-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L539-L573) · [Before (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L73-L82)

```diff
-       parse(FF) {
-         const jF = FF.inputsmgr;
-         if (jF) {
-           this.clear();
-           for (const FF in jF) {
-             const pF = WF[FF];
-             if (pF) {
-               const HF = jF[FF],
-                 vF = oF.b.Parse((() => new pF), HF, null);
-               this.add(vF)
+     }
+ 
+     function rV(VV, XV, PV) {
+       for (; VV.canRead;) {
+         VV.lineIndex++;
+         const pV = VV.currentLine;
+         if (pV.indexOf("#") >= 0) {
+           const tV = UV.exec(pV);
+           if (tV && tV.length) {
+             switch (tV[0]) {
+               case "#ifdef": {
+                 const tV = new fV;
+                 XV.children.push(tV);
+                 const IV = FV(pV, 6);
+                 tV.children.push(IV), KV(VV, tV, IV, PV);
+                 break
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L85-L90` → after: `L577-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L577-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L577-L622) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L85-L90)

```diff
-         } else
-           for (const pF in this.attached) {
-             const jF = WF[this.attached[pF].getClassName()];
-             if (jF) {
-               const HF = oF.b.Parse((() => new jF), FF, null);
-               this.remove(this.attached[pF]), this.add(HF)
+         }
+         const IV = new tV;
+         if (IV.line = pV, XV.children.push(IV), "#" === pV[0] && "d" === pV[1]) {
+           const VV = pV.replace(";", "").split(" ");
+           IV.additionalDefineKey = VV[1], 3 === VV.length && (IV.additionalDefineValue = VV[2])
+         }
+       }
+       return !1
+     }
+ 
+     function WV(VV, XV, PV, fV) {
+       const IV = new tV,
+         SV = new pV;
+       return SV.lineIndex = -1, SV.lines = VV.split("\n"), rV(SV, IV, fV), IV.process(XV, PV, fV)
+     }
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L96` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L655) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L96)

```diff
-   43737: (FF, jF, pF) => {
+   43212: (VV, XV, PV) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L98` → after: `L657-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L657-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L657-L661) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L98)

```diff
-       b: () => RF
+       d: () => pV,
+       e: () => fV,
+       f: () => SV,
+       j: () => IV,
+       m: () => gV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L100-L142` → after: `L663-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L663-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L663-L873) · [Before (L100-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L100-L142)

```diff
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(42701),
-       WF = pF(39410),
-       tF = pF(42807),
-       KF = pF(43248),
-       zF = pF(39443),
-       CF = pF(39429),
-       qF = pF(42835),
-       gF = pF(42641),
-       iF = pF(41093),
-       lF = pF(42853),
-       sF = pF(40227),
-       ZF = pF(42895);
-     var yF = pF(42709);
-     let JF = !1;
- ... (27 more removed lines; see GitHub link above)
+     var tV = PV(43221);
+     const pV = {};
+ 
+     function fV(VV, XV) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (XV ? XV + "\n" : "") + VV
+     }
+ 
+     function IV(VV, XV, PV, fV, IV, SV, gV) {
+       const jV = gV || pV.loadFile;
+       if (!jV) throw (0, tV.l)("FileTools");
+       return jV(VV, XV, PV, fV, IV, SV)
+     }
+ 
+     function SV(VV, XV, PV, tV) {
+       if (VV) return XV ? VV.IS_NDC_HALF_ZRANGE = "" : delete VV.IS_NDC_HALF_ZRANGE, PV ? VV.USE_REVERSE_DEPTHBUFFER = "" : delete VV.USE_REVERSE_DEPTHBUFFER, void(tV ? VV.USE_EXACT_SRGB_CONVERSIONS = "" : delete VV.USE_EXACT_SRGB_CONVERSIONS);
+       {
+ ... (195 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L144-L145` → after: `L875-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L875-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L875-L888) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L144-L145)

```diff
-           set rotationY(FF) {
-             this._rotationY = FF, this.setReflectionTextureMatrix(WF.e.RotationY(this._rotationY))
+         }.ExponentialBackoff(),
+         BaseUrl: "",
+         CorsBehavior: "anonymous",
+         PreprocessUrl: VV => VV,
+         ScriptBaseUrl: "",
+         ScriptPreprocessUrl: VV => VV,
+         CleanUrl: VV => VV = VV.replace(/#/gm, "%23")
+       },
+       YV = (VV, XV) => {
+         if ((!VV || 0 !== VV.indexOf("data:")) && sV.CorsBehavior)
+           if ("string" === typeof sV.CorsBehavior || sV.CorsBehavior instanceof String) XV.crossOrigin = sV.CorsBehavior;
+           else {
+             const PV = sV.CorsBehavior(VV);
+             PV && (XV.crossOrigin = PV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L147-L148` → after: `L890-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L890-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L890-L906) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L147-L148)

```diff
-           get rotationY() {
-             return this._rotationY
+       },
+       UV = {
+         getRequiredSize: null
+       },
+       CV = function(VV, XV, PV, pV) {
+         let fV, SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
+           ZV = arguments.length > 5 ? arguments[5] : void 0,
+           cV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : jV.c.LastCreatedEngine;
+         if ("undefined" === typeof HTMLImageElement && !cV?._features.forceBitmapOverHTMLImageElement) return PV("LoadImage is only supported in web or BabylonNative environments."), null;
+         if (cV?._features.forceBitmapOverHTMLImageElement && "string" !== typeof VV && "undefined" !== typeof Blob) {
+           let tV;
+           if (VV instanceof Blob) tV = VV;
+           else {
+             const XV = VV instanceof ArrayBuffer ? VV : (0, LV.k)(VV);
+             tV = new Blob([XV], {
+               type: SV
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L150-L151` → after: `L908-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L908-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L908-L928) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L150-L151)

```diff
-           get noMipmap() {
-             return this._noMipmap
+           return cV.createImageBitmap(tV, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...ZV
+           }).then(XV).catch((XV => {
+             PV && PV("Error while trying to load image: " + VV, XV)
+           })), null
+         }
+         let bV = !1;
+         if (VV instanceof ArrayBuffer || ArrayBuffer.isView(VV))
+           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
+             let XV;
+             XV = VV instanceof ArrayBuffer ? VV : (0, LV.k)(VV), fV = URL.createObjectURL(new Blob([XV], {
+               type: SV
+             })), bV = !0
+           } else fV = `data:${SV};base64,` + (0, gV.g)(VV);
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L153-L154` → after: `L930-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L930-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L930-L961) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L153-L154)

```diff
-           get forcedExtension() {
-             return this._forcedExtension
+         };
+         if (cV?._features.forceBitmapOverHTMLImageElement) return EV(fV, (tV => {
+           cV.createImageBitmap(new Blob([tV], {
+             type: SV
+           }), {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...ZV
+           }).then((VV => {
+             XV(VV), bV && URL.revokeObjectURL(fV)
+           })).catch((XV => {
+             PV && PV("Error while trying to load image: " + VV, XV)
+           }))
+         }), void 0, pV || void 0, !0, ((VV, XV) => {
+           kV(XV)
+         })), null;
+ ... (16 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L156-L243` → after: `L963-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L963-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L963-L967) · [Before (L156-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L156-L243)

```diff
-           constructor(FF, jF) {
-             let pF, oF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               vF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               tF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               zF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               qF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-               RF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
-               DF = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-               hF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-               bF = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-               OF = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
-               YF = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
-               XF = arguments.length > 13 ? arguments[13] : void 0,
-               UF = arguments.length > 14 ? arguments[14] : void 0;
-             super(jF), this._delayedOnLoad = (0, HF.k)(this, QF), this.onLoadObservable = new CF.d, this.url = (0, HF.k)(this, mF, void 0), this.boundingBoxPosition = ((0, HF.k)(this, IF), (0, HF.k)(this, MF, WF.q.Zero())), this._boundingBoxSize = (0, HF.k)(this, TF), this._rotat … [truncated]
-               let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
- ... (72 more removed lines; see GitHub link above)
+         }), wV.push({
+           target: TV,
+           name: "error",
+           handler: VV => {
+             nV(), kV(VV), bV && TV.src && URL.revokeObjectURL(TV.src)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L245-L246` → after: `L969-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L969-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L969-L976) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L245-L246)

```diff
-           getClassName() {
-             return "CubeTexture"
+         }), wV.push({
+           target: document,
+           name: "securitypolicyviolation",
+           handler: VV => {
+             if (VV.blockedURI !== TV.src || "gc" === VV.disposition) return;
+             nV();
+             const XV = new Error(`CSP violation of policy ${VV.effectiveDirective} ${VV.blockedURI}. Current policy is ${VV.originalPolicy}`);
+             jV.c.UseFallbackTexture = !1, kV(XV), bV && TV.src && URL.revokeObjectURL(TV.src), TV.src = ""
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L248-L266` → after: `L978-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L978-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L978-L1013) · [Before (L248-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L248-L266)

```diff
-           updateURL(FF) {
-             let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-               HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-               tF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               KF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
-             this.name && !this.name.startsWith("data:") || (this.name = FF), this.url = FF, jF && (this._forcedExtension = jF);
-             const zF = FF.lastIndexOf("."),
-               CF = jF || (zF > -1 ? FF.substring(zF).toLowerCase() : ""),
-               qF = 0 === CF.indexOf(".dds"),
-               gF = 0 === CF.indexOf(".env"),
-               iF = 0 === CF.indexOf(".basis");
-             if (gF ? (this.gammaSpace = !1, this._prefiltered = !1, this.anisotropicFilteringLevel = 1) : (this._prefiltered = HF, HF && (this.gammaSpace = !1, this.anisotropicFilteringLevel = 1)), tF) this._files = tF;
- ... (3 more removed lines; see GitHub link above)
+         }), (() => {
+           for (const VV of wV) VV.target.addEventListener(VV.name, VV.handler)
+         })();
+         const eV = "blob:" === fV.substring(0, 5),
+           CV = "data:" === fV.substring(0, 5),
+           lV = () => {
+             eV || CV || !tV.e.IsCustomRequestAvailable ? TV.src = fV : EV(fV, ((VV, XV, PV) => {
+               const tV = new Blob([VV], {
+                   type: !SV && PV ? PV : SV
+                 }),
+                 pV = URL.createObjectURL(tV);
+               bV = !0, TV.src = pV
+             }), void 0, pV || void 0, !0, ((VV, XV) => {
+               kV(XV)
+             }))
+           },
+ ... (20 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L270-L285` → after: `L1016-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1016-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1016-L1056) · [Before (L270-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L270-L285)

```diff
-           delayLoad(FF) {
-             4 === this.delayLoadState && (FF && (this._forcedExtension = FF), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
-           }
-           getReflectionTextureMatrix() {
-             return this._textureMatrix
-           }
-           setReflectionTextureMatrix(FF) {
-             if (FF.updateFlag === this._textureMatrix.updateFlag) return;
-             if (FF.isIdentity() !== this._textureMatrix.isIdentity() && this.TE()?.markAllMaterialsAsDirty(1, (FF => -1 !== FF.getActiveTextures().indexOf(this))), this._textureMatrix = FF, !this.TE()?.useRightHandedSystem) return;
-             const jF = WF.m.wl[0],
-               pF = WF.m.Quaternion[0],
-               HF = WF.m.wl[1];
-             this._textureMatrix.decompose(jF, pF, HF), pF.z *= -1, pF.w *= -1, WF.e.ComposeToRef(jF, pF, HF, this._textureMatrixRefraction)
-           }
-           getRefractionTextureMatrix() {
-             return this.TE()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
+           lV()
+         }
+         return TV
+       },
+       lV = (VV, XV, PV, tV, pV) => {
+         const IV = new FileReader,
+           SV = {
+             onCompleteObservable: new fV.b,
+             abort: () => IV.abort()
+           };
+         return IV.onloadend = () => SV.onCompleteObservable.notifyObservers(SV), pV && (IV.onerror = () => {
+           pV(new eV(`Unable to read ${VV.name}`, VV))
+         }), IV.onload = VV => {
+           XV(VV.target.result)
+         }, PV && (IV.onprogress = PV), tV ? IV.readAsArrayBuffer(VV) : IV.readAsText(VV), SV
+       },
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L287-L292` → after: `L1058-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1058-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1058-L1078) · [Before (L287-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L287-L292)

```diff
-           _loadTexture() {
-             let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-               jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             const pF = this.TE(),
-               HF = this._texture;
-             this._texture = this._getFromCache(this.url, this._noMipmap, void 0, void 0, this._useSRGBBuffer, this.isCube);
+           return kV.b.SetImmediate((() => {
+             VV.onCompleteObservable.notifyObservers(VV)
+           })), VV
+         }
+         return OV(ZV, ((VV, PV) => {
+           XV(VV, PV?.responseURL, PV?.getResponseHeader("content-type"))
+         }), PV, tV, pV, gV ? VV => {
+           gV(VV.request, new wV(VV.message, VV.request))
+         } : void 0, jV)
+       },
+       OV = (VV, XV, PV, IV, SV, gV, ZV) => {
+         null !== IV && (IV ?? (IV = jV.c.LastCreatedScene?.offlineProvider)), VV = sV.CleanUrl(VV), VV = sV.PreprocessUrl(VV);
+         const cV = sV.BaseUrl + VV;
+         let kV = !1;
+         const LV = {
+             onCompleteObservable: new fV.b,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L294` → after: `L1080-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1080-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1080-L1090) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L294)

```diff
-                 this.onLoadObservable.notifyObservers(this), HF && (HF.dispose(), this.TE()?.markAllMaterialsAsDirty(1)), FF && FF()
+               fV && (PV && fV.removeEventListener("progress", PV), VV && fV.removeEventListener("readystatechange", VV), fV.removeEventListener("loadend", TV))
+             };
+             let TV = () => {
+               jV(), LV.onCompleteObservable.notifyObservers(LV), LV.onCompleteObservable.clear(), PV = void 0, VV = null, TV = null, gV = void 0, ZV = void 0, XV = void 0
+             };
+             LV.abort = () => {
+               kV = !0, TV && TV(), fV && fV.readyState !== (XMLHttpRequest.DONE || 4) && fV.abort(), null !== IV && (clearTimeout(IV), IV = null), fV = null
+             };
+             const wV = VV => {
+                 const XV = VV.message || "Unknown error";
+                 gV && fV ? gV(new nV(XV, fV)) : bV.d.Error(XV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L296-L300` → after: `L1092-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1092-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1092-L1121) · [Before (L296-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L296-L300)

```diff
-               WF = (FF, pF) => {
-                 this._loadingError = !0, this._errorObject = {
-                   message: FF,
-                   exception: pF
-                 }, jF && jF(FF, pF), KF.g.OnTextureLoadErrorObservable.notifyObservers(this)
+               eV = bV => {
+                 if (fV) {
+                   if (fV.open("GET", cV), ZV) try {
+                     ZV(fV)
+                   } catch (LV) {
+                     return void wV(LV)
+                   }
+                   SV && (fV.responseType = "arraybuffer"), PV && fV.addEventListener("progress", PV), TV && fV.addEventListener("loadend", TV), VV = () => {
+                     if (!kV && fV && fV.readyState === (XMLHttpRequest.DONE || 4)) {
+                       if (VV && fV.removeEventListener("readystatechange", VV), fV.status >= 200 && fV.status < 300 || 0 === fV.status && (!(0, pV.k)() || KV())) {
+                         const VV = SV ? fV.response : fV.responseText;
+                         if (null !== VV) {
+                           try {
+                             XV && XV(VV, fV)
+                           } catch (LV) {
+                             wV(LV)
+ ... (14 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L302-L425` → after: `L1123-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1123-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1123-L1127) · [Before (L302-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L302-L425)

```diff
-             this._texture ? this._texture.isReady ? vF.e.SetImmediate((() => oF())) : this._texture.onLoadedObservable.add((() => oF())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, pF, this._lodScale, this._lodOffset, FF, WF, th … [truncated]
-           }
-           clone() {
-             let jF = 0;
-             const pF = this.irradianceTexture,
-               HF = qF.b.Clone((() => {
-                 const pF = new FF(this.url, this.TE() || this._getEngine(), this._extensions, this._noMipmap, this._files);
-                 return jF = pF.uniqueId, pF
-               }), this);
-             return HF.uniqueId = jF, pF && !this.irradianceTexture && (this.irradianceTexture = pF), HF
-           }
-         }, (() => {
-           const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(XF[Symbol.metadata] ?? null) : void 0;
-           jF = [(0, oF.I)()], pF = [(0, oF.F)()], zF = [(0, oF.F)()], RF = [(0, oF.I)("rotationY")], DF = [(0, oF.I)("files")], hF = [(0, oF.I)("forcedExtension")], bF = [(0, oF.I)("extensions")], OF = [(0, oF.r)("textureMatrix")], YF = [(0, oF.r)("textureMatrixRefraction")], (0, … [truncated]
-             kind: "getter",
-             name: "boundingBoxSize",
- ... (108 more removed lines; see GitHub link above)
+             eV(0)
+           };
+         if (IV && IV.enableSceneOffline && !VV.startsWith("blob:")) {
+           const tV = VV => {
+               VV && VV.status > 400 ? gV && gV(VV) : TV()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L427-L436` → after: `L1129-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1129-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1129-L1183) · [Before (L427-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L427-L436)

```diff
-             metadata: vF
-           }, BF, AF), vF && Object.defineProperty(FF, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: vF
-           })
-         })(), FF
-       })(),
-       DF = !1;
+             pV = () => {
+               IV && IV.loadFile(sV.BaseUrl + VV, (VV => {
+                 !kV && XV && XV(VV), LV.onCompleteObservable.notifyObservers(LV)
+               }), PV ? VV => {
+                 !kV && PV && PV(VV)
+               } : void 0, tV, SV)
+             };
+           IV.open(pV, tV)
+         } else TV();
+         return LV
+       },
+       FV = VV => {
+         const {
+           match: XV,
+           type: PV
+         } = WV(VV);
+ ... (39 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L438-L441` → after: `L1185-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1185-L1186) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L438-L441)

```diff
-     function hF(FF, jF, pF) {
-       let HF = "";
-       for (const oF of FF) HF += oF;
-       return new RF(HF, jF, null, pF, FF)
+     function dV(VV) {
+       return (0, gV.b)(VV.split(",")[1])
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L444-L450` → after: `L1237-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1237-L1238) · [Before (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L444-L450)

```diff
-     function bF(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const oF = jF.useDelayedTextureLoading;
-       jF.useDelayedTextureLoading = !1;
-       const vF = new RF(FF, jF, null, !1, null, null, null, void 0, !0, pF, HF);
-       return jF.useDelayedTextureLoading = oF, vF
+     function vV() {
+       uV || (uV = !0, zV(dV, aV, sV, rV, KV, EV, CV, lV, OV, YV), ZV.d.loadFile = EV, ZV.d.loadImage = CV, cV.m.loadFile = EV)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L453-L464` → after: `L1249-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1249-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1249-L1297) · [Before (L453-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L453-L464)

```diff
-     function OF(FF, jF, pF) {
-       const HF = qF.b.Parse((() => {
-         let HF = !1;
-         return FF.prefiltered && (HF = FF.prefiltered), new RF(pF + (FF.url ?? FF.name), jF, FF.extensions, !1, FF.files || null, null, null, void 0, HF, FF.forcedExtension)
-       }), FF, jF);
-       if (FF.boundingBoxPosition && (HF.boundingBoxPosition = WF.q.FromArray(FF.boundingBoxPosition)), FF.boundingBoxSize && (HF.boundingBoxSize = WF.q.FromArray(FF.boundingBoxSize)), FF.animations)
-         for (let oF = 0; oF < FF.animations.length; oF++) {
-           const jF = FF.animations[oF],
-             pF = (0, zF.c)("BABYLON.Animation");
-           pF && HF.animations.push(pF.Parse(jF))
-         }
-       return HF
+     function pV() {
+       if (tV) return tV;
+       const VV = new ArrayBuffer(4),
+         XV = new Float32Array(VV),
+         PV = new Uint32Array(VV),
+         pV = new Uint32Array(512),
+         fV = new Uint32Array(512);
+       for (let tV = 0; tV < 256; ++tV) {
+         const VV = tV - 127;
+         VV < -24 ? (pV[tV] = 0, pV[256 | tV] = 32768, fV[tV] = 24, fV[256 | tV] = 24) : VV < -14 ? (pV[tV] = 1024 >> -VV - 14, pV[256 | tV] = 1024 >> -VV - 14 | 32768, fV[tV] = -VV - 1, fV[256 | tV] = -VV - 1) : VV <= 15 ? (pV[tV] = VV + 15 << 10, pV[256 | tV] = VV + 15 << 10 | 3 … [truncated]
+       }
+       const IV = new Uint32Array(2048),
+         SV = new Uint32Array(64),
+         gV = new Uint32Array(64);
+       for (let tV = 1; tV < 1024; ++tV) {
+         let VV = tV << 13,
+ ... (33 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L468` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1300) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L468)

```diff
-   43784: (FF, jF, pF) => {
+   43399: (VV, XV, PV) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L470` → after: `L1302-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1302-L1304) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L470)

```diff
-       d: () => zF
+       b: () => fV,
+       e: () => pV,
+       g: () => tV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L472-L506` → after: `L1306-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1306-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1306-L1333) · [Before (L472-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L472-L506)

```diff
-     var HF = pF(41093),
-       oF = pF(43248),
-       vF = pF(42745),
-       WF = pF(42657),
-       tF = pF(42641);
-     let KF = !1;
-     class zF extends oF.g {
-       constructor(FF, jF, pF) {
-         let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           zF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           CF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 5,
-           qF = arguments.length > 6 ? arguments[6] : void 0;
-         const gF = !pF || pF._isScene;
-         super(null, gF ? pF : pF?.CZ, gF ? !HF : pF, qF, zF, void 0, void 0, void 0, void 0, CF), KF || (KF = !0, WF.ThinEngine.prototype.createDynamicTexture = function(FF, jF, pF, HF) {
-           const oF = new tF.d(this, 4);
-           return oF.baseWidth = FF, oF.baseHeight = jF, pF && (FF = this.needPOTTextures ? (0, vF.f)(FF, this._caps.maxTextureSize) : FF, jF = this.needPOTTextures ? (0, vF.f)(jF, this._caps.maxTextureSize) : jF), oF.width = FF, oF.height = jF, oF.isReady = !1, oF.generateMipMaps … [truncated]
- ... (19 more removed lines; see GitHub link above)
+     const tV = VV => {
+         const XV = ArrayBuffer.isView(VV) ? new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength) : new Uint8Array(VV);
+         return "function" === typeof XV.toBase64 ? XV.toBase64() : function(VV) {
+           const XV = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
+           let PV, tV, pV, fV, IV, SV, gV, jV = "",
+             ZV = 0;
+           for (; ZV < VV.length;) PV = VV[ZV++], tV = ZV < VV.length ? VV[ZV++] : Number.NaN, pV = ZV < VV.length ? VV[ZV++] : Number.NaN, fV = PV >> 2, IV = (3 & PV) << 4 | tV >> 4, SV = (15 & tV) << 2 | pV >> 6, gV = 63 & pV, isNaN(tV) ? SV = gV = 64 : isNaN(pV) && (gV = 64), j … [truncated]
+           return jV
+         }(XV)
+       },
+       pV = VV => atob(VV),
+       fV = VV => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(VV).buffer : function(VV) {
+         const XV = pV(VV),
+           PV = XV.length,
+           tV = new Uint8Array(new ArrayBuffer(PV));
+         for (let pV = 0; pV < PV; pV++) tV[pV] = XV.charCodeAt(pV);
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L508` → after: `L1335-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1335-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1335-L1401) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L508)

```diff
-           FF.width || 0 === FF.width ? this._texture = iF.createDynamicTexture(FF.width, FF.height, HF, zF) : this._texture = iF.createDynamicTexture(jF, jF, HF, zF)
+           tV = [];
+           for (const XV of VV) XV()
+         }), 1), tV.push(VV)
+       }
+     }
+ 
+     function fV(VV, XV, PV) {
+       try {
+         if (VV()) return XV(), !0
+       } catch (tV) {
+         return PV?.(tV), !0
+       }
+       return !1
+     }
+     const IV = function(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+ ... (51 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L513-L514` → after: `L1404-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1404-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1404-L1440) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L513-L514)

```diff
-       getClassName() {
-         return "DynamicTexture"
+       static async FetchAsync(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const PV = XV.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: pV,
+             headers: fV
+           } = tV._CollectCustomizations(tV._CleanUrl(VV), XV.headers ?? {});
+           return await fetch(pV, {
+             method: PV,
+             headers: fV,
+             body: XV.body ?? void 0
+           })
+         }
+         return await new Promise(((pV, fV) => {
+           const IV = new tV;
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L516-L517` → after: `L1442-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1442-L1443) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L516-L517)

```diff
-       get canRescale() {
-         return !0
+       get requestURL() {
+         return this._requestURL
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L519-L520` → after: `L1445-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1445-L1446) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L519-L520)

```diff
-       _recreate(FF) {
-         this._canvas.width = FF.width, this._canvas.height = FF.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(FF.width, FF.height, this._generateMipMaps, this.samplingMode)
+       get onprogress() {
+         return this._xhr.onprogress
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L522-L524` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1448-L1449) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L522-L524)

```diff
-       scale(FF) {
-         const jF = this.getSize();
-         jF.width *= FF, jF.height *= FF, this._recreate(jF)
+       set onprogress(VV) {
+         this._xhr.onprogress = VV
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L526-L528` → after: `L1451-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1451-L1452) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L526-L528)

```diff
-       scaleTo(FF, jF) {
-         const pF = this.getSize();
-         pF.width = FF, pF.height = jF, this._recreate(pF)
+       get readyState() {
+         return this._xhr.readyState
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L530-L531` → after: `L1454-L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1454-L1455) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L530-L531)

```diff
-       getContext() {
-         return this._context
+       get status() {
+         return this._xhr.status
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L533-L535` → after: `L1457-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1457-L1458) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L533-L535)

```diff
-       clear(FF) {
-         const jF = this.getSize();
-         FF && (this._context.fillStyle = FF), this._context.clearRect(0, 0, jF.width, jF.height)
+       get statusText() {
+         return this._xhr.statusText
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L537-L540` → after: `L1460-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1460-L1461) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L537-L540)

```diff
-       update(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === FF || FF, jF, this._format || void 0, void 0, pF)
+       get response() {
+         return this._xhr.response
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L542-L553` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1463-L1464) · [Before (L542-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L542-L553)

```diff
-       drawText(FF, jF, pF, HF, oF, vF, WF) {
-         let tF = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
-         const KF = this.getSize();
-         if (vF && (this._context.fillStyle = vF, this._context.fillRect(0, 0, KF.width, KF.height)), this._context.font = HF, null === jF || void 0 === jF) {
-           const pF = this._context.measureText(FF);
-           jF = (KF.width - pF.width) / 2
-         }
-         if (null === pF || void 0 === pF) {
-           const FF = parseInt(HF.replace(/\D/g, ""));
-           pF = KF.height / 2 + FF / 3.65
-         }
-         this._context.fillStyle = oF || "", this._context.fillText(FF, jF, pF), tF && this.update(WF)
+       get responseURL() {
+         return this._xhr.responseURL
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L555-L556` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1466-L1467) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L555-L556)

```diff
-       dispose() {
-         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+       get responseText() {
+         return this._xhr.responseText
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L558-L563` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1469-L1470) · [Before (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L558-L563)

```diff
-       clone() {
-         const FF = this.TE();
-         if (!FF) return this;
-         const jF = this.getSize(),
-           pF = new zF(this.name, jF, FF, this._generateMipMaps);
-         return pF.hasAlpha = this.hasAlpha, pF.level = this.level, pF.wrapU = this.wrapU, pF.wrapV = this.wrapV, pF
+       get responseType() {
+         return this._xhr.responseType
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L565-L569` → after: `L1472-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1472-L1473) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L565-L569)

```diff
-       serialize() {
-         const FF = this.TE();
-         FF && !FF.isReady() && HF.e.Warn("The scene must be ready before serializing the dynamic texture");
-         const jF = super.serialize();
-         return zF._IsCanvasElement(this._canvas) && (jF.base64String = this._canvas.toDataURL()), jF.invertY = this._invertY, jF.samplingMode = this.samplingMode, jF
+       set responseType(VV) {
+         this._xhr.responseType = VV
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L571-L572` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1475-L1476) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L571-L572)

```diff
-       static _IsCanvasElement(FF) {
-         return void 0 !== FF.toDataURL
+       get timeout() {
+         return this._xhr.timeout
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L574-L575` → after: `L1478-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1478-L1479) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L574-L575)

```diff
-       _rebuild() {
-         this.update()
+       set timeout(VV) {
+         this._xhr.timeout = VV
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L577-L586` → after: `L1481-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1481-L1482) · [Before (L577-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L577-L586)

```diff
-     }
-   },
-   43756: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => oF
-     });
-     var HF = pF(43248);
-     class oF extends HF.g {
-       get depth() {
-         return this._depth
+       addEventListener(VV, XV, PV) {
+         this._xhr.addEventListener(VV, XV, PV)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L588-L595` → after: `L1484-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1484-L1485) · [Before (L588-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L588-L595)

```diff
-       constructor(FF, jF, pF, oF, vF, WF) {
-         let tF = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           KF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           zF = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : HF.g.TRILINEAR_SAMPLINGMODE,
-           CF = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           qF = arguments.length > 10 ? arguments[10] : void 0,
-           gF = arguments.length > 11 ? arguments[11] : void 0;
-         super(null, WF, !tF, KF), this.format = vF, this._texture = WF.Gl().createRawTexture2DArray(FF, jF, pF, oF, vF, tF, KF, zF, null, CF, qF ?? 0, gF), this._depth = oF, this.is2DArray = !0
+       removeEventListener(VV, XV, PV) {
+         this._xhr.removeEventListener(VV, XV, PV)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L597-L598` → after: `L1487-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1487-L1488) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L597-L598)

```diff
-       update(FF) {
-         this.updateMipLevel(FF, 0)
+       abort() {
+         this._xhr.abort()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L600-L601` → after: `L1490-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1490-L1491) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L600-L601)

```diff
-       updateMipLevel(FF, jF) {
-         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, FF, this._texture.format, this._texture.invertY, null, this._texture.type, jF)
+       send(VV) {
+         this._xhr.send(VV)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L603-L604` → after: `L1493-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1493-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1493-L1505) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L603-L604)

```diff
-       static CreateRGBATexture(FF, jF, pF, HF, vF) {
-         return new oF(FF, jF, pF, HF, 5, vF, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
+       open(VV, XV, PV) {
+         const {
+           url: pV,
+           headers: fV
+         } = tV._CollectCustomizations(XV, PV);
+         this._requestURL = tV._CleanUrl(pV), this._xhr.open(VV, this._requestURL, !0);
+         for (const tV in fV) this._xhr.setRequestHeader(tV, fV[tV])
+       }
+       setRequestHeader(VV, XV) {
+         this._xhr.setRequestHeader(VV, XV)
+       }
+       getResponseHeader(VV) {
+         return this._xhr.getResponseHeader(VV)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L607-L620` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L1508) · [Before (L607-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L607-L620)

```diff
-   },
-   43748: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => HF.d
-     });
-     var HF = pF(43145);
-     (0, HF.g)()
-   },
-   42903: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => HF.e
-     });
-     var HF = pF(42907);
-     (0, HF.d)()
+     tV.CustomRequestHeaders = {}, tV.CustomRequestModifiers = new Array, tV.SkipRequestModificationForBabylonCDN = !0
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L4)

```diff
-   43001: (FF, jF, pF) => {
+   43446: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L521` → after: `L8-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L243) · [Before (L8-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L521)

```diff
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(39410),
-       WF = pF(43010),
-       tF = pF(43030),
-       KF = pF(42978),
-       zF = pF(42910);
-     let CF = (() => {
-       var FF;
-       let jF, pF, WF, tF, CF, qF, gF, iF, lF, sF, ZF, yF = [],
-         JF = [],
-         RF = [],
-         DF = [],
-         hF = [],
-         bF = [],
-         OF = [],
- ... (498 more removed lines; see GitHub link above)
+     var tV = PV(41666),
+       pV = PV(40011);
+     class fV {
+       static Instantiate(VV) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[VV]) return this.RegisteredExternalClasses[VV];
+         const XV = (0, pV.d)(VV);
+         if (XV) return XV;
+         tV.d.Warn(VV + " not found, you may have missed an import.");
+         const PV = VV.split(".");
+         let fV = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let tV = 0, pV = PV.length; tV < pV; tV++) fV = fV[PV[tV]];
+         return "function" !== typeof fV ? null : fV
+       }
+     }
+     fV.RegisteredExternalClasses = {}
+   },
+ ... (220 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L523-L529` → after: `L245-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L245-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L245-L279) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.OjF(0), this._rotateRelative.OjF(0), this._moveScene.OjF(0), this._updateCamera(), this.camera.TE().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const FF = vF.e.Zero();
-           this.camera.getViewMatrix().invertToRef(FF);
-           const jF = vF.q.Zero();
-           vF.q.TransformNormalToRef(this._moveRelative, FF, jF), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(jF), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+         return VV
+       }
+       static GetBabylonScriptURL(VV, XV) {
+         if (!VV) return "";
+         if (VV.startsWith(tV._DefaultCdnUrl))
+           if (tV.ScriptBaseUrl) {
+             const XV = tV.ScriptBaseUrl.endsWith("/") ? tV.ScriptBaseUrl.slice(0, -1) : tV.ScriptBaseUrl;
+             VV = VV.replace(tV._DefaultCdnUrl, XV)
+           } else if (tV._CdnVersion) {
+           const XV = `${tV._DefaultCdnUrl}/v${tV._CdnVersion}`;
+           VV.startsWith(XV) || (VV = VV.replace(tV._DefaultCdnUrl, XV))
+         }
+         return VV = tV.ScriptPreprocessUrl(VV), XV && !tV.IsAbsoluteUrl(VV) && (VV = tV.GetAbsoluteUrl(VV)), VV
+       }
+       static LoadBabylonScript(VV, XV, PV, pV) {
+         VV = tV.GetBabylonScriptURL(VV), tV.LoadScript(VV, XV, PV)
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L531-L532` → after: `L281-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L281-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L281-L347) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L531-L532)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+       }
+       static _LoadScriptWeb(VV, XV, PV, tV) {
+         let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
+           try {
+             importScripts(VV), XV && XV()
+           } catch (gV) {
+             PV?.(`Unable to load script '${VV}' in worker`, gV)
+           }
+           return
+         }
+         if (!(0, fV.k)()) return void PV?.(`Cannot load script '${VV}' outside of a window or a worker`);
+         const IV = document.getElementsByTagName("head")[0],
+           SV = document.createElement("script");
+         pV ? (SV.setAttribute("type", "module"), SV.innerText = VV) : (SV.setAttribute("type", "text/javascript"), SV.setAttribute("src", VV)), tV && (SV.id = tV), SV.onload = () => {
+           XV && XV()
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L534-L557` → after: `L349-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L349-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L349-L356) · [Before (L534-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L534-L557)

```diff
-         _updateCameraProperty(FF, jF, pF) {
-           if (0 === FF) return;
-           if (null === jF || null === pF) return;
-           let HF = null;
-           switch (jF) {
-             case ZF.MoveRelative:
-               HF = this._moveRelative;
-               break;
-             case ZF.RotateRelative:
-               HF = this._rotateRelative;
-               break;
-             case ZF.MoveScene:
-               HF = this._moveScene
-           }
-           switch (pF) {
-             case 0:
- ... (8 more removed lines; see GitHub link above)
+       }
+       static UnregisterTopRootEvents(VV, XV) {
+         for (let tV = 0; tV < XV.length; tV++) {
+           const pV = XV[tV];
+           VV.removeEventListener(pV.name, pV.handler);
+           try {
+             VV.parent && VV.parent.removeEventListener(pV.name, pV.handler)
+           } catch (PV) {}
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L559-L687` → after: `L358-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L358-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L358-L403) · [Before (L559-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L559-L687)

```diff
-       }, (() => {
-         const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(iF[Symbol.metadata] ?? null) : void 0;
-         jF = [(0, oF.I)()], pF = [(0, oF.I)()], WF = [(0, oF.I)()], tF = [(0, oF.I)()], KF = [(0, oF.I)()], zF = [(0, oF.I)()], CF = [(0, oF.I)()], qF = [(0, oF.I)()], gF = [(0, oF.I)()], (0, HF.i)(FF, null, jF, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "wheelXMoveRelative" in FF,
-             set: (FF, jF) => {
-               FF.wheelXMoveRelative = jF
-             }
-           },
-           metadata: vF
-         }, null, lF), (0, HF.i)(FF, null, pF, {
-           kind: "setter",
- ... (113 more removed lines; see GitHub link above)
+       }
+       static async DumpFramebuffer(VV, XV, PV, tV) {
+         throw (0, jV.l)("DumpTools")
+       }
+       static DumpData(VV, XV, PV, tV) {
+         throw (0, jV.l)("DumpTools")
+       }
+       static async DumpDataAsync(VV, XV, PV) {
+         throw (0, jV.l)("DumpTools")
+       }
+       static _IsOffScreenCanvas(VV) {
+         return void 0 !== VV.convertToBlob
+       }
+       static ToBlob(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           pV = arguments.length > 3 ? arguments[3] : void 0;
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L689-L713` → after: `L405-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L405-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L405-L419) · [Before (L689-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L689-L713)

```diff
-         attachControl(FF) {
-           FF = zF.l.BackCompatCameraNoPreventDefault(arguments);
-           let jF = null;
-           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
-               this._offsetX = null, this._offsetY = null
-             }, this._pointerInput = pF => {
-               const HF = pF.event,
-                 oF = "mouse" === HF.pointerType || this._isSafari && "undefined" === typeof HF.pointerType;
-               if (this.allowMouse || !oF)
-                 if (pF.type === gF.c.POINTERDOWN) {
-                   if (FF || HF.preventDefault(), this._pointerPressed.push(HF.pointerId), 1 !== this._pointerPressed.length) return;
-                   jF = {
-                     x: HF.clientX,
-                     y: HF.clientY
-                   }
-                 } else if (pF.type === gF.c.POINTERUP) {
- ... (9 more removed lines; see GitHub link above)
+       }
+       static EncodeScreenshotCanvasData(VV, XV) {
+         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           pV = arguments.length > 3 ? arguments[3] : void 0,
+           fV = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof pV && XV) {
+           if (XV) {
+             if (tV._IsOffScreenCanvas(VV)) return void VV.convertToBlob({
+               type: PV,
+               quality: fV
+             }).then((VV => {
+               const PV = new FileReader;
+               PV.readAsDataURL(VV), PV.onloadend = () => {
+                 const VV = PV.result;
+                 XV(VV)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L715-L717` → after: `L421-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L421-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L421-L423) · [Before (L715-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L715-L717)

```diff
-             }), this._observer = this.camera.TE()._inputManager._addCameraPointerObserver(this._pointerInput, gF.c.POINTERDOWN | gF.c.POINTERUP | gF.c.POINTERMOVE), this._onLostFocus) {
-             const FF = this.camera.Gl().getInputElement();
-             FF && FF.addEventListener("blur", this._onLostFocus)
+             }));
+             const pV = VV.toDataURL(PV, fV);
+             XV(pV)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L719-L726` → after: `L425-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L425-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L425-L511) · [Before (L719-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L719-L726)

```diff
-         }
-         detachControl() {
-           if (this._pointerInput) {
-             if (this._observer && (this.camera.TE()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const FF = this.camera.Gl().getInputElement();
-               FF && FF.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
-             }
-             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+         } else this.ToBlob(VV, (function(VV) {
+           VV && tV.DownloadBlob(VV, pV), XV && XV("")
+         }), PV, fV)
+       }
+       static Download(VV, XV) {
+         if ("undefined" === typeof URL) return;
+         const PV = window.URL.createObjectURL(VV),
+           tV = document.createElement("a");
+         document.body.appendChild(tV), tV.style.display = "none", tV.href = PV, tV.download = XV, tV.addEventListener("click", (() => {
+           tV.parentElement && tV.parentElement.removeChild(tV)
+         })), tV.click(), window.URL.revokeObjectURL(PV)
+       }
+       static BackCompatCameraNoPreventDefault(VV) {
+         return "boolean" === typeof VV[0] ? VV[0] : "boolean" === typeof VV[1] && VV[1]
+       }
+       static CreateScreenshot(VV, XV, PV, tV) {
+ ... (71 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L729-L746` → after: `L519-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L519-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L519-L529) · [Before (L729-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L729-L746)

```diff
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const FF = this.camera,
-             jF = FF.movement.input,
-             pF = jF.getEntry("touch", "rotate"),
-             HF = jF.getEntry("touch", "translate"),
-             oF = FF._calculateHandednessMultiplier(),
-             WF = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
-           if (pF) {
-             const jF = pF.sensitivity ?? 1 / this.touchAngularSensibility;
-             FF.cameraRotation.y = this._offsetX * oF * jF, WF && (FF.cameraRotation.x = -this._offsetY * oF * jF)
-           }
-           if (!WF && HF) {
-             const jF = FF._computeLocalCameraSpeed(),
-               pF = HF.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
- ... (2 more removed lines; see GitHub link above)
+       }
+       static get Now() {
+         return gV.d.Now
+       }
+       static GetClassName(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           PV = null;
+         if (!XV && VV.getClassName) PV = VV.getClassName();
+         else {
+           if (VV instanceof Object) {
+             PV = (XV ? VV : Object.getPrototypeOf(VV)).constructor.__bjsclassName__
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L749-L1020` → after: `L533-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L533-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L533-L601) · [Before (L749-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L749-L1020)

```diff
-         getClassName() {
-           return "FreeCameraTouchInput"
-         }
-         getSimpleName() {
-           return "touch"
-         }
-       }, (() => {
-         const vF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         jF = [(0, oF.I)()], pF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
-           kind: "field",
-           name: "touchAngularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "touchAngularSensibility" in FF,
-             get: FF => FF.touchAngularSensibility,
- ... (256 more removed lines; see GitHub link above)
+         return PV
+       }
+       static First(VV, XV) {
+         for (const PV of VV)
+           if (XV(PV)) return PV;
+         return null
+       }
+       static getFullClassName(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           PV = null,
+           tV = null;
+         if (!XV && VV.getClassName) PV = VV.getClassName();
+         else {
+           if (VV instanceof Object) {
+             const pV = XV ? VV : Object.getPrototypeOf(VV);
+             PV = pV.constructor.__bjsclassName__, tV = pV.constructor.__bjsmoduleName__
+ ... (53 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1022-L1033` → after: `L603-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L603-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/306.js#L603-L613) · [Before (L1022-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/306.js#L1022-L1033)

```diff
-             },
-             metadata: vF
-           }, yF, JF), vF && Object.defineProperty(FF, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: vF
-           })
-         })(), FF
-       })(),
-       mF = !1;
-     mF || (mF = !0, (0, XF.d)("BABYLON.FreeCamera", QF))
+             }
+             tV.executeNext()
+           }), fV)
+         }), tV)
+       }
+     }
+     let YV = !1;
+ 
+     function UV() {
+       YV || (YV = !0, nV.Mix = wV.f, nV.IsExponentOfTwo = wV.d, cV.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (121 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L4)

```diff
-   43046: (FF, jF, pF) => {
+   43751: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L6)

```diff
-       d: () => gF
+       c: () => tV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L16` → after: `L8-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L8-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L96) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L16)

```diff
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(39410),
-       WF = pF(39509),
-       tF = pF(43015),
-       KF = pF(42934),
-       zF = pF(39443),
-       CF = pF(42995),
-       qF = pF(42835);
+     let tV = !1
+   },
+   43328: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => LV
+     });
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(39997),
+       IV = PV(39969),
+       SV = PV(39991),
+       gV = PV(40790),
+       jV = PV(43355);
+     class ZV {
+       get wrapU() {
+         return this._wrapU
+ ... (73 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L18-L19` → after: `L98-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L98-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L98-L109) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L18-L19)

```diff
-       var FF, jF;
-       let pF, gF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF = tF.d,
+       var VV;
+       let XV, PV, jV, cV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV, iV, zV, uV = ZV,
+         vV = [],
+         DV = [],
+         BV = [],
+         QV = [],
+         oV = [],
+         hV = [],
+         qV = [],
+         GV = [],
+         JV = [],
+         NV = [],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L42-L43` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L132-L133) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L42-L43)

```diff
-         get range() {
-           return this._range
+         set hasAlpha(VV) {
+           this._hasAlpha = VV
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L45-L46` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L135-L136) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L45-L46)

```diff
-         set range(FF) {
-           this._range = FF, this._inverseSquaredRange = 1 / (this.range * this.range)
+         get hasAlpha() {
+           return this._hasAlpha
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L48-L49` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L138-L139) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L48-L49)

```diff
-         get intensityMode() {
-           return this._intensityMode
+         set getAlphaFromRGB(VV) {
+           this._getAlphaFromRGB !== VV && (this._getAlphaFromRGB = VV, this._scene && this._scene.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L51-L52` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L141-L142) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L51-L52)

```diff
-         set intensityMode(FF) {
-           this._intensityMode = FF, this._computePhotometricScale()
+         get getAlphaFromRGB() {
+           return this._getAlphaFromRGB
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L54-L55` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L144-L145) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L54-L55)

```diff
-         get radius() {
-           return this._radius
+         set coordinatesIndex(VV) {
+           this._coordinatesIndex !== VV && (this._coordinatesIndex = VV, this._scene && this._scene.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L57-L58` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L147-L148) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L57-L58)

```diff
-         set radius(FF) {
-           this._radius = FF, this._computePhotometricScale()
+         get coordinatesIndex() {
+           return this._coordinatesIndex
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L60-L61` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L150-L151) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L60-L61)

```diff
-         get renderPriority() {
-           return (0, HF.b)(this, jF, "f")
+         set coordinatesMode(VV) {
+           this._coordinatesMode !== VV && (this._coordinatesMode = VV, this._scene && this._scene.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L63-L64` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L153-L154) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L63-L64)

```diff
-         set renderPriority(FF) {
-           (0, HF.e)(this, jF, FF, "f")
+         get coordinatesMode() {
+           return this._coordinatesMode
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L66-L67` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L156-L157) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L66-L67)

```diff
-         get shadowEnabled() {
-           return this._shadowEnabled
+         get wrapU() {
+           return this._wrapU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L69-L70` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L159-L160) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L69-L70)

```diff
-         set shadowEnabled(FF) {
-           this._shadowEnabled !== FF && (this._shadowEnabled = FF, this._markMeshesAsLightDirty())
+         set wrapU(VV) {
+           this._wrapU = VV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L72-L73` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L162-L163) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L72-L73)

```diff
-         get includedOnlyMeshes() {
-           return this._includedOnlyMeshes
+         get wrapV() {
+           return this._wrapV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L75-L76` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L165-L166) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L75-L76)

```diff
-         set includedOnlyMeshes(FF) {
-           this._includedOnlyMeshes = FF, this._hookArrayForIncludedOnly(FF)
+         set wrapV(VV) {
+           this._wrapV = VV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L78-L79` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L168-L169) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L78-L79)

```diff
-         get excludedMeshes() {
-           return this._excludedMeshes
+         get isCube() {
+           return this._texture ? this._texture.isCube : this._isCube
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L81-L82` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L171-L172) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L81-L82)

```diff
-         set excludedMeshes(FF) {
-           this._excludedMeshes = FF, this._hookArrayForExcluded(FF)
+         set isCube(VV) {
+           this._texture ? this._texture.isCube = VV : this._isCube = VV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L84-L85` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L174-L175) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L84-L85)

```diff
-         get excludeWithLayerMask() {
-           return this._excludeWithLayerMask
+         get is3D() {
+           return !!this._texture && this._texture.is3D
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L87-L88` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L177-L178) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L87-L88)

```diff
-         set excludeWithLayerMask(FF) {
-           this._excludeWithLayerMask = FF, this._resyncMeshes()
+         set is3D(VV) {
+           this._texture && (this._texture.is3D = VV)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L90-L91` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L180-L181) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L90-L91)

```diff
-         get includeOnlyWithLayerMask() {
-           return this._includeOnlyWithLayerMask
+         get is2DArray() {
+           return !!this._texture && this._texture.is2DArray
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L93-L94` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L183-L184) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L93-L94)

```diff
-         set includeOnlyWithLayerMask(FF) {
-           this._includeOnlyWithLayerMask = FF, this._resyncMeshes()
+         set is2DArray(VV) {
+           this._texture && (this._texture.is2DArray = VV)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L96-L97` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L186-L187) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L96-L97)

```diff
-         get lightmapMode() {
-           return this._lightmapMode
+         get gammaSpace() {
+           return this._texture ? (null === this._texture._gammaSpace && (this._texture._gammaSpace = this._gammaSpace), this._texture._gammaSpace && !this._texture._useSRGBBuffer) : this._gammaSpace
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L99-L100` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L189-L197) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L99-L100)

```diff
-         set lightmapMode(FF) {
-           this._lightmapMode !== FF && (this._lightmapMode = FF, this._markMeshesAsLightDirty())
+         set gammaSpace(VV) {
+           if (this._texture) {
+             if (this._texture._gammaSpace === VV) return;
+             this._texture._gammaSpace = VV
+           } else {
+             if (this._gammaSpace === VV) return;
+             this._gammaSpace = VV
+           }
+           this.xJ()?.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this)))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L102-L103` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L199-L200) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L102-L103)

```diff
-         getViewMatrix(FF) {
-           return null
+         get isRGBD() {
+           return null != this._texture && this._texture._isRGBD
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L105-L106` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L202-L203) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L105-L106)

```diff
-         getProjectionMatrix(FF, jF) {
-           return null
+         set isRGBD(VV) {
+           VV !== this.isRGBD && (this._texture && (this._texture._isRGBD = VV), this.xJ()?.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L108-L109` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L205-L206) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L108-L109)

```diff
-         constructor(pF, oF, vF) {
-           super(pF, oF, !1), this.diffuse = ((0, HF.k)(this, XF), (0, HF.k)(this, QF, new WF.e(1, 1, 1))), this.specular = ((0, HF.k)(this, mF), (0, HF.k)(this, IF, new WF.e(1, 1, 1))), this.falloffType = ((0, HF.k)(this, MF), (0, HF.k)(this, TF, FF.FALLOFF_DEFAULT)), this.intens … [truncated]
+         get noMipmap() {
+           return !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L111-L112` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L208-L209) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L111-L112)

```diff
-         transferTexturesToEffect(FF, jF) {
-           return this
+         get lodGenerationOffset() {
+           return this._texture ? this._texture._lodGenerationOffset : 0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L114-L127` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L211-L212) · [Before (L114-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L114-L127)

```diff
-         _bindLight(FF, jF, pF, HF) {
-           let oF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const vF = FF.toString();
-           let tF = !1;
-           if (this._uniformBuffer.bindToEffect(pF, "Light" + vF), this._renderId !== jF.getRenderId() || this._lastUseSpecular !== HF || !this._uniformBuffer.useUbo) {
-             this._renderId = jF.getRenderId(), this._lastUseSpecular = HF;
-             const FF = this.getScaledIntensity();
-             this.transferToEffect(pF, vF), this.diffuse.scaleToRef(FF, WF.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", WF.k.Color3[0], this.range, vF), HF && (this.specular.scaleToRef(FF, WF.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", WF.k. … [truncated]
-           }
-           if (this.transferTexturesToEffect(pF, vF), jF.shadowsEnabled && this.shadowEnabled && oF) {
-             const FF = this.getShadowGenerator(jF.activeCamera) ?? this.getShadowGenerator();
-             FF && (FF.bindShadowLight(vF, pF), tF = !0)
-           }
-           tF ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
+         set lodGenerationOffset(VV) {
+           this._texture && (this._texture._lodGenerationOffset = VV)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L129-L130` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L214-L215) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L129-L130)

```diff
-         getClassName() {
-           return "Light"
+         get lodGenerationScale() {
+           return this._texture ? this._texture._lodGenerationScale : 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L132-L136` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L217-L218) · [Before (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L132-L136)

```diff
-         toString(FF) {
-           let jF = "Name: " + this.name;
-           if (jF += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
-             for (let pF = 0; pF < this.animations.length; pF++) jF += ", animation[0]: " + this.animations[pF].toString(FF);
-           return jF
+         set lodGenerationScale(VV) {
+           this._texture && (this._texture._lodGenerationScale = VV)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L138-L139` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L220-L221) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L138-L139)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.BX() || this._resyncMeshes()
+         get linearSpecularLOD() {
+           return !!this._texture && this._texture._linearSpecularLOD
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L141-L142` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L223-L224) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L141-L142)

```diff
-         gR(FF) {
-           super.gR(FF), this._resyncMeshes()
+         set linearSpecularLOD(VV) {
+           this._texture && (this._texture._linearSpecularLOD = VV)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L144-L146` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L226-L227) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L144-L146)

```diff
-         getShadowGenerator() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return null === this._shadowGenerators ? null : this._shadowGenerators.get(FF) ?? null
+         get irradianceTexture() {
+           return this._texture ? this._texture._irradianceTexture : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L148-L149` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L229-L230) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L148-L149)

```diff
-         getShadowGenerators() {
-           return this._shadowGenerators
+         set irradianceTexture(VV) {
+           this._texture && (this._texture._irradianceTexture = VV)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L151-L152` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L232-L233) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L151-L152)

```diff
-         getAbsolutePosition() {
-           return vF.q.Zero()
+         get uid() {
+           return this._uid || (this._uid = (0, gV.b)()), this._uid
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L154-L155` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L235-L236) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L154-L155)

```diff
-         canAffectMesh(FF) {
-           return !FF || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(FF)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(FF)) && ((0 === this.includeOnlyWithLayerMask | … [truncated]
+         toString() {
+           return this.name
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L157-L171` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L238-L239) · [Before (L157-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L157-L171)

```diff
-         dispose(FF) {
-           let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._shadowGenerators) {
-             const FF = this._shadowGenerators.values();
-             for (let jF = FF.next(); !0 !== jF.done; jF = FF.next()) {
-               jF.value.dispose()
-             }
-             this._shadowGenerators = null
-           }
-           if (this.TE().stopAnimation(this), this._parentContainer) {
-             const FF = this._parentContainer.lights.indexOf(this);
-             FF > -1 && this._parentContainer.lights.splice(FF, 1), this._parentContainer = null
-           }
-           for (const pF of this.TE().meshes) pF._removeLightSource(this, !0);
-           this._uniformBuffer.dispose(), this.TE().removeLight(this), super.dispose(FF, jF)
+         getClassName() {
+           return "BaseTexture"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L173-L174` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L241-L242) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L173-L174)

```diff
-         getTypeID() {
-           return 0
+         set onDispose(VV) {
+           this._onDisposeObserver && this.HJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.HJ.add(VV)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L176-L177` → after: `L244-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L244-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L244-L251) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L176-L177)

```diff
-         getScaledIntensity() {
-           return this._photometricScale * this.intensity
+         get isBlocking() {
+           return !0
+         }
+         get loadingError() {
+           return this._loadingError
+         }
+         get errorObject() {
+           return this._errorObject
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L179` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L253) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L179)

```diff
-         clone(jF) {
+         constructor(XV) {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L181` → after: `L255-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L255-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L255-L280) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L181)

```diff
-           const HF = FF.GetConstructorFromName(this.getTypeID(), jF, this.TE());
+           super(null), this.uniqueId = ((0, tV.k)(this, vV), (0, tV.k)(this, DV, void 0)), this.name = ((0, tV.k)(this, BV), (0, tV.k)(this, QV, void 0)), this.displayName = ((0, tV.k)(this, oV), (0, tV.k)(this, hV, void 0)), this.metadata = ((0, tV.k)(this, qV), (0, tV.k)(this,  … [truncated]
+         }
+         xJ() {
+           return this._scene
+         }
+         _getEngine() {
+           return this._engine
+         }
+         getTextureMatrix() {
+           return IV.b.IdentityReadOnly
+         }
+         getReflectionTextureMatrix() {
+           return IV.b.IdentityReadOnly
+         }
+         getRefractionTextureMatrix() {
+           return this.getReflectionTextureMatrix()
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L183-L184` → after: `L282-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L282-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L282-L288) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L183-L184)

```diff
-           const oF = qF.b.Clone(HF, this);
-           return jF && (oF.name = jF), pF && (oF.parent = pF), oF.gR(this.isEnabled()), this.onClonedObservable.notifyObservers(oF), oF
+           const SV = IV._getUseSRGBBuffer(!!pV, XV),
+             gV = IV.getLoadedTexturesCache();
+           for (let jV = 0; jV < gV.length; jV++) {
+             const IV = gV[jV];
+             if ((void 0 === pV || SV === IV._useSRGBBuffer) && (void 0 === tV || tV === IV.invertY) && IV.url === VV && IV.generateMipMaps === !XV && (!PV || PV === IV.samplingMode) && (void 0 === fV || fV === IV.isCube)) return IV.incrementReferences(), IV
+           }
+           return null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L186-L190` → after: `L290-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L290-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L290-L324) · [Before (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L186-L190)

```diff
-         serialize() {
-           const FF = qF.b.Serialize(this);
-           if (FF.uniqueId = this.uniqueId, FF.type = this.getTypeID(), this.parent && this.parent._serializeAsParent(FF), this.excludedMeshes.length > 0) {
-             FF.excludedMeshesIds = [];
-             for (const jF of this.excludedMeshes) FF.excludedMeshesIds.push(jF.id)
+         _rebuild() {}
+         clone() {
+           return null
+         }
+         get textureType() {
+           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
+         }
+         get textureFormat() {
+           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
+         }
+         _markAllSubMeshesAsTexturesDirty() {
+           const VV = this.xJ();
+           VV && VV.markAllMaterialsAsDirty(1)
+         }
+         readPixels() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (19 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L192-L194` → after: `L326-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L326-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L326-L343) · [Before (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L192-L194)

```diff
-           if (this.includedOnlyMeshes.length > 0) {
-             FF.includedOnlyMeshesIds = [];
-             for (const jF of this.includedOnlyMeshes) FF.includedOnlyMeshesIds.push(jF.id)
+         }
+         _readPixelsSync() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+             XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+             PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+             pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+           if (!this._texture) return null;
+           const fV = this.getSize();
+           let IV = fV.width,
+             SV = fV.height;
+           const gV = this._getEngine();
+           if (!gV) return null;
+           0 != XV && (IV /= Math.pow(2, XV), SV /= Math.pow(2, XV), IV = Math.round(IV), SV = Math.round(SV));
+           try {
+             return this._texture.isCube ? gV._readTexturePixelsSync(this._texture, IV, SV, VV, XV, PV, tV, pV) : gV._readTexturePixelsSync(this._texture, IV, SV, -1, XV, PV, tV, pV)
+ ... (2 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L198-L200` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L346-L347) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L198-L200)

```diff
-         static GetConstructorFromName(FF, jF, pF) {
-           const HF = tF.d.Construct("Light_Type_" + FF, jF, pF);
-           return HF || null
+         get _lodTextureHigh() {
+           return this._texture ? this._texture._lodTextureHigh : null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L202-L211` → after: `L349-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L349-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L349-L361) · [Before (L202-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L202-L211)

```diff
-         static Parse(jF, pF) {
-           let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-           const oF = FF.GetConstructorFromName(jF.type, jF.name, pF);
-           if (!oF) return null;
-           const vF = qF.b.Parse(oF, jF, pF, HF);
-           if (jF.excludedMeshesIds && (vF._excludedMeshesIds = jF.excludedMeshesIds), jF.includedOnlyMeshesIds && (vF._includedOnlyMeshesIds = jF.includedOnlyMeshesIds), void 0 !== jF.parentId && (vF._waitingParentId = jF.parentId), void 0 !== jF.parentInstanceIndex && (vF._waiti … [truncated]
-             for (let FF = 0; FF < jF.animations.length; FF++) {
-               const pF = jF.animations[FF],
-                 HF = (0, zF.c)("BABYLON.Animation");
-               HF && vF.animations.push(HF.Parse(pF))
+         get _lodTextureMid() {
+           return this._texture ? this._texture._lodTextureMid : null
+         }
+         get _lodTextureLow() {
+           return this._texture ? this._texture._lodTextureLow : null
+         }
+         dispose() {
+           if (this._scene) {
+             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
+             const VV = this._scene.textures.indexOf(this);
+             if (VV >= 0 && this._scene.textures.splice(VV, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
+               const VV = this._parentContainer.textures.indexOf(this);
+               VV > -1 && this._parentContainer.textures.splice(VV, 1), this._parentContainer = null
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L215-L295` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L364) · [Before (L215-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L215-L295)

```diff
-           return jF.autoAnimate && pF.beginAnimation(vF, jF.autoAnimateFrom, jF.autoAnimateTo, jF.autoAnimateLoop, jF.autoAnimateSpeed || 1), void 0 !== jF.isEnabled && vF.gR(jF.isEnabled), vF._onParsed(jF, pF, HF), vF
-         }
-         _onParsed(FF, jF) {}
-         _hookArrayForExcluded(FF) {
-           var jF = this;
-           const pF = FF.push;
-           FF.push = function() {
-             for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
-             const WF = pF.apply(FF, oF);
-             if (jF._clusteredContainer) return WF;
-             for (const FF of oF) FF._resyncLightSource(jF);
-             return WF
-           };
-           const HF = FF.splice;
-           FF.splice = (jF, pF) => {
-             const oF = HF.call(FF, jF, pF ?? FF.length);
- ... (65 more removed lines; see GitHub link above)
+           this.HJ.notifyObservers(this), this.HJ.clear(), this.metadata = null, super.dispose()
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L297-L299` → after: `L366-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L366-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L366-L370) · [Before (L297-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L297-L299)

```diff
-         _reorderLightsInScene() {
-           const FF = this.TE();
-           0 != this._renderPriority && (FF.requireLightSorting = !0), this.TE().sortLightsByPriority()
+         serialize() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (!this.name && !VV) return null;
+           const XV = bV.b.Serialize(this);
+           return bV.b.AppendSerializedAnimations(this, XV), XV
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L301-L302` → after: `L372-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L372-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L372-L384) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L301-L302)

```diff
-         areLightTexturesReady() {
-           return !0
+         static WhenAllReady(VV, XV) {
+           let PV = VV.length;
+           if (0 !== PV)
+             for (let tV = 0; tV < VV.length; tV++) {
+               const pV = VV[tV];
+               if (pV.isReady()) 0 === --PV && XV();
+               else {
+                 const VV = pV.onLoadObservable;
+                 VV ? VV.addOnce((() => {
+                   0 === --PV && XV()
+                 })) : 0 === --PV && XV()
+               }
+             } else XV()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L304-L305` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L386-L387) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L304-L305)

```diff
-         _isReady() {
-           return !0
+         static _IsScene(VV) {
+           return "Scene" === VV.getClassName()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L307` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L389) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L307)

```diff
-       }, jF = new WeakMap, (() => {
+       }, (() => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L309` → after: `L391-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L391-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L391-L461) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L309)

```diff
-         pF = [(0, oF.h)()], gF = [(0, oF.h)()], iF = [(0, oF.I)()], lF = [(0, oF.I)()], sF = [(0, oF.I)()], ZF = [(0, oF.I)()], yF = [(0, oF.I)()], JF = [(0, oF.I)()], RF = [(0, oF.d)("_reorderLightsInScene")], DF = [(0, oF.I)("shadowEnabled")], hF = [(0, oF.I)("excludeWithLayerM … [truncated]
+         XV = [(0, pV.K)()], PV = [(0, pV.K)()], jV = [(0, pV.K)()], cV = [(0, pV.K)()], kV = [(0, pV.K)("hasAlpha")], LV = [(0, pV.K)("getAlphaFromRGB")], TV = [(0, pV.K)()], wV = [(0, pV.K)("coordinatesIndex")], nV = [(0, pV.K)()], eV = [(0, pV.K)("coordinatesMode")], sV = [(0,  … [truncated]
+           kind: "getter",
+           name: "wrapU",
+           static: !1,
+           private: !1,
+           access: {
+             has: VV => "wrapU" in VV,
+             get: VV => VV.wrapU
+           },
+           metadata: fV
+         }, null, vV), (0, tV.j)(VV, null, YV, {
+           kind: "getter",
+           name: "wrapV",
+           static: !1,
+           private: !1,
+           access: {
+ ... (55 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L311` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L463) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L311)

```diff
-           name: "range",
+           name: "lodGenerationScale",
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L315-L316` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L467-L468) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L315-L316)

```diff
-             has: FF => "range" in FF,
-             get: FF => FF.range
+             has: VV => "lodGenerationScale" in VV,
+             get: VV => VV.lodGenerationScale
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L319` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L471) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L319)

```diff
-         }, null, XF), (0, HF.i)(FF, null, ZF, {
+         }, null, vV), (0, tV.j)(VV, null, aV, {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L321` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L473) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L321)

```diff
-           name: "intensityMode",
+           name: "linearSpecularLOD",
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L325-L326` → after: `L477-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L477-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L477-L478) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L325-L326)

```diff
-             has: FF => "intensityMode" in FF,
-             get: FF => FF.intensityMode
+             has: VV => "linearSpecularLOD" in VV,
+             get: VV => VV.linearSpecularLOD
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L329` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L481) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L329)

```diff
-         }, null, XF), (0, HF.i)(FF, null, yF, {
+         }, null, vV), (0, tV.j)(VV, null, iV, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L331` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L483) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L331)

```diff
-           name: "radius",
+           name: "irradianceTexture",
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L335-L336` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L487-L488) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L335-L336)

```diff
-             has: FF => "radius" in FF,
-             get: FF => FF.radius
+             has: VV => "irradianceTexture" in VV,
+             get: VV => VV.irradianceTexture
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L339-L341` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L491-L493) · [Before (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L339-L341)

```diff
-         }, null, XF), (0, HF.i)(FF, null, RF, {
-           kind: "accessor",
-           name: "renderPriority",
+         }, null, vV), (0, tV.j)(null, null, XV, {
+           kind: "field",
+           name: "uniqueId",
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L345-L346` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L497-L498) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L345-L346)

```diff
-             has: FF => "renderPriority" in FF,
-             get: FF => FF.renderPriority,
+             has: VV => "uniqueId" in VV,
+             get: VV => VV.uniqueId,
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L348` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L500) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L348)

```diff
-               FF.renderPriority = jF
+               VV.uniqueId = XV
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L352` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L504) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L352)

```diff
-         }, EF, dF), (0, HF.i)(null, null, pF, {
+         }, DV, BV), (0, tV.j)(null, null, PV, {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L354` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L506) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L354)

```diff
-           name: "diffuse",
+           name: "name",
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L358-L359` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L510-L511) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L358-L359)

```diff
-             has: FF => "diffuse" in FF,
-             get: FF => FF.diffuse,
+             has: VV => "name" in VV,
+             get: VV => VV.name,
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L361` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L513) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L361)

```diff
-               FF.diffuse = jF
+               VV.name = XV
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L365` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L517) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L365)

```diff
-         }, QF, mF), (0, HF.i)(null, null, gF, {
+         }, QV, oV), (0, tV.j)(null, null, jV, {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L367` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L519) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L367)

```diff
-           name: "specular",
+           name: "displayName",
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L371-L372` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L523-L524) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L371-L372)

```diff
-             has: FF => "specular" in FF,
-             get: FF => FF.specular,
+             has: VV => "displayName" in VV,
+             get: VV => VV.displayName,
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L374` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L526) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L374)

```diff
-               FF.specular = jF
+               VV.displayName = XV
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L378` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L530) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L378)

```diff
-         }, IF, MF), (0, HF.i)(null, null, iF, {
+         }, hV, qV), (0, tV.j)(null, null, cV, {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L380` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L532) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L380)

```diff
-           name: "falloffType",
+           name: "metadata",
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L384-L385` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L536-L537) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L384-L385)

```diff
-             has: FF => "falloffType" in FF,
-             get: FF => FF.falloffType,
+             has: VV => "metadata" in VV,
+             get: VV => VV.metadata,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L387` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L539) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L387)

```diff
-               FF.falloffType = jF
+               VV.metadata = XV
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L391` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L543) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L391)

```diff
-         }, TF, LF), (0, HF.i)(null, null, lF, {
+         }, GV, JV), (0, tV.j)(null, null, kV, {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L393` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L545) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L393)

```diff
-           name: "intensity",
+           name: "_hasAlpha",
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L397-L398` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L549-L550) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L397-L398)

```diff
-             has: FF => "intensity" in FF,
-             get: FF => FF.intensity,
+             has: VV => "_hasAlpha" in VV,
+             get: VV => VV._hasAlpha,
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L400` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L552) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L400)

```diff
-               FF.intensity = jF
+               VV._hasAlpha = XV
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L404` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L556) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L404)

```diff
-         }, xF, fF), (0, HF.i)(null, null, JF, {
+         }, NV, RV), (0, tV.j)(null, null, LV, {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L406` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L558) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L406)

```diff
-           name: "_renderPriority",
+           name: "_getAlphaFromRGB",
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L410-L411` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L562-L563) · [Before (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L410-L411)

```diff
-             has: FF => "_renderPriority" in FF,
-             get: FF => FF._renderPriority,
+             has: VV => "_getAlphaFromRGB" in VV,
+             get: VV => VV._getAlphaFromRGB,
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L413` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L565) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L413)

```diff
-               FF._renderPriority = jF
+               VV._getAlphaFromRGB = XV
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L417` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L569) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L417)

```diff
-         }, aF, VF), (0, HF.i)(null, null, DF, {
+         }, MV, AV), (0, tV.j)(null, null, TV, {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L419` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L571) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L419)

```diff
-           name: "_shadowEnabled",
+           name: "level",
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L423-L424` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L575-L576) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L423-L424)

```diff
-             has: FF => "_shadowEnabled" in FF,
-             get: FF => FF._shadowEnabled,
+             has: VV => "level" in VV,
+             get: VV => VV.level,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L426` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L578) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L426)

```diff
-               FF._shadowEnabled = jF
+               VV.level = XV
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L430` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L582) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L430)

```diff
-         }, nF, BF), (0, HF.i)(null, null, hF, {
+         }, yV, xV), (0, tV.j)(null, null, wV, {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L432` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L584) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L432)

```diff
-           name: "_excludeWithLayerMask",
+           name: "_coordinatesIndex",
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L436-L437` → after: `L588-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L588-L589) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L436-L437)

```diff
-             has: FF => "_excludeWithLayerMask" in FF,
-             get: FF => FF._excludeWithLayerMask,
+             has: VV => "_coordinatesIndex" in VV,
+             get: VV => VV._coordinatesIndex,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L439` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L591) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L439)

```diff
-               FF._excludeWithLayerMask = jF
+               VV._coordinatesIndex = XV
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L443` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L595) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L443)

```diff
-         }, AF, UF), (0, HF.i)(null, null, bF, {
+         }, HV, mV), (0, tV.j)(null, null, nV, {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L445` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L597) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L445)

```diff
-           name: "_includeOnlyWithLayerMask",
+           name: "optimizeUVAllocation",
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L449-L450` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L601-L602) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L449-L450)

```diff
-             has: FF => "_includeOnlyWithLayerMask" in FF,
-             get: FF => FF._includeOnlyWithLayerMask,
+             has: VV => "optimizeUVAllocation" in VV,
+             get: VV => VV.optimizeUVAllocation,
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L452` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L604) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L452)

```diff
-               FF._includeOnlyWithLayerMask = jF
+               VV.optimizeUVAllocation = XV
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L456` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L608) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L456)

```diff
-         }, eF, GF), (0, HF.i)(null, null, OF, {
+         }, VX, XX), (0, tV.j)(null, null, eV, {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L458` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L610) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L458)

```diff
-           name: "_lightmapMode",
+           name: "_coordinatesMode",
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L462-L463` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L614-L615) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L462-L463)

```diff
-             has: FF => "_lightmapMode" in FF,
-             get: FF => FF._lightmapMode,
+             has: VV => "_coordinatesMode" in VV,
+             get: VV => VV._coordinatesMode,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L465` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L617) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L465)

```diff
-               FF._lightmapMode = jF
+               VV._coordinatesMode = XV
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L469-L806` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L621) · [Before (L469-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L469-L806)

```diff
-         }, SF, wF), jF && Object.defineProperty(FF, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: jF
-         })
-       })(), FF.FALLOFF_DEFAULT = CF.e.FALLOFF_DEFAULT, FF.FALLOFF_PHYSICAL = CF.e.FALLOFF_PHYSICAL, FF.FALLOFF_GLTF = CF.e.FALLOFF_GLTF, FF.FALLOFF_STANDARD = CF.e.FALLOFF_STANDARD, FF.LIGHTMAP_DEFAULT = CF.e.LIGHTMAP_DEFAULT, FF.LIGHTMAP_SPECULAR = CF.e.LIGHTMAP_SPECULAR, FF.LIG … [truncated]
-     })()
-   },
-   43015: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => qF
-     });
-     var HF = pF(42813),
-       oF = pF(39410),
-       vF = pF(42815),
- ... (322 more removed lines; see GitHub link above)
+         }, PX, tX), (0, tV.j)(null, null, UV, {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L808` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L623) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L808)

```diff
-           name: "name",
+           name: "wrapR",
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L812-L813` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L627-L628) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L812-L813)

```diff
-             has: FF => "name" in FF,
-             get: FF => FF.name,
+             has: VV => "wrapR" in VV,
+             get: VV => VV.wrapR,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L815` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L630) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L815)

```diff
-               FF.name = jF
+               VV.wrapR = XV
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L819` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L634) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L819)

```diff
-         }, lF, sF), (0, HF.i)(null, null, pF, {
+         }, pX, fX), (0, tV.j)(null, null, CV, {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L821` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L636) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L821)

```diff
-           name: "id",
+           name: "anisotropicFilteringLevel",
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L825-L826` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L640-L641) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L825-L826)

```diff
-             has: FF => "id" in FF,
-             get: FF => FF.id,
+             has: VV => "anisotropicFilteringLevel" in VV,
+             get: VV => VV.anisotropicFilteringLevel,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L828` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L643) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L828)

```diff
-               FF.id = jF
+               VV.anisotropicFilteringLevel = XV
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L832` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L647) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L832)

```diff
-         }, ZF, yF), (0, HF.i)(null, null, qF, {
+         }, IX, SX), (0, tV.j)(null, null, KV, {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L834` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L649) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L834)

```diff
-           name: "uniqueId",
+           name: "invertZ",
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L838-L839` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L653-L654) · [Before (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L838-L839)

```diff
-             has: FF => "uniqueId" in FF,
-             get: FF => FF.uniqueId,
+             has: VV => "invertZ" in VV,
+             get: VV => VV.invertZ,
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L841` → after: `L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L656) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L841)

```diff
-               FF.uniqueId = jF
+               VV.invertZ = XV
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L845` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L660) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L845)

```diff
-         }, JF, RF), (0, HF.i)(null, null, gF, {
+         }, gX, jX), (0, tV.j)(null, null, rV, {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L847` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L662) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L847)

```diff
-           name: "state",
+           name: "lodLevelInAlpha",
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L851-L852` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L666-L667) · [Before (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L851-L852)

```diff
-             has: FF => "state" in FF,
-             get: FF => FF.state,
+             has: VV => "lodLevelInAlpha" in VV,
+             get: VV => VV.lodLevelInAlpha,
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L854` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L669) · [Before (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L854)

```diff
-               FF.state = jF
+               VV.lodLevelInAlpha = XV
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L858` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L673) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L858)

```diff
-         }, DF, hF), (0, HF.i)(null, null, iF, {
+         }, ZX, cX), (0, tV.j)(null, null, zV, {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L860` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L675) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L860)

```diff
-           name: "metadata",
+           name: "isRenderTarget",
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L864-L865` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L679-L680) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L864-L865)

```diff
-             has: FF => "metadata" in FF,
-             get: FF => FF.metadata,
+             has: VV => "isRenderTarget" in VV,
+             get: VV => VV.isRenderTarget,
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L867` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L682) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L867)

```diff
-               FF.metadata = jF
+               VV.isRenderTarget = XV
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L877-L880` → after: `L692-L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L692-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/307.js#L692-L1290) · [Before (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/307.js#L877-L880)

```diff
-       })(), FF._AnimationRangeFactory = (FF, jF, pF) => {
-         throw (0, KF.l)("AnimationRange")
-       }, FF._NodeConstructors = {}, FF
-     })()
+       })(), VV.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, VV
+     })();
+     (cV = LV.prototype).forceSphericalPolynomialsRecompute ?? (cV.forceSphericalPolynomialsRecompute = (0, kV.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(LV.prototype, "sphericalPolynomial") || Object.defineProperty(LV.prototype, "sph … [truncated]
+   },
+   43789: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => UV,
+       g: () => sV
+     });
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(39997),
+       IV = PV(39969),
+       SV = PV(43328),
+       gV = PV(40011),
+       jV = PV(43221),
+ ... (583 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   43696: (FF, jF, pF) => {
+   43565: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L6)

```diff
-       e: () => BF
+       d: () => IV,
+       h: () => SV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L8-L17` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L12) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L8-L17)

```diff
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(39429),
-       WF = pF(39410),
-       tF = pF(39433),
-       KF = pF(43015),
-       zF = pF(43187),
-       CF = pF(42975),
-       qF = pF(42717),
-       gF = pF(39416);
+     var tV = PV(41666),
+       pV = PV(43358),
+       fV = PV(43544),
+       IV = {};
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L19-L107` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L14-L15) · [Before (L19-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L19-L107)

```diff
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
-       }
-       get name() {
-         return "AutoRotation"
-       }
-       set zoomStopsAnimation(FF) {
-         this._zoomStopsAnimation = FF
-       }
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
-       }
-       set idleRotationSpeed(FF) {
-         this._idleRotationSpeed = FF
-       }
-       get idleRotationSpeed() {
- ... (73 more removed lines; see GitHub link above)
+       constructor(VV) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = VV, this.checkInputs = () => {}
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L109-L110` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L17-L19) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L109-L110)

```diff
-       easeInCore(FF) {
-         throw new Error("You must implement this method")
+       add(VV) {
+         const XV = VV.getSimpleName();
+         this.attached[XV] ? tV.d.Warn("camera input of type " + XV + " already exists on camera") : (this.attached[XV] = VV, VV.camera = this.camera, VV.checkInputs && (this.checkInputs = this._addCheckInputs(VV.checkInputs.bind(VV))), this.attachedToElement && VV.attachControl(t … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L112-L117` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L21-L24) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L112-L117)

```diff
-       ease(FF) {
-         switch (this._easingMode) {
-           case lF.EASINGMODE_EASEIN:
-             return this.easeInCore(FF);
-           case lF.EASINGMODE_EASEOUT:
-             return 1 - this.easeInCore(1 - FF)
+       remove(VV) {
+         for (const XV in this.attached) {
+           const PV = this.attached[XV];
+           if (PV === VV) return PV.detachControl(), PV.camera = null, delete this.attached[XV], void this.rebuildInputCheck()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L255-L281` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L27-L30) · [Before (L255-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L255-L281)

```diff
-       detach() {
-         if (!this._attachedCamera) return;
-         const FF = this._attachedCamera.TE();
-         this._onPrePointerObservableObserver && FF.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserve … [truncated]
-       }
-       zoomOnMesh(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         FF.computeWorldMatrix(!0);
-         const HF = FF.KU().boundingBox;
-         this.zoomOnBoundingInfo(HF.minimumWorld, HF.maximumWorld, jF, pF)
-       }
-       zoomOnMeshHierarchy(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         FF.computeWorldMatrix(!0);
- ... (11 more removed lines; see GitHub link above)
+       removeByType(VV) {
+         for (const XV in this.attached) {
+           const PV = this.attached[XV];
+           PV.getClassName() === VV && (PV.detachControl(), PV.camera = null, delete this.attached[XV], this.rebuildInputCheck())
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L285-L308` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L33-L36) · [Before (L285-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L285-L308)

```diff
-       zoomOnBoundingInfo(FF, jF) {
-         let pF, HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         if (!this._attachedCamera) return !1;
-         const vF = FF.y,
-           tF = vF + (jF.y - vF) * this._positionScale,
-           KF = jF.subtract(FF).scale(.5);
-         if (!isFinite(tF)) return !1;
-         if (HF) pF = new WF.q(0, tF, 0);
-         else {
-           const jF = FF.add(KF);
-           pF = new WF.q(jF.x, tF, jF.z)
-         }
-         this._vectorTransition || (this._vectorTransition = sF.d.CreateAnimation("target", sF.d.ANIMATIONTYPE_VECTOR3, 60, yF.EasingFunction)), this._betaIsAnimating = !0;
-         let zF = sF.d.TransitionTo("target", pF, this._attachedCamera, this._attachedCamera.TE(), 60, this._vectorTransition, this._framingTime);
-         zF && this._animatables.push(zF);
- ... (8 more removed lines; see GitHub link above)
+       _addCheckInputs(VV) {
+         const XV = this.checkInputs;
+         return () => {
+           XV(), VV()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L314-L318` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L39-L40) · [Before (L314-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L314-L318)

```diff
-       _calculateLowerRadiusFromModelBoundingSphere(FF, jF) {
-         const pF = this._attachedCamera;
-         if (!pF) return 0;
-         let HF = pF._calculateLowerRadiusFromModelBoundingSphere(FF, jF, this._radiusScale);
-         return pF.lowerRadiusLimit && this._mode === yF.IgnoreBoundsSizeMode && (HF = HF < pF.lowerRadiusLimit ? pF.lowerRadiusLimit : HF), pF.upperRadiusLimit && (HF = HF > pF.upperRadiusLimit ? pF.upperRadiusLimit : HF), HF
+       attachInput(VV) {
+         this.attachedToElement && VV.attachControl(this.noPreventDefault)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L320-L330` → after: `L42-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L42-L46) · [Before (L320-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L320-L330)

```diff
-       _maintainCameraAboveGround() {
-         if (this._elevationReturnTime < 0) return;
-         const FF = qF.c.Now - this._lastInteractionTime,
-           jF = .5 * Math.PI - this._defaultElevation,
-           pF = .5 * Math.PI;
-         if (this._attachedCamera && !this._betaIsAnimating && this._attachedCamera.beta > pF && FF >= this._elevationReturnWaitTime) {
-           this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = sF.d.CreateAnimation("beta", sF.d.ANIMATIONTYPE_FLOAT, 60, yF.EasingFunction));
-           const FF = sF.d.TransitionTo("beta", jF, this._attachedCamera, this._attachedCamera.TE(), 60, this._betaTransition, this._elevationReturnTime, (() => {
-             this._clearAnimationLocks(), this.stopAllAnimations()
-           }));
-           FF && this._animatables.push(FF)
+       attachElement() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           VV = !fV.e.ForceAttachControlToAlwaysPreventDefault && VV, this.attachedToElement = !0, this.noPreventDefault = VV;
+           for (const XV in this.attached) this.attached[XV].attachControl(VV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L333-L334` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L49-L52) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L333-L334)

```diff
-       _clearAnimationLocks() {
-         this._betaIsAnimating = !1
+       detachElement() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const XV in this.attached) this.attached[XV].detachControl(), VV && (this.attached[XV].camera = null);
+         this.attachedToElement = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L336-L343` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L54-L59) · [Before (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L336-L343)

```diff
-       _applyUserInteraction() {
-         this.isUserIsMoving && (this._lastInteractionTime = qF.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
-       }
-       stopAllAnimations() {
-         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
-       }
-       get isUserIsMoving() {
-         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const VV in this.attached) {
+           const XV = this.attached[VV];
+           XV.checkInputs && (this.checkInputs = this._addCheckInputs(XV.checkInputs.bind(XV)))
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L345-L349` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L61-L62) · [Before (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L345-L349)

```diff
-     }
-     yF.EasingFunction = new class extends lF {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
-         super(), this.exponent = FF
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L351-L352` → after: `L64-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L64-L71) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L351-L352)

```diff
-       easeInCore(FF) {
-         return this.exponent <= 0 ? FF : (Math.exp(this.exponent * FF) - 1) / (Math.exp(this.exponent) - 1)
+       serialize(VV) {
+         const XV = {};
+         for (const PV in this.attached) {
+           const VV = this.attached[PV],
+             tV = pV.b.Serialize(VV);
+           XV[VV.getClassName()] = tV
+         }
+         VV.inputsmgr = XV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L354-L456` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L73-L82) · [Before (L354-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L354-L456)

```diff
-     }, yF.EasingMode = lF.EASINGMODE_EASEINOUT, yF.IgnoreBoundsSizeMode = 0, yF.FitFrustumSidesMode = 1;
-     var JF = pF(43012),
-       RF = pF(43010),
-       DF = pF(43030),
-       hF = pF(42910);
-     let bF = (() => {
-         var FF;
-         let jF, pF = [],
-           vF = [];
-         return FF = class {
-           constructor() {
-             this._currentMousePointerIdDown = -1, this.buttons = (0, HF.k)(this, pF, [0, 1, 2]), this._pointerInput = (0, HF.k)(this, vF)
-           }
-           attachControl(FF) {
-             FF = hF.l.BackCompatCameraNoPreventDefault(arguments);
-             const jF = this.camera.Gl(),
- ... (87 more removed lines; see GitHub link above)
+       parse(VV) {
+         const XV = VV.inputsmgr;
+         if (XV) {
+           this.clear();
+           for (const VV in XV) {
+             const PV = IV[VV];
+             if (PV) {
+               const tV = XV[VV],
+                 fV = pV.b.Parse((() => new PV), tV, null);
+               this.add(fV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L466-L470` → after: `L85-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L85-L91) · [Before (L466-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L466-L470)

```diff
-           onDoubleTap(FF, jF) {}
-           onTouch(FF, jF, pF) {}
-           onMultiTouch(FF, jF, pF, HF, oF, vF) {}
-           onContextMenu(FF) {
-             FF.preventDefault()
+         } else
+           for (const PV in this.attached) {
+             const XV = IV[this.attached[PV].getClassName()];
+             if (XV) {
+               const tV = pV.b.Parse((() => new XV), VV, null);
+               this.remove(this.attached[PV]), this.add(tV)
+             }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L472-L498` → after: `L93-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L93-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L93-L116) · [Before (L472-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L472-L498)

```diff
-           onButtonDown(FF) {}
-           onButtonUp(FF) {}
-           onLostFocus() {}
-         }, (() => {
-           const WF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           jF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
-             kind: "field",
-             name: "buttons",
-             static: !1,
-             private: !1,
-             access: {
-               has: FF => "buttons" in FF,
-               get: FF => FF.buttons,
-               set: (FF, jF) => {
-                 FF.buttons = jF
-               }
- ... (11 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   44238: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => sV
+     });
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(43232),
+       IV = PV(39969),
+       SV = PV(43328),
+       gV = PV(43789),
+       jV = PV(40011),
+       ZV = PV(39997),
+       cV = PV(43358),
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L500` → after: `L118-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L118-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L118-L127) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L500)

```diff
-         let jF, pF, vF, WF = bF,
+         let XV, PV, jV, sV, YV, UV, CV, lV, EV, OV = SV.b,
+           FV = [],
+           KV = [],
+           rV = [],
+           WV = [],
+           dV = [],
+           aV = [],
+           iV = [],
+           zV = [],
+           uV = [],
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L508-L514` → after: `L135-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L135-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L135-L243) · [Before (L508-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L508-L514)

```diff
-           constructor() {
-             super(...arguments), this.pinchZoom = (0, HF.k)(this, tF, !0), this.multiTouchPanning = ((0, HF.k)(this, KF), (0, HF.k)(this, zF, !0)), this.multiTouchPanAndZoom = ((0, HF.k)(this, CF), (0, HF.k)(this, qF, !0)), this._isPinching = ((0, HF.k)(this, gF), !1), this._twoF … [truncated]
-           }
-           _computePinchZoom(FF, jF) {}
-           _computeMultiTouchPanning(FF, jF) {}
-           onMultiTouch(FF, jF, pF, HF, oF, vF) {
-             0 === pF && null === oF || 0 === HF && null === vF || (this.multiTouchPanAndZoom ? (this._computePinchZoom(pF, HF), this._computeMultiTouchPanning(oF, vF)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldSt … [truncated]
+           set boundingBoxSize(VV) {
+             if (this._boundingBoxSize && this._boundingBoxSize.equals(VV)) return;
+             this._boundingBoxSize = VV;
+             const XV = this.xJ();
+             XV && XV.markAllMaterialsAsDirty(1)
+           }
+           get boundingBoxSize() {
+             return this._boundingBoxSize
+           }
+           set rotationY(VV) {
+             this._rotationY = VV, this.setReflectionTextureMatrix(IV.b.RotationY(this._rotationY))
+           }
+           get rotationY() {
+             return this._rotationY
+           }
+           get noMipmap() {
+ ... (93 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L516-L520` → after: `L245-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L245-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L245-L311) · [Before (L516-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L516-L520)

```diff
-           onButtonUp(FF) {
-             this._twoFingerActivityCount = 0, this._isPinching = !1
-           }
-           onLostFocus() {
-             this._twoFingerActivityCount = 0, this._isPinching = !1
+           getClassName() {
+             return "CubeTexture"
+           }
+           updateURL(VV) {
+             let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+               SV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               gV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
+             this.name && !this.name.startsWith("data:") || (this.name = VV), this.url = VV, XV && (this._forcedExtension = XV);
+             const jV = VV.lastIndexOf("."),
+               ZV = XV || (jV > -1 ? VV.substring(jV).toLowerCase() : ""),
+               cV = 0 === ZV.indexOf(".dds"),
+ ... (51 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L524-L539` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L315-L317) · [Before (L524-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L524-L539)

```diff
-           jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
-             kind: "field",
-             name: "pinchZoom",
-             static: !1,
-             private: !1,
-             access: {
-               has: FF => "pinchZoom" in FF,
-               get: FF => FF.pinchZoom,
-               set: (FF, jF) => {
-                 FF.pinchZoom = jF
-               }
-             },
-             metadata: iF
-           }, tF, KF), (0, HF.i)(null, null, pF, {
-             kind: "field",
-             name: "multiTouchPanning",
+           XV = [(0, pV.K)()], PV = [(0, pV.G)()], jV = [(0, pV.G)()], sV = [(0, pV.K)("rotationY")], YV = [(0, pV.K)("files")], UV = [(0, pV.K)("forcedExtension")], CV = [(0, pV.K)("extensions")], lV = [(0, pV.v)("textureMatrix")], EV = [(0, pV.v)("textureMatrixRefraction")], (0, … [truncated]
+             kind: "getter",
+             name: "boundingBoxSize",
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L543-L547` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L321-L322) · [Before (L543-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L543-L547)

```diff
-               has: FF => "multiTouchPanning" in FF,
-               get: FF => FF.multiTouchPanning,
-               set: (FF, jF) => {
-                 FF.multiTouchPanning = jF
-               }
+               has: VV => "boundingBoxSize" in VV,
+               get: VV => VV.boundingBoxSize
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L550-L552` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L325-L327) · [Before (L550-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L550-L552)

```diff
-           }, zF, CF), (0, HF.i)(null, null, vF, {
-             kind: "field",
-             name: "multiTouchPanAndZoom",
+           }, null, FV), (0, tV.j)(VV, null, sV, {
+             kind: "setter",
+             name: "rotationY",
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L556-L557` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L331) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L556-L557)

```diff
-               has: FF => "multiTouchPanAndZoom" in FF,
-               get: FF => FF.multiTouchPanAndZoom,
+               has: VV => "rotationY" in VV,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L559` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L333) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L559)

```diff
-                 FF.multiTouchPanAndZoom = jF
+                 VV.rotationY = XV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L563-L653` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L337) · [Before (L563-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L563-L653)

```diff
-           }, qF, gF), iF && Object.defineProperty(FF, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: iF
-           })
-         })(), FF
-       })(),
-       YF = (() => {
-         var FF;
-         let jF, pF, vF, WF, tF, KF, zF, CF = OF,
-           qF = [],
-           gF = [],
-           iF = [],
-           lF = [],
-           sF = [],
- ... (75 more removed lines; see GitHub link above)
+           }, null, FV), (0, tV.j)(null, null, XV, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L655` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L339) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L655)

```diff
-             name: "buttons",
+             name: "url",
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L659-L660` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L343-L344) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L659-L660)

```diff
-               has: FF => "buttons" in FF,
-               get: FF => FF.buttons,
+               has: VV => "url" in VV,
+               get: VV => VV.url,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L662` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L346) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L662)

```diff
-                 FF.buttons = jF
+                 VV.url = XV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L666` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L350) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L666)

```diff
-           }, qF, gF), (0, HF.i)(null, null, pF, {
+           }, KV, rV), (0, tV.j)(null, null, PV, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L668` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L352) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L668)

```diff
-             name: "angularSensibilityX",
+             name: "boundingBoxPosition",
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L672-L673` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L356-L357) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L672-L673)

```diff
-               has: FF => "angularSensibilityX" in FF,
-               get: FF => FF.angularSensibilityX,
+               has: VV => "boundingBoxPosition" in VV,
+               get: VV => VV.boundingBoxPosition,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L675` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L359) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L675)

```diff
-                 FF.angularSensibilityX = jF
+                 VV.boundingBoxPosition = XV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L679` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L363) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L679)

```diff
-           }, iF, lF), (0, HF.i)(null, null, vF, {
+           }, WV, dV), (0, tV.j)(null, null, YV, {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L681` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L365) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L681)

```diff
-             name: "angularSensibilityY",
+             name: "_files",
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L685-L686` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L369-L370) · [Before (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L685-L686)

```diff
-               has: FF => "angularSensibilityY" in FF,
-               get: FF => FF.angularSensibilityY,
+               has: VV => "_files" in VV,
+               get: VV => VV._files,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L688` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L372) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L688)

```diff
-                 FF.angularSensibilityY = jF
+                 VV._files = XV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L692` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L376) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L692)

```diff
-           }, sF, ZF), (0, HF.i)(null, null, WF, {
+           }, aV, iV), (0, tV.j)(null, null, UV, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L694` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L378) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L694)

```diff
-             name: "pinchPrecision",
+             name: "_forcedExtension",
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L698-L699` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L382-L383) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L698-L699)

```diff
-               has: FF => "pinchPrecision" in FF,
-               get: FF => FF.pinchPrecision,
+               has: VV => "_forcedExtension" in VV,
+               get: VV => VV._forcedExtension,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L701` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L385) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L701)

```diff
-                 FF.pinchPrecision = jF
+                 VV._forcedExtension = XV
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L705` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L389) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L705)

```diff
-           }, yF, JF), (0, HF.i)(null, null, tF, {
+           }, zV, uV), (0, tV.j)(null, null, CV, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L707` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L391) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L707)

```diff
-             name: "pinchDeltaPercentage",
+             name: "_extensions",
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L711-L712` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L395-L396) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L711-L712)

```diff
-               has: FF => "pinchDeltaPercentage" in FF,
-               get: FF => FF.pinchDeltaPercentage,
+               has: VV => "_extensions" in VV,
+               get: VV => VV._extensions,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L714` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L398) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L714)

```diff
-                 FF.pinchDeltaPercentage = jF
+                 VV._extensions = XV
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L718` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L402) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L718)

```diff
-           }, RF, DF), (0, HF.i)(null, null, KF, {
+           }, vV, DV), (0, tV.j)(null, null, lV, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L720` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L404) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L720)

```diff
-             name: "useNaturalPinchZoom",
+             name: "_textureMatrix",
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L724-L725` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L408-L409) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L724-L725)

```diff
-               has: FF => "useNaturalPinchZoom" in FF,
-               get: FF => FF.useNaturalPinchZoom,
+               has: VV => "_textureMatrix" in VV,
+               get: VV => VV._textureMatrix,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L727` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L411) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L727)

```diff
-                 FF.useNaturalPinchZoom = jF
+                 VV._textureMatrix = XV
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L731` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L415) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L731)

```diff
-           }, hF, bF), (0, HF.i)(null, null, zF, {
+           }, BV, QV), (0, tV.j)(null, null, EV, {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L733` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L417) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L733)

```diff
-             name: "panningSensibility",
+             name: "_textureMatrixRefraction",
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L737-L738` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L421-L422) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L737-L738)

```diff
-               has: FF => "panningSensibility" in FF,
-               get: FF => FF.panningSensibility,
+               has: VV => "_textureMatrixRefraction" in VV,
+               get: VV => VV._textureMatrixRefraction,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L740` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L424) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L740)

```diff
-                 FF.panningSensibility = jF
+                 VV._textureMatrixRefraction = XV
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L750-L1070` → after: `L434-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L434-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L434-L462) · [Before (L750-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L750-L1070)

```diff
-         })(), FF.MinimumRadiusForPinch = .001, FF
-       })();
-     DF.c.ArcRotateCameraPointersInput = YF;
-     var XF = pF(42978);
-     let QF = (() => {
-       var FF;
-       let jF, pF, vF, tF, KF, zF, CF, qF, gF, iF, lF, sF = [],
-         ZF = [],
-         yF = [],
-         JF = [],
-         RF = [],
-         DF = [],
-         bF = [],
-         OF = [],
-         YF = [],
-         QF = [],
- ... (305 more removed lines; see GitHub link above)
+         })(), VV
+       })(),
+       YV = !1;
+ 
+     function UV(VV, XV, PV) {
+       let tV = "";
+       for (const pV of VV) tV += pV;
+       return new sV(tV, XV, null, PV, VV)
+     }
+ 
+     function CV(VV, XV) {
+       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const pV = XV.useDelayedTextureLoading;
+       XV.useDelayedTextureLoading = !1;
+       const fV = new sV(VV, XV, null, !1, null, null, null, void 0, !0, PV, tV);
+ ... (13 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1072-L1078` → after: `L464-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L464-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L464-L508) · [Before (L1072-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L1072-L1078)

```diff
-         _getPosition() {
-           const FF = this.camera,
-             jF = FF.TE(),
-             pF = jF.createPickingRay(jF.pointerX, jF.pointerY, WF.e.Identity(), FF, !1);
-           0 === FF.targetScreenOffset.x && 0 === FF.targetScreenOffset.y || (this._viewOffset.set(FF.targetScreenOffset.x, FF.targetScreenOffset.y, 0), FF.getViewMatrix().invertToRef(FF._cameraTransformMatrix), this._globalOffset = WF.q.TransformNormal(this._viewOffset, FF._camer … [truncated]
-           let HF = 0;
-           return this._hitPlane && (HF = pF.intersectsPlane(this._hitPlane) ?? 0), pF.origin.addInPlace(pF.direction.scaleInPlace(HF))
+       return tV
+     }
+     YV || (YV = !0, sV.CreateFromImages = UV, sV.CreateFromPrefilteredData = CV, sV.Parse = lV, gV.g._CubeTextureParser = lV, (0, jV.g)("BABYLON.CubeTexture", sV))
+   },
+   44273: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => jV
+     });
+     var tV = PV(41666),
+       pV = PV(43789),
+       fV = PV(43274),
+       IV = PV(43178),
+       SV = PV(43171);
+     let gV = !1;
+     class jV extends pV.g {
+       constructor(VV, XV, PV) {
+ ... (29 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1080-L1095` → after: `L510-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L510-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L510-L547) · [Before (L1080-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L1080-L1095)

```diff
-         _zoomToMouse(FF) {
-           const jF = this.camera,
-             pF = 1 - jF.inertia,
-             HF = jF.movement.getFrameIndependentInputScale(jF.inertia);
-           if (jF.lowerRadiusLimit) {
-             const oF = jF.lowerRadiusLimit ?? 0;
-             jF.radius - (this._zoomToMouseRadiusOffset + FF * HF) / pF < oF && (FF = ((jF.radius - oF) * pF - this._zoomToMouseRadiusOffset) / HF)
-           }
-           if (jF.upperRadiusLimit) {
-             const oF = jF.upperRadiusLimit ?? 0;
-             jF.radius - (this._zoomToMouseRadiusOffset + FF * HF) / pF > oF && (FF = ((jF.radius - oF) * pF - this._zoomToMouseRadiusOffset) / HF)
-           }
-           const oF = FF / pF / jF.radius,
-             vF = this._getPosition(),
-             tF = WF.m.wl[6];
-           vF.subtractToRef(jF.target, tF), tF.scaleInPlace(oF), tF.scaleInPlace(pF), tF.scaleInPlace(HF), this._inertialPanning.addInPlace(tF), this._zoomToMouseRadiusOffset += FF * HF
+         const LV = this.getSize();
+         this._canvas.width !== LV.width && (this._canvas.width = LV.width), this._canvas.height !== LV.height && (this._canvas.height = LV.height), this._context = this._canvas.getContext("2d")
+       }
+       getClassName() {
+         return "DynamicTexture"
+       }
+       get canRescale() {
+         return !0
+       }
+       _recreate(VV) {
+         this._canvas.width = VV.width, this._canvas.height = VV.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(VV.width, VV.height, this._generateMipMaps, this.samplingMode)
+       }
+       scale(VV) {
+         const XV = this.getSize();
+         XV.width *= VV, XV.height *= VV, this._recreate(XV)
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1097-L1098` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L549-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L549-L551) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L1097-L1098)

```diff
-         _zeroIfClose(FF) {
-           Math.abs(FF.x) < gF.b && (FF.x = 0), Math.abs(FF.y) < gF.b && (FF.y = 0), Math.abs(FF.z) < gF.b && (FF.z = 0)
+         if (null === PV || void 0 === PV) {
+           const VV = parseInt(tV.replace(/\D/g, ""));
+           PV = gV.height / 2 + VV / 3.65
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1100-L1153` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L553) · [Before (L1100-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L1100-L1153)

```diff
-       }, (() => {
-         const WF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
-           kind: "field",
-           name: "wheelPrecision",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "wheelPrecision" in FF,
-             get: FF => FF.wheelPrecision,
-             set: (FF, jF) => {
-               FF.wheelPrecision = jF
-             }
-           },
-           metadata: WF
-         }, KF, zF), (0, HF.i)(null, null, pF, {
- ... (38 more removed lines; see GitHub link above)
+         this._context.fillStyle = pV || "", this._context.fillText(VV, XV, PV), SV && this.update(IV)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1155-L1156` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L555-L556) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L1155-L1156)

```diff
-       addMouseWheel() {
-         return this.add(new MF), this
+       dispose() {
+         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1158-L1159` → after: `L558-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L558-L563) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L1158-L1159)

```diff
-       addPointers() {
-         return this.add(new YF), this
+       clone() {
+         const VV = this.xJ();
+         if (!VV) return this;
+         const XV = this.getSize(),
+           PV = new jV(this.name, XV, VV, this._generateMipMaps);
+         return PV.hasAlpha = this.hasAlpha, PV.level = this.level, PV.wrapU = this.wrapU, PV.wrapV = this.wrapV, PV
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1161-L1162` → after: `L565-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L565-L569) · [Before (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L1161-L1162)

```diff
-       addKeyboard() {
-         return this.add(new QF), this
+       serialize() {
+         const VV = this.xJ();
+         VV && !VV.isReady() && tV.d.Warn("The scene must be ready before serializing the dynamic texture");
+         const XV = super.serialize();
+         return jV._IsCanvasElement(this._canvas) && (XV.base64String = this._canvas.toDataURL()), XV.invertY = this._invertY, XV.samplingMode = this.samplingMode, XV
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1164-L1180` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L571-L572) · [Before (L1164-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L1164-L1180)

```diff
-     }(TF = fF.prototype).addVRDeviceOrientation ?? (TF.addVRDeviceOrientation = (0, xF.k)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (LF = fF.prototype).addGamepad ?? (LF.addGamepad = (0, xF.k)("ArcRotateCameraInputsManager", "addGamepad"));
-     var aF = pF(39443),
-       VF = pF(43023),
-       EF = pF(43025);
-     class dF extends VF.d {
-       constructor(FF, jF, pF) {
-         super(FF, jF, pF), this.input = new EF.c({
-           pan: (FF, jF) => {
-             this.panAccumulatedPixels.x += FF, this.panAccumulatedPixels.y += jF
-           },
-           rotate: (FF, jF) => {
-             this.rotationAccumulatedPixels.x += FF, this.rotationAccumulatedPixels.y += jF
-           },
-           zoom: FF => {
-             this.zoomAccumulatedPixels += FF
-           }
- ... (1 more removed lines; see GitHub link above)
+       static _IsCanvasElement(VV) {
+         return void 0 !== VV.toDataURL
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1182-L1220` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L574-L575) · [Before (L1182-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L1182-L1220)

```diff
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           button: 0,
-           modifiers: {
-             ctrl: !0
-           },
-           interaction: "pan"
-         }, {
-           source: "pointer",
-           button: 0,
-           interaction: "rotate"
-         }, {
-           source: "pointer",
-           button: 2,
-           interaction: "pan"
- ... (23 more removed lines; see GitHub link above)
+       _rebuild() {
+         this.update()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L2137` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L579) · [Before (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L2137)

```diff
-   43033: (FF, jF, pF) => {
+   44247: (VV, XV, PV) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L2139` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L581) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L2139)

```diff
-       c: () => HF.b
+       b: () => pV
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L2141-L2142` → after: `L583-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L583-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L583-L606) · [Before (L2141-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L2141-L2142)

```diff
-     var HF = pF(43039);
-     (0, HF.f)()
+     var tV = PV(43789);
+     class pV extends tV.g {
+       get depth() {
+         return this._depth
+       }
+       constructor(VV, XV, PV, pV, fV, IV) {
+         let SV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           gV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : tV.g.TRILINEAR_SAMPLINGMODE,
+           ZV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           cV = arguments.length > 10 ? arguments[10] : void 0,
+           bV = arguments.length > 11 ? arguments[11] : void 0;
+         super(null, IV, !SV, gV), this.format = fV, this._texture = IV.QL().createRawTexture2DArray(VV, XV, PV, pV, fV, SV, gV, jV, null, ZV, cV ?? 0, bV), this._depth = pV, this.is2DArray = !0
+       }
+       update(VV) {
+         this.updateMipLevel(VV, 0)
+ ... (8 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L2144` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L608) · [Before (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L2144)

```diff
-   43039: (FF, jF, pF) => {
+   44245: (VV, XV, PV) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L2146-L2147` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L610) · [Before (L2146-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L2146-L2147)

```diff
-       b: () => CF,
-       f: () => gF
+       e: () => tV.c
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L2149-L2236` → after: `L612-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L612-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/308.js#L612-L620) · [Before (L2149-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/308.js#L2149-L2236)

```diff
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(39410),
-       WF = pF(39509),
-       tF = pF(43046),
-       KF = pF(43015),
-       zF = pF(39443);
-     let CF = (() => {
-         var FF;
-         let jF, pF, KF = tF.d,
-           zF = [],
-           CF = [],
-           qF = [],
-           gF = [];
-         return FF = class extends KF {
-           constructor(FF, jF, pF, oF) {
- ... (72 more removed lines; see GitHub link above)
+     var tV = PV(43675);
+     (0, tV.d)()
+   },
+   43428: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => tV.f
+     });
+     var tV = PV(43431);
+     (0, tV.d)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   43177: (FF, jF, pF) => {
+   43537: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L116` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L14) · [Before (L8-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L116)

```diff
-     var HF = pF(42818);
- 
-     function oF(FF) {
-       return class extends FF {
-         constructor() {
-           super(...arguments);
-           const FF = new.target;
-           if (!FF[Symbol.metadata]) {
-             const jF = Object.getPrototypeOf(FF)?.[Symbol.metadata];
-             FF[Symbol.metadata] = jF ? Object.create(jF) : {}
-           }
-           const jF = (0, HF.c)(FF[Symbol.metadata]);
-           jF._imageProcessingConfiguration || (jF._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
- ... (93 more removed lines; see GitHub link above)
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(39969),
+       IV = PV(43542),
+       SV = PV(43565),
+       gV = PV(43512),
+       jV = PV(43439);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L118-L119` → after: `L16-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L16-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L16-L26) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L118-L119)

```diff
-       var FF, jF, pF, tF;
-       let qF, gF, iF, lF, sF, ZF, yF = KF.d,
+       var VV;
+       let XV, PV, IV, SV, ZV, cV, bV, kV, LV, TV, wV, nV = [],
+         eV = [],
+         sV = [],
+         YV = [],
+         UV = [],
+         CV = [],
+         lV = [],
+         EV = [],
+         OV = [],
+         FV = [],
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L132-L177` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L39-L41) · [Before (L132-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L132-L177)

```diff
-       return FF = class extends yF {
-         get texture() {
-           return (0, HF.b)(this, jF, "f")
-         }
-         set texture(FF) {
-           (0, HF.e)(this, jF, FF, "f")
-         }
-         get normalBlendMethod() {
-           return (0, HF.b)(this, pF, "f")
-         }
-         set normalBlendMethod(FF) {
-           (0, HF.e)(this, pF, FF, "f")
-         }
-         get isEnabled() {
-           return (0, HF.b)(this, tF, "f")
-         }
- ... (30 more removed lines; see GitHub link above)
+       return VV = class {
+         constructor() {
+           this.keysUp = (0, tV.k)(this, nV, [38]), this.keysUpward = ((0, tV.k)(this, eV), (0, tV.k)(this, sV, [33])), this.keysDown = ((0, tV.k)(this, YV), (0, tV.k)(this, UV, [40])), this.keysDownward = ((0, tV.k)(this, CV), (0, tV.k)(this, lV, [34])), this.keysLeft = ((0, tV.k … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L179-L180` → after: `L43-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L43-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L43-L57) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L179-L180)

```diff
-         getActiveTextures(FF) {
-           this._texture && FF.push(this._texture)
+         attachControl(VV) {
+           VV = jV.i.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.xJ(), this._engine = this._scene.QL(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((XV => {
+             const PV = XV.event;
+             if (!PV.metaKey)
+               if (XV.type === gV.e.KEYDOWN) {
+                 if (-1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysUpward.indexOf(PV.keyCode) || -1 !== this.keysDownward.indexOf(PV.key … [truncated]
+                   -1 === this._keys.indexOf(PV.keyCode) && this._keys.push(PV.keyCode), VV || PV.preventDefault()
+                 }
+               } else if (-1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysUpward.indexOf(PV.keyCode) || -1 !== this.keysDownward.indexOf(P … [truncated]
+               const XV = this._keys.indexOf(PV.keyCode);
+               XV >= 0 && this._keys.splice(XV, 1), VV || PV.preventDefault()
+             }
+           })))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L182-L183` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L59-L60) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L182-L183)

```diff
-         getAnimatables(FF) {
-           this._texture && this._texture.animations && this._texture.animations.length > 0 && FF.push(this._texture)
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L185-L186` → after: `L62-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L62-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L62-L77) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L185-L186)

```diff
-         dispose(FF) {
-           FF && this._texture?.dispose()
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const VV = this.camera,
+               XV = VV.movement.input,
+               PV = XV.getEntry("keyboard", "translate"),
+               tV = XV.getEntry("keyboard", "rotate"),
+               pV = tV?.sensitivity ?? 1,
+               IV = VV._localDirection.IPV(0, 0, 0);
+             for (let fV = 0; fV < this._keys.length; fV++) {
+               const XV = this._keys[fV]; - 1 !== this.keysLeft.indexOf(XV) ? IV.x -= 1 : -1 !== this.keysUp.indexOf(XV) ? IV.z += 1 : -1 !== this.keysRight.indexOf(XV) ? IV.x += 1 : -1 !== this.keysDown.indexOf(XV) ? IV.z -= 1 : -1 !== this.keysUpward.indexOf(XV) ? IV.y += 1 : -1 … [truncated]
+             }
+             if (PV && (0 !== IV.x || 0 !== IV.y || 0 !== IV.z)) {
+               const XV = VV._computeLocalCameraSpeed() * (PV.sensitivity ?? 1);
+               IV.normalize().scaleInPlace(XV), VV.xJ().useRightHandedSystem && (IV.z *= -1), VV.getViewMatrix().invertToRef(VV._cameraTransformMatrix), fV.o.TransformNormalToRef(IV, VV._cameraTransformMatrix, VV._transformedDirection), VV.cameraDirection.addInPlace(VV._transforme … [truncated]
+             }
+           }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L189` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L80) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L189)

```diff
-           return "DetailMapConfiguration"
+           return "FreeCameraKeyboardMoveInput"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L191-L192` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L82-L83) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L191-L192)

```diff
-         getSamplers(FF) {
-           FF.push("detailSampler")
+         _onLostFocus() {
+           this._keys.length = 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L194-L205` → after: `L85-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L85-L86) · [Before (L194-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L194-L205)

```diff
-         getUniforms() {
-           return {
-             ubo: [{
-               name: "vDetailInfos",
-               size: 4,
-               type: "vec4"
-             }, {
-               name: "detailMatrix",
-               size: 16,
-               type: "mat4"
-             }]
-           }
+         getSimpleName() {
+           return "keyboard"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L207-L211` → after: `L88-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L88-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L88-L161) · [Before (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L207-L211)

```diff
-       }, jF = new WeakMap, pF = new WeakMap, tF = new WeakMap, (() => {
-         const jF = "function" === typeof Symbol && Symbol.metadata ? Object.create(yF[Symbol.metadata] ?? null) : void 0;
-         qF = [(0, vF.C)("detailTexture"), (0, vF.d)("_markAllSubMeshesAsTexturesDirty")], gF = [(0, vF.I)()], iF = [(0, vF.I)()], lF = [(0, vF.I)()], sF = [(0, vF.I)(), (0, vF.d)("_markAllSubMeshesAsTexturesDirty")], ZF = [(0, vF.I)(), (0, vF.d)("_markAllSubMeshesAsTexturesDirty" … [truncated]
-           kind: "accessor",
-           name: "texture",
+         _getLocalRotation() {
+           const VV = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * VV
+         }
+       }, (() => {
+         const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         XV = [(0, pV.K)()], PV = [(0, pV.K)()], IV = [(0, pV.K)()], SV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], kV = [(0, pV.K)()], LV = [(0, pV.K)()], TV = [(0, pV.K)()], wV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
+           kind: "field",
+           name: "keysUp",
+           static: !1,
+           private: !1,
+           access: {
+             has: VV => "keysUp" in VV,
+             get: VV => VV.keysUp,
+             set: (VV, XV) => {
+               VV.keysUp = XV
+ ... (58 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L215-L216` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L165-L166) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L215-L216)

```diff
-             has: FF => "texture" in FF,
-             get: FF => FF.texture,
+             has: VV => "keysRight" in VV,
+             get: VV => VV.keysRight,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L218` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L168) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L218)

```diff
-               FF.texture = jF
+               VV.keysRight = XV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L222-L224` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L172-L174) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L222-L224)

```diff
-         }, JF, RF), (0, HF.i)(FF, null, sF, {
-           kind: "accessor",
-           name: "normalBlendMethod",
+         }, KV, rV), (0, tV.j)(null, null, bV, {
+           kind: "field",
+           name: "rotationSpeed",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L228-L229` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L178-L179) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L228-L229)

```diff
-             has: FF => "normalBlendMethod" in FF,
-             get: FF => FF.normalBlendMethod,
+             has: VV => "rotationSpeed" in VV,
+             get: VV => VV.rotationSpeed,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L231` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L181) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L231)

```diff
-               FF.normalBlendMethod = jF
+               VV.rotationSpeed = XV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L235-L237` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L185-L187) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L235-L237)

```diff
-         }, QF, mF), (0, HF.i)(FF, null, ZF, {
-           kind: "accessor",
-           name: "isEnabled",
+         }, WV, dV), (0, tV.j)(null, null, kV, {
+           kind: "field",
+           name: "keysRotateLeft",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L241-L242` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L191-L192) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L241-L242)

```diff
-             has: FF => "isEnabled" in FF,
-             get: FF => FF.isEnabled,
+             has: VV => "keysRotateLeft" in VV,
+             get: VV => VV.keysRotateLeft,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L244` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L194) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L244)

```diff
-               FF.isEnabled = jF
+               VV.keysRotateLeft = XV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L248` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L198) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L248)

```diff
-         }, IF, MF), (0, HF.i)(null, null, gF, {
+         }, aV, iV), (0, tV.j)(null, null, LV, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L250` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L200) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L250)

```diff
-           name: "diffuseBlendLevel",
+           name: "keysRotateRight",
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L254-L255` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L204-L205) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L254-L255)

```diff
-             has: FF => "diffuseBlendLevel" in FF,
-             get: FF => FF.diffuseBlendLevel,
+             has: VV => "keysRotateRight" in VV,
+             get: VV => VV.keysRotateRight,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L257` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L207) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L257)

```diff
-               FF.diffuseBlendLevel = jF
+               VV.keysRotateRight = XV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L261` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L211) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L261)

```diff
-         }, DF, hF), (0, HF.i)(null, null, iF, {
+         }, zV, uV), (0, tV.j)(null, null, TV, {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L263` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L213) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L263)

```diff
-           name: "roughnessBlendLevel",
+           name: "keysRotateUp",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L267-L268` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L217-L218) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L267-L268)

```diff
-             has: FF => "roughnessBlendLevel" in FF,
-             get: FF => FF.roughnessBlendLevel,
+             has: VV => "keysRotateUp" in VV,
+             get: VV => VV.keysRotateUp,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L270` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L220) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L270)

```diff
-               FF.roughnessBlendLevel = jF
+               VV.keysRotateUp = XV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L274` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L224) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L274)

```diff
-         }, bF, OF), (0, HF.i)(null, null, lF, {
+         }, vV, DV), (0, tV.j)(null, null, wV, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L276` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L226) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L276)

```diff
-           name: "bumpLevel",
+           name: "keysRotateDown",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L280-L281` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L230-L231) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L280-L281)

```diff
-             has: FF => "bumpLevel" in FF,
-             get: FF => FF.bumpLevel,
+             has: VV => "keysRotateDown" in VV,
+             get: VV => VV.keysRotateDown,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L283` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L233) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L283)

```diff
-               FF.bumpLevel = jF
+               VV.keysRotateDown = XV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L294-L349` → after: `L244-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L244-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L244-L261) · [Before (L294-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L294-L349)

```diff
-     })()
-   },
-   43071: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => HF
-     });
-     class HF {
-       constructor(FF) {
-         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
-           for (const jF in FF) Object.prototype.hasOwnProperty.call(FF, jF) && this._setDefaultValue(jF)
-       }
-       get isDirty() {
-         return this._isDirty
-       }
-       markAsProcessed() {
-         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
- ... (40 more removed lines; see GitHub link above)
+     })();
+     SV.d.FreeCameraKeyboardMoveInput = ZV;
+     var cV = PV(39997),
+       bV = PV(43506);
+     let kV = (() => {
+       var VV;
+       let XV, PV, fV = [],
+         IV = [],
+         SV = [],
+         gV = [];
+       return VV = class {
+         _applyPointerRotation(VV, XV) {
+           this._pointerConditions.button = this._currentActiveButton;
+           const PV = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
+           if (!PV || "rotate" !== PV.interaction) return;
+           const tV = PV.Z5 ?? PV.sensitivity ?? 1 / this.angularSensibility,
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L351-L357` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L263-L265) · [Before (L351-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L351-L357)

```diff
-         return !0
-       }
-       cloneTo(FF) {
-         this._keys.length !== FF._keys.length && (FF._keys = this._keys.slice(0));
-         for (let jF = 0; jF < this._keys.length; jF++) {
-           const pF = this._keys[jF];
-           FF[pF] = this[pF]
+         constructor() {
+           let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = VV, this.buttons = (0, tV.k)(this, fV, [0, 1, 2]), this.angularSensibility = ((0, tV.k)(this, IV), (0, tV.k)(this, SV, 2e3)), this._pointerInput = (0, tV.k)(this, gV), this._previousPosition = null, this.onPointerMovedObservable = new cV.b, this._all … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L359-L374` → after: `L267-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L267-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L267-L310) · [Before (L359-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L359-L374)

```diff
-       }
-       reset() {
-         for (const FF of this._keys) this._setDefaultValue(FF)
-       }
-       _setDefaultValue(FF) {
-         const jF = this._externalProperties?.[FF]?.type ?? typeof this[FF],
-           pF = this._externalProperties?.[FF]?.default;
-         switch (jF) {
-           case "number":
-             this[FF] = pF ?? 0;
-             break;
-           case "string":
-             this[FF] = pF ?? "";
-             break;
-           default:
-             this[FF] = pF ?? !1
+         attachControl(VV) {
+           VV = jV.i.BackCompatCameraNoPreventDefault(arguments);
+           const XV = this.camera.QL(),
+             PV = XV.getInputElement();
+           this._pointerInput || (this._pointerInput = tV => {
+             const pV = tV.event,
+               fV = "touch" === pV.pointerType;
+             if (!this.touchEnabled && fV) return;
+             if (tV.type !== bV.e.POINTERMOVE && -1 === this.buttons.indexOf(pV.button)) return;
+             const IV = pV.target;
+             if (tV.type === bV.e.POINTERDOWN) {
+               if (fV && -1 !== this._activePointerId || !fV && -1 !== this._currentActiveButton) return;
+               this._activePointerId = pV.pointerId;
+               try {
+                 IV?.setPointerCapture(pV.pointerId)
+               } catch (SV) {} - 1 === this._currentActiveButton && (this._currentActiveButton = pV.button), this._previousPosition = {
+ ... (28 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L376-L388` → after: `L312-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L312-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L312-L321) · [Before (L376-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L376-L388)

```diff
-       }
-       toString() {
-         let FF = "";
-         for (let jF = 0; jF < this._keys.length; jF++) {
-           const pF = this._keys[jF],
-             HF = this[pF];
-           switch (typeof HF) {
-             case "number":
-             case "string":
-               FF += "#define " + pF + " " + HF + "\n";
-               break;
-             default:
-               HF && (FF += "#define " + pF + "\n")
+         onContextMenu(VV) {
+           VV.preventDefault()
+         }
+         detachControl() {
+           if (this._observer) {
+             if (this.camera.xJ()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const VV = this.camera.QL().getInputElement();
+               VV && VV.removeEventListener("contextmenu", this._contextMenuBind)
+             }
+             this.onPointerMovedObservable && this.onPointerMovedObservable.clear(), this._observer = null, this._onMouseMove = null, this._previousPosition = null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L391-L443` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L325-L326) · [Before (L391-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L391-L443)

```diff
-         return FF
-       }
-     }
-   },
-   43164: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => tF,
-       f: () => WF,
-       i: () => vF
-     });
-     var HF, oF = pF(39410);
- 
-     function vF(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const HF = jF(FF);
-       if (!Number.isInteger(HF) || HF < 0 || HF > pF) throw new Error(`Invalid geometry object ID ${HF} for mesh "${FF.name}". Object IDs must be integers between 0 and 0x${pF.toString(16).toUpperCase()}.`);
- ... (37 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseInput"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L445-L493` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L328-L329) · [Before (L445-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L445-L493)

```diff
-         HF.objectIdIsRedFormat && (oF += "#define PREPASS_OBJECT_ID_R8\n"), HF._defines = oF + `#define SCENE_MRT_COUNT ${jF.length}\n`
-       }
-       static _PrepareStringDefines(FF, jF) {
-         const pF = tF._Configurations[FF];
-         return !!pF?._defines && (jF.push(pF._defines), !0)
-       }
-       static _BindAttachmentsForEffect(FF, jF) {
-         const pF = tF._Configurations[FF.currentRenderPassId];
-         return !pF?._attachments || (FF.bindAttachments(jF._multiTarget ? pF._attachments : pF._colorAttachments), jF._multiTarget || void 0 !== pF.defines.PREPASS_COLOR_INDEX)
-       }
-       static _RestoreAttachments(FF) {
-         const jF = tF._Configurations[FF.currentRenderPassId];
-         jF?._colorAttachments && FF.bindAttachments(jF._colorAttachments)
-       }
-       static _BindColorAttachments(FF) {
-         const jF = tF._Configurations[FF.currentRenderPassId];
- ... (33 more removed lines; see GitHub link above)
+         getSimpleName() {
+           return "mouse"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L495-L507` → after: `L331-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L331-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L331-L379) · [Before (L495-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L495-L507)

```diff
-         pF.PREPASS_OBJECT_ID_R8 = HF.objectIdIsRedFormat, pF.SCENE_MRT_COUNT = HF._mrtCount ?? oF, pF.BONES_VELOCITY_ENABLED = jF.useBones && jF.computeBonesUsingShaders && jF.skeleton && !jF.skeleton.isUsingTextureForMatrices && -1 === HF.excludedSkinnedMesh.indexOf(jF)
-       }
-       static Bind(FF, jF, pF, HF, oF) {
-         const KF = tF._Configurations[FF];
-         if (!KF) return;
-         const zF = pF.TE(),
-           CF = zF.Gl();
-         if (KF.reverseCulling && CF.setStateCullFaceType(zF._mirroredCameraPosition ? oF.cullBackFaces : !oF.cullBackFaces), void 0 !== KF.defines.PREPASS_OBJECT_ID_INDEX) {
-           const FF = KF.objectIdIsRedFormat ? 255 : 16777215;
-           let HF = pF.uniqueId;
-           if (KF.objectIdProvider) HF = vF(pF, KF.objectIdProvider, FF);
-           else if (HF > FF) throw new Error(`Invalid geometry object ID ${HF} for mesh "${pF.name}". Object IDs must be integers between 0 and 0x${FF.toString(16).toUpperCase()}.`);
-           jF.setFloat("objectId", HF)
+       }, (() => {
+         const jV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         XV = [(0, pV.K)()], PV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+             has: VV => "buttons" in VV,
+             get: VV => VV.buttons,
+             set: (VV, XV) => {
+               VV.buttons = XV
+             }
+           },
+           metadata: jV
+         }, fV, IV), (0, tV.j)(null, null, PV, {
+ ... (33 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L509-L511` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L381-L387) · [Before (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L509-L511)

```diff
-         if (void 0 !== KF.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
-           const FF = KF.meshBlendTagProvider ? WF(pF, KF.meshBlendTagProvider) : pF.meshBlendingTag;
-           jF.setInt("meshBlendTag", FF)
+         attachControl(VV) {
+           VV = jV.i.BackCompatCameraNoPreventDefault(arguments), this._wheel = XV => {
+             if (XV.type !== bV.e.POINTERWHEEL) return;
+             const PV = XV.event,
+               tV = PV.deltaMode === LV.b.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+             this._wheelDeltaX += this.wheelPrecisionX * tV * PV.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * tV * PV.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * tV * PV.deltaZ / this._normalize, PV.preventDefault && (VV || PV.pre … [truncated]
+           }, this._observer = this.camera.xJ()._inputManager._addCameraPointerObserver(this._wheel, bV.e.POINTERWHEEL)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L513-L522` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L389-L390) · [Before (L513-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L513-L522)

```diff
-         if (void 0 !== KF.defines.PREPASS_VELOCITY_INDEX || void 0 !== KF.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
-           const FF = KF._currentWorldMatrices ?? (KF._currentWorldMatrices = {}),
-             oF = KF._worldMatrixFrameIds ?? (KF._worldMatrixFrameIds = {});
-           if (FF[pF.uniqueId] || (FF[pF.uniqueId] = HF.clone(), KF.previousWorldMatrices[pF.uniqueId] = HF.clone()), oF[pF.uniqueId] !== CF.frameId && (KF.previousWorldMatrices[pF.uniqueId].wT(FF[pF.uniqueId]), oF[pF.uniqueId] = CF.frameId), FF[pF.uniqueId].wT(HF), -1 === KF.last … [truncated]
-             const FF = pF.skeleton;
-             if (!FF.isUsingTextureForMatrices || -1 === jF.getUniformIndex("boneTextureInfo")) {
-               const HF = FF.getTransformMatrices(pF);
-               HF && (KF.previousBones[pF.uniqueId] || (KF.previousBones[pF.uniqueId] = HF.slice()), jF.setMatrices("mPreviousBones", KF.previousBones[pF.uniqueId]), KF.previousBones[pF.uniqueId].set(HF))
-             }
-           }
+         detachControl() {
+           this._observer && (this.camera.xJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L524-L759` → after: `L392-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L392-L397) · [Before (L524-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L524-L759)

```diff
-       }
-     }
-     tF.GeometryTextureDescriptions = [{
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
- ... (220 more removed lines; see GitHub link above)
+         checkInputs() {
+           this.onChangedObservable.notifyObservers({
+             wheelDeltaX: this._wheelDeltaX,
+             wheelDeltaY: this._wheelDeltaY,
+             wheelDeltaZ: this._wheelDeltaZ
+           }), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L761-L817` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L399-L400) · [Before (L761-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L761-L817)

```diff
-       }
-       _collectPointNames(FF, jF) {
-         if (jF)
-           for (const pF in jF) this._codeInjectionPoints[FF] || (this._codeInjectionPoints[FF] = {}), this._codeInjectionPoints[FF][pF] = !0
-       }
-       _injectCustomCode(FF, jF) {
-         return (pF, HF) => {
-           jF && (HF = jF(pF, HF)), this._uboDeclaration && (HF = HF.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (HF = HF.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
-           const oF = this._codeInjectionPoints?.[pF];
-           if (!oF) return HF;
-           let KF = null;
-           for (let jF in oF) {
-             let oF = "";
-             for (const HF of this._activePlugins) {
-               const tF = this._material.shaderLanguage;
-               let zF = HF.getCustomCode(pF, tF)?.[jF];
- ... (41 more removed lines; see GitHub link above)
+         getClassName() {
+           return "BaseCameraMouseWheelInput"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L819-L830` → after: `L402-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L402-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L402-L457) · [Before (L819-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L819-L830)

```diff
-       }
-     }
-     KF._MaterialPluginClassToMainDefine = {}, KF._MaterialPluginCounter = 0;
- 
-     function zF(FF, jF) {
-       return FF.replace(/\$(\d+)/g, ((FF, pF) => {
-         const HF = Number(pF);
-         return HF < jF.length ? jF[HF] : ""
-       }))
-     }
-     var CF = pF(42835),
-       qF = pF(39443);
+         getSimpleName() {
+           return "mousewheel"
+         }
+       }, (() => {
+         const jV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         XV = [(0, pV.K)()], PV = [(0, pV.K)()], fV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
+           kind: "field",
+           name: "wheelPrecisionX",
+           static: !1,
+           private: !1,
+           access: {
+             has: VV => "wheelPrecisionX" in VV,
+             get: VV => VV.wheelPrecisionX,
+             set: (VV, XV) => {
+               VV.wheelPrecisionX = XV
+             }
+ ... (40 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L832-L837` → after: `L459-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L459-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L459-L829) · [Before (L832-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L832-L837)

```diff
-         var FF;
-         let jF, pF, vF, WF, tF = [],
-           zF = [],
-           qF = [],
-           gF = [],
-           iF = [],
+       var VV;
+       let XV, PV, IV, SV, gV, jV, ZV, cV, bV, kV = TV,
+         LV = [];
+       return VV = class extends kV {
+         constructor() {
+           super(...arguments), this.camera = (0, tV.k)(this, LV), this._moveRelative = fV.o.Zero(), this._rotateRelative = fV.o.Zero(), this._moveScene = fV.o.Zero(), this._wheelXAction = wV.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = wV.MoveRelative, thi … [truncated]
+         }
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
+         }
+         set wheelXMoveRelative(VV) {
+           null === VV && this._wheelXAction !== wV.MoveRelative || (this._wheelXAction = wV.MoveRelative, this._wheelXActionCoordinate = VV)
+         }
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== wV.MoveRelative ? null : this._wheelXActionCoordinate
+         }
+ ... (355 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L841-L843` → after: `L833-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L833-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L833-L836) · [Before (L841-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L841-L843)

```diff
-         return FF = class {
-           isCompatible(FF) {
-             return 0 === FF
+         return VV = class extends ZV {
+           get angularSensibility() {
+             const VV = this.inputs.attached.mouse;
+             return VV ? VV.angularSensibility : 0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L845-L846` → after: `L838-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L838-L840) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L845-L846)

```diff
-           _enable(FF) {
-             FF && this._pluginManager._activatePlugin(this)
+           set angularSensibility(VV) {
+             const XV = this.inputs.attached.mouse;
+             XV && (XV.angularSensibility = VV)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L848-L854` → after: `L842-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L842-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L842-L856) · [Before (L848-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L848-L854)

```diff
-           constructor(FF, jF, pF, oF) {
-             let vF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-               WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-               CF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-             this.name = (0, HF.k)(this, tF, void 0), this.priority = ((0, HF.k)(this, zF), (0, HF.k)(this, qF, 500)), this.resolveIncludes = ((0, HF.k)(this, gF), (0, HF.k)(this, iF, !1)), this.registerForExtraEvents = ((0, HF.k)(this, lF), (0, HF.k)(this, sF, !1)), this.doNotSer … [truncated]
-               FF.pluginManager = void 0
-             }))), this._pluginDefineNames = oF, this._pluginManager = FF.pluginManager, vF && this._pluginManager._addPlugin(this), WF && this._enable(!0), this.markAllDefinesAsDirty = FF._dirtyCallbacks[127]
+           get keysUp() {
+             const VV = this.inputs.attached.keyboard;
+             return VV ? VV.keysUp : []
+           }
+           set keysUp(VV) {
+             const XV = this.inputs.attached.keyboard;
+             XV && (XV.keysUp = VV)
+           }
+           get keysUpward() {
+             const VV = this.inputs.attached.keyboard;
+             return VV ? VV.keysUpward : []
+           }
+           set keysUpward(VV) {
+             const XV = this.inputs.attached.keyboard;
+             XV && (XV.keysUpward = VV)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L856-L857` → after: `L858-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L858-L860) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L856-L857)

```diff
-           getClassName() {
-             return "MaterialPluginBase"
+           get keysDown() {
+             const VV = this.inputs.attached.keyboard;
+             return VV ? VV.keysDown : []
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L859-L860` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L862-L864) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L859-L860)

```diff
-           isReadyForSubMesh(FF, jF, pF, HF) {
-             return !0
+           set keysDown(VV) {
+             const XV = this.inputs.attached.keyboard;
+             XV && (XV.keysDown = VV)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L862-L866` → after: `L866-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L866-L868) · [Before (L862-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L862-L866)

```diff
-           hardBindForSubMesh(FF, jF, pF, HF) {}
-           bindForSubMesh(FF, jF, pF, HF) {}
-           dispose(FF) {}
-           getCustomCode(FF) {
-             return null
+           get keysDownward() {
+             const VV = this.inputs.attached.keyboard;
+             return VV ? VV.keysDownward : []
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L868-L877` → after: `L870-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L870-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L870-L916) · [Before (L868-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L868-L877)

```diff
-           collectDefines(FF) {
-             if (this._pluginDefineNames)
-               for (const jF of Object.keys(this._pluginDefineNames)) {
-                 if ("_" === jF[0]) continue;
-                 const pF = typeof this._pluginDefineNames[jF];
-                 FF[jF] = {
-                   type: "number" === pF ? "number" : "string" === pF ? "string" : "boolean" === pF ? "boolean" : "object",
-                   default: this._pluginDefineNames[jF]
-                 }
-               }
+           set keysDownward(VV) {
+             const XV = this.inputs.attached.keyboard;
+             XV && (XV.keysDownward = VV)
+           }
+           get keysLeft() {
+             const VV = this.inputs.attached.keyboard;
+             return VV ? VV.keysLeft : []
+           }
+           set keysLeft(VV) {
+             const XV = this.inputs.attached.keyboard;
+             XV && (XV.keysLeft = VV)
+           }
+           get keysRight() {
+             const VV = this.inputs.attached.keyboard;
+             return VV ? VV.keysRight : []
+           }
+ ... (31 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L879-L882` → after: `L918-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L918-L920) · [Before (L879-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L879-L882)

```diff
-           prepareDefinesBeforeAttributes(FF, jF, pF) {}
-           prepareDefines(FF, jF, pF) {}
-           hasTexture(FF) {
-             return !1
+           set keysRotateDown(VV) {
+             const XV = this.inputs.attached.keyboard;
+             XV && (XV.keysRotateDown = VV)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L884-L885` → after: `L922-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L922-L927) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L884-L885)

```diff
-           hasRenderTargetTextures() {
-             return !1
+           constructor(VV, XV, PV) {
+             var pV;
+             super(VV, XV, PV, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), pV = this, this.ellipsoid = (0, tV.k)(this, cV, new fV.o(.5, 1, .5)), this.ellipsoidOffset = ((0, tV.k)(this, bV), (0, tV.k)(this, kV, new fV.o(0, 0, 0))), this.checkCollisions = (( … [truncated]
+               let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+               pV._newPosition.oB(XV), pV._newPosition.subtractToRef(pV._oldPosition, pV._diffPosition), pV._diffPosition.length() > EV.d.CollisionsEpsilon && (pV.position.addToRef(pV._diffPosition, pV._deferredPositionUpdate), pV._deferOnly ? pV._deferredUpdated = !0 : pV.positio … [truncated]
+             }, this.inputs = new lV(this), this.inputs.addKeyboard().addMouse()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L887-L891` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L929-L930) · [Before (L887-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L887-L891)

```diff
-           fillRenderTargetTextures(FF) {}
-           getActiveTextures(FF) {}
-           getAnimatables(FF) {}
-           addFallbacks(FF, jF, pF) {
-             return pF
+           attachControl(VV, XV) {
+             XV = jV.i.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(XV)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L893-L897` → after: `L932-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L932-L933) · [Before (L893-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L893-L897)

```diff
-           getSamplers(FF) {}
-           getAttributes(FF, jF, pF) {}
-           getUniformBuffersNames(FF) {}
-           getUniforms() {
-             return {}
+           detachControl() {
+             this.inputs.detachElement(), this.cameraDirection = new fV.o(0, 0, 0), this.cameraRotation = new fV.n(0, 0)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L899-L900` → after: `L935-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L935-L936) · [Before (L899-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L899-L900)

```diff
-           copyTo(FF) {
-             CF.b.Clone((() => FF), this)
+           get collisionMask() {
+             return this._collisionMask
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L902-L903` → after: `L938-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L938-L939) · [Before (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L902-L903)

```diff
-           serialize() {
-             return CF.b.Serialize(this)
+           set collisionMask(VV) {
+             this._collisionMask = isNaN(VV) ? -1 : VV
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L905-L906` → after: `L941-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L941-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L941-L968) · [Before (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L905-L906)

```diff
-           parse(FF, jF, pF) {
-             CF.b.Parse((() => this), FF, jF, pF)
+           _collideWithWorld(VV) {
+             let XV;
+             XV = this.parent ? fV.o.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, XV.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
+             const PV = this.xJ().collisionCoordinator;
+             this._collider || (this._collider = PV.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
+             let tV = VV;
+             this.applyGravity && (tV = VV.add(this.xJ().gravity)), PV.getNewPosition(this._oldPosition, tV, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+           }
+           _checkInputs() {
+             this._localDirection || (this._localDirection = fV.o.Zero(), this._transformedDirection = fV.o.Zero()), this.inputs.checkInputs(), super._checkInputs()
+           }
+           set needMoveForGravity(VV) {
+             this._needMoveForGravity = VV
+           }
+           get needMoveForGravity() {
+             return this._needMoveForGravity
+ ... (12 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L909-L910` → after: `L971-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L971-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L971-L972) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L909-L910)

```diff
-           const KF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           jF = [(0, oF.I)()], pF = [(0, oF.I)()], vF = [(0, oF.I)()], WF = [(0, oF.I)()], (0, HF.i)(null, null, jF, {
+           const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(ZV[Symbol.metadata] ?? null) : void 0;
+           XV = [(0, pV.G)()], PV = [(0, pV.G)()], SV = [(0, pV.K)()], gV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L912` → after: `L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L974) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L912)

```diff
-             name: "name",
+             name: "ellipsoid",
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L916-L917` → after: `L978-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L978-L979) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L916-L917)

```diff
-               has: FF => "name" in FF,
-               get: FF => FF.name,
+               has: VV => "ellipsoid" in VV,
+               get: VV => VV.ellipsoid,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L919` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L981) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L919)

```diff
-                 FF.name = jF
+                 VV.ellipsoid = XV
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L923` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L985) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L923)

```diff
-           }, tF, zF), (0, HF.i)(null, null, pF, {
+           }, cV, bV), (0, tV.j)(null, null, PV, {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L925` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L987) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L925)

```diff
-             name: "priority",
+             name: "ellipsoidOffset",
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L929-L930` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L991-L992) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L929-L930)

```diff
-               has: FF => "priority" in FF,
-               get: FF => FF.priority,
+               has: VV => "ellipsoidOffset" in VV,
+               get: VV => VV.ellipsoidOffset,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L932` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L994) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L932)

```diff
-                 FF.priority = jF
+                 VV.ellipsoidOffset = XV
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L936` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L998) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L936)

```diff
-           }, qF, gF), (0, HF.i)(null, null, vF, {
+           }, kV, LV), (0, tV.j)(null, null, SV, {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L938` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L1000) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L938)

```diff
-             name: "resolveIncludes",
+             name: "checkCollisions",
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L942-L943` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L1004-L1005) · [Before (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L942-L943)

```diff
-               has: FF => "resolveIncludes" in FF,
-               get: FF => FF.resolveIncludes,
+               has: VV => "checkCollisions" in VV,
+               get: VV => VV.checkCollisions,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L945` → after: `L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L1007) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L945)

```diff
-                 FF.resolveIncludes = jF
+                 VV.checkCollisions = XV
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L949` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L1011) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L949)

```diff
-           }, iF, lF), (0, HF.i)(null, null, WF, {
+           }, TV, wV), (0, tV.j)(null, null, gV, {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L951` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L1013) · [Before (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L951)

```diff
-             name: "registerForExtraEvents",
+             name: "applyGravity",
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L955-L956` → after: `L1017-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L1017-L1018) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L955-L956)

```diff
-               has: FF => "registerForExtraEvents" in FF,
-               get: FF => FF.registerForExtraEvents,
+               has: VV => "applyGravity" in VV,
+               get: VV => VV.applyGravity,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L958` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L1020) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L958)

```diff
-                 FF.registerForExtraEvents = jF
+                 VV.applyGravity = XV
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L971-L2730` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/309.js#L1033) · [Before (L971-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/309.js#L971-L2730)

```diff
- 
-     function lF() {
-       iF || (iF = !0, (0, qF.d)("BABYLON.MaterialPluginBase", gF))
-     }
-   },
-   43059: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => HF
-     });
-     class HF {
-       constructor() {
-         this.previousWorldMatrices = {}, this.previousBones = {}
-       }
-       static AddUniforms(FF) {
-         FF.push("previousWorld", "previousViewProjection", "mPreviousBones")
-       }
- ... (1744 more removed lines; see GitHub link above)
+     KV || (KV = !0, (0, OV.g)("BABYLON.FreeCamera", FV))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (138 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L4)

```diff
-   43086: (FF, jF, pF) => {
+   43582: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L6-L16` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L6) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L6-L16)

```diff
-       b: () => HF
-     });
-     class HF {
-       constructor(FF, jF, pF) {
-         this.bu = FF, this.bv = jF, this.distance = pF, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
-   },
-   43101: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => WF
+       e: () => bV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L18-L65` → after: `L8-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L8-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L8-L43) · [Before (L18-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L18-L65)

```diff
-     var HF = pF(39420),
-       oF = pF(39410),
-       vF = pF(39416);
-     class WF {
-       constructor(FF, jF, pF) {
-         this.vectors = (0, HF.d)(8, oF.q.Zero), this.center = oF.q.Zero(), this.centerWorld = oF.q.Zero(), this.extendSize = oF.q.Zero(), this.extendSizeWorld = oF.q.Zero(), this.directions = (0, HF.d)(3, oF.q.Zero), this.vectorsWorld = (0, HF.d)(8, oF.q.Zero), this.minimumWorld  … [truncated]
-       }
-       reConstruct(FF, jF, pF) {
-         const HF = FF.x,
-           vF = FF.y,
-           WF = FF.z,
-           tF = jF.x,
-           KF = jF.y,
-           zF = jF.z,
-           CF = this.vectors;
-         this.minimum.FpF(HF, vF, WF), this.maximum.FpF(tF, KF, zF), CF[0].FpF(HF, vF, WF), CF[1].FpF(tF, KF, zF), CF[2].FpF(tF, vF, WF), CF[3].FpF(HF, KF, WF), CF[4].FpF(HF, vF, zF), CF[5].FpF(tF, KF, WF), CF[6].FpF(HF, KF, zF), CF[7].FpF(tF, vF, zF), jF.addToRef(FF, this.center) … [truncated]
- ... (32 more removed lines; see GitHub link above)
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(39969),
+       IV = PV(40089),
+       SV = PV(43549),
+       gV = PV(43472),
+       jV = PV(40011),
+       ZV = PV(43531),
+       cV = PV(43358);
+     let bV = (() => {
+       var VV, XV;
+       let PV, bV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV = SV.e,
+         OV = [],
+         FV = [],
+         KV = [],
+         rV = [],
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L67-L125` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L45-L46) · [Before (L67-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L67-L125)

```diff
-         oF.q.FromArrayToRef(FF.m, 0, HF[0]), oF.q.FromArrayToRef(FF.m, 4, HF[1]), oF.q.FromArrayToRef(FF.m, 8, HF[2]), this._worldMatrix = FF
-       }
-       isInFrustum(FF) {
-         return WF.IsInFrustum(this.vectorsWorld, FF)
-       }
-       isCompletelyInFrustum(FF) {
-         return WF.IsCompletelyInFrustum(this.vectorsWorld, FF)
-       }
-       intersectsPoint(FF) {
-         const jF = this.minimumWorld,
-           pF = this.maximumWorld,
-           HF = jF.x,
-           oF = jF.y,
-           WF = jF.z,
-           tF = pF.x,
-           KF = pF.y,
- ... (43 more removed lines; see GitHub link above)
+         set range(VV) {
+           this._range = VV, this._inverseSquaredRange = 1 / (this.range * this.range)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L127-L179` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L48-L49) · [Before (L127-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L127-L179)

```diff
-         return !0
-       }
-       static IsInFrustum(FF, jF) {
-         for (let pF = 0; pF < 6; ++pF) {
-           let HF = !0;
-           const oF = jF[pF];
-           for (let jF = 0; jF < 8; ++jF)
-             if (oF.dotCoordinate(FF[jF]) >= 0) {
-               HF = !1;
-               break
-             } if (HF) return !1
-         }
-         return !0
-       }
-     }
-     WF._TmpVector3 = (0, HF.d)(3, oF.q.Zero)
- ... (37 more removed lines; see GitHub link above)
+         get intensityMode() {
+           return this._intensityMode
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L181-L385` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/310.js#L51-L52) · [Before (L181-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/310.js#L181-L385)

```diff
-       }
-       isInFrustum(FF) {
-         const jF = this.centerWorld,
-           pF = this.radiusWorld;
-         for (let HF = 0; HF < 6; HF++)
-           if (FF[HF].dotCoordinate(jF) <= -pF) return !1;
-         return !0
-       }
-       isCenterInFrustum(FF) {
-         const jF = this.centerWorld;
-         for (let pF = 0; pF < 6; pF++)
-           if (FF[pF].dotCoordinate(jF) < 0) return !1;
-         return !0
-       }
-       intersectsPoint(FF) {
-         const jF = oF.q.DistanceSquared(this.centerWorld, FF);
- ... (189 more removed lines; see GitHub link above)
+         set intensityMode(VV) {
+           this._intensityMode = VV, this._computePhotometricScale()
```
