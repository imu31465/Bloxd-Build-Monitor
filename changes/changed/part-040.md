# Changed — Bundle Modifications Report (Part 040 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `40 / 106` (**275** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (216 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 122. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L878-L880` → after: `L2484-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2484-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2484-L2488) · [Before (L878-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L878-L880)

```diff
-           set keysLeft(II) {
-             const JI = this.inputs.attached.keyboard;
-             JI && (JI.keysLeft = II)
+           const OO = DO.trim();
+           if (!OO) continue;
+           if (OO.startsWith("//")) {
+             this._lines.push(DO);
+             continue
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L882-L884` → after: `L2490-L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2490-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2490-L2498) · [Before (L882-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L882-L884)

```diff
-           get keysRight() {
-             const II = this.inputs.attached.keyboard;
-             return II ? II.keysRight : []
+           const MO = OO.indexOf(";");
+           if (-1 === MO) this._lines.push(OO);
+           else if (MO === OO.length - 1) OO.length > 1 && this._lines.push(OO);
+           else {
+             const OO = DO.split(";");
+             for (let DO = 0; DO < OO.length; DO++) {
+               let MO = OO[DO];
+               MO && (MO = MO.trim(), MO && this._lines.push(MO + (DO !== OO.length - 1 ? ";" : "")))
+             }
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L886-L888` → after: `L2500-L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2500-L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2500-L2764) · [Before (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L886-L888)

```diff
-           set keysRight(II) {
-             const JI = this.inputs.attached.keyboard;
-             JI && (JI.keysRight = II)
+         }
+       }
+     }
+     class HO extends TO {
+       process(OO, DO, MO) {
+         for (let TO = 0; TO < this.children.length; TO++) {
+           const SO = this.children[TO];
+           if (SO.isValid(OO)) return SO.process(OO, DO, MO)
+         }
+         return ""
+       }
+     }
+     class IO extends TO {
+       isValid(OO) {
+         return this.testExpression.isTrue(OO)
+       }
+ ... (249 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L890-L892` → after: `L2766-L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2766-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2766-L2812) · [Before (L890-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L890-L892)

```diff
-           get keysRotateLeft() {
-             const II = this.inputs.attached.keyboard;
-             return II ? II.keysRotateLeft : []
+         }
+         const IO = new TO;
+         if (IO.line = SO, DO.children.push(IO), "#" === SO[0] && "d" === SO[1]) {
+           const OO = SO.replace(";", "").split(" ");
+           IO.additionalDefineKey = OO[1], 3 === OO.length && (IO.additionalDefineValue = OO[2])
+         }
+       }
+       return !1
+     }
+ 
+     function yO(OO, DO, MO, HO) {
+       const IO = new TO,
+         uO = new SO;
+       return uO.lineIndex = -1, uO.lines = OO.split("\n"), eO(uO, IO, HO), IO.process(DO, MO, HO)
+     }
+ 
+ ... (31 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L894-L896` → after: `L2814-L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2814-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2814-L2823) · [Before (L894-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L894-L896)

```diff
-           set keysRotateLeft(II) {
-             const JI = this.inputs.attached.keyboard;
-             JI && (JI.keysRotateLeft = II)
+           if (uO[4]) {
+             const OO = uO[5];
+             if (-1 !== OO.indexOf("..")) {
+               const TO = OO.split(".."),
+                 SO = parseInt(TO[0]);
+               let HO = parseInt(TO[1]),
+                 IO = MO.slice(0);
+               MO = "", isNaN(HO) && (HO = DO.indexParameters[TO[1]]);
+               for (let OO = SO; OO < HO; OO++) DO.supportsUniformBuffers || (IO = IO.replace(pO, ((OO, DO) => DO + "{X}"))), MO += IO.replace(wO, OO.toString()) + "\n"
+             } else DO.supportsUniformBuffers || (MO = MO.replace(pO, ((OO, DO) => DO + "{X}"))), MO = MO.replace(wO, OO)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L898-L900` → after: `L2825-L2829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2825-L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2825-L2829) · [Before (L898-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L898-L900)

```diff
-           get keysRotateRight() {
-             const II = this.inputs.attached.keyboard;
-             return II ? II.keysRotateRight : []
+           const TO = [];
+           for (const OO of SO) {
+             const DO = OO.split(uO[0]);
+             for (let OO = 0; OO < DO.length - 1; OO++) TO.push(DO[OO]), TO.push(MO);
+             TO.push(DO[DO.length - 1])
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L902-L904` → after: `L2831-L27844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2831-L27844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2831-L27844) · [Before (L902-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L902-L904)

```diff
-           set keysRotateRight(II) {
-             const JI = this.inputs.attached.keyboard;
-             JI && (JI.keysRotateRight = II)
+           SO = TO, HO = HO || MO.indexOf("#include<") >= 0 || MO.indexOf("#include <") >= 0
+         }
+       }
+       CO.length = 0;
+       const IO = SO.join("");
+       HO ? YO(IO.toString(), DO, MO) : MO(IO)
+     }
+     const WO = {
+       loadFile: (OO, DO, MO, TO, SO, HO) => {
+         throw (0, gO.j)("FileTools")
+       }
+     }
+   },
+   43128: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO
+ ... (24998 more added lines; see GitHub link above)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L906-L908` → after: `L27846-L27854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27846-L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27846-L27854) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L906-L908)

```diff
-           get keysRotateUp() {
-             const II = this.inputs.attached.keyboard;
-             return II ? II.keysRotateUp : []
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const OO = this._inputs[sO.Keyboard][0];
+             for (let DO = 0; DO < OO.length; DO++)
+               if (0 !== OO[DO]) {
+                 OO[DO] = 0;
+                 const MO = fO.CreateDeviceEvent(sO.Keyboard, 0, DO, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(sO.Keyboard, 0, MO)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L910-L912` → after: `L27856-L27868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27856-L27868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27856-L27868) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L910-L912)

```diff
-           set keysRotateUp(II) {
-             const JI = this.inputs.attached.keyboard;
-             JI && (JI.keysRotateUp = II)
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, wO.h)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+         for (let TO = 0; TO < this._maxTouchPoints; TO++) this._activeTouchIds[TO] = -1;
+         this._pointerMoveEvent = OO => {
+           const DO = this._getPointerType(OO);
+           let MO = DO === sO.Mouse ? 0 : this._activeTouchIds.indexOf(OO.pointerId);
+           if (DO === sO.Touch && -1 === MO) {
+             if (0 === OO.buttons) return;
+             const SO = this._activeTouchIds.indexOf(-1);
+             if (!(SO >= 0)) return void TO.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             MO = SO, this._activeTouchIds[SO] = OO.pointerId, this._onDeviceConnected(DO, MO)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L914-L916` → after: `L27870-L27874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27870-L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27870-L27874) · [Before (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L914-L916)

```diff
-           get keysRotateDown() {
-             const II = this.inputs.attached.keyboard;
-             return II ? II.keysRotateDown : []
+           this._inputs[DO] || (this._inputs[DO] = {}), this._inputs[DO][MO] || this._addPointerDevice(DO, MO, OO.clientX, OO.clientY);
+           const SO = this._inputs[DO][MO];
+           if (SO) {
+             const TO = OO;
+             TO.inputIndex = AO.Move, SO[AO.Horizontal] = OO.clientX, SO[AO.Vertical] = OO.clientY, DO === sO.Touch && 0 === SO[AO.LeftClick] && (SO[AO.LeftClick] = 1), void 0 === OO.pointerId && (OO.pointerId = this._mouseId), this._onInputChanged(DO, MO, TO), this._usingSafari | … [truncated]
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L918-L920` → after: `L27876-L27882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27876-L27882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27876-L27882) · [Before (L918-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L918-L920)

```diff
-           set keysRotateDown(II) {
-             const JI = this.inputs.attached.keyboard;
-             JI && (JI.keysRotateDown = II)
+         }, this._pointerDownEvent = OO => {
+           const DO = this._getPointerType(OO);
+           let MO = DO === sO.Mouse ? 0 : OO.pointerId;
+           if (DO === sO.Touch) {
+             let DO = this._activeTouchIds.indexOf(OO.pointerId);
+             if (-1 === DO && (DO = this._activeTouchIds.indexOf(-1)), !(DO >= 0)) return void TO.f.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             MO = DO, this._activeTouchIds[DO] = OO.pointerId
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L922-L927` → after: `L27884-L27898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27884-L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27884-L27898) · [Before (L922-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L922-L927)

```diff
-           constructor(II, JI, iI) {
-             var rI;
-             super(II, JI, iI, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), rI = this, this.ellipsoid = (0, pI.i)(this, xI, new mI.v(.5, 1, .5)), this.ellipsoidOffset = ((0, pI.i)(this, kI), (0, pI.i)(this, eI, new mI.v(0, 0, 0))), this.checkCollisions = (( … [truncated]
-               let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-               rI._newPosition.WU(JI), rI._newPosition.subtractToRef(rI._oldPosition, rI._diffPosition), rI._diffPosition.length() > cI.d.CollisionsEpsilon && (rI.position.addToRef(rI._diffPosition, rI._deferredPositionUpdate), rI._deferOnly ? rI._deferredUpdated = !0 : rI.positio … [truncated]
-             }, this.inputs = new yI(this), this.inputs.addKeyboard().addMouse()
+           this._inputs[DO] || (this._inputs[DO] = {}), this._inputs[DO][MO] ? DO === sO.Touch && this._onDeviceConnected(DO, MO) : this._addPointerDevice(DO, MO, OO.clientX, OO.clientY);
+           const SO = this._inputs[DO][MO];
+           if (SO) {
+             const TO = SO[AO.Horizontal],
+               IO = SO[AO.Vertical];
+             if (DO === sO.Mouse) {
+               if (void 0 === OO.pointerId && (OO.pointerId = this._mouseId), !document.pointerLockElement) try {
+                 this._elementToAttachTo.setPointerCapture(this._mouseId)
+               } catch (HO) {}
+             } else if (OO.pointerId && !document.pointerLockElement) try {
+               this._elementToAttachTo.setPointerCapture(OO.pointerId)
+             } catch (HO) {}
+             SO[AO.Horizontal] = OO.clientX, SO[AO.Vertical] = OO.clientY, SO[OO.button + 2] = 1;
+             const uO = OO;
+             uO.inputIndex = OO.button + 2, this._onInputChanged(DO, MO, uO), TO === OO.clientX && IO === OO.clientY || (uO.inputIndex = AO.Move, this._onInputChanged(DO, MO, uO))
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L929-L930` → after: `L27900-L27905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27900-L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27900-L27905) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L929-L930)

```diff
-           attachControl(II, JI) {
-             JI = MI.c.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(JI)
+         }, this._pointerUpEvent = OO => {
+           const DO = this._getPointerType(OO),
+             MO = DO === sO.Mouse ? 0 : this._activeTouchIds.indexOf(OO.pointerId);
+           if (DO === sO.Touch) {
+             if (-1 === MO) return;
+             this._activeTouchIds[MO] = -1
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L932-L933` → after: `L27907-L27915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27907-L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27907-L27915) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L932-L933)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this.cameraDirection = new mI.v(0, 0, 0), this.cameraRotation = new mI.t(0, 0)
+           const TO = this._inputs[DO]?.[MO];
+           let SO = OO.button,
+             HO = TO && 0 !== TO[SO + 2];
+           if (!HO && this._isUsingFirefox && this._usingMacOs && TO && (SO = 2 === SO ? 0 : 2, HO = 0 !== TO[SO + 2]), HO) {
+             const HO = TO[AO.Horizontal],
+               IO = TO[AO.Vertical];
+             TO[AO.Horizontal] = OO.clientX, TO[AO.Vertical] = OO.clientY, TO[SO + 2] = 0;
+             const uO = OO;
+             void 0 === OO.pointerId && (OO.pointerId = this._mouseId), HO === OO.clientX && IO === OO.clientY || (uO.inputIndex = AO.Move, this._onInputChanged(DO, MO, uO)), uO.inputIndex = SO + 2, DO === sO.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture … [truncated]
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L935-L936` → after: `L27917-L27956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27917-L27956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27917-L27956) · [Before (L935-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L935-L936)

```diff
-           get collisionMask() {
-             return this._collisionMask
+         }, this._pointerCancelTouch = OO => {
+           const DO = this._activeTouchIds.indexOf(OO);
+           if (-1 === DO) return;
+           this._elementToAttachTo.hasPointerCapture?.(OO) && this._elementToAttachTo.releasePointerCapture(OO), this._inputs[sO.Touch][DO][AO.LeftClick] = 0;
+           const MO = fO.CreateDeviceEvent(sO.Touch, DO, AO.LeftClick, 0, this, this._elementToAttachTo, OO);
+           this._onInputChanged(sO.Touch, DO, MO), this._activeTouchIds[DO] = -1, this._onDeviceDisconnected(sO.Touch, DO)
+         }, this._pointerCancelEvent = OO => {
+           if ("mouse" === OO.pointerType) {
+             const OO = this._inputs[sO.Mouse][0];
+             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
+             for (let DO = AO.LeftClick; DO <= AO.BrowserForward; DO++)
+               if (1 === OO[DO]) {
+                 OO[DO] = 0;
+                 const MO = fO.CreateDeviceEvent(sO.Mouse, 0, DO, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(sO.Mouse, 0, MO)
+               }
+ ... (24 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L938-L939` → after: `L27958-L27967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27958-L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27958-L27967) · [Before (L938-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L938-L939)

```diff
-           set collisionMask(II) {
-             this._collisionMask = isNaN(II) ? -1 : II
+           if (this.isDeviceAvailable(sO.Touch)) {
+             const OO = this._inputs[sO.Touch];
+             for (let DO = 0; DO < this._activeTouchIds.length; DO++) {
+               const MO = this._activeTouchIds[DO];
+               if (this._elementToAttachTo.hasPointerCapture?.(MO) && this._elementToAttachTo.releasePointerCapture(MO), -1 !== MO && 1 === OO[DO]?.[AO.LeftClick]) {
+                 OO[DO][AO.LeftClick] = 0;
+                 const TO = fO.CreateDeviceEvent(sO.Touch, DO, AO.LeftClick, 0, this, this._elementToAttachTo, MO);
+                 this._onInputChanged(sO.Touch, DO, TO), this._activeTouchIds[DO] = -1, this._onDeviceDisconnected(sO.Touch, DO)
+               }
+             }
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L941-L947` → after: `L27969-L28518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR27969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L27969-L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L27969-L28518) · [Before (L941-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L941-L947)

```diff
-           _collideWithWorld(II) {
-             let JI;
-             JI = this.parent ? mI.v.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, JI.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
-             const iI = this.k_().collisionCoordinator;
-             this._collider || (this._collider = iI.createCollider()), this._collider._radius = this.ellipsoid, this._collider.collisionMask = this._collisionMask;
-             let pI = II;
-             this.applyGravity && (pI = II.add(this.k_().gravity)), iI.getNewPosition(this._oldPosition, pI, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+         }, this._pointerWheelEvent = OO => {
+           const DO = sO.Mouse;
+           this._inputs[DO] || (this._inputs[DO] = []), this._inputs[DO][0] || (this._pointerActive = !0, this._registerDevice(DO, 0, lO));
+           const MO = this._inputs[DO][0];
+           if (MO) {
+             MO[AO.MouseWheelX] = OO.deltaX || 0, MO[AO.MouseWheelY] = OO.deltaY || OO.wheelDelta || 0, MO[AO.MouseWheelZ] = OO.deltaZ || 0;
+             const TO = OO;
+             void 0 === OO.pointerId && (OO.pointerId = this._mouseId), 0 !== MO[AO.MouseWheelX] && (TO.inputIndex = AO.MouseWheelX, this._onInputChanged(DO, 0, TO)), 0 !== MO[AO.MouseWheelY] && (TO.inputIndex = AO.MouseWheelY, this._onInputChanged(DO, 0, TO)), 0 !== MO[AO.MouseWh … [truncated]
+           }
+         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = OO => {
+           OO.buttons > 1 && this._pointerCancelEvent(OO)
+         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
+           passive: !1
+         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
+           if (this.isDeviceAvailable(sO.Mouse)) {
+             const OO = this._inputs[sO.Mouse][0];
+ ... (534 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L949-L950` → after: `L28520-L28924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR28520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L28520-L28924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L28520-L28924) · [Before (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L949-L950)

```diff
-           _checkInputs() {
-             this._localDirection || (this._localDirection = mI.v.Zero(), this._transformedDirection = mI.v.Zero()), this.inputs.checkInputs(), super._checkInputs()
+           this.onScenePerformancePriorityChangedObservable.notifyObservers(OO)
+         }
+       }
+       set forceWireframe(OO) {
+         this._forceWireframe !== OO && (this._forceWireframe = OO, this.markAllMaterialsAsDirty(16))
+       }
+       get forceWireframe() {
+         return this._forceWireframe
+       }
+       set skipFrustumClipping(OO) {
+         this._skipFrustumClipping !== OO && (this._skipFrustumClipping = OO)
+       }
+       get skipFrustumClipping() {
+         return this._skipFrustumClipping
+       }
+       set forcePointsCloud(OO) {
+ ... (389 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L952-L953` → after: `L28926-L28928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR28926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L28926-L28928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L28926-L28928) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L952-L953)

```diff
-           set needMoveForGravity(II) {
-             this._needMoveForGravity = II
+           const HO = TO.hasThinInstances || "InstancedMesh" === TO.getClassName() || "InstancedLinesMesh" === TO.getClassName() || MO.getCaps().instancedArrays && TO.instances.length > 0;
+           for (let OO = 0, DO = this._isReadyForMeshStage; OO < DO.length; OO++) {
+             DO[OO].action(TO, HO) || (SO = !1)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L955-L956` → after: `L28930-L28941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR28930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L28930-L28941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L28930-L28941) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L955-L956)

```diff
-           get needMoveForGravity() {
-             return this._needMoveForGravity
+           if (!DO) continue;
+           const IO = TO.material || this.defaultMaterial;
+           if (IO)
+             if (IO._storeEffectOnSubMeshes)
+               for (const OO of TO.IU) {
+                 const DO = OO.WMO();
+                 DO && DO.hasRenderTargetTextures && null != DO.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(DO) && (this._processedMaterials.push(DO), this._materialsRenderTargets.concatWithNoDuplicate(DO.getRenderTargetTextures()))
+               } else IO.hasRenderTargetTextures && null != IO.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(IO) && (this._processedMaterials.push(IO), this._materialsRenderTargets.concatWithNoDuplicate(IO.getRenderTargetTextures()))
+         }
+         if (DO) {
+           for (OO = 0; OO < this._materialsRenderTargets.length; ++OO) {
+             this._materialsRenderTargets.data[OO].isReadyForRendering() || (SO = !1)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L958-L959` → after: `L28943-L28944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR28943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L28943-L28944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L28943-L28944) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L958-L959)

```diff
-           _decideIfNeedsToMove() {
-             return this._needMoveForGravity || Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
+           for (OO = 0; OO < this.customRenderTargets.length; ++OO) {
+             this.customRenderTargets[OO].isReadyForRendering() || (SO = !1)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L961-L962` → after: `L28946-L29101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR28946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L28946-L29101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L28946-L29101) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L961-L962)

```diff
-           _updatePosition() {
-             this.checkCollisions && this.k_().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
+         }
+         for (OO = 0; OO < this.geometries.length; OO++) {
+           2 === this.geometries[OO].delayLoadState && (SO = !1)
+         }
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const HO of this.activeCameras) HO.isReady(!0) || (SO = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (SO = !1));
+         for (const HO of this.kU) HO.isReady() || (SO = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const HO of this.proceduralTextures) HO.isReady() || (SO = !1);
+         if (this.layers)
+           for (const HO of this.layers) HO.isReady() || (SO = !1);
+         if (this.effectLayers)
+           for (const HO of this.effectLayers) HO.isLayerReady() || (SO = !1);
+         for (const HO of this._isReadyChecks) HO.isReady() || (SO = !1);
+         return MO.areAllEffectsReady() || (SO = !1), MO.currentRenderPassId = TO, SO
+ ... (140 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L964-L965` → after: `L29103-L29152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29103-L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29103-L29152) · [Before (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L964-L965)

```diff
-           dispose() {
-             this.inputs.clear(), super.dispose()
+           OO._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), OO.parent || OO._removeFromSceneRootNodes()
+         }
+         return this.onTransformNodeRemovedObservable.notifyObservers(OO), DO
+       }
+       removeSkeleton(OO) {
+         const DO = this.skeletons.indexOf(OO);
+         return -1 !== DO && (this.skeletons.splice(DO, 1), this.onSkeletonRemovedObservable.notifyObservers(OO), this._executeActiveContainerCleanup(this._activeSkeletons)), DO
+       }
+       removeMorphTargetManager(OO) {
+         const DO = this.morphTargetManagers.indexOf(OO);
+         return -1 !== DO && this.morphTargetManagers.splice(DO, 1), DO
+       }
+       removeLight(OO) {
+         const DO = this.lights.indexOf(OO);
+         if (-1 !== DO) {
+           for (const DO of this.meshes) DO._removeLightSource(OO, !1);
+ ... (34 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L967-L968` → after: `L29154-L29284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29154-L29284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29154-L29284) · [Before (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L967-L968)

```diff
-           getClassName() {
-             return "FreeCamera"
+           OO._indexInSceneMaterialArray = -1, this.materials.pop()
+         }
+         return this.onMaterialRemovedObservable.notifyObservers(OO), DO
+       }
+       removeActionManager(OO) {
+         const DO = this.actionManagers.indexOf(OO);
+         return -1 !== DO && this.actionManagers.splice(DO, 1), DO
+       }
+       removeTexture(OO) {
+         const DO = this.textures.indexOf(OO);
+         return -1 !== DO && this.textures.splice(DO, 1), this.onTextureRemovedObservable.notifyObservers(OO), DO
+       }
+       removeFrameGraph(OO) {
+         const DO = this.frameGraphs.indexOf(OO);
+         return -1 !== DO && this.frameGraphs.splice(DO, 1), this.onFrameGraphRemovedObservable.notifyObservers(OO), DO
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L970-L1072` → after: `L29286-L29342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29286-L29342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29286-L29342) · [Before (L970-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L970-L1072)

```diff
-         }, (() => {
-           const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(uI[Symbol.metadata] ?? null) : void 0;
-           JI = [(0, rI.J)()], iI = [(0, rI.J)()], gI = [(0, rI.L)()], wI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
-             kind: "field",
-             name: "ellipsoid",
-             static: !1,
-             private: !1,
-             access: {
-               has: II => "ellipsoid" in II,
-               get: II => II.ellipsoid,
-               set: (II, JI) => {
-                 II.ellipsoid = JI
-               }
-             },
-             metadata: mI
-           }, xI, kI), (0, pI.g)(null, null, iI, {
- ... (87 more removed lines; see GitHub link above)
+         return null
+       }
+       getMaterialByUniqueID(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(OO, DO)
+       }
+       getMaterialByUniqueId(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(DO, (DO => DO.uniqueId === OO))
+       }
+       getMaterialById(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(DO, (DO => DO.id === OO))
+       }
+       getMaterialByName(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (41 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1075-L1076` → after: `L29346-L29352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29346-L29352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29346-L29352) · [Before (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1075-L1076)

```diff
-       get shaderPath() {
-         return this._shaderPath
+       getBoneByName(OO) {
+         for (let DO = 0; DO < this.skeletons.length; DO++) {
+           const MO = this.skeletons[DO];
+           for (let DO = 0; DO < MO.bones.length; DO++)
+             if (MO.bones[DO].name === OO) return MO.bones[DO]
+         }
+         return null
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1078-L1079` → after: `L29354-L29357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29354-L29357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29354-L29357) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1078-L1079)

```diff
-       set shaderPath(II) {
-         this._shaderPath = II
+       getLightByName(OO) {
+         for (let DO = 0; DO < this.lights.length; DO++)
+           if (this.lights[DO].name === OO) return this.lights[DO];
+         return null
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1081-L1082` → after: `L29359-L29362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29359-L29362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29359-L29362) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1081-L1082)

```diff
-       get options() {
-         return this._options
+       getLightById(OO) {
+         for (let DO = 0; DO < this.lights.length; DO++)
+           if (this.lights[DO].id === OO) return this.lights[DO];
+         return null
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1084-L1085` → after: `L29364-L29367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29364-L29367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29364-L29367) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1084-L1085)

```diff
-       get isMultiview() {
-         return this._multiview
+       getLightByUniqueId(OO) {
+         for (let DO = 0; DO < this.lights.length; DO++)
+           if (this.lights[DO].uniqueId === OO) return this.lights[DO];
+         return null
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1087-L1088` → after: `L29369-L29372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29369-L29372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29369-L29372) · [Before (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1087-L1088)

```diff
-       getClassName() {
-         return "ShaderMaterial"
+       getParticleSystemById(OO) {
+         for (let DO = 0; DO < this.kU.length; DO++)
+           if (this.kU[DO].id === OO) return this.kU[DO];
+         return null
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1090-L1091` → after: `L29374-L29377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29374-L29377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29374-L29377) · [Before (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1090-L1091)

```diff
-       needAlphaBlending() {
-         return this.alpha < 1 || this._options.needAlphaBlending
+       getGeometryById(OO) {
+         for (let DO = 0; DO < this.geometries.length; DO++)
+           if (this.geometries[DO].id === OO) return this.geometries[DO];
+         return null
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1093-L1094` → after: `L29379-L29386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29379-L29386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29379-L29386) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1093-L1094)

```diff
-       needAlphaTesting() {
-         return this._options.needAlphaTesting
+       _getGeometryByUniqueId(OO) {
+         if (this._geometriesByUniqueId) {
+           const DO = this._geometriesByUniqueId[OO];
+           if (void 0 !== DO) return this.geometries[DO]
+         } else
+           for (let DO = 0; DO < this.geometries.length; DO++)
+             if (this.geometries[DO].uniqueId === OO) return this.geometries[DO];
+         return null
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1096-L1097` → after: `L29388-L29391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29388-L29391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29388-L29391) · [Before (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1096-L1097)

```diff
-       _checkUniform(II) {
-         -1 === this._options.uniforms.indexOf(II) && this._options.uniforms.push(II)
+       getFrameGraphByName(OO) {
+         for (let DO = 0; DO < this.frameGraphs.length; DO++)
+           if (this.frameGraphs[DO].name === OO) return this.frameGraphs[DO];
+         return null
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1099-L1100` → after: `L29393-L29396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29393-L29396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29393-L29396) · [Before (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1099-L1100)

```diff
-       setTexture(II, JI) {
-         return -1 === this._options.samplers.indexOf(II) && this._options.samplers.push(II), this._textures[II] = JI, this
+       pushGeometry(OO, DO) {
+         return !(!DO && this._getGeometryByUniqueId(OO.uniqueId)) && (this.addGeometry(OO), SO.e.SetImmediate((() => {
+           this.onNewGeometryAddedObservable.notifyObservers(OO)
+         })), !0)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1102-L1103` → after: `L29398-L29407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29398-L29407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29398-L29407) · [Before (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1102-L1103)

```diff
-       setInternalTexture(II, JI) {
-         return -1 === this._options.samplers.indexOf(II) && this._options.samplers.push(II), this._internalTextures[II] = JI, this
+       removeGeometry(OO) {
+         let DO;
+         if (this._geometriesByUniqueId) {
+           if (DO = this._geometriesByUniqueId[OO.uniqueId], void 0 === DO) return !1
+         } else if (DO = this.geometries.indexOf(OO), DO < 0) return !1;
+         if (DO !== this.geometries.length - 1) {
+           const OO = this.geometries[this.geometries.length - 1];
+           OO && (this.geometries[DO] = OO, this._geometriesByUniqueId && (this._geometriesByUniqueId[OO.uniqueId] = DO))
+         }
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[OO.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(OO), !0
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1105-L1106` → after: `L29409-L29410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29409-L29410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29409-L29410) · [Before (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1105-L1106)

```diff
-       removeTexture(II) {
-         delete this._textures[II]
+       getGeometries() {
+         return this.geometries
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1108-L1109` → after: `L29412-L29415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29412-L29415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29412-L29415) · [Before (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1108-L1109)

```diff
-       setTextureArray(II, JI) {
-         return -1 === this._options.samplers.indexOf(II) && this._options.samplers.push(II), this._checkUniform(II), this._textureArrays[II] = JI, this
+       getMeshById(OO) {
+         for (let DO = 0; DO < this.meshes.length; DO++)
+           if (this.meshes[DO].id === OO) return this.meshes[DO];
+         return null
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1111-L1112` → after: `L29417-L29420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29417-L29420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29417-L29420) · [Before (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1111-L1112)

```diff
-       setExternalTexture(II, JI) {
-         return -1 === this._options.externalTextures.indexOf(II) && this._options.externalTextures.push(II), this._externalTextures[II] = JI, this
+       getMeshesById(OO) {
+         return this.meshes.filter((function(DO) {
+           return DO.id === OO
+         }))
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1114-L1115` → after: `L29422-L29425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29422-L29425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29422-L29425) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1114-L1115)

```diff
-       setFloat(II, JI) {
-         return this._checkUniform(II), this._floats[II] = JI, this
+       getTransformNodeById(OO) {
+         for (let DO = 0; DO < this.transformNodes.length; DO++)
+           if (this.transformNodes[DO].id === OO) return this.transformNodes[DO];
+         return null
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1117-L1118` → after: `L29427-L29430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29427-L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29427-L29430) · [Before (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1117-L1118)

```diff
-       setInt(II, JI) {
-         return this._checkUniform(II), this._ints[II] = JI, this
+       getTransformNodeByUniqueId(OO) {
+         for (let DO = 0; DO < this.transformNodes.length; DO++)
+           if (this.transformNodes[DO].uniqueId === OO) return this.transformNodes[DO];
+         return null
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1120-L1121` → after: `L29432-L29435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29432-L29435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29432-L29435) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1120-L1121)

```diff
-       setUInt(II, JI) {
-         return this._checkUniform(II), this._uints[II] = JI, this
+       getTransformNodesById(OO) {
+         return this.transformNodes.filter((function(DO) {
+           return DO.id === OO
+         }))
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1123-L1124` → after: `L29437-L29440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29437-L29440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29437-L29440) · [Before (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1123-L1124)

```diff
-       setFloats(II, JI) {
-         return this._checkUniform(II), this._floatsArrays[II] = JI, this
+       getMeshByUniqueId(OO) {
+         for (let DO = 0; DO < this.meshes.length; DO++)
+           if (this.meshes[DO].uniqueId === OO) return this.meshes[DO];
+         return null
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1126-L1127` → after: `L29442-L29445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29442-L29445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29442-L29445) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1126-L1127)

```diff
-       setColor3(II, JI) {
-         return this._checkUniform(II), this._colors3[II] = JI, this
+       getLastMeshById(OO) {
+         for (let DO = this.meshes.length - 1; DO >= 0; DO--)
+           if (this.meshes[DO].id === OO) return this.meshes[DO];
+         return null
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1129-L1130` → after: `L29447-L29450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29447-L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29447-L29450) · [Before (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1129-L1130)

```diff
-       setColor3Array(II, JI) {
-         return this._checkUniform(II), this._colors3Arrays[II] = JI.reduce(((II, JI) => (II.push(JI.r, JI.g, JI.b), II)), []), this
+       getLastTransformNodeById(OO) {
+         for (let DO = this.transformNodes.length - 1; DO >= 0; DO--)
+           if (this.transformNodes[DO].id === OO) return this.transformNodes[DO];
+         return null
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1132-L1133` → after: `L29452-L29467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29452-L29467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29452-L29467) · [Before (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1132-L1133)

```diff
-       setColor4(II, JI) {
-         return this._checkUniform(II), this._colors4[II] = JI, this
+       getLastEntryById(OO) {
+         let DO;
+         for (DO = this.meshes.length - 1; DO >= 0; DO--)
+           if (this.meshes[DO].id === OO) return this.meshes[DO];
+         for (DO = this.transformNodes.length - 1; DO >= 0; DO--)
+           if (this.transformNodes[DO].id === OO) return this.transformNodes[DO];
+         for (DO = this.cameras.length - 1; DO >= 0; DO--)
+           if (this.cameras[DO].id === OO) return this.cameras[DO];
+         for (DO = this.lights.length - 1; DO >= 0; DO--)
+           if (this.lights[DO].id === OO) return this.lights[DO];
+         for (DO = this.skeletons.length - 1; DO >= 0; DO--) {
+           const MO = this.skeletons[DO];
+           for (let DO = MO.bones.length - 1; DO >= 0; DO--)
+             if (MO.bones[DO].id === OO) return MO.bones[DO]
+         }
+         return null
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1135-L1136` → after: `L29469-L29479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29469-L29479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29469-L29479) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1135-L1136)

```diff
-       setColor4Array(II, JI) {
-         return this._checkUniform(II), this._colors4Arrays[II] = JI.reduce(((II, JI) => (II.push(JI.r, JI.g, JI.b, JI.a), II)), []), this
+       getNodeById(OO) {
+         const DO = this.getMeshById(OO);
+         if (DO) return DO;
+         const MO = this.getTransformNodeById(OO);
+         if (MO) return MO;
+         const TO = this.getLightById(OO);
+         if (TO) return TO;
+         const SO = this.getCameraById(OO);
+         if (SO) return SO;
+         const HO = this.getBoneById(OO);
+         return HO || null
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1138-L1139` → after: `L29481-L29491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29481-L29491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29481-L29491) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1138-L1139)

```diff
-       setVector2(II, JI) {
-         return this._checkUniform(II), this._vectors2[II] = JI, this
+       getNodeByName(OO) {
+         const DO = this.getMeshByName(OO);
+         if (DO) return DO;
+         const MO = this.getTransformNodeByName(OO);
+         if (MO) return MO;
+         const TO = this.getLightByName(OO);
+         if (TO) return TO;
+         const SO = this.getCameraByName(OO);
+         if (SO) return SO;
+         const HO = this.getBoneByName(OO);
+         return HO || null
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1141-L1142` → after: `L29493-L29496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29493-L29496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29493-L29496) · [Before (L1141-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1141-L1142)

```diff
-       setVector3(II, JI) {
-         return this._checkUniform(II), this._vectors3[II] = JI, this
+       getMeshByName(OO) {
+         for (let DO = 0; DO < this.meshes.length; DO++)
+           if (this.meshes[DO].name === OO) return this.meshes[DO];
+         return null
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1144-L1145` → after: `L29498-L29501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29498-L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29498-L29501) · [Before (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1144-L1145)

```diff
-       setVector4(II, JI) {
-         return this._checkUniform(II), this._vectors4[II] = JI, this
+       getTransformNodeByName(OO) {
+         for (let DO = 0; DO < this.transformNodes.length; DO++)
+           if (this.transformNodes[DO].name === OO) return this.transformNodes[DO];
+         return null
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1147-L1148` → after: `L29503-L29506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29503-L29506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29503-L29506) · [Before (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1147-L1148)

```diff
-       setQuaternion(II, JI) {
-         return this._checkUniform(II), this._quaternions[II] = JI, this
+       getLastSkeletonById(OO) {
+         for (let DO = this.skeletons.length - 1; DO >= 0; DO--)
+           if (this.skeletons[DO].id === OO) return this.skeletons[DO];
+         return null
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1150-L1151` → after: `L29508-L29511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29508-L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29508-L29511) · [Before (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1150-L1151)

```diff
-       setQuaternionArray(II, JI) {
-         return this._checkUniform(II), this._quaternionsArrays[II] = JI.reduce(((II, JI) => (JI.toArray(II, II.length), II)), []), this
+       getSkeletonByUniqueId(OO) {
+         for (let DO = 0; DO < this.skeletons.length; DO++)
+           if (this.skeletons[DO].uniqueId === OO) return this.skeletons[DO];
+         return null
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1153-L1154` → after: `L29513-L29516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29513-L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29513-L29516) · [Before (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1153-L1154)

```diff
-       setMatrix(II, JI) {
-         return this._checkUniform(II), this._matrices[II] = JI, this
+       getSkeletonById(OO) {
+         for (let DO = 0; DO < this.skeletons.length; DO++)
+           if (this.skeletons[DO].id === OO) return this.skeletons[DO];
+         return null
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1156-L1160` → after: `L29518-L29534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29518-L29534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29518-L29534) · [Before (L1156-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1156-L1160)

```diff
-       setMatrices(II, JI) {
-         this._checkUniform(II);
-         const iI = new Float32Array(16 * JI.length);
-         for (let pI = 0; pI < JI.length; pI++) {
-           JI[pI].copyToArray(iI, 16 * pI)
+       getSkeletonByName(OO) {
+         for (let DO = 0; DO < this.skeletons.length; DO++)
+           if (this.skeletons[DO].name === OO) return this.skeletons[DO];
+         return null
+       }
+       getMorphTargetManagerById(OO) {
+         for (let DO = 0; DO < this.morphTargetManagers.length; DO++)
+           if (this.morphTargetManagers[DO].uniqueId === OO) return this.morphTargetManagers[DO];
+         return null
+       }
+       getMorphTargetById(OO) {
+         for (let DO = 0; DO < this.morphTargetManagers.length; ++DO) {
+           const MO = this.morphTargetManagers[DO];
+           for (let DO = 0; DO < MO.numTargets; ++DO) {
+             const TO = MO.getTarget(DO);
+             if (TO.id === OO) return TO
+ ... (1 more added lines; see GitHub link above)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1162` → after: `L29536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29536) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1162)

```diff
-         return this._matrixArrays[II] = iI, this
+         return null
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1164-L1165` → after: `L29538-L29546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29538-L29546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29538-L29546) · [Before (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1164-L1165)

```diff
-       setMatrix3x3(II, JI) {
-         return this._checkUniform(II), this._matrices3x3[II] = JI, this
+       getMorphTargetByName(OO) {
+         for (let DO = 0; DO < this.morphTargetManagers.length; ++DO) {
+           const MO = this.morphTargetManagers[DO];
+           for (let DO = 0; DO < MO.numTargets; ++DO) {
+             const TO = MO.getTarget(DO);
+             if (TO.name === OO) return TO
+           }
+         }
+         return null
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1167-L1168` → after: `L29548-L29553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29548-L29553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29548-L29553) · [Before (L1167-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1167-L1168)

```diff
-       setMatrix2x2(II, JI) {
-         return this._checkUniform(II), this._matrices2x2[II] = JI, this
+       getPostProcessByName(OO) {
+         for (let DO = 0; DO < this.postProcesses.length; ++DO) {
+           const MO = this.postProcesses[DO];
+           if (MO.name === OO) return MO
+         }
+         return null
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1170-L1171` → after: `L29555-L29556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29555-L29556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29555-L29556) · [Before (L1170-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1170-L1171)

```diff
-       setArray2(II, JI) {
-         return this._checkUniform(II), this._vectors2Arrays[II] = JI, this
+       isActiveMesh(OO) {
+         return -1 !== this._activeMeshes.indexOf(OO)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1173-L1174` → after: `L29558-L29559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29558-L29559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29558-L29559) · [Before (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1173-L1174)

```diff
-       setArray3(II, JI) {
-         return this._checkUniform(II), this._vectors3Arrays[II] = JI, this
+       get uid() {
+         return this._uid || (this._uid = TO.f.RandomId()), this._uid
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1176-L1177` → after: `L29561-L29565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29561-L29565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29561-L29565) · [Before (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1176-L1177)

```diff
-       setArray4(II, JI) {
-         return this._checkUniform(II), this._vectors4Arrays[II] = JI, this
+       addExternalData(OO, DO) {
+         return this._externalData || (this._externalData = new kO), this._externalData.add(OO, DO)
+       }
+       getExternalData(OO) {
+         return this._externalData ? this._externalData.get(OO) : null
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1179-L1180` → after: `L29567-L29568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29567-L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29567-L29568) · [Before (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1179-L1180)

```diff
-       setUniformBuffer(II, JI) {
-         return -1 === this._options.uniformBuffers.indexOf(II) && this._options.uniformBuffers.push(II), this._uniformBuffers[II] = JI, this
+       getOrAddExternalDataWithFactory(OO, DO) {
+         return this._externalData || (this._externalData = new kO), this._externalData.getOrAddWithFactory(OO, DO)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1182-L1183` → after: `L29570-L29571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29570-L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29570-L29571) · [Before (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1182-L1183)

```diff
-       setTextureSampler(II, JI) {
-         return -1 === this._options.samplerObjects.indexOf(II) && this._options.samplerObjects.push(II), this._textureSamplers[II] = JI, this
+       removeExternalData(OO) {
+         return this._externalData.remove(OO)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1185-L1186` → after: `L29573-L29580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29573-L29580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29573-L29580) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1185-L1186)

```diff
-       setStorageBuffer(II, JI) {
-         return -1 === this._options.storageBuffers.indexOf(II) && this._options.storageBuffers.push(II), this._storageBuffers[II] = JI, this
+       _evaluateSubMesh(OO, DO, MO, TO) {
+         if (TO || OO.isInFrustum(this._frustumPlanes)) {
+           for (let TO = 0, SO = this._evaluateSubMeshStage; TO < SO.length; TO++) {
+             SO[TO].action(DO, OO)
+           }
+           const MO = OO.WMO();
+           null !== MO && void 0 !== MO && (MO.hasRenderTargetTextures && null != MO.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(MO) && (this._processedMaterials.push(MO), this._materialsRenderTargets.concatWithNoDuplicate(MO.getRenderTargetTextures())), thi … [truncated]
+         }
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1188-L1191` → after: `L29582-L29583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29582-L29583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29582-L29583) · [Before (L1188-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1188-L1191)

```diff
-       setDefine(II, JI) {
-         const iI = II.trimEnd() + " ",
-           pI = this.options.defines.findIndex((JI => JI === II || JI.startsWith(iI)));
-         return pI >= 0 && this.options.defines.splice(pI, 1), ("boolean" !== typeof JI || JI) && this.options.defines.push(iI + JI), this
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1193-L1194` → after: `L29585-L29603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29585-L29603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29585-L29603) · [Before (L1193-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1193-L1194)

```diff
-       isReadyForSubMesh(II, JI, iI) {
-         return this.isReady(II, iI, JI)
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(OO) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== OO && (OO && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = OO)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let OO = 0; OO < this.activeCameras.length; OO++) {
+             const DO = this.activeCameras[OO];
+             DO && DO._activeMeshes && DO._activeMeshes.dispose()
+           }
+       }
+       freeRenderingGroups() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
+           for (let OO = 0; OO < this.textures.length; OO++) {
+ ... (3 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1196-L1200` → after: `L29605-L29638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29605-L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29605-L29638) · [Before (L1196-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1196-L1200)

```diff
-       isReady(II, JI, iI) {
-         const pI = iI && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const II = pI ? iI._drawWrapper : this._drawWrapper;
-           if (II.effect && II._wasPreviouslyReady && II._wasPreviouslyUsingInstances === JI) return !0
+       _isInIntermediateRendering() {
+         return this._intermediateRendering
+       }
+       _isInRenderingMeshEvaluation() {
+         return this._renderingMeshEvaluationDepth > 0
+       }
+       freezeActiveMeshes() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DO = arguments.length > 1 ? arguments[1] : void 0,
+           MO = arguments.length > 2 ? arguments[2] : void 0,
+           TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+           HO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (this.frameGraph) {
+           this._renderWithFrameGraph(!0, !1, !0);
+           const IO = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const OO of IO) OO.objectRenderer._freezeActiveMeshes(TO);
+ ... (18 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1202-L1276` → after: `L29640-L29658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29640-L29658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29640-L29658) · [Before (L1202-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1202-L1276)

```diff
-         const mI = this.k_(),
-           EI = mI.DH(),
-           gI = [],
-           wI = [];
-         let uI = null,
-           kI = this._shaderPath,
-           XI = this._options.uniforms,
-           HI = this._options.uniformBuffers,
-           qI = this._options.samplers;
-         EI.getCaps().multiview && mI.activeCamera && mI.activeCamera.outputRenderTarget && mI.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, gI.push("#define MULTIVIEW"), -1 !== XI.indexOf("viewProjection") && -1 === XI.indexOf("viewProjectionR") &&  … [truncated]
-         for (let rI = 0; rI < this._options.defines.length; rI++) {
-           const II = 0 === this._options.defines[rI].indexOf("#define") ? this._options.defines[rI] : `#define ${this._options.defines[rI]}`;
-           gI.push(II)
-         }
-         for (let rI = 0; rI < this._options.attributes.length; rI++) wI.push(this._options.attributes[rI]);
-         if (II && II.isVerticesDataPresent(rI.l.ColorKind) && (-1 === wI.indexOf(rI.l.ColorKind) && wI.push(rI.l.ColorKind), gI.push("#define VERTEXCOLOR")), JI && (gI.push("#define INSTANCES"), (0, PI.wb)(wI, this._materialHelperNeedsPreviousMatrices), II?.hasThinInstances && (g … [truncated]
- ... (59 more removed lines; see GitHub link above)
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = HO, this._skipEvaluateActiveMeshesCompletely = OO, TO)
+               for (let OO = 0; OO < this._activeMeshes.length; OO++) this._activeMeshes.data[OO]._freeze();
+             DO && DO()
+           } else MO && MO("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let OO = 0; OO < this.meshes.length; OO++) {
+           const DO = this.meshes[OO];
+           DO._internalAbstractMeshDataInfo && (DO._internalAbstractMeshDataInfo._isActive = !1)
+         }
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+           const OO = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const DO of OO) DO.objectRenderer._unfreezeActiveMeshes()
+ ... (3 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1278-L1279` → after: `L29660-L29661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29660-L29661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29660-L29661) · [Before (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1278-L1279)

```diff
-       bindForSubMesh(II, JI, iI) {
-         this.bind(II, JI, iI._drawWrapperOverride?.effect, iI)
+       _executeActiveContainerCleanup(OO) {
+         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => OO.dispose()))
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1281-L1296` → after: `L29663-L29699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29663-L29699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29663-L29699) · [Before (L1281-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1281-L1296)

```diff
-       bind(II, JI, iI, pI) {
-         const rI = pI && this._storeEffectOnSubMeshes,
-           mI = iI ?? (rI ? pI.effect : this.getEffect());
-         if (!mI) return;
-         const EI = this.k_();
-         this._activeEffect = mI, this.bindOnlyWorldMatrix(II, iI);
-         const gI = this._options.uniformBuffers;
-         let wI = !1;
-         if (mI && gI && gI.length > 0 && EI.DH().supportsUniformBuffers)
-           for (let uI = 0; uI < gI.length; ++uI) {
-             switch (gI[uI]) {
-               case "Mesh":
-                 JI && (JI.getMeshUniformBuffer().bindToEffect(mI, "Mesh"), JI.transferToEffect(II));
-                 break;
-               case "Scene":
-                 (0, PI.r)(mI, EI.getSceneUniformBuffer()), EI.finalizeSceneUbo(), wI = !0
+       _evaluateActiveMeshes() {
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
+         if (this._activeMeshesFrozen && this._activeMeshes.length) {
+           if (!this._skipEvaluateActiveMeshesCompletely) {
+             const OO = this._activeMeshes.length;
+             for (let DO = 0; DO < OO; DO++) {
+               this._activeMeshes.data[DO].computeWorldMatrix()
+             }
+           }
+           if (this._activeParticleSystems) {
+             const OO = this._activeParticleSystems.length;
+             for (let DO = 0; DO < OO; DO++) this._activeParticleSystems.data[DO].animate()
+           }
+           return void this._renderingManager.resetSprites()
+         }
+         if (!this.activeCamera) return;
+ ... (21 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1343-L1348` → after: `L29703-L29709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29703-L29709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29703-L29709) · [Before (L1343-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1343-L1348)

```diff
-         if (mI && JI && (MI || !this.isFrozen)) {
-           (0, PI.q)(JI, mI), JI.morphTargetManager && JI.morphTargetManager.isUsingTextureForTargets && JI.morphTargetManager._bind(mI);
-           const II = JI.bakedVertexAnimationManager;
-           if (II && II.isEnabled) {
-             const II = rI ? pI._drawWrapper : this._drawWrapper;
-             JI.bakedVertexAnimationManager?.bind(mI, !!II._wasPreviouslyUsingInstances)
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let OO = 0; OO < this.kU.length; OO++) {
+             const DO = this.kU[OO];
+             if (!DO.isStarted() || !DO.emitter) continue;
+             const MO = DO.emitter;
+             MO.position && !MO.isEnabled() || (this._activeParticleSystems.push(DO), DO.animate(), this._renderingManager.dispatchParticles(DO))
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1353-L1360` → after: `L29714-L29715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29714-L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29714-L29715) · [Before (L1353-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1353-L1360)

```diff
-       getActiveTextures() {
-         const II = super.getActiveTextures();
-         for (const JI in this._textures) II.push(this._textures[JI]);
-         for (const JI in this._textureArrays) {
-           const iI = this._textureArrays[JI];
-           for (let JI = 0; JI < iI.length; JI++) II.push(iI[JI])
-         }
-         return II
+       _prepareSkeleton(OO) {
+         this._skeletonsEnabled && OO.skeleton && (this._activeSkeletons.pushNoDuplicate(OO.skeleton) && (OO.skeleton.prepare(), this._activeBones.addCount(OO.skeleton.bones.length, !1)), OO.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(OO) && this.frameG … [truncated]
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1362-L1372` → after: `L29717-L29727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29717-L29727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29717-L29727) · [Before (L1362-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1362-L1372)

```diff
-       hasTexture(II) {
-         if (super.hasTexture(II)) return !0;
-         for (const iI in this._textures)
-           if (this._textures[iI] === II) return !0;
-         const JI = II.getInternalTexture();
-         for (const iI in this._internalTextures)
-           if (this._internalTextures[iI] === JI) return !0;
-         for (const iI in this._textureArrays) {
-           const JI = this._textureArrays[iI];
-           for (let iI = 0; iI < JI.length; iI++)
-             if (JI[iI] === II) return !0
+       _activeMesh(OO, DO) {
+         this._prepareSkeleton(DO);
+         let MO = OO.pMO || OO.xMO || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || DO.FW;
+         if (DO && DO.IU && DO.IU.length > 0) {
+           const TO = this.getActiveSubMeshCandidates(DO),
+             SO = TO.length;
+           MO = MO || 1 === SO;
+           for (let HO = 0; HO < SO; HO++) {
+             const SO = TO.data[HO];
+             this._evaluateSubMesh(SO, DO, OO, MO)
+           }
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1376-L1416` → after: `L29730-L29737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29730-L29737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29730-L29737) · [Before (L1376-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1376-L1416)

```diff
-       clone(II) {
-         const JI = wI.c.Clone((() => new XI(II, this.k_(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
-         JI.name = II, JI.id = II, "object" === typeof JI._shaderPath && (JI._shaderPath = {
-           ...JI._shaderPath
-         }), this._options = {
-           ...this._options
-         };
-         const iI = Object.keys(this._options);
-         for (const pI of iI) {
-           const II = this._options[pI];
-           Array.isArray(II) && (this._options[pI] = II.slice(0))
-         }
-         this.stencil.copyTo(JI.stencil);
-         for (const pI in this._textures) JI.setTexture(pI, this._textures[pI]);
-         for (const pI in this._internalTextures) JI.setInternalTexture(pI, this._internalTextures[pI]);
-         for (const pI in this._textureArrays) JI.setTextureArray(pI, this._textureArrays[pI]);
- ... (25 more removed lines; see GitHub link above)
+       updateTransformMatrix(OO) {
+         const DO = this.activeCamera;
+         if (DO)
+           if (DO._renderingMultiview) {
+             const MO = DO._rigCameras[0],
+               TO = DO._rigCameras[1];
+             this.setTransformMatrix(MO.getViewMatrix(), MO.getProjectionMatrix(OO), TO.getViewMatrix(), TO.getProjectionMatrix(OO))
+           } else this.setTransformMatrix(DO.getViewMatrix(), DO.getProjectionMatrix(OO))
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1418-L1419` → after: `L29739-L29769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29739-L29769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29739-L29769) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1418-L1419)

```diff
-       dispose(II, JI, iI) {
-         if (JI) {
+       _bindFrameBuffer(OO) {
+         let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (OO && OO._multiviewTexture ? OO._multiviewTexture._bindFrameBuffer() : OO && OO.outputRenderTarget ? OO.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
+       }
+       _clearFrameBuffer(OO) {
+         if (OO && OO._multiviewTexture);
+         else if (OO && OO.outputRenderTarget && !OO._renderingMultiview) {
+           const DO = OO.outputRenderTarget;
+           DO.onClearObservable.hasObservers() ? DO.onClearObservable.notifyObservers(this._engine) : DO.skipInitialClear || OO.isRightCamera || (this.autoClear && this._engine.clear(DO.clearColor || this._clearColor, !DO._cleared, !0, !0), DO._cleared = !0)
+         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
+       }
+       _renderForCamera(OO, DO) {
+         let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (OO && OO._skipRendering) return;
+         const SO = this._engine;
+         if (this._activeCamera = OO, !this.activeCamera) throw new Error("Active camera not set");
+ ... (15 more added lines; see GitHub link above)
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1421-L1425` → after: `L29771-L29790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29771-L29790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29771-L29790) · [Before (L1421-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1421-L1425)

```diff
-           for (II in this._textures) this._textures[II].dispose();
-           for (II in this._internalTextures) this._internalTextures[II].dispose();
-           for (II in this._textureArrays) {
-             const JI = this._textureArrays[II];
-             for (let II = 0; II < JI.length; II++) JI[II].dispose()
+           if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
+             TO.f.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             const DO = this.getBoundingBoxRenderer?.();
+             for (let MO = 0; MO < this._renderTargets.length; MO++) {
+               const TO = this._renderTargets.data[MO];
+               if (TO._shouldRender()) {
+                 this._renderId++;
+                 const MO = TO.activeCamera && TO.activeCamera !== this.activeCamera;
+                 DO && !OO && (OO = DO.renderList.length > 0 ? DO.renderList.data.slice() : [], OO.length = DO.renderList.length), TO.render(MO, this.dumpNextRenderTargets), HO = !0
+               }
+             }
+             DO && OO && (DO.renderList.data = OO, DO.renderList.length = OO.length), TO.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const DO = this.getBoundingBoxRenderer?.();
+             DO && !OO && (OO = DO.renderList.length > 0 ? DO.renderList.data.slice() : [], OO.length = DO.renderList.length);
+ ... (4 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1428` → after: `L29798-L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29798-L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29798-L29811) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1428)

```diff
-         this._textures = {}, this._internalTextures = {}, super.dispose(II, JI, iI)
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const IO = SO.snapshotRendering && 1 === SO.snapshotRenderingMode;
+         IO && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !IO), this.onAfterDrawPhaseObservable.notifyObservers(this);
+         for (let TO = 0, uO = this._afterCameraDrawStage; TO < uO.length; TO++) {
+           uO[TO].action(this.activeCamera)
+         }
+         if (this.postProcessManager && !OO._multiviewTexture) {
+           const DO = OO.outputRenderTarget ? OO.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(OO.isIntermediate, DO)
+         }
+         for (let TO = 0, uO = this._afterCameraPostProcessStage; TO < uO.length; TO++) {
+           uO[TO].action(this.activeCamera)
+         }
+         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1430-L1474` → after: `L29813-L29821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29813-L29821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29813-L29821) · [Before (L1430-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1430-L1474)

```diff
-       serialize() {
-         const II = wI.c.Serialize(this);
-         let JI;
-         for (JI in II.customType = "BABYLON.ShaderMaterial", II.uniqueId = this.uniqueId, II.options = this._options, II.shaderPath = this._shaderPath, II.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, II.stencil = this.stencil.serialize(), II.textures = {}, this._texture … [truncated]
-         for (JI in II.textureArrays = {}, this._textureArrays) {
-           II.textureArrays[JI] = [];
-           const iI = this._textureArrays[JI];
-           for (let pI = 0; pI < iI.length; pI++) II.textureArrays[JI].push(iI[pI].serialize())
-         }
-         for (JI in II.ints = {}, this._ints) II.ints[JI] = this._ints[JI];
-         for (JI in II.uints = {}, this._uints) II.uints[JI] = this._uints[JI];
-         for (JI in II.floats = {}, this._floats) II.floats[JI] = this._floats[JI];
-         for (JI in II.floatsArrays = {}, this._floatsArrays) II.floatsArrays[JI] = this._floatsArrays[JI];
-         for (JI in II.colors3 = {}, this._colors3) {
-           const iI = this._colors3[JI];
-           II.colors3[JI] = [iI.r, iI.g, iI.b]
- ... (29 more removed lines; see GitHub link above)
+       _processSubCameras(OO) {
+         let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === OO.cameraRigMode || OO._renderingMultiview) return OO._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(OO, void 0, DO), void this.onAfterRenderCameraObservable.notifyObservers(OO);
+         if (OO._useMultiviewToSingleView) this._renderMultiviewToSingleView(OO);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(OO);
+           for (let DO = 0; DO < OO._rigCameras.length; DO++) this._renderForCamera(OO._rigCameras[DO], OO)
+         }
+         this._activeCamera = OO, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(OO)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1476-L1481` → after: `L29823-L29840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29823-L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29823-L29840) · [Before (L1476-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1476-L1481)

```diff
-     }
-     XI.SnippetUrl = "https://snippet.babylonjs.com";
-     var HI, qI, hI = iI(43498);
-     class ZI extends mI.b {
-       _isShaderMaterial(II) {
-         return !!II && "ShaderMaterial" === II.getClassName()
+       _checkIntersections() {
+         for (let OO = 0; OO < this._meshesForIntersections.length; OO++) {
+           const DO = this._meshesForIntersections.data[OO];
+           if (DO.actionManager)
+             for (let OO = 0; DO.actionManager && OO < DO.actionManager.actions.length; OO++) {
+               const MO = DO.actionManager.actions[OO];
+               if (12 === MO.trigger || 13 === MO.trigger) {
+                 const OO = MO.getTriggerParameter(),
+                   TO = OO.mesh ? OO.mesh : OO,
+                   SO = TO.ZTO(DO, OO.usePreciseIntersection),
+                   HO = DO._intersectionsInProgress.indexOf(TO);
+                 SO && -1 === HO ? 12 === MO.trigger ? (MO._executeCurrent(EO.CreateNew(DO, void 0, TO)), DO._intersectionsInProgress.push(TO)) : 13 === MO.trigger && DO._intersectionsInProgress.push(TO) : !SO && HO > -1 && (13 === MO.trigger && MO._executeCurrent(EO.CreateNew(DO, … [truncated]
+                   const DO = OO.mesh ? OO.mesh : OO;
+                   return TO === DO
+                 })) && 13 !== MO.trigger || DO._intersectionsInProgress.splice(HO, 1))
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1483-L1497` → after: `L29842-L29903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29842-L29903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29842-L29903) · [Before (L1483-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1483-L1497)

```diff
-       constructor(II) {
-         let JI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           mI = arguments.length > 5 ? arguments[5] : void 0,
-           EI = arguments.length > 6 ? arguments[6] : void 0,
-           gI = arguments.length > 7 ? arguments[7] : void 0;
-         super(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, JI, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = mI, this.useVertexAlpha = EI, this.color = new  … [truncated]
-         const wI = {
-           attributes: [rI.l.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? wI.defines.push("#define VERTEXALPHA") : wI.needAlphaBlending = !1, this.useVertexColor ? (wI.defines.push("#define VERTEXCOLOR"), wI.attributes.push(rI.l.ColorKind)) : (wI.uniforms.push("color"), this._color4 = new pI.e), gI) this.material = gI;
+       _advancePhysicsEngineStep(OO) {}
+       _animate(OO) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let OO = Math.max(HM.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HM.MaxDeltaTime)) + this._timeAccumulator;
+           const DO = this._engine.getTimeStep(),
+             MO = 1e3 / DO / 1e3;
+           let TO = 0;
+           const SO = this._engine.getLockstepMaxSteps();
+           let HO = Math.floor(OO / DO);
+           for (HO = Math.min(HO, SO); OO > 0 && TO < HO;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = DO * MO, this._animate(DO), this.onAfterAnimationsObservable.notifyObservers(this), this.SSO && this._advancePhysicsEngineStep(DO), this.onAfterStep … [truncated]
+           this._timeAccumulator = OO < 0 ? 0 : OO
+         } else {
+           const OO = this.useConstantAnimationDeltaTime ? 16 : Math.max(HM.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HM.MaxDeltaTime));
+           this._animationRatio = .06 * OO, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.SSO && this._advancePhysicsEngineStep(OO)
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1499-L1503` → after: `L29905-L29930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29905-L29930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29905-L29930) · [Before (L1499-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1499-L1503)

```diff
-           this.k_().DH().isWebGPU && !ZI.ForceGLSL && (this._shaderLanguage = 1), wI.shaderLanguage = this._shaderLanguage, wI.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([iI.e(404).then((() => iI(57114))), iI.e(407).then((() => iI(57116)))]) : await Promise.all([iI.e(394).then((() => iI(57120))), iI.e(397).then((() => iI(57128)))])
-           };
-           const II = new XI("colorShader", this.k_(), "color", wI, !1);
-           II.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(II)
+           const DO = this.getActiveMeshCandidates(),
+             MO = DO.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let OO = 0; OO < MO; OO++) {
+                 const MO = DO.data[OO];
+                 MO._internalAbstractMeshDataInfo._wasActiveLastFrame && MO.computeWorldMatrix()
+               }
+             if (this.particlesEnabled) {
+               const OO = this._activeParticleSystems.length;
+               for (let DO = 0; DO < OO; DO++) this._activeParticleSystems.data[DO].animate()
+             }
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let TO = 0; TO < MO; TO++) {
+               const MO = DO.data[TO];
+ ... (10 more added lines; see GitHub link above)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1506-L1507` → after: `L29934-L29941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29934-L29941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29934-L29941) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1506-L1507)

```diff
-       getClassName() {
-         return "LinesMesh"
+       _renderRenderTarget(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, OO._shouldRender()) {
+           if (this._renderId++, this.activeCamera = DO, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), OO.render(MO, TO)
+         }
+         this._intermediateRendering = !1
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1509-L1510` → after: `L29943-L29952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29943-L29952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29943-L29952) · [Before (L1509-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1509-L1510)

```diff
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
+       render() {
+         let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.mF) return;
+         const MO = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(OO, DO)
+         } finally {
+           this._renderingMeshEvaluationDepth = MO
+         }
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1512-L1516` → after: `L29954-L30008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR29954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L29954-L30008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L29954-L30008) · [Before (L1512-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1512-L1516)

```diff
-       set material(II) {
-         const JI = this.material;
-         if (JI === II) return;
-         const iI = JI && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(II), iI && JI?.dispose()
+       _renderFrame(OO, DO) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), xO.b.iG = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const MO of this.activeCameras) this._checkCameraRenderTarget(MO);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let MO = 0, TO = this._beforeCameraUpdateStage; MO < TO.length; MO++) {
+           TO[MO].action()
+         }
+         if (OO)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let MO = 0; MO < this.activeCameras.length; MO++) {
+               const OO = this.activeCameras[MO];
+               if (OO.update(), 0 !== OO.cameraRigMode)
+                 for (let DO = 0; DO < OO._rigCameras.length; DO++) OO._rigCameras[DO].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let MO = 0; MO < this.activeCamera._rigCameras.length; MO++) this.activeCamera._rigCameras[MO].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(OO, DO);
+ ... (39 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1518-L1519` → after: `L30010-L30011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30010-L30011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30010-L30011) · [Before (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1518-L1519)

```diff
-       _setInternalMaterial(II) {
-         this._setMaterial(II), this.material && (this.material.fillMode = gI.c.LineListDrawMode, this.material.disableLighting = !0)
+       freezeMaterials() {
+         for (let OO = 0; OO < this.materials.length; OO++) this.materials[OO].freeze()
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1521-L1522` → after: `L30013-L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30013-L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30013-L30014) · [Before (L1521-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1521-L1522)

```diff
-       get checkCollisions() {
-         return !1
+       unfreezeMaterials() {
+         for (let OO = 0; OO < this.materials.length; OO++) this.materials[OO].unfreeze()
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1524-L1534` → after: `L30016-L30020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30016-L30020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30016-L30020) · [Before (L1524-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1524-L1534)

```diff
-       set checkCollisions(II) {}
-       _bind(II, JI) {
-         if (!this._geometry) return this;
-         const iI = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
-         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(JI, iI) : this._geometry._bind(JI, iI, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
-           const {
-             r: II,
-             g: JI,
-             b: iI
-           } = this.color;
-           this._color4.set(II, JI, iI, this.alpha), this.material.setColor4("color", this._color4)
+       dispose() {
+         if (this.mF) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const OO of this._activeAnimatables) OO.onAnimationEndObservable.clear(), OO.onAnimationEnd = null;
+           this.stopAllAnimations()
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1536` → after: `L30022-L30051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30022-L30051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30022-L30051) · [Before (L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1536)

```diff
-         return this
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const OO = this._activeRequests.slice();
+         for (const HO of OO) HO.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.mG.notifyObservers(this)
+         } catch (SO) {
+           OM.e.Error("An error occurred while calling onDisposeObservable!", SO)
+         }
+         this.detachControl();
+         const DO = this._engine.getInputElement?.();
+         if (DO)
+           for (let HO = 0; HO < this.cameras.length; HO++) this.cameras[HO].detachControl();
+         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (OO => OO.dispose(!0))), this._disp … [truncated]
+         const MO = this.cameras;
+         this._disposeList(MO), this._disposeList(this.kU), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+ ... (14 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1538-L1541` → after: `L30053-L30057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30053-L30057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30053-L30057) · [Before (L1538-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1538-L1541)

```diff
-       _draw(II, JI, iI) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         const pI = this.k_().DH();
-         return this._unIndexed ? pI.drawArraysType(gI.c.LineListDrawMode, II.verticesStart, II.verticesCount, iI) : pI.drawElementsType(gI.c.LineListDrawMode, II.indexStart, II.indexCount, iI), this
+       _disposeList(OO, DO) {
+         const MO = OO.slice(0);
+         DO = DO ?? (OO => OO.dispose());
+         for (const TO of MO) DO(TO);
+         OO.length = 0
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1543-L1545` → after: `L30059-L30060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30059-L30060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30059-L30060) · [Before (L1543-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1543-L1545)

```diff
-       dispose(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || JI) && this.material?.dispose(!1, !1, !0), super.dispose(II)
+       get mF() {
+         return this._isDisposed
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1547-L1552` → after: `L30062-L30065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30062-L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30062-L30065) · [Before (L1547-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1547-L1552)

```diff
-       clone(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           iI = arguments.length > 2 ? arguments[2] : void 0;
-         if (JI && void 0 === JI._addToSceneRootNodes) {
-           const iI = JI;
-           return iI.source = this, new ZI(II, this.k_(), iI.parent, iI.source, iI.doNotCloneChildren)
+       clearCachedVertexData() {
+         for (let OO = 0; OO < this.meshes.length; OO++) {
+           const DO = this.meshes[OO].geometry;
+           DO && DO.clearCachedData()
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1556-L1560` → after: `L30068-L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30068-L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30068-L30146) · [Before (L1556-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1556-L1560)

```diff
-       createInstance(II) {
-         const JI = new KI(II, this);
-         if (this.rrI) {
-           JI.rrI = {};
-           for (const II in this.rrI) JI.rrI[II] = this.rrI[II]
+       cleanCachedTextureBuffer() {
+         for (const OO of this.textures) {
+           OO._buffer && (OO._buffer = null)
+         }
+       }
+       getWorldExtends(OO) {
+         const DO = new QO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           MO = new QO.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         OO = OO || (() => !0);
+         const TO = this.meshes.filter(OO);
+         for (const SO of TO) {
+           if (SO.computeWorldMatrix(!0), !SO.IU || 0 === SO.IU.length || SO.infiniteDistance) continue;
+           const OO = SO.YG(),
+             TO = OO.boundingBox.minimumWorld,
+             HO = OO.boundingBox.maximumWorld;
+           QO.p.CheckExtends(TO, DO, MO), QO.p.CheckExtends(HO, DO, MO)
+ ... (63 more added lines; see GitHub link above)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1564-L1565` → after: `L30150-L30151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30150-L30151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30150-L30151) · [Before (L1564-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1564-L1565)

```diff
-       serialize(II) {
-         super.serialize(II), II.color = this.color.NiI(), II.alpha = this.alpha
+       getMeshesByTags(OO, DO) {
+         return this._getByTags(this.meshes, OO, DO)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1567-L1569` → after: `L30153-L30154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30153-L30154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30153-L30154) · [Before (L1567-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1567-L1569)

```diff
-       static Parse(II, JI) {
-         const iI = new ZI(II.name, JI);
-         return iI.color = pI.b.FromArray(II.color), iI.alpha = II.alpha, iI
+       getCamerasByTags(OO, DO) {
+         return this._getByTags(this.cameras, OO, DO)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1571-L1575` → after: `L30156-L30157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30156-L30157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30156-L30157) · [Before (L1571-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1571-L1575)

```diff
-     }
-     ZI.ForceGLSL = !1;
-     class KI extends EI.c {
-       constructor(II, JI) {
-         super(II, JI), this.intersectionThreshold = JI.intersectionThreshold
+       getLightsByTags(OO, DO) {
+         return this._getByTags(this.lights, OO, DO)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1577-L1578` → after: `L30159-L30317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30159-L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30159-L30317) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1577-L1578)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       getMaterialByTags(OO, DO) {
+         return this._getByTags(this.materials, OO, DO).concat(this._getByTags(this.multiMaterials, OO, DO))
+       }
+       getTransformNodesByTags(OO, DO) {
+         return this._getByTags(this.transformNodes, OO, DO)
+       }
+       setRenderingOrder(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(OO, DO, MO, TO)
+       }
+       setRenderingAutoClearDepthStencil(OO, DO) {
+         let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(OO, DO, MO, TO)
+ ... (143 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L1584-L1585` → after: `L30324-L30410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR30324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L30324-L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L30324-L30410) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L1584-L1585)

```diff
-       yI || (yI = !0, mI.b._LinesMeshParser = (II, JI) => ZI.Parse(II, JI))
-     }(HI = ZI.prototype).enableEdgesRendering ?? (HI.enableEdgesRendering = (0, hI.g)("LinesMesh", "enableEdgesRendering")), (qI = KI.prototype).enableEdgesRendering ?? (qI.enableEdgesRendering = (0, hI.g)("InstancedLinesMesh", "enableEdgesRendering"))
+       IM || (IM = !0, (0, DM.d)("BABYLON.Scene", HM))
+     }(nO = HM.prototype).sortActiveAnimatables ?? (nO.sortActiveAnimatables = (0, ZO.h)("Scene", "sortActiveAnimatables")), (OD = HM.prototype).beginWeightedAnimation ?? (OD.beginWeightedAnimation = (0, ZO.h)("Scene", "beginWeightedAnimation")), (DD = HM.prototype).beginAnimation … [truncated]
+   },
+   43398: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => TO,
+       h: () => SO
+     });
+     class TO {}
+     TO.NAME_EFFECTLAYER = "EffectLayer", TO.NAME_LAYER = "Layer", TO.NAME_LENSFLARESYSTEM = "LensFlareSystem", TO.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", TO.NAME_PARTICLESYSTEM = "ParticleSystem", TO.NAME_GAMEPAD = "Gamepad", TO.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     class SO extends Array {
+       constructor(OO) {
+         super(...OO)
+       }
+       static Create() {
+         return Object.create(SO.prototype)
+ ... (71 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L6)

```diff
-   44102: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       default: () => Si
+   43449: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => RO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L74` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L15) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L8-L74)

```diff
-     var pI = iI(66),
-       rI = iI(1427),
-       mI = iI.n(rI);
-     const EI = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       gI = 3e3;
- 
-     function wI(II) {
-       return II.down && II.inPlay && !II.bound
-     }
- 
-     function MI(II, JI) {
-       let iI = 0,
-         pI = II.length;
-       for (; iI < pI;) {
-         const rI = iI + pI >> 1;
-         II[rI].atMs <= JI ? iI = rI + 1 : pI = rI
- ... (51 more removed lines; see GitHub link above)
+     var TO = MO(43223),
+       SO = MO(43227),
+       HO = MO(43183),
+       IO = MO(43452),
+       uO = MO(43493),
+       kO = MO(43409),
+       aO = MO(43320);
+     let QO = (() => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L76-L154` → after: `L17-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L17-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L17-L76) · [Before (L76-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L76-L154)

```diff
-       const iI = kI[II];
-       if (void 0 !== iI) return iI;
-       const pI = null !== (JI = /^(?:Key|Digit)(.)$/.exec(II)) && void 0 !== JI ? JI : /^Numpad(.+)$/.exec(II);
-       return null !== pI ? II.startsWith("Numpad") ? `Num ${pI[1]}` : pI[1] : II
-     }
-     const PI = 250,
-       DI = 60;
-     var LI = iI(1453);
-     const XI = 6;
- 
-     function HI(II) {
-       const JI = Math.max(0, Math.floor(II / 1e3)),
-         iI = Math.floor(JI / 3600),
-         pI = Math.floor(JI % 3600 / 60),
-         rI = String(JI % 60).padStart(2, "0");
-       return iI > 0 ? `${iI}:${String(pI).padStart(2,"0")}:${rI}` : `${pI}:${rI}`
- ... (63 more removed lines; see GitHub link above)
+       let DO, MO, IO, uO, QO, LO, gO, zO, EO, PO, xO, XO = [],
+         pO = [],
+         wO = [],
+         CO = [],
+         ZO = [],
+         KO = [],
+         UO = [],
+         sO = [],
+         AO = [],
+         RO = [],
+         jO = [],
+         eO = [],
+         yO = [],
+         iO = [],
+         YO = [],
+         WO = [],
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L156-L173` → after: `L78-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L78-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L78-L321) · [Before (L156-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L156-L173)

```diff
-         }), [II])
-       }(JI, FI, KI), (0, pI.useEffect)((() => {
-         const II = KI.current,
-           JI = new ResizeObserver((() => {
-             cI(II.clientWidth)
-           }));
-         return JI.observe(II), () => {
-           JI.disconnect()
-         }
-       }), []);
-       const AI = (0, pI.useMemo)((() => 0 === yI ? null : function(II, JI, iI) {
-           const pI = Math.max(1, Math.min(iI, Math.floor(JI.durationMs / PI))),
-             rI = JI.durationMs / pI,
-             mI = new Array(pI).fill(0);
-           for (const EI of II) JI.contains(EI.atMs) && mI[Math.min(pI - 1, Math.floor(JI.toPosition(EI.atMs) / rI))]++;
-           return {
- ... (2 more removed lines; see GitHub link above)
+         }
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
+           const OO = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * OO
+         }
+       }, (() => {
+         const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+ ... (228 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L175-L200` → after: `L323-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L323-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L323-L429) · [Before (L175-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L175-L200)

```diff
-         }(iI, kI, Math.round(yI))), [iI, kI, yI]),
-         VI = JI.lowFps,
-         bI = (0, pI.useMemo)((() => null === AI ? null : (II, JI, iI, pI) => {
-           ! function(II, JI, iI, pI, rI, mI) {
-             II.clearRect(0, 0, iI, pI);
-             const EI = iI / JI.fps.length;
-             JI.fps.forEach(((JI, iI) => {
-               if (null === JI) return;
-               const gI = Math.max(1, Math.min(JI, DI) / DI * pI);
-               II.fillStyle = JI < rI ? mI.lowFps : mI.fps, II.fillRect(iI * EI, pI - gI, Math.max(1, EI), gI)
-             }))
-           }(II, AI, JI, iI, VI, {
-             fps: qI(pI, "--brv-fps"),
-             lowFps: qI(pI, "--brv-low-fps")
-           })
-         }), [AI, VI]),
- ... (10 more removed lines; see GitHub link above)
+           this._activePointerId = -1, this._currentActiveButton = -1
+         }
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const aO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DO = [(0, SO.J)()], MO = [(0, SO.J)()], (0, TO.j)(null, null, DO, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+ ... (91 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L202-L204` → after: `L431-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L431-L442) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L202-L204)

```diff
-             return {
-               presses: rI,
-               unbound: mI
+           },
+           metadata: aO
+         }, kO, QO), (0, TO.j)(null, null, HO, {
+           kind: "field",
+           name: "wheelPrecisionZ",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "wheelPrecisionZ" in OO,
+             get: OO => OO.wheelPrecisionZ,
+             set: (OO, DO) => {
+               OO.wheelPrecisionZ = DO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L206-L219` → after: `L444-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L444-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L444-L546) · [Before (L206-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L206-L219)

```diff
-           }(rI.keys, kI, Math.max(1, Math.round(yI)));
-           return (JI, iI, pI, rI) => {
-             ! function(II, JI, iI, pI, rI) {
-               II.clearRect(0, 0, iI, pI);
-               const mI = iI / JI.presses.length;
-               JI.presses.forEach(((iI, EI) => {
-                 if (0 === iI) return;
-                 const gI = JI.unbound[EI] > 0;
-                 II.globalAlpha = gI ? 1 : Math.min(1, .35 + .15 * iI), II.fillStyle = gI ? rI.unbound : rI.presses, II.fillRect(EI * mI, 0, Math.max(gI ? 2 : 1, mI), pI)
-               })), II.globalAlpha = 1
-             }(JI, II, iI, pI, {
-               presses: qI(rI, "--brv-key-press"),
-               unbound: qI(rI, "--brv-key-unbound")
-             })
+           },
+           metadata: aO
+         }, zO, PO), aO && Object.defineProperty(OO, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: aO
+         })
+       })(), OO
+     })();
+     var xO;
+     ! function(OO) {
+       OO[OO.MoveRelative = 0] = "MoveRelative", OO[OO.RotateRelative = 1] = "RotateRelative", OO[OO.MoveScene = 2] = "MoveScene"
+     }(xO || (xO = {}));
+     let XO = (() => {
+       var OO;
+ ... (87 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L221-L232` → after: `L548-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L548-L556) · [Before (L221-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L221-L232)

```diff
-         }), [rI, kI, yI]),
-         GI = (0, pI.useMemo)((() => function(II) {
-           const JI = [];
-           for (const pI of II) {
-             var iI;
-             if (!wI(pI)) continue;
-             let II = JI.at(-1);
-             (void 0 === II || pI.atMs - II.endMs > gI) && (II = {
-               startMs: pI.atMs,
-               endMs: pI.atMs,
-               counts: new Map
-             }, JI.push(II)), II.endMs = pI.atMs, II.counts.set(pI.code, (null !== (iI = II.counts.get(pI.code)) && void 0 !== iI ? iI : 0) + 1)
+           switch (MO) {
+             case 0:
+               TO.set(OO, 0, 0);
+               break;
+             case 1:
+               TO.set(0, OO, 0);
+               break;
+             case 2:
+               TO.set(0, 0, OO)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L234-L243` → after: `L558-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L558-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L558-L569) · [Before (L234-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L234-L243)

```diff
-           return JI.map((II => {
-             let {
-               startMs: JI,
-               endMs: iI,
-               counts: pI
-             } = II;
-             return {
-               startMs: JI,
-               endMs: iI,
-               keys: [...pI].sort(xI)
+         }
+       }, (() => {
+         const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(zO[Symbol.metadata] ?? null) : void 0;
+         DO = [(0, SO.J)()], MO = [(0, SO.J)()], IO = [(0, SO.J)()], uO = [(0, SO.J)()], kO = [(0, SO.J)()], aO = [(0, SO.J)()], QO = [(0, SO.J)()], LO = [(0, SO.J)()], gO = [(0, SO.J)()], (0, TO.j)(OO, null, DO, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "wheelXMoveRelative" in OO,
+             set: (OO, DO) => {
+               OO.wheelXMoveRelative = DO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L245-L320` → after: `L571-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L571-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L571-L581) · [Before (L245-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L245-L320)

```diff
-           }))
-         }(rI.keys.filter((II => kI.contains(II.atMs))))), [rI.keys, kI]),
-         jI = II => kI.toPosition(II) / NI * 100,
-         oI = II => jI(II) / 100 * yI,
-         fI = II => {
-           const JI = KI.current.getBoundingClientRect();
-           return {
-             px: II - JI.left,
-             positionMs: Math.max(0, Math.min(JI.width, II - JI.left)) / JI.width * NI
-           }
-         },
-         sI = null === nI || 0 === yI ? null : {
-           px: nI,
-           positionMs: Math.max(0, Math.min(yI, nI)) / yI * NI
-         },
-         tI = null === sI || null === AI ? null : function(II, JI) {
- ... (60 more removed lines; see GitHub link above)
+           },
+           metadata: HO
+         }, null, EO), (0, TO.j)(OO, null, MO, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "wheelYMoveRelative" in OO,
+             set: (OO, DO) => {
+               OO.wheelYMoveRelative = DO
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L347-L370` → after: `L584-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L584-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L584-L673) · [Before (L347-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L347-L370)

```diff
-           children: [HI(sI.positionMs), null !== tI && ` \xb7 ${uI.fps(tI)}`, void 0 !== TI && ` \xb7 ${hI(TI,uI)}`, SI && ` \xb7 ${uI.videoGap}`, void 0 !== dI && ` \xb7 ${uI.unboundKeys((aI=dI.keys,aI.map((II=>{let[JI,iI]=II;return iI>1?`${eI(JI)} \xd7${iI}`:eI(JI)})).join(", " … [truncated]
-         })]
-       });
-       var aI
-     }
-     var yI = iI(7332),
-       cI = iI(1566),
-       nI = iI(7121),
-       CI = iI(2021),
-       FI = iI(2008),
-       NI = iI(1908),
-       AI = iI(9694),
-       VI = iI(8113),
-       bI = iI(8110);
-     const WI = [.5, 1, 2, 4, 8, 16];
-     var GI = iI(44106);
- ... (8 more removed lines; see GitHub link above)
+           metadata: HO
+         }, null, EO), (0, TO.j)(OO, null, IO, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "wheelZMoveRelative" in OO,
+             set: (OO, DO) => {
+               OO.wheelZMoveRelative = DO
+             }
+           },
+           metadata: HO
+         }, null, EO), (0, TO.j)(OO, null, uO, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
+ ... (74 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L372-L393` → after: `L675-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L675-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L675-L687) · [Before (L372-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L372-L393)

```diff
-       }
-       return iI
-     }
-     class oI {
-       constructor(II) {
-         this.Lk = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Lk = jI(II), this.positionStarts = [];
-         let JI = 0;
-         for (const iI of this.Lk) this.positionStarts.push(JI), JI += iI.endMs - iI.startMs;
-         this.durationMs = JI
-       }
-       get startMs() {
-         var II, JI;
-         return null !== (II = null === (JI = this.Lk[0]) || void 0 === JI ? void 0 : JI.startMs) && void 0 !== II ? II : 0
-       }
-       get endMs() {
-         var II, JI;
- ... (6 more removed lines; see GitHub link above)
+       })(), OO
+     })();
+     uO.b.FreeCameraMouseWheelInput = XO;
+     let pO = (() => {
+       var OO;
+       let DO, MO, IO = [],
+         uO = [],
+         kO = [],
+         QO = [];
+       return OO = class {
+         constructor() {
+           let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           this.allowMouse = OO, this.touchAngularSensibility = (0, TO.m)(this, IO, 2e5), this.touchMoveSensibility = ((0, TO.m)(this, uO), (0, TO.m)(this, kO, 250)), this.singleFingerRotate = ((0, TO.m)(this, QO), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L395-L409` → after: `L689-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L689-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L689-L718) · [Before (L395-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L395-L409)

```diff
-         return this.durationMs
-       }
-       toTime(II) {
-         const JI = Math.max(0, Math.min(this.durationMs, II));
-         for (let iI = this.Lk.length - 1; iI >= 0; iI--)
-           if (JI >= this.positionStarts[iI]) return this.Lk[iI].startMs + (JI - this.positionStarts[iI]);
-         return this.startMs
-       }
-       contains(II) {
-         return this.Lk.some((JI => II >= JI.startMs && II < JI.endMs))
-       }
-       nextPlayableTime(II) {
-         for (const JI of this.Lk) {
-           if (II < JI.startMs) return JI.startMs;
-           if (II < JI.endMs) return II
+         attachControl(OO) {
+           OO = aO.f.BackCompatCameraNoPreventDefault(arguments);
+           let DO = null;
+           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
+               this._offsetX = null, this._offsetY = null
+             }, this._pointerInput = MO => {
+               const TO = MO.event,
+                 SO = "mouse" === TO.pointerType || this._isSafari && "undefined" === typeof TO.pointerType;
+               if (this.allowMouse || !SO)
+                 if (MO.type === gO.e.POINTERDOWN) {
+                   if (OO || TO.preventDefault(), this._pointerPressed.push(TO.pointerId), 1 !== this._pointerPressed.length) return;
+                   DO = {
+                     x: TO.clientX,
+                     y: TO.clientY
+                   }
+                 } else if (MO.type === gO.e.POINTERUP) {
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L411-L443` → after: `L720-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L720-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L720-L795) · [Before (L411-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L411-L443)

```diff
-         return null
-       }
-     }
- 
-     function fI(II) {
-       return [...II].sort(((II, JI) => II.startMs - JI.startMs))
-     }
- 
-     function sI(II, JI) {
-       let iI = 1 / 0,
-         pI = -1 / 0;
-       const rI = II => {
-         iI = Math.min(iI, II), pI = Math.max(pI, II)
-       };
-       for (const mI of [...II.videoSegments, ...II.telemetryChunks]) rI(mI.startMs), rI(mI.endMs);
-       for (const mI of II.domEvents) rI(JI.toEpoch(mI.timestamp));
- ... (17 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const OO = this.camera.Dp().getInputElement();
+               OO && OO.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const OO = this.camera,
+             DO = OO.movement.input,
+             MO = DO.getEntry("touch", "rotate"),
+             TO = DO.getEntry("touch", "translate"),
+ ... (60 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L445-L446` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L797-L798) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L445-L446)

```diff
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
+       addKeyboard() {
+         return this.add(new QO), this
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L448-L449` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L800-L802) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L448-L449)

```diff
-       timeAtWall(II) {
-         return this.playingState ? this.anchorTimeMs + (II - this.anchorWallMs) * this.speedState : this.anchorTimeMs
+       addMouse() {
+         let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new zO(OO), this.add(this._mouseInput)), this
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L451-L452` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L804-L805) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L451-L452)

```diff
-       play() {
-         this.reanchor(), this.playingState = !0
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L454-L455` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L807-L808) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L454-L455)

```diff
-       pause() {
-         this.reanchor(), this.playingState = !1
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new XO, this.add(this._mouseWheelInput)), this
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L457-L458` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L810-L811) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L457-L458)

```diff
-       seek(II) {
-         this.anchorTimeMs = II, this.anchorWallMs = this.wallNowMs()
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L460-L461` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L813-L814) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L460-L461)

```diff
-       setSpeed(II) {
-         this.reanchor(), this.speedState = II
+       addTouch() {
+         return this.add(new pO), this
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L463-L465` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L816-L817) · [Before (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L463-L465)

```diff
-       reanchor() {
-         const II = this.wallNowMs();
-         this.anchorTimeMs = this.timeAtWall(II), this.anchorWallMs = II
+       clear() {
+         super.clear(), this._mouseInput = null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L467-L477` → after: `L819-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L819-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L819-L1028) · [Before (L467-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L467-L477)

```diff
-     }
-     const SI = "bloxd-clock";
-     class TI {
-       constructor(II) {
-         this.samples = void 0, this.samples = [];
-         for (const iI of II) {
-           var JI;
-           const II = iI.data;
-           iI.type === GI.d.Custom && (null === II || void 0 === II ? void 0 : II.tag) === SI && "number" === typeof(null === (JI = II.payload) || void 0 === JI ? void 0 : JI.epochMs) && this.samples.push({
-             domMs: iI.timestamp,
-             offsetMs: II.payload.epochMs - iI.timestamp
+     }(wO = UO.prototype).addDeviceOrientation ?? (wO.addDeviceOrientation = (0, KO.h)("FreeCameraInputsManager", "addDeviceOrientation")), (CO = UO.prototype).addVirtualJoystick ?? (CO.addVirtualJoystick = (0, KO.h)("FreeCameraInputsManager", "addVirtualJoystick")), (ZO = UO.prot … [truncated]
+     var sO = MO(43088),
+       AO = MO(43214);
+     let RO = (() => {
+         var OO;
+         let DO, MO, uO, kO, QO = IO.d,
+           LO = [],
+           gO = [],
+           zO = [],
+           EO = [],
+           PO = [],
+           xO = [],
+           XO = [],
+           pO = [];
+         return OO = class extends QO {
+           get angularSensibility() {
+ ... (194 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L482-L483` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1075-L1076) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L482-L483)

```diff
-       toEpoch(II) {
-         return II + this.offsetAtDom(II)
+       get shaderPath() {
+         return this._shaderPath
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L485-L486` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1078-L1079) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L485-L486)

```diff
-       toDom(II) {
-         return II - this.offsetAtDom(II)
+       set shaderPath(OO) {
+         this._shaderPath = OO
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L488-L496` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1081-L1082) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L488-L496)

```diff
-       offsetAtDom(II) {
-         var JI, iI;
-         let pI = 0,
-           rI = this.samples.length - 1;
-         for (; pI < rI;) {
-           const JI = Math.ceil((pI + rI) / 2);
-           this.samples[JI].domMs <= II ? pI = JI : rI = JI - 1
-         }
-         return null !== (JI = null === (iI = this.samples[pI]) || void 0 === iI ? void 0 : iI.offsetMs) && void 0 !== JI ? JI : 0
+       get options() {
+         return this._options
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L498-L560` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1084-L1085) · [Before (L498-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L498-L560)

```diff
-     }
-     const dI = new Set([GI.h.MouseMove, GI.h.MouseInteraction, GI.h.Scroll, GI.h.Input, GI.h.TouchMove, GI.h.Drag]),
-       aI = "bloxd-active",
-       OI = "player_death",
-       YI = "error",
-       RI = {
-         $exception: "error",
-         [YI]: "error",
-         death: "death",
-         [OI]: "death"
-       };
- 
-     function QI(II, JI, iI) {
-       return function(II, JI) {
-         const iI = [];
-         for (const pI of II) {
- ... (47 more removed lines; see GitHub link above)
+       get isMultiview() {
+         return this._multiview
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L562-L599` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1087-L1088) · [Before (L562-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L562-L599)

```diff
-     }
- 
-     function BI(II) {
-       var JI;
-       return II.type === GI.d.IncrementalSnapshot && (null === (JI = II.data) || void 0 === JI ? void 0 : JI.source) === GI.h.Scroll
-     }
- 
-     function IJ(II, JI, iI) {
-       const pI = [],
-         rI = {},
-         mI = (II, JI) => {
-           const iI = rI[II];
-           void 0 !== iI && (pI.push({
-             startMs: iI.sinceMs,
-             endMs: Math.min(JI, iI.sinceMs + 6e4)
-           }), delete rI[II])
- ... (22 more removed lines; see GitHub link above)
+       getClassName() {
+         return "ShaderMaterial"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L601-L621` → after: `L1090-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1090-L1091) · [Before (L601-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L601-L621)

```diff
-       return gI(1 / 0), mI("mouse", 1 / 0), mI("touch", 1 / 0), pI.sort(((II, JI) => II.startMs - JI.startMs))
-     }
- 
-     function JJ(II, JI) {
-       const iI = [];
-       for (const EI of II)
-         if (EI.type === GI.d.Custom) {
-           var pI;
-           const II = null === (pI = EI.data) || void 0 === pI ? void 0 : pI.tag,
-             rI = void 0 === II ? void 0 : RI[II];
-           void 0 !== rI && iI.push({
-             kind: rI,
-             atMs: JI.toEpoch(EI.timestamp)
-           })
-         } else if (EI.type === GI.d.Plugin) {
-         var rI, mI;
- ... (5 more removed lines; see GitHub link above)
+       needAlphaBlending() {
+         return this.alpha < 1 || this._options.needAlphaBlending
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L623-L657` → after: `L1093-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1093-L1094) · [Before (L623-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L623-L657)

```diff
-       return iI
-     }
-     const iJ = 3e6;
-     class pJ {
-       constructor(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iJ;
-         this.fetchUrls = II, this.onUrls = JI, this.wallNowMs = iI, this.refreshableAfterMs = pI, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = iI()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const II = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
- ... (19 more removed lines; see GitHub link above)
+       needAlphaTesting() {
+         return this._options.needAlphaTesting
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L659-L672` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1096-L1097) · [Before (L659-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L659-L672)

```diff
-     }
-     class rJ {
-       constructor(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : iJ;
-         this.source = II, this.description = JI, this.wallNowMs = iI, this.refreshableAfterMs = pI, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
-       }
-       reset(II) {
-         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
-         const JI = this.wallNowMs();
-         for (const iI of II) this.entries.set(iI.sequence, {
-           urls: iI,
-           fetchedAtWallMs: JI
-         })
+       _checkUniform(OO) {
+         -1 === this._options.uniforms.indexOf(OO) && this._options.uniforms.push(OO)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L674-L709` → after: `L1099-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1099-L1100) · [Before (L674-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L674-L709)

```diff
-       get(II) {
-         const JI = this.getFresh(II);
-         return null !== JI ? JI : null === this.source || this.unavailable.has(II) || this.failedFetches > 0 ? "failed" : "pending"
-       }
-       needs(II) {
-         return null === this.getFresh(II) && !this.unavailable.has(II)
-       }
-       request(II) {
-         if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
-         const JI = II.filter((II => this.needs(II)));
-         JI.length > 0 && this.fetch(this.source, JI.slice(0, this.source.maxSequences))
-       }
-       destroy() {
-         this.destroyed = !0
-       }
-       getFresh(II) {
- ... (20 more removed lines; see GitHub link above)
+       setTexture(OO, DO) {
+         return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._textures[OO] = DO, this
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L711-L751` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1102-L1103) · [Before (L711-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L711-L751)

```diff
-     }
-     class mJ {
-       constructor(II, JI, iI, pI) {
-         let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           mI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           EI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : iJ;
-         this.load = JI, this.onLoaded = iI, this.onFailed = pI, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = EJ([]), this.hidden = [], this.destroyed = !1, this.chunks = [...II].sort(((II, JI) => II.startMs - JI.startMs)).map((II => ({
-           chunk: II,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new rJ(rI, "telemetry URLs", mI, EI), this.urls.reset(MJ(II))
-       }
-       get telemetry() {
-         return this.merged
-       }
- ... (25 more removed lines; see GitHub link above)
+       setInternalTexture(OO, DO) {
+         return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._internalTextures[OO] = DO, this
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L753-L758` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1105-L1106) · [Before (L753-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L753-L758)

```diff
-       replaceUrls(II) {
-         this.urls.reset(MJ(II));
-         for (const JI of this.chunks) {
-           const iI = II.find((II => II.startMs === JI.chunk.startMs && II.endMs === JI.chunk.endMs));
-           void 0 !== iI && (JI.chunk = iI, "failed" === JI.status && (JI.status = "idle"))
-         }
+       removeTexture(OO) {
+         delete this._textures[OO]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L760-L761` → after: `L1108-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1108-L1109) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L760-L761)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
+       setTextureArray(OO, DO) {
+         return -1 === this._options.samplers.indexOf(OO) && this._options.samplers.push(OO), this._checkUniform(OO), this._textureArrays[OO] = DO, this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L763-L814` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1111-L1112) · [Before (L763-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L763-L814)

```diff
-       getUrl(II) {
-         var JI;
-         if (void 0 === II.sequence) return null !== (JI = II.url) && void 0 !== JI ? JI : null;
-         const iI = this.urls.get(II.sequence);
-         return "string" === typeof iI ? null : iI.url
-       }
-       startLoad(II, JI, iI) {
-         II.status = "loading", II.attempts++, this.loading++, iI(JI).then((JI => {
-           this.destroyed || (II.status = "loaded", II.telemetry = JI, this.merge(), this.onLoaded())
-         })).catch((JI => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${II.chunk.startMs}-${II.chunk.endMs}.`, JI), II.status = II.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
-         }))
-       }
-       merge() {
- ... (36 more removed lines; see GitHub link above)
+       setExternalTexture(OO, DO) {
+         return -1 === this._options.externalTextures.indexOf(OO) && this._options.externalTextures.push(OO), this._externalTextures[OO] = DO, this
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L816-L825` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1114-L1115) · [Before (L816-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L816-L825)

```diff
-     }
- 
-     function EJ(II) {
-       return {
-         inputRecorded: II.some((II => II.keys.length > 0)),
-         frames: II.flatMap((II => II.frames)),
-         states: II.flatMap((II => II.states)),
-         events: II.flatMap((II => II.events)),
-         actions: II.flatMap((II => II.actions)),
-         keys: II.flatMap((II => II.keys))
+       setFloat(OO, DO) {
+         return this._checkUniform(OO), this._floats[OO] = DO, this
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L827-L838` → after: `L1117-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1117-L1118) · [Before (L827-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L827-L838)

```diff
-     }
- 
-     function gJ(II, JI) {
-       const {
-         actions: iI
-       } = II;
-       return !II.inputRecorded || iI.length > 0 && iI[0].atMs <= JI.startMs + 1 ? II : {
-         ...II,
-         actions: [{
-           atMs: JI.startMs,
-           bits: 0
-         }, ...iI]
+       setInt(OO, DO) {
+         return this._checkUniform(OO), this._ints[OO] = DO, this
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L840-L849` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1120-L1121) · [Before (L840-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L840-L849)

```diff
-     }
- 
-     function wJ(II, JI) {
-       const iI = II.actions.at(-1);
-       return void 0 === iI || 0 === iI.bits ? II : {
-         ...II,
-         actions: [...II.actions, {
-           atMs: JI,
-           bits: 0
-         }]
+       setUInt(OO, DO) {
+         return this._checkUniform(OO), this._uints[OO] = DO, this
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L851-L992` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1123-L1124) · [Before (L851-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L851-L992)

```diff
-     }
- 
-     function MJ(II) {
-       return II.flatMap((II => {
-         let {
-           sequence: JI,
-           url: iI
-         } = II;
-         return void 0 === JI || void 0 === iI ? [] : [{
-           sequence: JI,
-           url: iI
-         }]
-       }))
-     }
- 
-     function uJ(II, JI) {
- ... (126 more removed lines; see GitHub link above)
+       setFloats(OO, DO) {
+         return this._checkUniform(OO), this._floatsArrays[OO] = DO, this
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L994-L1108` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1126-L1127) · [Before (L994-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L994-L1108)

```diff
-       record(II) {
-         if (II.type === GI.d.FullSnapshot) this.addedAt.clear();
-         else if (II.type === GI.d.IncrementalSnapshot && II.data.source === GI.h.Mutation) {
-           for (const {
-               id: JI
-             }
-             of II.data.removes) this.addedAt.delete(JI);
-           for (const {
-               node: JI
-             }
-             of II.data.adds) this.addedAt.set(JI.id, II.timestamp)
-         }
-       }
-     }
-     const PJ = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       DJ = new Set(["srcset", "imagesrcset"]),
- ... (99 more removed lines; see GitHub link above)
+       setColor3(OO, DO) {
+         return this._checkUniform(OO), this._colors3[OO] = DO, this
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1110-L1124` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1129-L1130) · [Before (L1110-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1110-L1124)

```diff
-       return JI
-     }
- 
-     function WJ(II, JI) {
-       const iI = (II, pI) => {
-         if (null === II || "object" !== typeof II) return;
-         const rI = II;
-         if (JI(rI, pI), Array.isArray(rI.childNodes))
-           for (const JI of rI.childNodes) iI(JI, rI.id)
-       };
-       for (const pI of II) {
-         const II = pI.data;
-         if (pI.type === GI.d.FullSnapshot) iI(null === II || void 0 === II ? void 0 : II.node, null);
-         else if (pI.type === GI.d.IncrementalSnapshot && Array.isArray(null === II || void 0 === II ? void 0 : II.adds))
-           for (const JI of II.adds) iI(null === JI || void 0 === JI ? void 0 : JI.node, null === JI || void 0 === JI ? void 0 : JI.parentId)
+       setColor3Array(OO, DO) {
+         return this._checkUniform(OO), this._colors3Arrays[OO] = DO.reduce(((OO, DO) => (OO.push(DO.r, DO.g, DO.b), OO)), []), this
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1126-L1198` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1132-L1133) · [Before (L1126-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1126-L1198)

```diff
-     }
- 
-     function GJ(II) {
-       const JI = new Set,
-         iI = [];
-       WJ(II, ((II, pI) => {
-         let {
-           id: rI,
-           tagName: mI
-         } = II;
-         "number" === typeof rI && ("string" === typeof mI && "style" === mI.toLowerCase() && JI.add(rI), iI.push({
-           id: rI,
-           parentId: pI
-         }))
-       }));
-       const pI = new Set;
- ... (57 more removed lines; see GitHub link above)
+       setColor4(OO, DO) {
+         return this._checkUniform(OO), this._colors4[OO] = DO, this
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1200-L1250` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1135-L1136) · [Before (L1200-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1200-L1250)

```diff
-       return iI
-     }
- 
-     function YJ(II, JI, iI) {
-       var pI;
-       if ("string" === typeof II) {
-         if (!JI) return II;
-         const pI = function(II) {
-           return II.replace(TJ, "$1-webkit-mask-clip: $3; $2")
-         }(II);
-         return null === iI.pointer ? pI : function(II, JI) {
-           return II.replace(tJ, (II => II.replace(SJ, ((II, iI, pI) => {
-             const rI = iI.toLowerCase(),
-               mI = jJ[JI][rI];
-             if (void 0 === pI) return "none" === mI ? sJ : fJ;
-             const EI = pI.toLowerCase();
- ... (35 more removed lines; see GitHub link above)
+       setColor4Array(OO, DO) {
+         return this._checkUniform(OO), this._colors4Arrays[OO] = DO.reduce(((OO, DO) => (OO.push(DO.r, DO.g, DO.b, DO.a), OO)), []), this
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1252-L1309` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1138-L1139) · [Before (L1252-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1252-L1309)

```diff
-       return null !== (pI = gI) && void 0 !== pI ? pI : rI
-     }
-     const RJ = "brv-styles",
-       QJ = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
-       UJ = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
-     class lJ {
-       static create(II, JI, iI, pI, rI, mI, EI, gI) {
-         if (!JI.some((II => II.type === GI.d.FullSnapshot))) return null;
-         const wI = function(II, JI) {
-           const iI = {
-             sheets: OJ(II),
-             styleTextIds: GJ(II),
-             pointer: JI
-           };
-           return II.map((II => {
-             if (II.type !== GI.d.FullSnapshot && II.type !== GI.d.IncrementalSnapshot) return II;
- ... (42 more removed lines; see GitHub link above)
+       setVector2(OO, DO) {
+         return this._checkUniform(OO), this._vectors2[OO] = DO, this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1311-L1313` → after: `L1141-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1141-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1141-L1142) · [Before (L1311-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1311-L1313)

```diff
-       sync(II, JI) {
-         const iI = this.domOffsetAt(II);
-         JI ? this.replayer.play(iI) : this.replayer.pause(iI), this.lastDomCheckMs = performance.now()
+       setVector3(OO, DO) {
+         return this._checkUniform(OO), this._vectors3[OO] = DO, this
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1315-L1316` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1144-L1145) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1315-L1316)

```diff
-       update(II, JI, iI) {
-         iI - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = iI, this.placeVideoOverCanvas()), JI && iI - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = iI, this.checkDrift(II))
+       setVector4(OO, DO) {
+         return this._checkUniform(OO), this._vectors4[OO] = DO, this
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1318-L1321` → after: `L1147-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1147-L1148) · [Before (L1318-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1318-L1321)

```diff
-       setSpeed(II) {
-         this.replayer.setConfig({
-           speed: II
-         })
+       setQuaternion(OO, DO) {
+         return this._checkUniform(OO), this._quaternions[OO] = DO, this
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1323-L1324` → after: `L1150-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1150-L1151) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1323-L1324)

```diff
-       invalidateCanvasRect() {
-         this.lastCanvasRectMs = -1 / 0
+       setQuaternionArray(OO, DO) {
+         return this._checkUniform(OO), this._quaternionsArrays[OO] = DO.reduce(((OO, DO) => (DO.toArray(OO, OO.length), OO)), []), this
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1326-L1327` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1153-L1154) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1326-L1327)

```diff
-       destroy() {
-         this.replayer.destroy()
+       setMatrix(OO, DO) {
+         return this._checkUniform(OO), this._matrices[OO] = DO, this
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1329-L1330` → after: `L1156-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1156-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1156-L1162) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1329-L1330)

```diff
-       domOffsetAt(II) {
-         return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(II)) - this.firstDomMs)
+       setMatrices(OO, DO) {
+         this._checkUniform(OO);
+         const MO = new Float32Array(16 * DO.length);
+         for (let TO = 0; TO < DO.length; TO++) {
+           DO[TO].copyToArray(MO, 16 * TO)
+         }
+         return this._matrixArrays[OO] = MO, this
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1332-L1334` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1164-L1165) · [Before (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1332-L1334)

```diff
-       checkDrift(II) {
-         const JI = this.domOffsetAt(II);
-         JI >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - JI) > 400 && this.replayer.play(JI)
+       setMatrix3x3(OO, DO) {
+         return this._checkUniform(OO), this._matrices3x3[OO] = DO, this
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1336-L1346` → after: `L1167-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1167-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1167-L1168) · [Before (L1336-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1336-L1346)

```diff
-       placeVideoOverCanvas() {
-         const II = this.replayer.iframe.contentDocument,
-           JI = null === II ? null : function(II, JI) {
-             for (const iI of JI) {
-               const JI = II.querySelector(iI);
-               if (null !== JI) return JI
-             }
-             return null
-           }(II, this.canvasSelectors),
-           iI = this.videoLayer.element;
-         null !== JI ? (iI.previousSibling !== JI && JI.after(iI), iI.style.display = "", iI.style.left = `${JI.offsetLeft}px`, iI.style.top = `${JI.offsetTop}px`, iI.style.width = `${JI.offsetWidth}px`, iI.style.height = `${JI.offsetHeight}px`) : iI.style.display = "none"
+       setMatrix2x2(OO, DO) {
+         return this._checkUniform(OO), this._matrices2x2[OO] = DO, this
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1348-L1357` → after: `L1170-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1170-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1170-L1171) · [Before (L1348-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1348-L1357)

```diff
-     }
-     const vJ = {
-       width: 1280,
-       height: 720
-     };
-     class zJ {
-       constructor(II, JI) {
-         this.root = II, this.onViewportChanged = JI, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", II.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(II)
+       setArray2(OO, DO) {
+         return this._checkUniform(OO), this._vectors2Arrays[OO] = DO, this
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1359-L1361` → after: `L1173-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1173-L1174) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1359-L1361)

```diff
-       setViewport(II) {
-         var JI;
-         null === II || II.width <= 0 || II.height <= 0 || II.width === (null === (JI = this.viewport) || void 0 === JI ? void 0 : JI.width) && II.height === this.viewport.height || (this.viewport = II, this.element.style.width = `${II.width}px`, this.element.style.height = `${II. … [truncated]
+       setArray3(OO, DO) {
+         return this._checkUniform(OO), this._vectors3Arrays[OO] = DO, this
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1363-L1364` → after: `L1176-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1176-L1177) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1363-L1364)

```diff
-       destroy() {
-         this.resizeObserver.disconnect(), this.element.remove()
+       setArray4(OO, DO) {
+         return this._checkUniform(OO), this._vectors4Arrays[OO] = DO, this
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1366-L1373` → after: `L1179-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1179-L1180) · [Before (L1366-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1366-L1373)

```diff
-       fit() {
-         var II;
-         const JI = null !== (II = this.viewport) && void 0 !== II ? II : vJ,
-           iI = this.root.getBoundingClientRect(),
-           pI = Math.min(iI.width / JI.width, iI.height / JI.height),
-           rI = (iI.width - JI.width * pI) / 2,
-           mI = (iI.height - JI.height * pI) / 2;
-         this.element.style.transform = `translate(${rI}px, ${mI}px) scale(${pI})`
+       setUniformBuffer(OO, DO) {
+         return -1 === this._options.uniformBuffers.indexOf(OO) && this._options.uniformBuffers.push(OO), this._uniformBuffers[OO] = DO, this
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1375-L1394` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1182-L1183) · [Before (L1375-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1375-L1394)

```diff
-     }
-     class BJ {
-       constructor(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : iJ;
-         this.urls = void 0, this.urls = new rJ(II, "video URLs", JI, iI)
-       }
-       reset(II) {
-         this.urls.reset(II.flatMap((II => {
-           var JI;
-           return null !== (JI = function(II) {
-             return "url" in II ? null === II.url ? null : {
-               sequence: II.sequence,
-               url: II.url
-             } : void 0 === II.partUrls ? null : {
-               sequence: II.sequence,
- ... (4 more removed lines; see GitHub link above)
+       setTextureSampler(OO, DO) {
+         return -1 === this._options.samplerObjects.indexOf(OO) && this._options.samplerObjects.push(OO), this._textureSamplers[OO] = DO, this
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1396-L1397` → after: `L1185-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1185-L1186) · [Before (L1396-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1396-L1397)

```diff
-       get(II) {
-         return this.urls.get(II)
+       setStorageBuffer(OO, DO) {
+         return -1 === this._options.storageBuffers.indexOf(OO) && this._options.storageBuffers.push(OO), this._storageBuffers[OO] = DO, this
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1399-L1402` → after: `L1188-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1188-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1188-L1191) · [Before (L1399-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1399-L1402)

```diff
-       update(II, JI, iI) {
-         this.urls.request(function(II, JI, iI, pI) {
-           return II.filter((II => II.endMs > JI && II.startMs < JI + iI && pI(II.sequence))).map((II => II.sequence))
-         }(II, JI, 12e4 * Math.max(1, iI), (II => this.urls.needs(II))))
+       setDefine(OO, DO) {
+         const MO = OO.trimEnd() + " ",
+           TO = this.options.defines.findIndex((DO => DO === OO || DO.startsWith(MO)));
+         return TO >= 0 && this.options.defines.splice(TO, 1), ("boolean" !== typeof DO || DO) && this.options.defines.push(MO + DO), this
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1404-L1405` → after: `L1193-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1193-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1193-L1194) · [Before (L1404-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1404-L1405)

```diff
-       destroy() {
-         this.urls.destroy()
+       isReadyForSubMesh(OO, DO, MO) {
+         return this.isReady(OO, MO, DO)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1407-L1422` → after: `L1196-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1196-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1196-L1200) · [Before (L1407-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1407-L1422)

```diff
-     }
-     async function Ii(II, JI, iI) {
-       const pI = [];
-       let rI = II.length,
-         mI = 0;
-       return await Promise.all(Array.from({
-         length: Math.min(3, II.length)
-       }, (() => (async () => {
-         for (; mI < rI;) {
-           const gI = mI++;
-           try {
-             pI[gI] = await JI(II[gI], iI)
-           } catch (EI) {
-             if (iI.aborted) throw EI;
-             console.warn(`Replay video part ${gI} failed to load; playing the parts before it.`, EI), rI = Math.min(rI, gI)
-           }
+       isReady(OO, DO, MO) {
+         const TO = MO && this._storeEffectOnSubMeshes;
+         if (this.isFrozen) {
+           const OO = TO ? MO._drawWrapper : this._drawWrapper;
+           if (OO.effect && OO._wasPreviouslyReady && OO._wasPreviouslyUsingInstances === DO) return !0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1424-L1522` → after: `L1202-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1202-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1202-L1214) · [Before (L1424-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1424-L1522)

```diff
-       })()))), pI.slice(0, rI)
-     }
- 
-     function Ji(II) {
-       const JI = [];
-       let iI = 0;
-       for (const uI of II) JI.push(iI), iI += uI.byteLength;
-       let pI = 0;
-       const rI = iI => {
-           for (; JI[pI] > iI;) pI--;
-           for (; pI + 1 < JI.length && JI[pI + 1] <= iI;) pI++;
-           return II[pI][iI - JI[pI]]
-         },
-         mI = II => rI(II) * 2 ** 24 + 65536 * rI(II + 1) + 256 * rI(II + 2) + rI(II + 3);
-       let EI = 0,
-         gI = !1,
- ... (83 more removed lines; see GitHub link above)
+         const HO = this.iG(),
+           IO = HO.Dp(),
+           uO = [],
+           kO = [];
+         let QO = null,
+           gO = this._shaderPath,
+           XO = this._options.uniforms,
+           pO = this._options.uniformBuffers,
+           wO = this._options.samplers;
+         IO.getCaps().multiview && HO.activeCamera && HO.activeCamera.outputRenderTarget && HO.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, uO.push("#define MULTIVIEW"), -1 !== XO.indexOf("viewProjection") && -1 === XO.indexOf("viewProjectionR") &&  … [truncated]
+         for (let SO = 0; SO < this._options.defines.length; SO++) {
+           const OO = 0 === this._options.defines[SO].indexOf("#define") ? this._options.defines[SO] : `#define ${this._options.defines[SO]}`;
+           uO.push(OO)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1524-L1658` → after: `L1216-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1216-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1216-L1297) · [Before (L1524-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1524-L1658)

```diff
-       }
-       return null
-     }
- 
-     function wi(II, JI) {
-       return (JI - II.startMs) / 1e3
-     }
- 
-     function Mi(II) {
-       return Math.max(.4, .1 * II)
-     }
- 
-     function ui(II) {
-       return Math.max(.0625, Math.min(16, II))
-     }
-     class xi {
- ... (119 more removed lines; see GitHub link above)
+         for (let SO = 0; SO < this._options.attributes.length; SO++) kO.push(this._options.attributes[SO]);
+         if (OO && OO.isVerticesDataPresent(SO.l.ColorKind) && (-1 === kO.indexOf(SO.l.ColorKind) && kO.push(SO.l.ColorKind), uO.push("#define VERTEXCOLOR")), DO && (uO.push("#define INSTANCES"), (0, EO.ob)(kO, this._materialHelperNeedsPreviousMatrices), OO?.hasThinInstances && (u … [truncated]
+           kO.push(SO.l.MatricesIndicesKind), kO.push(SO.l.MatricesWeightsKind), OO.numBoneInfluencers > 4 && (kO.push(SO.l.MatricesIndicesExtraKind), kO.push(SO.l.MatricesWeightsExtraKind));
+           const DO = OO.skeleton;
+           uO.push("#define NUM_BONE_INFLUENCERS " + OO.numBoneInfluencers), QO = new LO.b, QO.addCPUSkinningFallback(0, OO), DO.isUsingTextureForMatrices ? (uO.push("#define BONETEXTURE"), -1 === XO.indexOf("boneTextureInfo") && XO.push("boneTextureInfo"), -1 === this._options.sa … [truncated]
+         } else uO.push("#define NUM_BONE_INFLUENCERS 0");
+         let CO = 0;
+         const ZO = OO ? OO.morphTargetManager : null;
+         if (ZO) {
+           const DO = -1 !== uO.indexOf("#define UV1"),
+             MO = -1 !== uO.indexOf("#define UV2"),
+             TO = -1 !== uO.indexOf("#define TANGENT"),
+             SO = -1 !== uO.indexOf("#define NORMAL"),
+             HO = -1 !== uO.indexOf("#define VERTEXCOLOR");
+           CO = (0, EO.O)(ZO, uO, kO, OO, !0, SO, TO, DO, MO, HO), ZO.isUsingTextureForTargets && (-1 === XO.indexOf("morphTargetTextureIndices") && XO.push("morphTargetTextureIndices"), -1 === this._options.samplers.indexOf("morphTargets") && this._options.samplers.push("morphTar … [truncated]
+         } else uO.push("#define NUM_MORPH_INFLUENCERS 0");
+ ... (66 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1660-L1695` → after: `L1299-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1299-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1299-L1313) · [Before (L1660-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1660-L1695)

```diff
-         }({
-           targetS: JI,
-           currentS: iI.currentTime,
-           playing: mI,
-           speed: rI,
-           frameDurationS: this.frameDurationS
-         });
-         if ("seek" === EI.kind) {
-           const JI = this.seekLatencyS * rI,
-             gI = pI ? mI ? Math.min(JI, Mi(rI) / 2) : JI : 0;
-           II.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, mI && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), iI.currentTime = Math.max(0, EI.mediaTimeS + gI)
-         } else "rate" === EI.kind && Math.abs(iI.playbackRate - EI.playbackRate) > .001 && (iI.playbackRate = EI.playbackRate);
-         mI && iI.paused && iI.currentTime < iI.duration ? (iI.playbackRate = ui(rI), iI.play().catch((II => {
-           console.warn("Replay video refused to play.", II)
-         }))) : mI || iI.paused || iI.pause()
-       }
- ... (20 more removed lines; see GitHub link above)
+         const aO = DO && SO ? this._mustRebind(IO, HO, TO, DO.visibility) : IO.getCachedMaterial() !== this;
+         if (HO && aO) {
+           let OO;
+           for (OO in kO || -1 === this._options.uniforms.indexOf("view") || HO.setMatrix("view", IO.getViewMatrix()), kO || -1 === this._options.uniforms.indexOf("projection") || HO.setMatrix("projection", IO.getProjectionMatrix()), kO || -1 === this._options.uniforms.indexOf("vi … [truncated]
+           for (OO in this._internalTextures) HO._bindTexture(OO, this._internalTextures[OO]);
+           for (OO in this._textureArrays) HO.setTextureArray(OO, this._textureArrays[OO]);
+           for (OO in this._ints) HO.setInt(OO, this._ints[OO]);
+           for (OO in this._uints) HO.setUInt(OO, this._uints[OO]);
+           for (OO in this._floats) HO.setFloat(OO, this._floats[OO]);
+           for (OO in this._floatsArrays) HO.setArray(OO, this._floatsArrays[OO]);
+           for (OO in this._colors3) HO.setColor3(OO, this._colors3[OO]);
+           for (OO in this._colors3Arrays) HO.setArray3(OO, this._colors3Arrays[OO]);
+           for (OO in this._colors4) {
+             const DO = this._colors4[OO];
+             HO.setFloat4(OO, DO.r, DO.g, DO.b, DO.a)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1697-L1748` → after: `L1315-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1315-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1315-L1330) · [Before (L1697-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1697-L1748)

```diff
-         })), rI.addEventListener("loadeddata", (() => {
-           this.slots.get(II.sequence) === mI && this.failed.delete(II.sequence)
-         })), rI.addEventListener("error", (() => {
-           this.slots.get(II.sequence) === mI && (console.error(`Replay video segment ${II.sequence} failed to load.`, rI.error), this.markFailed(II))
-         })), this.watchFrames(mI), this.element.appendChild(rI), this.slots.set(II.sequence, mI), mI
-       }
-       loadParts(II, JI) {
-         this.blobs.load(II.segment.sequence, JI, II.abort.signal).then((JI => {
-           if (this.slots.get(II.segment.sequence) === II) return null === JI ? (console.error(`Replay video segment ${II.segment.sequence} has no playable parts.`), void this.markFailed(II.segment)) : void this.playBlob(II, JI)
-         }), (JI => {
-           this.slots.get(II.segment.sequence) === II && (console.error(`Replay video segment ${II.segment.sequence} failed to load.`, JI), this.markFailed(II.segment))
-         }))
-       }
-       playBlob(II, JI) {
-         II.objectUrl = URL.createObjectURL(JI), II.video.src = II.objectUrl
-       }
- ... (36 more removed lines; see GitHub link above)
+           for (OO in this._colors4Arrays) HO.setArray4(OO, this._colors4Arrays[OO]);
+           for (OO in this._vectors2) HO.setVector2(OO, this._vectors2[OO]);
+           for (OO in this._vectors3) HO.setVector3(OO, this._vectors3[OO]);
+           for (OO in this._vectors4) HO.setVector4(OO, this._vectors4[OO]);
+           for (OO in this._quaternions) HO.setQuaternion(OO, this._quaternions[OO]);
+           for (OO in this._matrices) HO.setMatrix(OO, this._matrices[OO]);
+           for (OO in this._matrixArrays) HO.setMatrices(OO, this._matrixArrays[OO]);
+           for (OO in this._matrices3x3) HO.setMatrix3x3(OO, this._matrices3x3[OO]);
+           for (OO in this._matrices2x2) HO.setMatrix2x2(OO, this._matrices2x2[OO]);
+           for (OO in this._vectors2Arrays) HO.setArray2(OO, this._vectors2Arrays[OO]);
+           for (OO in this._vectors3Arrays) HO.setArray3(OO, this._vectors3Arrays[OO]);
+           for (OO in this._vectors4Arrays) HO.setArray4(OO, this._vectors4Arrays[OO]);
+           for (OO in this._quaternionsArrays) HO.setArray4(OO, this._quaternionsArrays[OO]);
+           for (OO in this._uniformBuffers) {
+             const DO = this._uniformBuffers[OO].getBuffer();
+             DO && HO.bindUniformBuffer(DO, OO)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1750-L1784` → after: `L1332-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1332-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1332-L1348) · [Before (L1750-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1750-L1784)

```diff
-           this.lastPresented = {
-             slot: II,
-             mediaTimeS: rI.mediaTime,
-             clockMediaTimeS: gI
-           }, JI.requestVideoFrameCallback(iI)
-         };
-         JI.requestVideoFrameCallback(iI)
-       }
-     }
-     const ki = 1 / 30,
-       ei = ["#noa-canvas", "#noa-container"];
-     class Pi {
-       constructor(II, JI) {
-         var iI, pI, rI, mI, EI, gI, wI, MI;
-         let uI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
- ... (19 more removed lines; see GitHub link above)
+           const MO = IO.Dp(),
+             uO = MO.setExternalTexture;
+           if (uO)
+             for (OO in this._externalTextures) uO.call(MO, OO, this._externalTextures[OO]);
+           const aO = MO.setTextureSampler;
+           if (aO)
+             for (OO in this._textureSamplers) aO.call(MO, OO, this._textureSamplers[OO]);
+           const QO = MO.setStorageBuffer;
+           if (QO)
+             for (OO in this._storageBuffers) QO.call(MO, OO, this._storageBuffers[OO])
+         }
+         if (HO && DO && (aO || !this.isFrozen)) {
+           (0, EO.v)(DO, HO), DO.morphTargetManager && DO.morphTargetManager.isUsingTextureForTargets && DO.morphTargetManager._bind(HO);
+           const OO = DO.bakedVertexAnimationManager;
+           if (OO && OO.isEnabled) {
+             const OO = SO ? TO._drawWrapper : this._drawWrapper;
+ ... (1 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1817-L1827` → after: `L1362-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1362-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1362-L1372) · [Before (L1817-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1817-L1827)

```diff
-       getState() {
-         const II = this.clock.timeMs();
-         return {
-           positionMs: this.timeline.toPosition(II),
-           durationMs: this.timeline.durationMs,
-           playing: this.clock.playing,
-           speed: this.clock.speed,
-           skipInactive: this.skipInactive,
-           ended: this.ended,
-           notice: this.getNotice(II),
-           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+       hasTexture(OO) {
+         if (super.hasTexture(OO)) return !0;
+         for (const MO in this._textures)
+           if (this._textures[MO] === OO) return !0;
+         const DO = OO.getInternalTexture();
+         for (const MO in this._internalTextures)
+           if (this._internalTextures[MO] === DO) return !0;
+         for (const MO in this._textureArrays) {
+           const DO = this._textureArrays[MO];
+           for (let MO = 0; MO < DO.length; MO++)
+             if (DO[MO] === OO) return !0
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1830-L1831` → after: `L1376-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1376-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1376-L1416) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1830-L1831)

```diff
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
+       clone(OO) {
+         const DO = kO.d.Clone((() => new XO(OO, this.iG(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         DO.name = OO, DO.id = OO, "object" === typeof DO._shaderPath && (DO._shaderPath = {
+           ...DO._shaderPath
+         }), this._options = {
+           ...this._options
+         };
+         const MO = Object.keys(this._options);
+         for (const TO of MO) {
+           const OO = this._options[TO];
+           Array.isArray(OO) && (this._options[TO] = OO.slice(0))
+         }
+         this.stencil.copyTo(DO.stencil);
+         for (const TO in this._textures) DO.setTexture(TO, this._textures[TO]);
+         for (const TO in this._internalTextures) DO.setInternalTexture(TO, this._internalTextures[TO]);
+         for (const TO in this._textureArrays) DO.setTextureArray(TO, this._textureArrays[TO]);
+ ... (25 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1833-L1834` → after: `L1418-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1418-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1418-L1474) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1833-L1834)

```diff
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
+       dispose(OO, DO, MO) {
+         if (DO) {
+           let OO;
+           for (OO in this._textures) this._textures[OO].dispose();
+           for (OO in this._internalTextures) this._internalTextures[OO].dispose();
+           for (OO in this._textureArrays) {
+             const DO = this._textureArrays[OO];
+             for (let OO = 0; OO < DO.length; OO++) DO[OO].dispose()
+           }
+         }
+         this._textures = {}, this._internalTextures = {}, super.dispose(OO, DO, MO)
+       }
+       serialize() {
+         const OO = kO.d.Serialize(this);
+         let DO;
+         for (DO in OO.customType = "BABYLON.ShaderMaterial", OO.uniqueId = this.uniqueId, OO.options = this._options, OO.shaderPath = this._shaderPath, OO.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, OO.stencil = this.stencil.serialize(), OO.textures = {}, this._texture … [truncated]
+ ... (41 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1836-L1837` → after: `L1476-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1476-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1476-L1481) · [Before (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1836-L1837)

```diff
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
+     }
+     XO.SnippetUrl = "https://snippet.babylonjs.com";
+     var pO, wO, CO = MO(43074);
+     class ZO extends HO.d {
+       _isShaderMaterial(OO) {
+         return !!OO && "ShaderMaterial" === OO.getClassName()
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1839-L1840` → after: `L1483-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1483-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1483-L1504) · [Before (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1839-L1840)

```diff
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+       constructor(OO) {
+         let DO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           HO = arguments.length > 5 ? arguments[5] : void 0,
+           IO = arguments.length > 6 ? arguments[6] : void 0,
+           uO = arguments.length > 7 ? arguments[7] : void 0;
+         super(OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, DO, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = HO, this.useVertexAlpha = IO, this.color = new  … [truncated]
+         const kO = {
+           attributes: [SO.l.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? kO.defines.push("#define VERTEXALPHA") : kO.needAlphaBlending = !1, this.useVertexColor ? (kO.defines.push("#define VERTEXCOLOR"), kO.attributes.push(SO.l.ColorKind)) : (kO.uniforms.push("color"), this._color4 = new TO.e), uO) this.material = uO;
+         else {
+ ... (6 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1842-L1843` → after: `L1506-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1506-L1507) · [Before (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1842-L1843)

```diff
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
+       getClassName() {
+         return "LinesMesh"
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1845-L1846` → after: `L1509-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1509-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1509-L1510) · [Before (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1845-L1846)

```diff
-       togglePlay() {
-         this.clock.playing ? this.pause() : this.play()
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1848-L1849` → after: `L1512-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1512-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1512-L1516) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1848-L1849)

```diff
-       seekToPosition(II) {
-         this.seekToTime(this.timeline.toTime(II))
+       set material(OO) {
+         const DO = this.material;
+         if (DO === OO) return;
+         const MO = DO && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(OO), MO && DO?.dispose()
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1851-L1852` → after: `L1518-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1518-L1519) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1851-L1852)

```diff
-       seekBy(II) {
-         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + II)
+       _setInternalMaterial(OO) {
+         this._setMaterial(OO), this.material && (this.material.fillMode = uO.e.LineListDrawMode, this.material.disableLighting = !0)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1854-L1855` → after: `L1521-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1521-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1521-L1522) · [Before (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1854-L1855)

```diff
-       stepFrame(II) {
-         this.clock.pause(), this.seekBy(II * ki * 1e3)
+       get checkCollisions() {
+         return !1
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1857-L1859` → after: `L1524-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1524-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1524-L1536) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1857-L1859)

```diff
-       setSpeed(II) {
-         var JI;
-         this.clock.setSpeed(II), null === (JI = this.domLayer) || void 0 === JI || JI.setSpeed(II), this.emit()
+       set checkCollisions(OO) {}
+       _bind(OO, DO) {
+         if (!this._geometry) return this;
+         const MO = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(DO, MO) : this._geometry._bind(DO, MO, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: OO,
+             g: DO,
+             b: MO
+           } = this.color;
+           this._color4.set(OO, DO, MO, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1861-L1862` → after: `L1538-L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1538-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1538-L1541) · [Before (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1861-L1862)

```diff
-       setSkipInactive(II) {
-         this.skipInactive = II, this.emit()
+       _draw(OO, DO, MO) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const TO = this.iG().Dp();
+         return this._unIndexed ? TO.drawArraysType(uO.e.LineListDrawMode, OO.verticesStart, OO.verticesCount, MO) : TO.drawElementsType(uO.e.LineListDrawMode, OO.indexStart, OO.indexCount, MO), this
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1864-L1867` → after: `L1543-L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1543-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1543-L1554) · [Before (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1864-L1867)

```diff
-       goToChapter(II) {
-         const JI = this.clock.timeMs(),
-           iI = 1 === II ? this.chapters.find((II => II.startMs > JI + 500)) : this.chapters.findLast((II => II.startMs < JI - 2e3));
-         void 0 !== iI && this.seekToTime(iI.startMs)
+       dispose(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || DO) && this.material?.dispose(!1, !1, !0), super.dispose(OO)
+       }
+       clone(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           MO = arguments.length > 2 ? arguments[2] : void 0;
+         if (DO && void 0 === DO._addToSceneRootNodes) {
+           const MO = DO;
+           return MO.source = this, new ZO(OO, this.iG(), MO.parent, MO.source, MO.doNotCloneChildren)
+         }
+         return new ZO(OO, this.iG(), DO, this, MO)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1869-L1871` → after: `L1556-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1556-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1556-L1562) · [Before (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1869-L1871)

```diff
-       destroy() {
-         var II;
-         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (II = this.domLayer) || void 0 === II || II.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
+       createInstance(OO) {
+         const DO = new KO(OO, this);
+         if (this.JTO) {
+           DO.JTO = {};
+           for (const OO in this.JTO) DO.JTO[OO] = this.JTO[OO]
+         }
+         return DO
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1873-L1874` → after: `L1564-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1564-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1564-L1565) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1873-L1874)

```diff
-       getNotice(II) {
-         return this.annotations.isHiddenAt(II) ? "tabHidden" : this.videoLayer.failedAt(II) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(II) ? "videoGap" : null : "nothingToShow"
+       serialize(OO) {
+         super.serialize(OO), OO.color = this.color.QMO(), OO.alpha = this.alpha
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1876-L1891` → after: `L1567-L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1567-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1567-L1569) · [Before (L1876-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1876-L1891)

```diff
-       applySkips() {
-         var II;
-         if (!this.clock.playing) return;
-         const JI = this.clock.timeMs(),
-           iI = this.timeline.nextPlayableTime(JI);
-         if (null === iI) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
-         const pI = this.skipInactive ? this.annotations.inactiveRanges.find((II => iI >= II.startMs && iI < II.endMs - 500)) : void 0,
-           rI = null !== (II = null === pI || void 0 === pI ? void 0 : pI.endMs) && void 0 !== II ? II : iI;
-         rI !== JI && this.seekToTime(rI)
-       }
-       seekToTime(II) {
-         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, II))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
-       }
-       syncDom() {
-         var II;
-         null === (II = this.domLayer) || void 0 === II || II.sync(this.clock.timeMs(), this.clock.playing)
+       static Parse(OO, DO) {
+         const MO = new ZO(OO.name, DO);
+         return MO.color = TO.c.FromArray(OO.color), MO.alpha = OO.alpha, MO
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1893-L1894` → after: `L1571-L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1571-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1571-L1575) · [Before (L1893-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1893-L1894)

```diff
-       emit() {
-         this.emitState(this.getState())
+     }
+     ZO.ForceGLSL = !1;
+     class KO extends IO.d {
+       constructor(OO, DO) {
+         super(OO, DO), this.intersectionThreshold = DO.intersectionThreshold
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1896-L1898` → after: `L1577-L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1577-L1578) · [Before (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1896-L1898)

```diff
-       emitState(II) {
-         this.lastState = II;
-         for (const JI of this.listeners) JI(II)
+       getClassName() {
+         return "InstancedLinesMesh"
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1901-L2106` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1581) · [Before (L1901-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L1901-L2106)

```diff
-     const Di = 2500,
-       Li = 5;
- 
-     function Xi(II) {
-       let {
-         label: JI,
-         held: iI,
-         wide: pI = !1
-       } = II;
-       return (0, LI.jsx)("span", {
-         className: `brv-key${iI?" brv-key-held":""}${pI?" brv-key-wide":""}`,
-         children: JI
-       })
-     }
-     const Hi = [{
-       action: "primary",
- ... (190 more removed lines; see GitHub link above)
+     let UO = !1;
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L2108-L2711` → after: `L1583-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1583-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/342.js#L1583-L1585) · [Before (L2108-L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/342.js#L2108-L2711)

```diff
-     function Ci(II) {
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === II ? document.exitFullscreen() : II.requestFullscreen()).catch((II => {
-         console.warn("Couldn't toggle fullscreen.", II)
-       }))
-     }
- 
-     function Fi(II) {
-       let {
-         data: JI,
-         className: iI,
-         autoPlay: rI = !1,
-         options: mI,
-         labels: EI = Ki,
-         onController: gI
-       } = II;
- ... (588 more removed lines; see GitHub link above)
+     function sO() {
+       UO || (UO = !0, HO.d._LinesMeshParser = (OO, DO) => ZO.Parse(OO, DO))
+     }(pO = ZO.prototype).enableEdgesRendering ?? (pO.enableEdgesRendering = (0, CO.h)("LinesMesh", "enableEdgesRendering")), (wO = KO.prototype).enableEdgesRendering ?? (wO.enableEdgesRendering = (0, CO.h)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (118 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L5-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L6) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L5-L10)

```diff
-   44106: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => bE,
-       h: () => WE,
-       j: () => GE,
-       n: () => xw
+   43707: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       default: () => qM
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L12-L40` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L8-L12) · [Before (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L12-L40)

```diff
-     var pI, rI = Object.defineProperty,
-       mI = (II, JI, iI) => ((II, JI, iI) => JI in II ? rI(II, JI, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: iI
-       }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI),
-       EI = Object.defineProperty,
-       gI = (II, JI, iI) => ((II, JI, iI) => JI in II ? EI(II, JI, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: iI
-       }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI),
-       wI = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(wI || {});
-     const MI = {
- ... (13 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO);
+     const IO = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       uO = 3e3;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L43-L67` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L15-L23) · [Before (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L43-L67)

```diff
-       if (xI[II]) return xI[II];
-       const JI = globalThis[II],
-         iI = JI.prototype,
-         pI = II in MI ? MI[II] : void 0,
-         rI = Boolean(pI && pI.every((II => {
-           var JI, pI;
-           return Boolean(null == (pI = null == (JI = Object.getOwnPropertyDescriptor(iI, II)) ? void 0 : JI.get) ? void 0 : pI.toString().includes("[native code]"))
-         }))),
-         mI = II in uI ? uI[II] : void 0,
-         EI = Boolean(mI && mI.every((II => {
-           var JI;
-           return "function" === typeof iI[II] && (null == (JI = iI[II]) ? void 0 : JI.toString().includes("[native code]"))
-         })));
-       if (rI && EI && !globalThis.Zone) return xI[II] = JI.prototype, JI.prototype;
-       try {
-         const pI = document.createElement("iframe");
- ... (9 more removed lines; see GitHub link above)
+       return OO.down && OO.inPlay && !OO.bound
+     }
+ 
+     function aO(OO, DO) {
+       let MO = 0,
+         TO = OO.length;
+       for (; MO < TO;) {
+         const SO = MO + TO >> 1;
+         OO[SO].atMs <= DO ? MO = SO + 1 : TO = SO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L72-L78` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L28-L33) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L72-L78)

```diff
-     function DI(II, JI, iI) {
-       var pI, rI;
-       const mI = null == (pI = PI[II]) ? void 0 : pI[iI];
-       if (mI) return mI.call(JI);
-       const EI = eI(II),
-         gI = null == (rI = Object.getOwnPropertyDescriptor(EI, iI)) ? void 0 : rI.get;
-       return gI ? ((PI[II] || (PI[II] = {}))[iI] = gI, gI.call(JI)) : JI[iI]
+     function QO(OO) {
+       let {
+         code: DO,
+         unbound: MO
+       } = OO;
+       return `${DO}:${MO}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L82-L86` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L36-L37) · [Before (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L82-L86)

```diff
-     function XI(II, JI, iI) {
-       const pI = `${II}.${String(iI)}`;
-       if (LI[pI]) return LI[pI].bind(JI);
-       const rI = eI(II)[iI];
-       return "function" !== typeof rI ? JI[iI] : (LI[pI] = rI, rI.bind(JI))
+     function LO(OO, DO) {
+       return DO[1] - OO[1] || (OO[0] < DO[0] ? -1 : 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L91-L159` → after: `L40-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L40-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L40-L71) · [Before (L91-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L91-L159)

```diff
-       ownerDocument: function(II) {
-         return DI("Node", II, "ownerDocument")
-       },
-       childNodes: function(II) {
-         return DI("Node", II, "childNodes")
-       },
-       parentNode: function(II) {
-         return DI("Node", II, "parentNode")
-       },
-       parentElement: function(II) {
-         return DI("Node", II, "parentElement")
-       },
-       textContent: function(II) {
-         return DI("Node", II, "textContent")
-       },
-       firstChild: function(II) {
- ... (53 more removed lines; see GitHub link above)
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+       Escape: "Esc",
+       ShiftLeft: "Shift",
+       ShiftRight: "Right Shift",
+       ControlLeft: "Ctrl",
+       ControlRight: "Right Ctrl",
+       AltLeft: "Alt",
+       AltRight: "Right Alt",
+       MetaLeft: "Meta",
+       MetaRight: "Right Meta",
+       ArrowUp: "\u2191",
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L163` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L75-L79) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L163)

```diff
-       return II.nodeType === II.ELEMENT_NODE
+       var DO;
+       const MO = gO[OO];
+       if (void 0 !== MO) return MO;
+       const TO = null !== (DO = /^(?:Key|Digit)(.)$/.exec(OO)) && void 0 !== DO ? DO : /^Numpad(.+)$/.exec(OO);
+       return null !== TO ? OO.startsWith("Numpad") ? `Num ${TO[1]}` : TO[1] : OO
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L167-L168` → after: `L87-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L87-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L87-L106) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L167-L168)

```diff
-       const JI = II && "host" in II && "mode" in II && qI.host(II) || null;
-       return Boolean(JI && "shadowRoot" in JI && qI.shadowRoot(JI) === II)
+       const DO = Math.max(0, Math.floor(OO / 1e3)),
+         MO = Math.floor(DO / 3600),
+         TO = Math.floor(DO % 3600 / 60),
+         SO = String(DO % 60).padStart(2, "0");
+       return MO > 0 ? `${MO}:${String(TO).padStart(2,"0")}:${SO}` : `${TO}:${SO}`
+     }
+ 
+     function wO(OO, DO) {
+       return getComputedStyle(OO).getPropertyValue(DO).trim()
+     }
+ 
+     function CO(OO, DO) {
+       switch (OO.kind) {
+         case "note":
+           return OO.label;
+         case "hidden":
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L172` → after: `L110-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L110-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L110-L127) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L172)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(II)
+       let {
+         draw: DO,
+         className: MO
+       } = OO;
+       const SO = (0, TO.useRef)(null);
+       return (0, TO.useEffect)((() => {
+         const OO = SO.current,
+           MO = OO.getContext("2d");
+         if (null === DO || null === MO) return;
+         const {
+           clientWidth: TO,
+           clientHeight: HO
+         } = OO, IO = window.devicePixelRatio;
+         OO.width = Math.round(TO * IO), OO.height = Math.round(HO * IO), MO.setTransform(IO, 0, 0, IO, 0, 0), DO(MO, TO, HO, OO)
+       }), [DO]), (0, xO.jsx)("canvas", {
+         ref: SO,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L176-L183` → after: `L131-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L131-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L131-L410) · [Before (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L176-L183)

```diff
-       try {
-         const iI = II.rules || II.cssRules;
-         if (!iI) return null;
-         let pI = II.href;
-         !pI && II.ownerNode && (pI = II.ownerNode.baseURI);
-         const rI = Array.from(iI, (II => cI(II, pI))).join("");
-         return (JI = rI).includes(" background-clip: text;") && !JI.includes(" -webkit-background-clip: text;") && (JI = JI.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), JI
-       } catch (iI) {
+       let {
+         controller: DO,
+         frames: MO,
+         input: SO,
+         markers: HO,
+         inactiveRanges: IO,
+         videoGaps: aO,
+         labels: QO
+       } = OO;
+       const {
+         timeline: gO
+       } = DO, KO = (0, TO.useRef)(null), [UO, sO] = (0, TO.useState)(0), [AO, RO] = (0, TO.useState)(null), jO = (0, TO.useRef)(null), eO = Math.max(1, gO.durationMs);
+       ! function(OO, DO, MO) {
+         (0, TO.useEffect)((() => {
+           let TO = 0,
+             SO = NaN;
+ ... (264 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L186` → after: `L413-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L413-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L413-L416) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L186)

```diff
-       var JI
+     }
+ 
+     function dO(OO) {
+       return [...OO].sort(((OO, DO) => OO.startMs - DO.startMs))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L190-L214` → after: `L420-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L420-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L420-L432) · [Before (L190-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L190-L214)

```diff
-       if (function(II) {
-           return "styleSheet" in II
-         }(II)) {
-         let JI;
-         try {
-           JI = yI(II.styleSheet) || function(II) {
-             const {
-               cssText: JI
-             } = II;
-             if (JI.split('"').length < 3) return JI;
-             const iI = ["@import", `url(${JSON.stringify(II.href)})`];
-             return "" === II.layerName ? iI.push("layer") : II.layerName && iI.push(`layer(${II.layerName})`), II.supportsText && iI.push(`supports(${II.supportsText})`), II.media.length && iI.push(II.media.mediaText), iI.join(" ") + ";"
-           }(II)
-         } catch (iI) {
-           JI = II.cssText
-         }
- ... (9 more removed lines; see GitHub link above)
+       let MO = 1 / 0,
+         TO = -1 / 0;
+       const SO = OO => {
+         MO = Math.min(MO, OO), TO = Math.max(TO, OO)
+       };
+       for (const HO of [...OO.videoSegments, ...OO.telemetryChunks]) SO(HO.startMs), SO(HO.endMs);
+       for (const HO of OO.domEvents) SO(DO.toEpoch(HO.timestamp));
+       return MO < TO ? {
+         startMs: MO,
+         endMs: TO
+       } : {
+         startMs: 0,
+         endMs: 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L218-L219` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L436-L437) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L218-L219)

```diff
-       constructor() {
-         gI(this, "idNodeMap", new Map), gI(this, "nodeMetaMap", new WeakMap)
+       constructor(OO, DO) {
+         this.wallNowMs = DO, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = OO, this.anchorWallMs = DO()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L221-L224` → after: `L439-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L439-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L439-L443) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L221-L224)

```diff
-       getId(II) {
-         var JI;
-         if (!II) return -1;
-         return (null == (JI = this.getMeta(II)) ? void 0 : JI.id) ?? -1
+       get playing() {
+         return this.playingState
+       }
+       get speed() {
+         return this.speedState
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L226-L227` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L445-L446) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L226-L227)

```diff
-       YG(II) {
-         return this.idNodeMap.get(II) || null
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L229-L230` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L448-L449) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       timeAtWall(OO) {
+         return this.playingState ? this.anchorTimeMs + (OO - this.anchorWallMs) * this.speedState : this.anchorTimeMs
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L232-L233` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L451-L452) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L232-L233)

```diff
-       getMeta(II) {
-         return this.nodeMetaMap.get(II) || null
+       play() {
+         this.reanchor(), this.playingState = !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L235-L237` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L454-L455) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L235-L237)

```diff
-       removeNodeFromMap(II) {
-         const JI = this.getId(II);
-         this.idNodeMap.delete(JI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
+       pause() {
+         this.reanchor(), this.playingState = !1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L239-L240` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L457-L458) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L239-L240)

```diff
-       has(II) {
-         return this.idNodeMap.has(II)
+       seek(OO) {
+         this.anchorTimeMs = OO, this.anchorWallMs = this.wallNowMs()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L242-L243` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L460-L461) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L242-L243)

```diff
-       hasNode(II) {
-         return this.nodeMetaMap.has(II)
+       setSpeed(OO) {
+         this.reanchor(), this.speedState = OO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L245-L247` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L463-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L463-L465) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L245-L247)

```diff
-       add(II, JI) {
-         const iI = JI.id;
-         this.idNodeMap.set(iI, II), this.nodeMetaMap.set(II, JI)
+       reanchor() {
+         const OO = this.wallNowMs();
+         this.anchorTimeMs = this.timeAtWall(OO), this.anchorWallMs = OO
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L249-L253` → after: `L467-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L467-L478) · [Before (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L249-L253)

```diff
-       replace(II, JI) {
-         const iI = this.YG(II);
-         if (iI) {
-           const II = this.nodeMetaMap.get(iI);
-           II && this.nodeMetaMap.set(JI, II)
+     }
+     const rO = "bloxd-clock";
+     class cO {
+       constructor(OO) {
+         this.samples = void 0, this.samples = [];
+         for (const MO of OO) {
+           var DO;
+           const OO = MO.data;
+           MO.type === fO.c.Custom && (null === OO || void 0 === OO ? void 0 : OO.tag) === rO && "number" === typeof(null === (DO = OO.payload) || void 0 === DO ? void 0 : DO.epochMs) && this.samples.push({
+             domMs: MO.timestamp,
+             offsetMs: OO.payload.epochMs - MO.timestamp
+           })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L255` → after: `L480-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L480-L483) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L255)

```diff
-         this.idNodeMap.set(II, JI)
+         this.samples.sort(((OO, DO) => OO.domMs - DO.domMs))
+       }
+       toEpoch(OO) {
+         return OO + this.offsetAtDom(OO)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L257-L258` → after: `L485-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L485-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L485-L496) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       toDom(OO) {
+         return OO - this.offsetAtDom(OO)
+       }
+       offsetAtDom(OO) {
+         var DO, MO;
+         let TO = 0,
+           SO = this.samples.length - 1;
+         for (; TO < SO;) {
+           const DO = Math.ceil((TO + SO) / 2);
+           this.samples[DO].domMs <= OO ? TO = DO : SO = DO - 1
+         }
+         return null !== (DO = null === (MO = this.samples[TO]) || void 0 === MO ? void 0 : MO.offsetMs) && void 0 !== DO ? DO : 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L262-L263` → after: `L510-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L510-L535) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L262-L263)

```diff
-     function CI() {
-       return new nI
+     function oO(OO, DO, MO) {
+       return function(OO, DO) {
+         const MO = [];
+         for (const TO of OO) {
+           let OO = TO.startMs;
+           for (const SO of DO) SO.endMs <= OO || SO.startMs >= TO.endMs || (SO.startMs > OO && MO.push({
+             startMs: OO,
+             endMs: SO.startMs
+           }), OO = Math.max(OO, SO.endMs));
+           OO < TO.endMs && MO.push({
+             startMs: OO,
+             endMs: TO.endMs
+           })
+         }
+         return MO
+       }(function(OO) {
+ ... (10 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L267-L276` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L539-L540) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L267-L276)

```diff
-       let {
-         element: JI,
-         maskInputOptions: iI,
-         tagName: pI,
-         type: rI,
-         value: mI,
-         maskInputFn: EI
-       } = II, gI = mI || "";
-       const wI = rI && NI(rI);
-       return (iI[pI.toLowerCase()] || wI && iI[wI]) && (gI = EI ? EI(gI, JI) : "*".repeat(gI.length)), gI
+       var DO, MO, TO;
+       return OO.type === fO.c.IncrementalSnapshot ? JO.has(null !== (MO = null === (TO = OO.data) || void 0 === TO ? void 0 : TO.source) && void 0 !== MO ? MO : -1) : OO.type === fO.c.Custom && (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.tag) === BO
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L280` → after: `L553-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L553-L561) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L280)

```diff
-       return II.toLowerCase()
+       var DO, MO;
+       const TO = OO.data;
+       if (OO.type !== fO.c.IncrementalSnapshot || (null === TO || void 0 === TO ? void 0 : TO.source) !== fO.f.MouseInteraction) return null;
+       const SO = VO[null !== (DO = TO.type) && void 0 !== DO ? DO : -1],
+         HO = null !== SO && void 0 !== SO ? SO : bO[null !== (MO = TO.type) && void 0 !== MO ? MO : -1];
+       return void 0 === HO ? null : {
+         kind: 1 === TO.pointerType ? "touch" : HO,
+         change: void 0 === SO ? -1 : 1
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L285-L286` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L565-L566) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L285-L286)

```diff
-       const JI = II.type;
-       return II.hasAttribute("data-rr-is-password") ? "password" : JI ? NI(JI) : null
+       var DO;
+       return OO.type === fO.c.IncrementalSnapshot && (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.source) === fO.f.Scroll
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L289-L294` → after: `L569-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L569-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L569-L599) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L289-L294)

```diff
-     function bI(II, JI) {
-       let iI;
-       try {
-         iI = new URL(II, JI ?? window.location.href)
-       } catch (rI) {
-         return null
+     function OD(OO, DO, MO) {
+       const TO = [],
+         SO = {},
+         HO = (OO, DO) => {
+           const MO = SO[OO];
+           void 0 !== MO && (TO.push({
+             startMs: MO.sinceMs,
+             endMs: Math.min(DO, MO.sinceMs + 6e4)
+           }), delete SO[OO])
+         };
+       let IO = 0;
+       const uO = OO => {
+         for (; IO < MO.length && MO[IO].startMs <= OO; IO++) HO("mouse", MO[IO].startMs), HO("touch", MO[IO].startMs)
+       };
+       for (const kO of OO) {
+         const OO = DO.toEpoch(kO.timestamp);
+ ... (15 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L296-L297` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L601) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L296-L297)

```diff
-       const pI = iI.pathname.match(/\.([0-9a-z]+)(?:$)/i);
-       return (null == pI ? void 0 : pI[1]) ?? null
+       return uO(1 / 0), HO("mouse", 1 / 0), HO("touch", 1 / 0), TO.sort(((OO, DO) => OO.startMs - DO.startMs))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L305-L319` → after: `L605-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L605-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L605-L623) · [Before (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L305-L319)

```diff
-       return (II || "").replace(WI, ((II, iI, pI, rI, mI, EI) => {
-         const gI = pI || mI || EI,
-           wI = iI || rI || "";
-         if (!gI) return II;
-         if (GI.test(gI) || jI.test(gI)) return `url(${wI}${gI}${wI})`;
-         if (oI.test(gI)) return `url(${wI}${gI}${wI})`;
-         if ("/" === gI[0]) return `url(${wI}${function(II){let JI="";return JI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],JI=JI.split("?")[0],JI}(JI)+gI}${wI})`;
-         const MI = gI.split("#")[0],
-           uI = gI.substring(MI.length),
-           xI = JI.split("#")[0].split("/"),
-           kI = MI.split("/");
-         xI.pop();
-         for (const JI of kI) "." !== JI && (".." === JI ? xI.pop() : xI.push(JI));
-         return `url(${wI}${xI.join("/")}${uI}${wI})`
-       }))
+       const MO = [];
+       for (const IO of OO)
+         if (IO.type === fO.c.Custom) {
+           var TO;
+           const OO = null === (TO = IO.data) || void 0 === TO ? void 0 : TO.tag,
+             SO = void 0 === OO ? void 0 : tO[OO];
+           void 0 !== SO && MO.push({
+             kind: SO,
+             atMs: DO.toEpoch(IO.timestamp)
+           })
+         } else if (IO.type === fO.c.Plugin) {
+         var SO, HO;
+         const OO = IO.data;
+         "rrweb/console@1" !== (null === OO || void 0 === OO ? void 0 : OO.plugin) || "error" !== (null === (SO = OO.payload) || void 0 === SO ? void 0 : SO.level) && "assert" !== (null === (HO = OO.payload) || void 0 === HO ? void 0 : HO.level) || MO.push({
+           kind: "error",
+           atMs: DO.toEpoch(IO.timestamp)
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L321-L326` → after: `L625-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L625-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L625-L658) · [Before (L321-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L321-L326)

```diff
-     const sI = "(?:/\\*[^*]*\\*/)|[\\s;]",
-       tI = new RegExp(`${sI}|\\b(0)px?`, "g"),
-       SI = new RegExp(sI, "g");
- 
-     function TI(II) {
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? II.replace(SI, "") : II.replace(tI, "$1")
+     const MD = 3e6;
+     class TD {
+       constructor(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : MD;
+         this.fetchUrls = OO, this.onUrls = DO, this.wallNowMs = MO, this.refreshableAfterMs = TO, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = MO()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const OO = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         OO > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (18 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L328-L375` → after: `L660-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L660-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L660-L757) · [Before (L328-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L328-L375)

```diff
- 
-     function dI(II, JI) {
-       return function(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const pI = Array.from(JI.childNodes),
-           rI = [];
-         let mI = 0;
-         if (pI.length > 1 && II && "string" === typeof II) {
-           let JI = TI(II, iI);
-           const EI = JI.length / II.length;
-           for (let gI = 1; gI < pI.length; gI++)
-             if (pI[gI].textContent && "string" === typeof pI[gI].textContent) {
-               const wI = TI(pI[gI].textContent, iI),
-                 MI = 100;
-               let uI = 3;
-               for (; uI < wI.length && (wI[uI].match(/[a-zA-Z0-9]/) || -1 !== wI.indexOf(wI.substring(0, uI), 1)); uI++);
- ... (32 more removed lines; see GitHub link above)
+     class SD {
+       constructor(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : MD;
+         this.source = OO, this.description = DO, this.wallNowMs = MO, this.refreshableAfterMs = TO, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(OO) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const DO = this.wallNowMs();
+         for (const MO of OO) this.entries.set(MO.sequence, {
+           urls: MO,
+           fetchedAtWallMs: DO
+         })
+       }
+       get(OO) {
+         const DO = this.getFresh(OO);
+ ... (82 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L377-L378` → after: `L759-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L759-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L759-L815) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L377-L378)

```diff
-         return rI.push(II), rI
-       }(II, JI).join("/* rr_split */")
+       }
+       destroy() {
+         this.destroyed = !0, this.urls.destroy()
+       }
+       getUrl(OO) {
+         var DO;
+         if (void 0 === OO.sequence) return null !== (DO = OO.url) && void 0 !== DO ? DO : null;
+         const MO = this.urls.get(OO.sequence);
+         return "string" === typeof MO ? null : MO.url
+       }
+       startLoad(OO, DO, MO) {
+         OO.status = "loading", OO.attempts++, this.loading++, MO(DO).then((DO => {
+           this.destroyed || (OO.status = "loaded", OO.telemetry = DO, this.merge(), this.onLoaded())
+         })).catch((DO => {
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${OO.chunk.startMs}-${OO.chunk.endMs}.`, DO), OO.status = OO.attempts < 2 ? "idle" : "failed", this.onFailed())
+         })).finally((() => {
+ ... (41 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L383-L384` → after: `L818-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L818-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L818-L826) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L383-L384)

```diff
-     function YI() {
-       return aI++
+     function ID(OO) {
+       return {
+         inputRecorded: OO.some((OO => OO.keys.length > 0)),
+         frames: OO.flatMap((OO => OO.frames)),
+         states: OO.flatMap((OO => OO.states)),
+         events: OO.flatMap((OO => OO.events)),
+         actions: OO.flatMap((OO => OO.actions)),
+         keys: OO.flatMap((OO => OO.keys))
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L392-L396` → after: `L830-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L830-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L830-L839) · [Before (L392-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L392-L396)

```diff
-       return JI && "" !== JI.trim() ? IJ(II, JI) : JI
-     }
- 
-     function BI(II) {
-       return Boolean("svg" === II.tagName || II.ownerSVGElement)
+       const {
+         actions: MO
+       } = OO;
+       return !OO.inputRecorded || MO.length > 0 && MO[0].atMs <= DO.startMs + 1 ? OO : {
+         ...OO,
+         actions: [{
+           atMs: DO.startMs,
+           bits: 0
+         }, ...MO]
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L400-L404` → after: `L843-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L843-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L843-L850) · [Before (L400-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L400-L404)

```diff
-       let iI = vI.get(II);
-       if (iI || (iI = II.createElement("a"), vI.set(II, iI)), JI) {
-         if (JI.startsWith("blob:") || JI.startsWith("data:")) return JI
-       } else JI = "";
-       return iI.setAttribute("href", JI), iI.href
+       const MO = OO.actions.at(-1);
+       return void 0 === MO || 0 === MO.bits ? OO : {
+         ...OO,
+         actions: [...OO.actions, {
+           atMs: DO,
+           bits: 0
+         }]
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L407-L444` → after: `L853-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L853-L863) · [Before (L407-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L407-L444)

```diff
-     function JJ(II, JI, iI, pI) {
-       return pI ? "src" === iI || "href" === iI && ("use" !== JI || "#" !== pI[0]) || "xlink:href" === iI && "#" !== pI[0] || "background" === iI && ["table", "td", "th"].includes(JI) ? zI(II, pI) : "srcset" === iI ? function(II, JI) {
-         if ("" === JI.trim()) return JI;
-         let iI = 0;
- 
-         function pI(II) {
-           let pI;
-           const rI = II.exec(JI.substring(iI));
-           return rI ? (pI = rI[0], iI += pI.length, pI) : ""
-         }
-         const rI = [];
-         for (; pI(lI), !(iI >= JI.length);) {
-           let mI = pI(UI);
-           if ("," === mI.slice(-1)) mI = zI(II, mI.substring(0, mI.length - 1)), rI.push(mI);
-           else {
-             let pI = "";
- ... (22 more removed lines; see GitHub link above)
+     function aD(OO) {
+       return OO.flatMap((OO => {
+         let {
+           sequence: DO,
+           url: MO
+         } = OO;
+         return void 0 === DO || void 0 === MO ? [] : [{
+           sequence: DO,
+           url: MO
+         }]
+       }))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L447-L448` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L866-L867) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L447-L448)

```diff
-     function iJ(II, JI, iI) {
-       return ["video", "audio"].includes(II) && "autoplay" === NI(JI)
+     function QD(OO, DO) {
+       return OO < DO.startMs ? DO.startMs - OO : OO > DO.endMs ? 2 * (OO - DO.endMs) : 0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L450-L456` → after: `L869-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L869-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L869-L873) · [Before (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L450-L456)

```diff
- 
-     function pJ(II, JI, iI) {
-       if (!II) return !1;
-       if (II.nodeType !== II.ELEMENT_NODE) return !!iI && pJ(qI.parentNode(II), JI, iI);
-       for (let pI = II.classList.length; pI--;) {
-         const iI = II.classList[pI];
-         if (JI.test(iI)) return !0
+     class LD {
+       constructor(OO, DO, MO, TO) {
+         this.data = OO, this.domClock = DO, this.timeline = MO, this.options = TO, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new HD(OO.telemetryChunks, TO.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), TO.onTelemetryFailed, TO.telemetryUrls), this.rebuild()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L458-L467` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L875-L876) · [Before (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L458-L467)

```diff
-       return !!iI && pJ(qI.parentNode(II), JI, iI)
-     }
- 
-     function rJ(II, JI, iI, pI) {
-       let rI;
-       if (hI(II)) {
-         if (rI = II, !qI.childNodes(rI).length) return !1
-       } else {
-         if (null === qI.parentElement(II)) return !1;
-         rI = qI.parentElement(II)
+       get markers() {
+         return this.markerList
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L469-L672` → after: `L878-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L878-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L878-L943) · [Before (L469-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L469-L672)

```diff
-       try {
-         if ("string" === typeof JI) {
-           if (pI) {
-             if (rI.closest(`.${JI}`)) return !0
-           } else if (rI.classList.contains(JI)) return !0
-         } else if (pJ(rI, JI, pI)) return !0;
-         if (iI)
-           if (pI) {
-             if (rI.closest(iI)) return !0
-           } else if (rI.matches(iI)) return !0
-       } catch (mI) {}
-       return !1
-     }
- 
-     function mJ(II, JI) {
-       const {
- ... (188 more removed lines; see GitHub link above)
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+         return this.videoGapRanges
+       }
+       get frames() {
+         return this.telemetry.telemetry.frames
+       }
+       get input() {
+         return this.telemetry.telemetry
+       }
+       get telemetryChunksLoaded() {
+         return this.telemetry.loadedCount
+       }
+       update(OO, DO) {
+ ... (50 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L674-L694` → after: `L945-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L945-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L945-L960) · [Before (L674-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L674-L694)

```diff
-               type: wI.Text,
-               textContent: MI || "",
-               rootId: rI
-             }
-           }(II, {
-             doc: iI,
-             needsMask: EI,
-             maskTextFn: uI,
-             rootId: HI,
-             cssCaptured: XI
-           });
-         case II.CDATA_SECTION_NODE:
-           return {
-             type: wI.CDATA, textContent: "", rootId: HI
-           };
-         case II.COMMENT_NODE:
- ... (5 more removed lines; see GitHub link above)
+               kind: "graphicsCrash",
+               atMs: DO
+             }
+           })), ...OO.hidden.map((OO => ({
+             kind: "hidden",
+             atMs: OO.startMs,
+             endMs: OO.endMs
+           }))), ...OO.extraMarkers].filter((OO => OO.atMs >= DO.startMs && OO.atMs <= DO.endMs && (DO.contains(OO.atMs) || DO.contains(OO.atMs - 1)))).sort(((OO, DO) => OO.atMs - DO.atMs))
+         }({
+           domEvents: this.data.domEvents,
+           domClock: this.domClock,
+           telemetry: OO,
+           extraMarkers: this.data.markers,
+           hidden: DO,
+           timeline: this.timeline
+         })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L699` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L965) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L699)

```diff
-       return void 0 === II || null === II ? "" : II.toLowerCase()
+       return DO => OO >= DO.startMs && OO < DO.endMs
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L701-L715` → after: `L967-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L967-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L967-L1006) · [Before (L701-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L701-L715)

```diff
- 
-     function gJ(II) {
-       return !0 === II || "all" === II ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === II,
-         headMetaDescKeywords: "all" === II,
-         headTitleMutations: "all" === II
-       } : II || {}
+     class zD {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (OO, DO, MO) => {
+             let {
+               replayer: TO
+             } = MO;
+             this.record(OO), DO && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(TO)
+             })))
+           }
+         }
+       }
+       settle(OO) {
+         const DO = OO.iframe.contentDocument;
+         if (null === DO || void 0 === DO || !DO.documentElement.classList.contains("rrweb-paused")) return;
+ ... (24 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L745-L769` → after: `L1022-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1022-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1022-L1026) · [Before (L745-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L745-L769)

```diff
-         needsMask: VI
-       } = JI, {
-         preserveWhiteSpace: WI = !0
-       } = JI;
-       if (!VI) {
-         VI = rJ(II, EI, gI, void 0 === VI)
-       }
-       const GI = mJ(II, {
-         doc: iI,
-         mirror: pI,
-         blockClass: rI,
-         blockSelector: mI,
-         needsMask: VI,
-         inlineStylesheet: uI,
-         maskInputOptions: xI,
-         maskTextFn: kI,
- ... (9 more removed lines; see GitHub link above)
+         hosts: MO
+       } = DO, TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const SO = OO.trim();
+       if (/[\\\u0000-\u001f]/.test(SO)) return !1;
+       if (!KD.test(SO)) return !0;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L771-L784` → after: `L1028-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1028-L1030) · [Before (L771-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L771-L784)

```diff
-       jI = pI.hasNode(II) ? pI.getId(II) : function(II, JI) {
-         if (JI.comment && II.type === wI.Comment) return !0;
-         if (II.type === wI.Element) {
-           if (JI.script && ("script" === II.tagName || "link" === II.tagName && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === II.tagName && "prefetch" === II.attributes.rel && "string" === typeof II.attri … [truncated]
-           if (JI.headFavicon && ("link" === II.tagName && "shortcut icon" === II.attributes.rel || "meta" === II.tagName && (EJ(II.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === EJ(II.attributes.name) || "icon" === EJ(II.attributes.rel) || " … [truncated]
-           if ("meta" === II.tagName) {
-             if (JI.headMetaDescKeywords && EJ(II.attributes.name).match(/^description|keywords$/)) return !0;
-             if (JI.headMetaSocial && (EJ(II.attributes.property).match(/^(og|twitter|fb):/) || EJ(II.attributes.name).match(/^(og|twitter):/) || "pinterest" === EJ(II.attributes.name))) return !0;
-             if (JI.headMetaRobots && ("robots" === EJ(II.attributes.name) || "googlebot" === EJ(II.attributes.name) || "bingbot" === EJ(II.attributes.name))) return !0;
-             if (JI.headMetaHttpEquiv && void 0 !== II.attributes["http-equiv"]) return !0;
-             if (JI.headMetaAuthorship && ("author" === EJ(II.attributes.name) || "generator" === EJ(II.attributes.name) || "framework" === EJ(II.attributes.name) || "publisher" === EJ(II.attributes.name) || "progid" === EJ(II.attributes.name) || EJ(II.attributes.property).match(/ … [truncated]
-             if (JI.headMetaVerification && ("google-site-verification" === EJ(II.attributes.name) || "yandex-verification" === EJ(II.attributes.name) || "csrf-token" === EJ(II.attributes.name) || "p:domain_verify" === EJ(II.attributes.name) || "verify-v1" === EJ(II.attributes.nam … [truncated]
-           }
-         }
+       try {
+         HO = new URL(SO.startsWith("//") ? `https:${SO}` : SO)
+       } catch {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L841-L935` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1033) · [Before (L841-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L841-L935)

```diff
-       const sI = qI.parentNode(II);
-       return sI && ZI(sI) && KI(sI) && (oI.isShadow = !0), oI.type === wI.Element && "iframe" === oI.tagName && function(II, JI, iI) {
-         const pI = II.contentWindow;
-         if (!pI) return;
-         let rI, mI = !1;
-         try {
-           rI = pI.document.readyState
-         } catch (gI) {
-           return
-         }
-         if ("complete" !== rI) {
-           const pI = setTimeout((() => {
-             mI || (JI(), mI = !0)
-           }), iI);
-           return void II.addEventListener("load", (() => {
-             clearTimeout(pI), mI = !0, JI()
- ... (79 more removed lines; see GitHub link above)
+       return "data:" === HO.protocol ? TO ? "text/css" !== SO.slice(5).split(/[,;]/)[0].trim().toLowerCase() : UD.test(SO) : "blob:" === HO.protocol || ("http:" === HO.protocol || "https:" === HO.protocol) && MO.some((OO => HO.hostname === OO || HO.hostname.endsWith(`.${OO}`)))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L961-L962` → after: `L1036-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1036-L1042) · [Before (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L961-L962)

```diff
-     function kJ(II) {
-       return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
+     function RD(OO, DO) {
+       return OO.replace(pD, (function(OO) {
+         for (var MO = arguments.length, TO = new Array(MO > 1 ? MO - 1 : 0), SO = 1; SO < MO; SO++) TO[SO - 1] = arguments[SO];
+         if (AD(TO.slice(0, 7).find((OO => "string" === typeof OO)), DO, !0)) return OO;
+         const HO = OO.slice(0, 4).toLowerCase();
+         return "url(" === HO ? `url("${sD}")` : "@imp" === HO ? `@import "${sD}"` : `"${sD}"`
+       }))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L966-L984` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1046) · [Before (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L966-L984)

```diff
-       if (II.__esModule) return II;
-       var JI = II.default;
-       if ("function" == typeof JI) {
-         var iI = function II() {
-           return this instanceof II ? Reflect.construct(JI, arguments, this.constructor) : JI.apply(this, arguments)
-         };
-         iI.prototype = JI.prototype
-       } else iI = {};
-       return Object.defineProperty(iI, "__esModule", {
-         value: !0
-       }), Object.keys(II).forEach((function(JI) {
-         var pI = Object.getOwnPropertyDescriptor(II, JI);
-         Object.defineProperty(iI, JI, pI.get ? pI : {
-           enumerable: !0,
-           get: function() {
-             return II[JI]
- ... (3 more removed lines; see GitHub link above)
+       return ZD.test(OO.replace(pD, '""'))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L990-L1024` → after: `L1049-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1049-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1049-L1062) · [Before (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L990-L1024)

```diff
-     function LJ() {
-       if (PJ) return DJ.exports;
-       PJ = 1;
-       var II = String,
-         JI = function() {
-           return {
-             isColorSupported: !1,
-             reset: II,
-             bold: II,
-             dim: II,
-             italic: II,
-             underline: II,
-             inverse: II,
-             hidden: II,
-             strikethrough: II,
-             black: II,
- ... (19 more removed lines; see GitHub link above)
+     function eD(OO) {
+       let DO = "between";
+       for (let MO = 0; MO < OO.length; MO++) {
+         const TO = OO[MO];
+         if ("/" === TO && "*" === OO[MO + 1]) {
+           if (MO = OO.indexOf("*/", MO + 2), -1 === MO) return "open";
+           MO++, DO = "between"
+         } else if ('"' === TO || "'" === TO) {
+           for (MO++; MO < OO.length && OO[MO] !== TO && !/[\n\r\f]/.test(OO[MO]); MO++) "\\" === OO[MO] && MO++;
+           if (MO >= OO.length) return "open";
+           DO = "token"
+         } else "\\" === TO ? (MO++, DO = "token") : ";" === TO || "{" === TO || "}" === TO ? DO = "between" : /\s/.test(TO) || (DO = "token")
+       }
+       return DO
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1034-L1077` → after: `L1065-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1065-L1072) · [Before (L1034-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1034-L1077)

```diff
-     function hJ() {
-       if (qJ) return HJ;
-       qJ = 1;
-       let II = LJ(),
-         JI = XJ;
-       class iI extends Error {
-         constructor(II, JI, pI, rI, mI, EI) {
-           super(II), this.name = "CssSyntaxError", this.reason = II, mI && (this.file = mI), rI && (this.source = rI), EI && (this.plugin = EI), "undefined" !== typeof JI && "undefined" !== typeof pI && ("number" === typeof JI ? (this.line = JI, this.column = pI) : (this.line = J … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(iI) {
-           if (!this.source) return "";
-           let pI = this.source;
-           null == iI && (iI = II.isColorSupported), JI && iI && (pI = JI(pI));
- ... (28 more removed lines; see GitHub link above)
+     function yD(OO, DO) {
+       const MO = RD(OO, DO);
+       if (jD(MO) || "open" === eD(MO)) return "";
+       if (!MO.includes("\\")) return MO;
+       const TO = function(OO) {
+         return OO.replace(CD, ((OO, DO, MO) => void 0 !== DO ? String.fromCodePoint(Math.min(parseInt(DO, 16), 1114111)) : null !== MO && void 0 !== MO ? MO : ""))
+       }(MO);
+       return RD(TO, DO) !== TO || jD(TO) ? "" : MO
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1081-L1082` → after: `L1075-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1075-L1077) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1081-L1082)

```diff
-     function ni() {
-       return ZJ || (ZJ = 1, ci.isClean = Symbol("isClean"), ci.my = Symbol("my")), ci
+     function iD(OO, DO) {
+       const MO = wD.test(OO) ? yD(OO, DO) : OO;
+       return MO.split("/* rr_split */").every((OO => "between" === eD(OO))) ? MO : ""
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1085-L1153` → after: `L1080-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1080-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1080-L1091) · [Before (L1085-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1085-L1153)

```diff
-     function Ci() {
-       if (yJ) return KJ;
-       yJ = 1;
-       const II = {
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
-         semicolon: !1
- ... (53 more removed lines; see GitHub link above)
+     function YD(OO, DO, MO) {
+       if ("string" === typeof DO) {
+         const TO = OO.toLowerCase();
+         if (XD.has(TO)) return null;
+         if (PD.has(TO)) return function(OO, DO) {
+           return OO.split(",").every((OO => {
+             const MO = OO.trim().split(/\s+/)[0];
+             return void 0 === MO || "" === MO || AD(MO, DO)
+           }))
+         }(DO, MO) ? DO : null;
+         if (xD.has(TO)) {
+           return DO.split(";").every((OO => AD(OO, MO))) ? YD("", DO, MO) : null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1155-L1171` → after: `L1093-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1093-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1093-L1106) · [Before (L1155-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1155-L1171)

```diff
-         raw(JI, iI, pI) {
-           let rI;
-           if (pI || (pI = iI), iI && (rI = JI.raws[iI], "undefined" !== typeof rI)) return rI;
-           let mI = JI.parent;
-           if ("before" === pI) {
-             if (!mI || "root" === mI.type && mI.first === JI) return "";
-             if (mI && "document" === mI.type) return ""
-           }
-           if (!mI) return II[pI];
-           let EI = JI.root();
-           if (EI.rawCache || (EI.rawCache = {}), "undefined" !== typeof EI.rawCache[pI]) return EI.rawCache[pI];
-           if ("before" === pI || "after" === pI) return this.beforeAfter(JI, pI);
-           {
-             let II = "raw" + ((gI = pI)[0].toUpperCase() + gI.slice(1));
-             this[II] ? rI = this[II](EI, JI) : EI.walk((II => {
-               if (rI = II.raws[iI], "undefined" !== typeof rI) return !1
- ... (1 more removed lines; see GitHub link above)
+         return ED.has(TO) ? AD(DO, MO) ? DO : null : "_csstext" === TO ? iD(DO, MO) : wD.test(DO) ? yD(DO, MO) : DO
+       }
+       if (Array.isArray(DO)) return DO.map((OO => YD("", OO, MO)));
+       if (null !== DO && "object" === typeof DO) {
+         const TO = "style" === OO.toLowerCase(),
+           SO = {};
+         for (const [OO, IO] of Object.entries(DO)) SO[OO] = YD(TO ? "" : OO, IO, MO);
+         const {
+           id: HO
+         } = SO;
+         if ("number" === typeof HO && MO.styleTextIds.has(HO))
+           for (const OO of ["textContent", "value"]) {
+             const DO = SO[OO];
+             "string" === typeof DO && (SO[OO] = iD(DO, MO))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1173-L1249` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1108) · [Before (L1173-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1173-L1249)

```diff
-           var gI;
-           return "undefined" === typeof rI && (rI = II[pI]), EI.rawCache[pI] = rI, rI
-         }
-         rawBeforeClose(II) {
-           let JI;
-           return II.walk((II => {
-             if (II.nodes && II.nodes.length > 0 && "undefined" !== typeof II.raws.after) return JI = II.raws.after, JI.includes("\n") && (JI = JI.replace(/[^\n]+$/, "")), !1
-           })), JI && (JI = JI.replace(/\S/g, "")), JI
-         }
-         rawBeforeComment(II, JI) {
-           let iI;
-           return II.walkComments((II => {
-             if ("undefined" !== typeof II.raws.before) return iI = II.raws.before, iI.includes("\n") && (iI = iI.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof iI ? iI = this.raw(JI, null, "beforeDecl") : iI && (iI = iI.replace(/\S/g, "")), iI
-         }
-         rawBeforeDecl(II, JI) {
- ... (61 more removed lines; see GitHub link above)
+         return SO
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1251` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1110) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1251)

```diff
-       return KJ = JI, JI.default = JI, KJ
+       return DO
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1254-L1260` → after: `L1113-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1113-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1113-L1124) · [Before (L1254-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1254-L1260)

```diff
-     function Fi() {
-       if (nJ) return cJ;
-       nJ = 1;
-       let II = Ci();
- 
-       function JI(JI, iI) {
-         new II(iI).stringify(JI)
+     function WD(OO, DO) {
+       const MO = (OO, TO) => {
+         if (null === OO || "object" !== typeof OO) return;
+         const SO = OO;
+         if (DO(SO, TO), Array.isArray(SO.childNodes))
+           for (const DO of SO.childNodes) MO(DO, SO.id)
+       };
+       for (const TO of OO) {
+         const OO = TO.data;
+         if (TO.type === fO.c.FullSnapshot) MO(null === OO || void 0 === OO ? void 0 : OO.node, null);
+         else if (TO.type === fO.c.IncrementalSnapshot && Array.isArray(null === OO || void 0 === OO ? void 0 : OO.adds))
+           for (const DO of OO.adds) MO(null === DO || void 0 === DO ? void 0 : DO.node, null === DO || void 0 === DO ? void 0 : DO.parentId)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1265-L1324` → after: `L1128-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1128-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1128-L1144) · [Before (L1265-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1265-L1324)

```diff
-     function Ni() {
-       if (FJ) return CJ;
-       FJ = 1;
-       let {
-         isClean: II,
-         my: JI
-       } = ni(), iI = hJ(), pI = Ci(), rI = Fi();
- 
-       function mI(II, JI) {
-         let iI = new II.constructor;
-         for (let pI in II) {
-           if (!Object.prototype.hasOwnProperty.call(II, pI)) continue;
-           if ("proxyCache" === pI) continue;
-           let rI = II[pI],
-             EI = typeof rI;
-           "parent" === pI && "object" === EI ? JI && (iI[pI] = JI) : "source" === pI ? iI[pI] = rI : Array.isArray(rI) ? iI[pI] = rI.map((II => mI(II, iI))) : ("object" === EI && null !== rI && (rI = mI(rI)), iI[pI] = rI)
- ... (44 more removed lines; see GitHub link above)
+     function fD(OO) {
+       const DO = new Set,
+         MO = [];
+       WD(OO, ((OO, TO) => {
+         let {
+           id: SO,
+           tagName: HO
+         } = OO;
+         "number" === typeof SO && ("string" === typeof HO && "style" === HO.toLowerCase() && DO.add(SO), MO.push({
+           id: SO,
+           parentId: TO
+         }))
+       }));
+       const TO = new Set;
+       for (const {
+           id: SO,
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1326-L1329` → after: `L1146-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1146-L1160) · [Before (L1326-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1326-L1329)

```diff
-         cloneBefore() {
-           let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             JI = this.clone(II);
-           return this.parent.insertBefore(this, JI), JI
+         of MO) "number" === typeof HO && DO.has(HO) && TO.add(SO);
+       return TO
+     }
+     const ND = {
+         coarse: {
+           pointer: "coarse",
+           "any-pointer": "coarse",
+           hover: "none",
+           "any-hover": "none"
+         },
+         fine: {
+           pointer: "fine",
+           "any-pointer": "fine",
+           hover: "hover",
+           "any-hover": "hover"
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1331-L1344` → after: `L1162-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1162-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1162-L1197) · [Before (L1331-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1331-L1344)

```diff
-         error(II) {
-           let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: iI,
-               start: pI
-             } = this.rangeBy(JI);
-             return this.source.input.error(II, {
-               column: pI.column,
-               line: pI.line
-             }, {
-               column: iI.column,
-               line: iI.line
-             }, JI)
+       },
+       lD = {
+         pointer: ["none", "coarse", "fine"],
+         "any-pointer": ["none", "coarse", "fine"],
+         hover: ["none", "hover"],
+         "any-hover": ["none", "hover"]
+       },
+       dD = "(min-width: 0px)",
+       qD = "(not (min-width: 0px))",
+       hD = /@media\b[^{;]*/gi,
+       rD = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
+       cD = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
+       JD = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+ 
+     function BD(OO) {
+       const DO = OO.attributes,
+ ... (20 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1346-L1351` → after: `L1199-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1199-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1199-L1238) · [Before (L1346-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1346-L1351)

```diff
-           return new iI(II)
-         }
-         getProxyProcessor() {
-           return {
-             get: (II, JI) => "proxyOf" === JI ? II : "root" === JI ? () => II.root().toProxy() : II[JI],
-             set: (II, JI, iI) => (II[JI] === iI || (II[JI] = iI, "prop" !== JI && "value" !== JI && "name" !== JI && "params" !== JI && "important" !== JI && "text" !== JI || II.markDirty()), !0)
+       }
+       return MO
+     }
+ 
+     function FD(OO, DO, MO) {
+       var TO;
+       if ("string" === typeof OO) {
+         if (!DO) return OO;
+         const TO = function(OO) {
+           return OO.replace(cD, "$1-webkit-mask-clip: $3; $2")
+         }(OO);
+         return null === MO.pointer ? TO : function(OO, DO) {
+           return OO.replace(hD, (OO => OO.replace(rD, ((OO, MO, TO) => {
+             const SO = MO.toLowerCase(),
+               HO = ND[DO][SO];
+             if (void 0 === TO) return "none" === HO ? qD : dD;
+ ... (24 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1353-L1482` → after: `L1240-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1240-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1240-L1250) · [Before (L1353-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1353-L1482)

```diff
-         }
-         markDirty() {
-           if (this[II]) {
-             this[II] = !1;
-             let JI = this;
-             for (; JI = JI.parent;) JI[II] = !1
-           }
-         }
-         next() {
-           if (!this.parent) return;
-           let II = this.parent.index(this);
-           return this.parent.nodes[II + 1]
-         }
-         positionBy(II, JI) {
-           let iI = this.source.start;
-           if (II.index) iI = this.positionInside(II.index, JI);
- ... (114 more removed lines; see GitHub link above)
+         }(OO, MO),
+         {
+           id: HO
+         } = SO,
+         IO = "number" === typeof HO && MO.styleTextIds.has(HO);
+       let uO = null;
+       for (const [kO, aO] of Object.entries(SO)) {
+         const OO = FD(aO, JD.has(kO) || IO && ("textContent" === kO || "value" === kO), MO);
+         OO !== aO && (uO ??= {
+           ...SO
+         }, uO[kO] = OO)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1484` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1252) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1484)

```diff
-       return CJ = EI, EI.default = EI, CJ
+       return null !== (TO = uO) && void 0 !== TO ? TO : SO
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1486-L1493` → after: `L1254-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1254-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1254-L1279) · [Before (L1486-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1486-L1493)

```diff
- 
-     function Ai() {
-       if (AJ) return NJ;
-       AJ = 1;
-       let II = Ni();
-       class JI extends II {
-         constructor(II) {
-           II && "undefined" !== typeof II.value && "string" !== typeof II.value && (II = {
+     const tD = "brv-styles",
+       oD = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       vD = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class VD {
+       static create(OO, DO, MO, TO, SO, HO, IO, uO) {
+         if (!DO.some((OO => OO.type === fO.c.FullSnapshot))) return null;
+         const kO = function(OO, DO) {
+           const MO = {
+             sheets: mD(OO),
+             styleTextIds: fD(OO),
+             pointer: DO
+           };
+           return OO.map((OO => {
+             if (OO.type !== fO.c.FullSnapshot && OO.type !== fO.c.IncrementalSnapshot) return OO;
+             const DO = FD(OO.data, !1, MO);
+             return DO === OO.data ? OO : {
+ ... (10 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1495-L1500` → after: `L1281-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1281-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1281-L1346) · [Before (L1495-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1495-L1500)

```diff
-             value: String(II.value)
-           }), super(II), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
+             data: YD("data", OO.data, MO)
+           }))
+         }(DO, HO), MO);
+         return new VD(OO, kO, TO, SO, IO, uO)
+       }
+       constructor(OO, DO, MO, TO, SO, HO) {
+         var IO, uO, kO, aO;
+         this.domClock = MO, this.canvasSelectors = TO, this.videoLayer = SO, this.replayer = void 0, this.pausedAnimations = new zD, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (IO = n … [truncated]
+           root: OO,
+           speed: 1,
+           skipInactive: !1,
+           mouseTail: !1,
+           showWarning: !1,
+           triggerFocus: !1,
+           pauseAnimation: !0,
+           plugins: [this.pausedAnimations.plugin],
+ ... (50 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1504-L1524` → after: `L1349-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1349-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1349-L1374) · [Before (L1504-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1504-L1524)

```diff
- 
-     function Vi() {
-       if (bJ) return VJ;
-       bJ = 1;
-       return VJ = {
-         nanoid: function() {
-           let II = "",
-             JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; JI--;) II += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return II
-         },
-         customAlphabet: function(II) {
-           let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let iI = "",
-               pI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JI;
- ... (5 more removed lines; see GitHub link above)
+     const bD = {
+       width: 1280,
+       height: 720
+     };
+     class GD {
+       constructor(OO, DO) {
+         this.root = OO, this.onViewportChanged = DO, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", OO.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(OO)
+       }
+       setViewport(OO) {
+         var DO;
+         null === OO || OO.width <= 0 || OO.height <= 0 || OO.width === (null === (DO = this.viewport) || void 0 === DO ? void 0 : DO.width) && OO.height === this.viewport.height || (this.viewport = OO, this.element.style.width = `${OO.width}px`, this.element.style.height = `${OO. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (10 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1526-L1553` → after: `L1376-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1376-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1376-L1383) · [Before (L1526-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1526-L1553)

```diff
- 
-     function bi() {
-       if (GJ) return WJ;
-       GJ = 1;
-       let {
-         SourceMapConsumer: II,
-         SourceMapGenerator: JI
-       } = XJ, {
-         existsSync: iI,
-         readFileSync: pI
-       } = XJ, {
-         dirname: rI,
-         join: mI
-       } = XJ;
-       class EI {
-         constructor(II, JI) {
- ... (12 more removed lines; see GitHub link above)
+     class nD {
+       constructor(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MD;
+         this.urls = void 0, this.urls = new SD(OO, "video URLs", DO, MO)
+       }
+       reset(OO) {
+         this.urls.reset(OO.flatMap((OO => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1555-L1604` → after: `L1385-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1385-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1385-L1405) · [Before (L1555-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1555-L1604)

```diff
-           let iI = II.match(/data:application\/json;([^,]+),/)[1];
-           throw new Error("Unsupported source map encoding " + iI)
-         }
-         getAnnotationURL(II) {
-           return II.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
-         }
-         isMap(II) {
-           return "object" === typeof II && ("string" === typeof II.mappings || "string" === typeof II._mappings || Array.isArray(II.sections))
-         }
-         loadAnnotation(II) {
-           let JI = II.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!JI) return;
-           let iI = II.lastIndexOf(JI.pop()),
-             pI = II.indexOf("*/", iI);
-           iI > -1 && pI > -1 && (this.annotation = this.getAnnotationURL(II.substring(iI, pI)))
-         }
- ... (34 more removed lines; see GitHub link above)
+           return null !== (DO = function(OO) {
+             return "url" in OO ? null === OO.url ? null : {
+               sequence: OO.sequence,
+               url: OO.url
+             } : void 0 === OO.partUrls ? null : {
+               sequence: OO.sequence,
+               partUrls: OO.partUrls
+             }
+           }(OO)) && void 0 !== DO ? DO : []
+         })))
+       }
+       get(OO) {
+         return this.urls.get(OO)
+       }
+       update(OO, DO, MO) {
+         this.urls.request(function(OO, DO, MO, TO) {
+ ... (5 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1608-L1730` → after: `L1408-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1408-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1408-L1421) · [Before (L1608-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1608-L1730)

```diff
- 
-     function Wi() {
-       if (oJ) return jJ;
-       oJ = 1;
-       let {
-         SourceMapConsumer: II,
-         SourceMapGenerator: JI
-       } = XJ, {
-         fileURLToPath: iI,
-         pathToFileURL: pI
-       } = XJ, {
-         isAbsolute: rI,
-         resolve: mI
-       } = XJ, {
-         nanoid: EI
-       } = Vi(), gI = XJ, wI = hJ(), MI = bi(), uI = Symbol("fromOffsetCache"), xI = Boolean(II && JI), kI = Boolean(mI && rI);
- ... (107 more removed lines; see GitHub link above)
+     async function OM(OO, DO, MO) {
+       const TO = [];
+       let SO = OO.length,
+         HO = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, OO.length)
+       }, (() => (async () => {
+         for (; HO < SO;) {
+           const uO = HO++;
+           try {
+             TO[uO] = await DO(OO[uO], MO)
+           } catch (IO) {
+             if (MO.aborted) throw IO;
+             console.warn(`Replay video part ${uO} failed to load; playing the parts before it.`, IO), SO = Math.min(SO, uO)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1745-L1746` → after: `L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1424) · [Before (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1745-L1746)

```diff
-       }
-       return jJ = eI, eI.default = eI, gI && gI.registerInput && gI.registerInput(eI), jJ
+       })()))), TO.slice(0, SO)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1749-L1896` → after: `L1427-L1482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1427-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1427-L1482) · [Before (L1749-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1749-L1896)

```diff
-     function Gi() {
-       if (sJ) return fJ;
-       sJ = 1;
-       let {
-         SourceMapConsumer: II,
-         SourceMapGenerator: JI
-       } = XJ, {
-         dirname: iI,
-         relative: pI,
-         resolve: rI,
-         sep: mI
-       } = XJ, {
-         pathToFileURL: EI
-       } = XJ, gI = Wi(), wI = Boolean(II && JI), MI = Boolean(iI && rI && pI && mI);
-       return fJ = class {
-         constructor(II, JI, iI, pI) {
- ... (132 more removed lines; see GitHub link above)
+     function DM(OO) {
+       const DO = [];
+       let MO = 0;
+       for (const QO of OO) DO.push(MO), MO += QO.byteLength;
+       let TO = 0;
+       const SO = MO => {
+           for (; DO[TO] > MO;) TO--;
+           for (; TO + 1 < DO.length && DO[TO + 1] <= MO;) TO++;
+           return OO[TO][MO - DO[TO]]
+         },
+         HO = OO => SO(OO) * 2 ** 24 + 65536 * SO(OO + 1) + 256 * SO(OO + 2) + SO(OO + 3);
+       let IO = 0,
+         uO = !1,
+         kO = !1,
+         aO = 0;
+       for (; IO + 8 <= MO;) {
+ ... (40 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1898-L1926` → after: `L1484-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1484-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1484-L1489) · [Before (L1898-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1898-L1926)

```diff
-             }
-           }));
-           else if (this.css) {
-             let II = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(II, this.css)
-           }
-         }
-         sourcePath(II) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(II.source.input.from) : this.toUrl(this.path(II.source.input.from))
-         }
-         toBase64(II) {
-           return Buffer ? Buffer.from(II).toString("base64") : window.btoa(unescape(encodeURIComponent(II)))
-         }
-         toFileUrl(II) {
-           let JI = this.memoizedFileURLs.get(II);
-           if (JI) return JI;
- ... (13 more removed lines; see GitHub link above)
+               return MO
+             }(DO, MO), {
+               type: "video/mp4"
+             })
+           }(TO);
+         return null !== SO && TO.length === DO.length && this.remember(SM(OO, DO.length), SO), SO
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1928-L1937` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1491-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1491-L1492) · [Before (L1928-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1928-L1937)

```diff
-     }
- 
-     function ji() {
-       if (SJ) return tJ;
-       SJ = 1;
-       let II = Ni();
-       class JI extends II {
-         constructor(II) {
-           super(II), this.type = "comment"
-         }
+       remember(OO, DO) {
+         this.blobs.delete(OO), this.blobs.set(OO, DO), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1942-L1955` → after: `L1496-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1496-L1498) · [Before (L1942-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1942-L1955)

```diff
-     function oi() {
-       if (dJ) return TJ;
-       dJ = 1;
-       let II, JI, iI, pI, {
-           isClean: rI,
-           my: mI
-         } = ni(),
-         EI = Ai(),
-         gI = ji(),
-         wI = Ni();
- 
-       function MI(II) {
-         return II.map((II => (II.nodes && (II.nodes = MI(II.nodes)), delete II.source, II)))
-       }
+     function SM(OO, DO) {
+       return `${OO}/${DO}`
+     }
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1957-L2132` → after: `L1500-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1500-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1500-L1504) · [Before (L1957-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L1957-L2132)

```diff
-       function uI(II) {
-         if (II[rI] = !1, II.proxyOf.nodes)
-           for (let JI of II.proxyOf.nodes) uI(JI)
-       }
-       class xI extends wI {
-         append() {
-           for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
-           for (let pI of JI) {
-             let II = this.normalize(pI, this.last);
-             for (let JI of II) this.proxyOf.nodes.push(JI)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(II) {
-           if (super.cleanRaws(II), this.nodes)
-             for (let JI of this.nodes) JI.cleanRaws(II)
- ... (160 more removed lines; see GitHub link above)
+     function HM(OO) {
+       const DO = function(OO) {
+         return OO.map(((DO, MO) => {
+           const TO = OO[MO + 1];
+           return void 0 === TO ? DO.endMs : Math.min(DO.endMs, TO.startMs)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2134` → after: `L1506-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1506-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1506-L1510) · [Before (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2134)

```diff
-       }, TJ
+       }(OO);
+       return OO.map(((OO, MO) => ({
+         ...OO,
+         endMs: DO[MO]
+       }))).filter((OO => OO.endMs > OO.startMs))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2137-L2150` → after: `L1513-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1513-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1513-L1522) · [Before (L2137-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2137-L2150)

```diff
-     function fi() {
-       if (OJ) return aJ;
-       OJ = 1;
-       let II, JI, iI = oi();
-       class pI extends iI {
-         constructor(II) {
-           super({
-             type: "document",
-             ...II
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new II(new JI, this, iI).stringify()
+     function IM(OO, DO) {
+       let MO = 0,
+         TO = OO.length - 1;
+       for (; MO <= TO;) {
+         const SO = MO + TO >> 1,
+           HO = OO[SO];
+         if (DO < HO.startMs) TO = SO - 1;
+         else {
+           if (!(DO >= HO.endMs)) return HO;
+           MO = SO + 1
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2153-L2157` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1525) · [Before (L2153-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2153-L2157)

```diff
-       return pI.registerLazyResult = JI => {
-         II = JI
-       }, pI.registerProcessor = II => {
-         JI = II
-       }, aJ = pI, pI.default = pI, aJ
+       return null
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2160-L2166` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1528-L1529) · [Before (L2160-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2160-L2166)

```diff
-     function si() {
-       if (RJ) return YJ;
-       RJ = 1;
-       let II = {};
-       return YJ = function(JI) {
-         II[JI] || (II[JI] = !0, "undefined" !== typeof console && console.warn && console.warn(JI))
-       }
+     function uM(OO, DO) {
+       return (DO - OO.startMs) / 1e3
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2169-L2189` → after: `L1532-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1532-L1533) · [Before (L2169-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2169-L2189)

```diff
-     function ti() {
-       if (UJ) return QJ;
-       UJ = 1;
-       class II {
-         constructor(II) {
-           let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = II, JI.node && JI.node.source) {
-             let II = JI.node.rangeBy(JI);
-             this.line = II.start.line, this.column = II.start.column, this.endLine = II.end.line, this.endColumn = II.end.column
-           }
-           for (let iI in JI) this[iI] = JI[iI]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
- ... (5 more removed lines; see GitHub link above)
+     function kM(OO) {
+       return Math.max(.4, .1 * OO)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2192-L2207` → after: `L1536-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1536-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1536-L1559) · [Before (L2192-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2192-L2207)

```diff
-     function Si() {
-       if (vJ) return lJ;
-       vJ = 1;
-       let II = ti();
-       class JI {
-         constructor(II, JI, iI) {
-           this.processor = II, this.messages = [], this.root = JI, this.opts = iI, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(JI) {
-           let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           iI.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (iI.plugin = this.lastPlugin.postcssPlugin);
-           let pI = new II(JI, iI);
-           return this.messages.push(pI), pI
+     function aM(OO) {
+       return Math.max(.0625, Math.min(16, OO))
+     }
+     class QM {
+       constructor(OO, DO, MO, TO, SO, HO, IO) {
+         this.still = DO, this.clock = MO, this.frameDurationS = TO, this.wallNowMs = SO, this.onLoadFailed = IO, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new TM, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = HM(OO), this.segmentUrls = new nD(HO), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+ ... (8 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2209-L2210` → after: `L1561-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1561-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1561-L1589) · [Before (L2209-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((II => "warning" === II.type))
+       }
+       failedAt(OO) {
+         const DO = IM(this.segments, OO);
+         return null !== DO && this.failed.has(DO.sequence)
+       }
+       replaceSegments(OO, DO) {
+         for (const MO of this.slots.values()) this.release(MO);
+         this.slots.clear(), this.failed.clear(), this.segments = HM(OO), this.segmentUrls.reset(this.segments), this.still = DO
+       }
+       update(OO) {
+         var DO, MO;
+         this.segmentUrls.update(this.segments, OO, this.clock.speed);
+         const TO = IM(this.segments, OO),
+           SO = function(OO, DO) {
+             const MO = OO.find((OO => OO.startMs > DO));
+             return void 0 === MO ? null : MO.startMs - DO <= ("parts" in MO ? 15e3 : 8e3) ? MO : null
+ ... (13 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2212-L2213` → after: `L1591-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1591-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1591-L1605) · [Before (L2212-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+       }
+       getSyncStats() {
+         const {
+           frames: OO,
+           sumAbsDriftMs: DO,
+           maxAbsDriftMs: MO,
+           withinOneFrame: TO,
+           seeks: SO
+         } = this.stats;
+         return {
+           frames: OO,
+           meanAbsDriftMs: 0 === OO ? 0 : DO / OO,
+           maxAbsDriftMs: MO,
+           withinOneFrame: 0 === OO ? 1 : TO / OO,
+           seeks: SO
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2216-L2231` → after: `L1608-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1608-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1608-L1614) · [Before (L2216-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2216-L2231)

```diff
-       return lJ = JI, JI.default = JI, lJ
-     }
- 
-     function Ti() {
-       if (Ji) return Ii;
-       Ji = 1;
-       let II = oi();
-       class JI extends II {
-         constructor(II) {
-           super(II), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2234` → after: `L1617-L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1617-L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1617-L1757) · [Before (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2234)

```diff
-       return Ii = JI, JI.default = JI, II.registerAtRule(JI), Ii
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
+       }
+       destroy() {
+         for (const OO of this.slots.values()) this.release(OO);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       }
+       sync(OO, DO) {
+         const {
+           video: MO
+         } = OO;
+         if (MO.seeking) return;
+         const {
+           playing: TO,
+           speed: SO
+         } = this.clock, HO = TO && SO < 16, IO = function(OO) {
+ ... (125 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2236-L2255` → after: `L1759-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1759-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1759-L1814) · [Before (L2236-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2236-L2255)

```diff
- 
-     function di() {
-       if (ri) return ii;
-       ri = 1;
-       let II, JI, iI = oi();
-       class pI extends iI {
-         constructor(II) {
-           super(II), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(II, JI, iI) {
-           let pI = super.normalize(II);
-           if (JI)
-             if ("prepend" === iI) this.nodes.length > 1 ? JI.raws.before = this.nodes[1].raws.before : delete JI.raws.before;
-             else if (this.first !== JI)
-             for (let rI of pI) rI.raws.before = JI.raws.before;
-           return pI
- ... (4 more removed lines; see GitHub link above)
+     const LM = 1 / 30,
+       gM = ["#noa-canvas", "#noa-container"];
+     class zM {
+       constructor(OO, DO) {
+         var MO, TO, SO, HO, IO, uO, kO, aO;
+         let QO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.fL);
+           const OO = performance.now();
+           this.applySkips();
+           const DO = this.clock.timeMs();
+           this.annotations.update(DO, this.clock.speed), this.videoLayer.update(DO), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(DO)) : this.domLayer.update(DO, this.clock.playing, OO);
+           const MO = this.getState();
+           (null === this.lastState || function(OO, DO) {
+             return Object.keys(OO).some((MO => "positionMs" === MO ? Math.floor(OO.positionMs / 1e3) !== Math.floor(DO.positionMs / 1e3) : OO[MO] !== DO[MO]))
+           }(MO, this.lastState)) && this.emitState(MO)
+ ... (40 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2257-L2259` → after: `L1816-L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1816-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1816-L1827) · [Before (L2257-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2257-L2259)

```diff
-         toResult() {
-           let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new II(new JI, this, iI).stringify()
+       }
+       getState() {
+         const OO = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(OO),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(OO),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2262-L2266` → after: `L1830-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1830-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1830-L1899) · [Before (L2262-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2262-L2266)

```diff
-       return pI.registerLazyResult = JI => {
-         II = JI
-       }, pI.registerProcessor = II => {
-         JI = II
-       }, ii = pI, pI.default = pI, iI.registerRoot(pI), ii
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
+       }
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
+       }
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
+       }
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
+       }
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
+       }
+       togglePlay() {
+ ... (54 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2269-L2287` → after: `L1904-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1904-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1904-L1913) · [Before (L2269-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2269-L2287)

```diff
-     function ai() {
-       if (Ei) return mi;
-       Ei = 1;
-       let II = {
-         comma: JI => II.split(JI, [","], !0),
-         space: JI => II.split(JI, [" ", "\n", "\t"]),
-         split(II, JI, iI) {
-           let pI = [],
-             rI = "",
-             mI = !1,
-             EI = 0,
-             gI = !1,
-             wI = "",
-             MI = !1;
-           for (let uI of II) MI ? MI = !1 : "\\" === uI ? MI = !0 : gI ? uI === wI && (gI = !1) : '"' === uI || "'" === uI ? (gI = !0, wI = uI) : "(" === uI ? EI += 1 : ")" === uI ? EI > 0 && (EI -= 1) : 0 === EI && JI.includes(uI) && (mI = !0), mI ? ("" !== rI && pI.push(rI.trim … [truncated]
-           return (iI || "" !== rI) && pI.push(rI.trim()), pI
- ... (3 more removed lines; see GitHub link above)
+     function xM(OO) {
+       let {
+         label: DO,
+         held: MO,
+         wide: TO = !1
+       } = OO;
+       return (0, xO.jsx)("span", {
+         className: `brv-key${MO?" brv-key-held":""}${TO?" brv-key-wide":""}`,
+         children: DO
+       })
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2290-L2305` → after: `L1926-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1926-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1926-L1976) · [Before (L2290-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2290-L2305)

```diff
-     function Oi() {
-       if (wi) return gi;
-       wi = 1;
-       let II = oi(),
-         JI = ai();
-       class iI extends II {
-         constructor(II) {
-           super(II), this.type = "rule", this.nodes || (this.nodes = [])
-         }
-         get selectors() {
-           return JI.comma(this.selector)
-         }
-         set selectors(II) {
-           let JI = this.selector ? this.selector.match(/,\s*/) : null,
-             iI = JI ? JI[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = II.join(iI)
+     function pM(OO) {
+       const [DO, MO] = (0, TO.useState)({
+         bits: 0,
+         presses: []
+       });
+       return (0, TO.useEffect)((() => {
+         let DO = 0,
+           TO = "";
+         const SO = () => {
+           DO = requestAnimationFrame(SO);
+           const HO = OO.timeline.toTime(OO.getPositionMs()),
+             {
+               actions: IO,
+               keys: uO
+             } = OO.input,
+             gO = function(OO, DO) {
+ ... (35 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2307-L2308` → after: `L1978-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L1978-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L1978-L2105) · [Before (L2307-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2307-L2308)

```diff
-       }
-       return gi = iI, iI.default = iI, II.registerRule(iI), gi
+       }), [OO]), DO
+     }
+ 
+     function wM(OO) {
+       let {
+         controller: DO,
+         labels: MO
+       } = OO;
+       const {
+         bits: TO,
+         presses: SO
+       } = pM(DO), HO = OO => function(OO, DO) {
+         return 0 !== (OO & 1 << IO.indexOf(DO))
+       }(TO, OO);
+       return (0, xO.jsxs)("div", {
+         className: "brv-input",
+ ... (112 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2311-L2348` → after: `L2108-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2108-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2108-L2113) · [Before (L2311-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2311-L2348)

```diff
-     function Yi() {
-       if (ui) return Mi;
-       ui = 1;
-       let II = Ai(),
-         JI = function() {
-           if (BJ) return zJ;
-           BJ = 1;
-           const II = "'".charCodeAt(0),
-             JI = '"'.charCodeAt(0),
-             iI = "\\".charCodeAt(0),
-             pI = "/".charCodeAt(0),
-             rI = "\n".charCodeAt(0),
-             mI = " ".charCodeAt(0),
-             EI = "\f".charCodeAt(0),
-             gI = "\t".charCodeAt(0),
-             wI = "\r".charCodeAt(0),
- ... (22 more removed lines; see GitHub link above)
+     function sM(OO) {
+       if (!document.fullscreenEnabled) return;
+       (document.fullscreenElement === OO ? document.exitFullscreen() : OO.requestFullscreen()).catch((OO => {
+         console.warn("Couldn't toggle fullscreen.", OO)
+       }))
+     }
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L2350-L2351` → after: `L2115-L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L2115-L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/343.js#L2115-L2221) · [Before (L2350-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/343.js#L2350-L2351)

```diff
-             function dI(II) {
-               throw yI.error("Unclosed " + II, tI)
+     function AM(OO) {
+       let {
+         data: DO,
+         className: MO,
+         autoPlay: SO = !1,
+         options: HO,
+         labels: IO = CM,
+         onController: uO
+       } = OO;
+       const kO = (0, TO.useRef)(null),
+         aO = (0, TO.useRef)(null),
+         QO = (0, TO.useRef)(HO);
+       QO.current = HO;
+       const LO = (0, TO.useRef)(SO);
+       LO.current = SO;
+       const gO = (0, TO.useRef)(uO);
+ ... (91 more added lines; see GitHub link above)
```
