# Changed — Bundle Modifications Report (Part 051 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `51 / 118` (**324** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 050](part-050.md) · [Part 052 →](part-052.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (867 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 422. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10595-L10597` → after: `L9161-L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9161-L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9161-L9162) · [Before (L10595-L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10595-L10597)

```diff
- 
-       function sg(rr) {
-         return !!rr.name
+       ignoreDuringComposition(xx) {
+         return !(!/^key/.test(xx.type) || xx.synthetic) && (this.composing > 0 || !!(tx.safari && !tx.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10599-L10643` → after: `L9164-L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9164-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9164-L9165) · [Before (L10599-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10599-L10643)

```diff
- 
-       function yg(rr) {
-         switch (rr.kind) {
-           case 80:
-             return rr;
-           case 349:
-           case 342: {
-             const {
-               name: Wr
-             } = rr;
-             if (167 === Wr.kind) return Wr.right;
-             break
-           }
-           case 214:
-           case 227: {
-             const Wr = rr;
- ... (29 more removed lines; see GitHub link above)
+       startMouseSelection(xx) {
+         this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = xx
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10645-L10647` → after: `L9167-L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9167-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9167-L9171) · [Before (L10645-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10645-L10647)

```diff
- 
-       function ig(rr) {
-         if (void 0 !== rr) return yg(rr) || (Jk(rr) || qk(rr) || oh(rr) ? Pg(rr) : void 0)
+       update(xx) {
+         this.view.observer.update(xx), this.mouseSelection && this.mouseSelection.update(xx), this.draggedContent && xx.docChanged && (this.draggedContent = this.draggedContent.map(xx.changes)), xx.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
+       }
+       destroy() {
+         this.mouseSelection && this.mouseSelection.destroy()
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10650-L10656` → after: `L9175-L9180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9175-L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9175-L9180) · [Before (L10650-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10650-L10656)

```diff
-       function Pg(rr) {
-         if (rr.parent) {
-           if (wc(rr.parent) || kk(rr.parent)) return rr.parent.name;
-           if (ik(rr.parent) && rr === rr.parent.right) {
-             if (aO(rr.parent.left)) return rr.parent.left;
-             if (aQ(rr.parent.left)) return jz(rr.parent.left)
-           } else if (ch(rr.parent) && aO(rr.parent.name)) return rr.parent.name
+     function cK(xx, Ex) {
+       return (Hx, Kx) => {
+         try {
+           return Ex.call(xx, Kx, Hx)
+         } catch (rx) {
+           LE(Hx.state, rx)
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10660-L10662` → after: `L9185-L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9185-L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9185-L9186) · [Before (L10660-L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10660-L10662)

```diff
-       function jg(rr) {
-         if (cL(rr)) return Ar(rr.modifiers, uO)
-       }
+     function TK(xx) {
+       let Ex = Object.create(null);
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10665` → after: `L9189-L9192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9189-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9189-L9192) · [Before (L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10665)

```diff
-         if (aL(rr, 98303)) return Ar(rr.modifiers, wn)
+         return Ex[xx] || (Ex[xx] = {
+           observers: [],
+           handlers: []
+         })
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10667-L10677` → after: `L9194-L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9194-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9194-L9350) · [Before (L10667-L10677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10667-L10677)

```diff
- 
-       function WX(rr, Wr) {
-         if (rr.name) {
-           if (aO(rr.name)) {
-             const or = rr.name.escapedText;
-             return OX(rr.parent, Wr).filter((rr => Eb(rr) && aO(rr.name) && rr.name.escapedText === or))
-           } {
-             const or = rr.parent.parameters.indexOf(rr);
-             pm.assert(or > -1, "Parameters should always be in their parents' parameter list");
-             const mr = OX(rr.parent, Wr).filter(Eb);
-             if (or < mr.length) return [mr[or]]
+       for (let Kx of xx) {
+         let xx = Kx.spec,
+           Ex = xx && xx.plugin.domEventHandlers,
+           rx = xx && xx.plugin.domEventObservers;
+         if (Ex)
+           for (let vx in Ex) {
+             let xx = Ex[vx];
+             xx && Hx(vx).handlers.push(cK(Kx.value, xx))
+           }
+         if (rx)
+           for (let vx in rx) {
+             let xx = rx[vx];
+             xx && Hx(vx).observers.push(cK(Kx.value, xx))
+           }
+       }
+       for (let Kx in YK) Hx(Kx).handlers.push(YK[Kx]);
+ ... (141 more added lines; see GitHub link above)
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10682-L10684` → after: `L9659-L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9659-L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9659-L9665) · [Before (L10682-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10682-L10684)

```diff
- 
-       function oX(rr) {
-         return WX(rr, !1)
+       let rx;
+       if (tx.chrome && tx.android && (rx = pK.find((xx => xx.inputType == Ex.inputType))) && (xx.observer.delayAndroidKey(rx.key, rx.keyCode), "Backspace" == rx.key || "Delete" == rx.key)) {
+         let Ex = (null === (Kx = window.visualViewport) || void 0 === Kx ? void 0 : Kx.height) || 0;
+         setTimeout((() => {
+           var Hx;
+           ((null === (Hx = window.visualViewport) || void 0 === Hx ? void 0 : Hx.height) || 0) > Ex + 10 && xx.hasFocus && (xx.contentDOM.blur(), xx.focus())
+         }), 100)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10687-L10688` → after: `L9673-L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9673-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9673-L9678) · [Before (L10687-L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10687-L10688)

```diff
-       function mX(rr) {
-         return WX(rr, !0)
+     function IK() {
+       VK = !1
+     }
+     class lK {
+       constructor(xx) {
+         this.lineWrapping = xx, this.doc = Kx.R.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10690-L10693` → after: `L9680-L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9680-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9680-L9682) · [Before (L10690-L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10690-L10693)

```diff
- 
-       function xX(rr, Wr) {
-         const or = rr.name.escapedText;
-         return OX(rr.parent, Wr).filter((rr => zb(rr) && rr.typeParameters.some((rr => rr.name.escapedText === or))))
+       heightForGap(xx, Ex) {
+         let Hx = this.doc.lineAt(Ex).number - this.doc.lineAt(xx).number + 1;
+         return this.lineWrapping && (Hx += Math.max(0, Math.ceil((Ex - xx - Hx * this.lineLength * .5) / this.lineLength))), this.lineHeight * Hx
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10695-L10697` → after: `L9684-L9686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9684-L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9684-L9686) · [Before (L10695-L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10695-L10697)

```diff
- 
-       function VX(rr) {
-         return xX(rr, !1)
+       heightForLine(xx) {
+         if (!this.lineWrapping) return this.lineHeight;
+         return (1 + Math.max(0, Math.ceil((xx - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10699-L10701` → after: `L9688-L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9688-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9688-L9689) · [Before (L10699-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10699-L10701)

```diff
- 
-       function ZX(rr) {
-         return xX(rr, !0)
+       setDoc(xx) {
+         return this.doc = xx, this
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10703-L10705` → after: `L9691-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9691-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9691-L9692) · [Before (L10703-L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10703-L10705)

```diff
- 
-       function dX(rr) {
-         return !!hX(rr, Eb)
+       mustRefreshForWrapping(xx) {
+         return gK.indexOf(xx) > -1 != this.lineWrapping
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10707-L10709` → after: `L9694-L9700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9694-L9700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9694-L9700) · [Before (L10707-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10707-L10709)

```diff
- 
-       function RX(rr) {
-         return hX(rr, rb)
+       mustRefreshForHeights(xx) {
+         let Ex = !1;
+         for (let Hx = 0; Hx < xx.length; Hx++) {
+           let Kx = xx[Hx];
+           Kx < 0 ? Hx++ : this.heightSamples[Math.floor(10 * Kx)] || (Ex = !0, this.heightSamples[Math.floor(10 * Kx)] = !0)
+         }
+         return Ex
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10711-L10713` → after: `L9702-L9712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9702-L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9702-L9712) · [Before (L10711-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10711-L10713)

```diff
- 
-       function gX(rr) {
-         return cX(rr, Lb)
+       refresh(xx, Ex, Hx, Kx, rx, vx) {
+         let Bx = gK.indexOf(xx) > -1,
+           ox = Math.abs(Ex - this.lineHeight) > .3 || this.lineWrapping != Bx || Math.abs(Hx - this.charWidth) > .1;
+         if (this.lineWrapping = Bx, this.lineHeight = Ex, this.charWidth = Hx, this.textHeight = Kx, this.lineLength = rx, ox) {
+           this.heightSamples = {};
+           for (let xx = 0; xx < vx.length; xx++) {
+             let Ex = vx[xx];
+             Ex < 0 ? xx++ : this.heightSamples[Math.floor(10 * Ex)] = !0
+           }
+         }
+         return ox
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10715-L10717` → after: `L9714-L9717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9714-L9717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9714-L9717) · [Before (L10715-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10715-L10717)

```diff
- 
-       function XX(rr) {
-         return hX(rr, ob)
+     }
+     class yK {
+       constructor(xx, Ex) {
+         this.from = xx, this.heights = Ex, this.index = 0
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10719-L10721` → after: `L9719-L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9719-L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9719-L9720) · [Before (L10719-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10719-L10721)

```diff
- 
-       function nX(rr) {
-         return hX(rr, xb)
+       get more() {
+         return this.index < this.heights.length
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10723-L10725` → after: `L9722-L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9722-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9722-L9725) · [Before (L10723-L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10723-L10725)

```diff
- 
-       function SX(rr) {
-         return hX(rr, xb, !0)
+     }
+     class UK {
+       constructor(xx, Ex, Hx, Kx, rx) {
+         this.from = xx, this.length = Ex, this.top = Hx, this.height = Kx, this._content = rx
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10727-L10729` → after: `L9727-L9728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9727-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9727-L9728) · [Before (L10727-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10727-L10729)

```diff
- 
-       function EX(rr) {
-         return hX(rr, Vb)
+       get type() {
+         return "number" == typeof this._content ? Fx.Text : Array.isArray(this._content) ? this._content : this._content.type
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10731-L10733` → after: `L9730-L9731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9730-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9730-L9731) · [Before (L10731-L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10731-L10733)

```diff
- 
-       function BX(rr) {
-         return hX(rr, Vb, !0)
+       get to() {
+         return this.from + this.length
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10735-L10737` → after: `L9733-L9734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9733-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9733-L9734) · [Before (L10735-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10735-L10737)

```diff
- 
-       function NX(rr) {
-         return hX(rr, Zb)
+       get bottom() {
+         return this.top + this.height
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10739-L10741` → after: `L9736-L9737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9736-L9737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9736-L9737) · [Before (L10739-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10739-L10741)

```diff
- 
-       function UX(rr) {
-         return hX(rr, Zb, !0)
+       get widget() {
+         return this._content instanceof Vx ? this._content.widget : null
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10743-L10745` → after: `L9739-L9740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9739-L9740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9739-L9740) · [Before (L10743-L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10743-L10745)

```diff
- 
-       function zX(rr) {
-         return hX(rr, db)
+       get widgetLineBreaks() {
+         return "number" == typeof this._content ? this._content : 0
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10747-L10749` → after: `L9742-L9744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9742-L9744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9742-L9744) · [Before (L10747-L10749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10747-L10749)

```diff
- 
-       function DX(rr) {
-         return hX(rr, db, !0)
+       join(xx) {
+         let Ex = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(xx._content) ? xx._content : [xx]);
+         return new UK(this.from, this.length + xx.length, this.top, this.height + xx.height, Ex)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10751-L10753` → after: `L9746-L9754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9746-L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9746-L9754) · [Before (L10751-L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10751-L10753)

```diff
- 
-       function pX(rr) {
-         return hX(rr, Rb, !0)
+     }
+     var kK = function(xx) {
+       return xx[xx.ByPos = 0] = "ByPos", xx[xx.ByHeight = 1] = "ByHeight", xx[xx.ByPosNoHeight = 2] = "ByPosNoHeight", xx
+     }(kK || (kK = {}));
+     const MK = .001;
+     class JK {
+       constructor(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.length = xx, this.height = Ex, this.flags = Hx
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10755-L10757` → after: `L9756-L9757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9756-L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9756-L9757) · [Before (L10755-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10755-L10757)

```diff
- 
-       function KX(rr) {
-         return hX(rr, Xb)
+       get outdated() {
+         return (2 & this.flags) > 0
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10759-L10761` → after: `L9759-L9760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9759-L9760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9759-L9760) · [Before (L10759-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10759-L10761)

```diff
- 
-       function LX(rr) {
-         return hX(rr, Xb, !0)
+       set outdated(xx) {
+         this.flags = (xx ? 2 : 0) | -3 & this.flags
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10763-L10765` → after: `L9762-L9763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9762-L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9762-L9763) · [Before (L10763-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10763-L10765)

```diff
- 
-       function lX(rr) {
-         return hX(rr, Sb)
+       setHeight(xx) {
+         this.height != xx && (Math.abs(this.height - xx) > MK && (VK = !0), this.height = xx)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10767-L10777` → after: `L9765-L9766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9765-L9766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9765-L9766) · [Before (L10767-L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10767-L10777)

```diff
- 
-       function QX(rr) {
-         return hX(rr, Nb)
-       }
- 
-       function FX(rr) {
-         return hX(rr, Bb)
-       }
- 
-       function aX(rr) {
-         return hX(rr, zb)
+       replace(xx, Ex, Hx) {
+         return JK.of(Hx)
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10779-L10791` → after: `L9768-L9769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9768-L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9768-L9769) · [Before (L10779-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10779-L10791)

```diff
- 
-       function CX(rr) {
-         return hX(rr, lb)
-       }
- 
-       function AX(rr) {
-         const Wr = hX(rr, Ub);
-         if (Wr && Wr.typeExpression && Wr.typeExpression.type) return Wr
-       }
- 
-       function fX(rr) {
-         let Wr = hX(rr, Ub);
-         return !Wr && HO(rr) && (Wr = Kr(oX(rr), (rr => !!rr.typeExpression))), Wr && Wr.typeExpression && Wr.typeExpression.type
+       decomposeLeft(xx, Ex) {
+         Ex.push(this)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10793-L10805` → after: `L9771-L9772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9771-L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9771-L9772) · [Before (L10793-L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10793-L10805)

```diff
- 
-       function wX(rr) {
-         const Wr = FX(rr);
-         if (Wr && Wr.typeExpression) return Wr.typeExpression.type;
-         const or = AX(rr);
-         if (or && or.typeExpression) {
-           const rr = or.typeExpression.type;
-           if (Xk(rr)) {
-             const Wr = Kr(rr.members, Wk);
-             return Wr && Wr.type
-           }
-           if (dk(rr) || Yc(rr)) return rr.type
-         }
+       decomposeRight(xx, Ex) {
+         Ex.push(this)
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10807-L10814` → after: `L9774-L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9774-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9774-L9817) · [Before (L10807-L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10807-L10814)

```diff
- 
-       function OX(rr, Wr) {
-         var or;
-         if (!aD(rr)) return gr;
-         let mr = null == (or = rr.jsDoc) ? void 0 : or.jsDocCache;
-         if (void 0 === mr || Wr) {
-           const or = CD(rr, Wr);
-           pm.assert(or.length < 2 || or[0] !== or[1]), mr = br(or, (rr => ic(rr) ? rr.tags : rr)), Wr || (rr.jsDoc ?? (rr.jsDoc = []), rr.jsDoc.jsDocCache = mr)
+       applyChanges(xx, Ex, Hx, Kx) {
+         let rx = this,
+           vx = Hx.doc;
+         for (let Bx = Kx.length - 1; Bx >= 0; Bx--) {
+           let {
+             fromA: ox,
+             toA: fx,
+             fromB: cx,
+             toB: Tx
+           } = Kx[Bx], px = rx.lineAt(ox, kK.ByPosNoHeight, Hx.setDoc(Ex), 0, 0), hx = px.to >= fx ? px : rx.lineAt(fx, kK.ByPosNoHeight, Hx, 0, 0);
+           for (Tx += hx.to - fx, fx = hx.to; Bx > 0 && px.from <= Kx[Bx - 1].toA;) ox = Kx[Bx - 1].fromA, cx = Kx[Bx - 1].fromB, Bx--, ox < px.from && (px = rx.lineAt(ox, kK.ByPosNoHeight, Hx, 0, 0));
+           cx += px.from - ox, ox = px.from;
+           let Px = NK.build(Hx.setDoc(vx), xx, cx, Tx);
+           rx = eK(rx, rx.replace(ox, fx, Px))
+         }
+         return rx.updateHeight(Hx, 0)
+ ... (28 more added lines; see GitHub link above)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10816-L10820` → after: `L9819-L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9819-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9819-L9820) · [Before (L10816-L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10816-L10820)

```diff
-         return mr
-       }
- 
-       function kX(rr) {
-         return OX(rr, !1)
+         let vx = 0;
+         return null == xx[Ex - 1] ? (vx = 1, Ex--) : null == xx[Ex] && (vx = 1, Hx++), new iK(JK.of(xx.slice(0, Ex)), vx, JK.of(xx.slice(Hx)))
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10823-L10824` → after: `L9824-L9831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9824-L9831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9824-L9831) · [Before (L10823-L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10823-L10824)

```diff
-       function hX(rr, Wr, or) {
-         return Kr(OX(rr, or), Wr)
+     function eK(xx, Ex) {
+       return xx == Ex ? xx : (xx.constructor != Ex.constructor && (VK = !0), Ex)
+     }
+     JK.prototype.size = 1;
+     const mK = Xx.replace({});
+     class LK extends JK {
+       constructor(xx, Ex, Hx) {
+         super(xx, Ex), this.deco = Hx, this.spaceAbove = 0
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10826-L10828` → after: `L9833-L9834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9833-L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9833-L9834) · [Before (L10826-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10826-L10828)

```diff
- 
-       function cX(rr, Wr) {
-         return kX(rr).filter(Wr)
+       mainBlock(xx, Ex) {
+         return new UK(Ex, this.length, xx + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10830-L10832` → after: `L9836-L9837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9836-L9837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9836-L9837) · [Before (L10830-L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10830-L10832)

```diff
- 
-       function bX(rr, Wr) {
-         return kX(rr).filter((rr => rr.kind === Wr))
+       blockAt(xx, Ex, Hx, Kx) {
+         return this.spaceAbove && xx < Hx + this.spaceAbove ? new UK(Kx, 0, Hx, this.spaceAbove, mK) : this.mainBlock(Hx, Kx)
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10834-L10841` → after: `L9839-L9841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9839-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9839-L9841) · [Before (L10834-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10834-L10841)

```diff
- 
-       function GX(rr) {
-         return "string" === typeof rr ? rr : null == rr ? void 0 : rr.map((rr => 322 === rr.kind ? rr.text : function(rr) {
-           const Wr = 325 === rr.kind ? "link" : 326 === rr.kind ? "linkcode" : "linkplain",
-             or = rr.name ? lN(rr.name) : "",
-             mr = rr.name && ("" === rr.text || rr.text.startsWith("://")) ? "" : " ";
-           return `{@${Wr} ${or}${mr}${rr.text}}`
-         }(rr))).join("")
+       lineAt(xx, Ex, Hx, Kx, rx) {
+         let vx = this.mainBlock(Kx, rx);
+         return this.spaceAbove ? this.blockAt(0, Hx, Kx, rx).join(vx) : vx
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10843-L10861` → after: `L9843-L9844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9843-L9844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9843-L9844) · [Before (L10843-L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10843-L10861)

```diff
- 
-       function tX(rr) {
-         if (jc(rr)) {
-           if (gb(rr.parent)) {
-             const Wr = GD(rr.parent);
-             if (Wr && nr(Wr.tags)) return br(Wr.tags, (rr => zb(rr) ? rr.typeParameters : void 0))
-           }
-           return gr
-         }
-         if (DD(rr)) return pm.assert(321 === rr.parent.kind), br(rr.parent.tags, (rr => zb(rr) ? rr.typeParameters : void 0));
-         if (rr.typeParameters) return rr.typeParameters;
-         if (LG(rr) && rr.typeParameters) return rr.typeParameters;
-         if (Dz(rr)) {
-           const Wr = BL(rr);
-           if (Wr.length) return Wr;
-           const or = fX(rr);
- ... (3 more removed lines; see GitHub link above)
+       forEachLine(xx, Ex, Hx, Kx, rx, vx) {
+         xx <= rx + this.length && Ex >= rx && vx(this.lineAt(0, kK.ByPos, Hx, Kx, rx))
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10863-L10865` → after: `L9846-L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9846-L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9846-L9848) · [Before (L10863-L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10863-L10865)

```diff
- 
-       function eX(rr) {
-         return rr.constraint ? rr.constraint : zb(rr.parent) && rr === rr.parent.typeParameters[0] ? rr.parent.constraint : void 0
+       setMeasuredHeight(xx) {
+         let Ex = xx.heights[xx.index++];
+         Ex < 0 ? (this.spaceAbove = -Ex, Ex = xx.heights[xx.index++]) : this.spaceAbove = 0, this.setHeight(Ex)
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10867-L10869` → after: `L9850-L9853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9850-L9853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9850-L9853) · [Before (L10867-L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10867-L10869)

```diff
- 
-       function IX(rr) {
-         return 80 === rr.kind || 81 === rr.kind
+       updateHeight(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = arguments.length > 3 ? arguments[3] : void 0;
+         return Hx && Hx.from <= Ex && Hx.more && this.setMeasuredHeight(Hx), this.outdated = !1, this
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10871-L10873` → after: `L9855-L9856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9855-L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9855-L9856) · [Before (L10871-L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10871-L10873)

```diff
- 
-       function vX(rr) {
-         return 179 === rr.kind || 178 === rr.kind
+       toString() {
+         return `block(${this.length})`
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10875-L10877` → after: `L9858-L9861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9858-L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9858-L9861) · [Before (L10875-L10877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10875-L10877)

```diff
- 
-       function MX(rr) {
-         return bk(rr) && !!(64 & rr.flags)
+     }
+     class OK extends LK {
+       constructor(xx, Ex, Hx) {
+         super(xx, Ex, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = Hx
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10879-L10881` → after: `L9863-L9864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9863-L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9863-L9864) · [Before (L10879-L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10879-L10881)

```diff
- 
-       function JX(rr) {
-         return Gk(rr) && !!(64 & rr.flags)
+       mainBlock(xx, Ex) {
+         return new UK(Ex, this.length, xx + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10883-L10885` → after: `L9866-L9868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9866-L9868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9866-L9868) · [Before (L10883-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10883-L10885)

```diff
- 
-       function qX(rr) {
-         return tk(rr) && !!(64 & rr.flags)
+       replace(xx, Ex, Hx) {
+         let Kx = Hx[0];
+         return 1 == Hx.length && (Kx instanceof OK || Kx instanceof WK && 4 & Kx.flags) && Math.abs(this.length - Kx.length) < 10 ? (Kx instanceof WK ? Kx = new OK(Kx.length, this.height, this.spaceAbove) : Kx.height = this.height, this.outdated || (Kx.outdated = !1), Kx) : JK.of … [truncated]
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10887-L10890` → after: `L9870-L9874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9870-L9874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9870-L9874) · [Before (L10887-L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10887-L10890)

```diff
- 
-       function HX(rr) {
-         const Wr = rr.kind;
-         return !!(64 & rr.flags) && (212 === Wr || 213 === Wr || 214 === Wr || 236 === Wr)
+       updateHeight(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Kx = arguments.length > 3 ? arguments[3] : void 0;
+         return Kx && Kx.from <= Ex && Kx.more ? this.setMeasuredHeight(Kx) : (Hx || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, xx.heightForLine(this.length - this.collapsed)) + this.breaks * xx.lineHeight)), this.outdated = !1, this
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10892-L10894` → after: `L9876-L9877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9876-L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9876-L9877) · [Before (L10892-L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10892-L10894)

```diff
- 
-       function uX(rr) {
-         return HX(rr) && !dh(rr) && !!rr.questionDotToken
+       toString() {
+         return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10896-L10898` → after: `L9879-L9882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9879-L9882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9879-L9882) · [Before (L10896-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10896-L10898)

```diff
- 
-       function TX(rr) {
-         return uX(rr.parent) && rr.parent.expression === rr
+     }
+     class WK extends JK {
+       constructor(xx) {
+         super(xx, 0)
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10900-L10902` → after: `L9884-L9898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9884-L9898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9884-L9898) · [Before (L10900-L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10900-L10902)

```diff
- 
-       function YX(rr) {
-         return !HX(rr.parent) || uX(rr.parent) || rr !== rr.parent.expression
+       heightMetrics(xx, Ex) {
+         let Hx, Kx = xx.doc.lineAt(Ex).number,
+           rx = xx.doc.lineAt(Ex + this.length).number,
+           vx = rx - Kx + 1,
+           Bx = 0;
+         if (xx.lineWrapping) {
+           let Ex = Math.min(this.height, xx.lineHeight * vx);
+           Hx = Ex / vx, this.length > vx + 1 && (Bx = (this.height - Ex) / (this.length - vx - 1))
+         } else Hx = this.height / vx;
+         return {
+           firstLine: Kx,
+           lastLine: rx,
+           perLine: Hx,
+           perChar: Bx
+         }
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10904-L10906` → after: `L9900-L9920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9900-L9920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9900-L9920) · [Before (L10904-L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10904-L10906)

```diff
- 
-       function sX(rr) {
-         return 227 === rr.kind && 61 === rr.operatorToken.kind
+       blockAt(xx, Ex, Hx, Kx) {
+         let {
+           firstLine: rx,
+           lastLine: vx,
+           perLine: Bx,
+           perChar: ox
+         } = this.heightMetrics(Ex, Kx);
+         if (Ex.lineWrapping) {
+           let rx = Kx + (xx < Ex.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (xx - Hx) / this.height)) * this.length)),
+             vx = Ex.doc.lineAt(rx),
+             fx = Bx + vx.length * ox,
+             cx = Math.max(Hx, xx - fx / 2);
+           return new UK(vx.from, vx.length, cx, fx, 0)
+         } {
+           let Kx = Math.max(0, Math.min(vx - rx, Math.floor((xx - Hx) / Bx))),
+             {
+ ... (5 more added lines; see GitHub link above)
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10908-L10910` → after: `L9922-L9965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9922-L9965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9922-L9965) · [Before (L10908-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10908-L10910)

```diff
- 
-       function yX(rr) {
-         return Zk(rr) && aO(rr.typeName) && "const" === rr.typeName.escapedText && !rr.typeArguments
+       lineAt(xx, Ex, Hx, Kx, rx) {
+         if (Ex == kK.ByHeight) return this.blockAt(xx, Hx, Kx, rx);
+         if (Ex == kK.ByPosNoHeight) {
+           let {
+             from: Ex,
+             to: Kx
+           } = Hx.doc.lineAt(xx);
+           return new UK(Ex, Kx - Ex, 0, 0, 0)
+         }
+         let {
+           firstLine: vx,
+           perLine: Bx,
+           perChar: ox
+         } = this.heightMetrics(Hx, rx), fx = Hx.doc.lineAt(xx), cx = Bx + fx.length * ox, Tx = fx.number - vx, px = Kx + Bx * Tx + ox * (fx.from - rx - Tx);
+         return new UK(fx.from, fx.length, Math.max(Kx, Math.min(px, Kx + this.height - cx)), cx, 0)
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10912-L10914` → after: `L9967-L9968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9967-L9968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9967-L9968) · [Before (L10912-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10912-L10914)

```diff
- 
-       function iX(rr) {
-         return mG(rr, 8)
+       decomposeLeft(xx, Ex) {
+         Ex.push(new WK(xx - 1), null)
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10916-L10918` → after: `L9970-L9971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9970-L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9970-L9971) · [Before (L10916-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10916-L10918)

```diff
- 
-       function PX(rr) {
-         return dh(rr) && !!(64 & rr.flags)
+       decomposeRight(xx, Ex) {
+         Ex.push(null, new WK(this.length - xx - 1))
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10920-L10922` → after: `L9973-L10028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R9973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L9973-L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L9973-L10028) · [Before (L10920-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10920-L10922)

```diff
- 
-       function jX(rr) {
-         return 253 === rr.kind || 252 === rr.kind
+       updateHeight(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Kx = arguments.length > 3 ? arguments[3] : void 0,
+           rx = Ex + this.length;
+         if (Kx && Kx.from <= Ex + this.length && Kx.more) {
+           let Hx = [],
+             vx = Math.max(Ex, Kx.from),
+             Bx = -1;
+           for (Kx.from > Ex && Hx.push(new WK(Kx.from - Ex - 1).updateHeight(xx, Ex)); vx <= rx && Kx.more;) {
+             let Ex = xx.doc.lineAt(vx).length;
+             Hx.length && Hx.push(null);
+             let rx = Kx.heights[Kx.index++],
+               ox = 0;
+             rx < 0 && (ox = -rx, rx = Kx.heights[Kx.index++]), -1 == Bx ? Bx = rx : Math.abs(rx - Bx) >= MK && (Bx = -2);
+             let fx = new OK(Ex, rx, ox);
+ ... (40 more added lines; see GitHub link above)
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10924-L10926` → after: `L10030-L10042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10030-L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10030-L10042) · [Before (L10924-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10924-L10926)

```diff
- 
-       function rn(rr) {
-         return 281 === rr.kind || 280 === rr.kind
+       replace(xx, Ex, Hx) {
+         let Kx = this.left.length + this.break;
+         if (Ex < Kx) return this.balanced(this.left.replace(xx, Ex, Hx), this.right);
+         if (xx > this.left.length) return this.balanced(this.left, this.right.replace(xx - Kx, Ex - Kx, Hx));
+         let rx = [];
+         xx > 0 && this.decomposeLeft(xx, rx);
+         let vx = rx.length;
+         for (let Bx of Hx) rx.push(Bx);
+         if (xx > 0 && zK(rx, vx - 1), Ex < this.length) {
+           let xx = rx.length;
+           this.decomposeRight(Ex, rx), zK(rx, xx)
+         }
+         return JK.of(rx)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10928-L10930` → after: `L10044-L10047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10044-L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10044-L10047) · [Before (L10928-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10928-L10930)

```diff
- 
-       function Wn(rr) {
-         return 349 === rr.kind || 342 === rr.kind
+       decomposeLeft(xx, Ex) {
+         let Hx = this.left.length;
+         if (xx <= Hx) return this.left.decomposeLeft(xx, Ex);
+         Ex.push(this.left), this.break && (Hx++, xx >= Hx && Ex.push(null)), xx > Hx && this.right.decomposeLeft(xx - Hx, Ex)
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10932-L10934` → after: `L10049-L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10049-L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10049-L10053) · [Before (L10932-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10932-L10934)

```diff
- 
-       function mn(rr) {
-         return rr >= 167
+       decomposeRight(xx, Ex) {
+         let Hx = this.left.length,
+           Kx = Hx + this.break;
+         if (xx >= Kx) return this.right.decomposeRight(xx - Kx, Ex);
+         xx < Hx && this.left.decomposeRight(xx, Ex), this.break && xx < Kx && Ex.push(null), Ex.push(this.right)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10936-L10938` → after: `L10055-L10056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10055-L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10055-L10056) · [Before (L10936-L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10936-L10938)

```diff
- 
-       function xn(rr) {
-         return rr >= 0 && rr <= 166
+       balanced(xx, Ex) {
+         return xx.size > 2 * Ex.size || Ex.size > 2 * xx.size ? JK.of(this.break ? [xx, null, Ex] : [xx, Ex]) : (this.left = eK(this.left, xx), this.right = eK(this.right, Ex), this.setHeight(xx.height + Ex.height), this.outdated = xx.outdated || Ex.outdated, this.size = xx.size  … [truncated]
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10940-L10942` → after: `L10058-L10202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10058-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10058-L10202) · [Before (L10940-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10940-L10942)

```diff
- 
-       function Vn(rr) {
-         return xn(rr.kind)
+       updateHeight(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Kx = arguments.length > 3 ? arguments[3] : void 0,
+           {
+             left: rx,
+             right: vx
+           } = this,
+           Bx = Ex + rx.length + this.break,
+           ox = null;
+         return Kx && Kx.from <= Ex + rx.length && Kx.more ? ox = rx = rx.updateHeight(xx, Ex, Hx, Kx) : rx.updateHeight(xx, Ex, Hx), Kx && Kx.from <= Bx + vx.length && Kx.more ? ox = vx = vx.updateHeight(xx, Bx, Hx, Kx) : vx.updateHeight(xx, Bx, Hx), ox ? this.balanced(rx, vx) :  … [truncated]
+       }
+       toString() {
+         return this.left + (this.break ? " " : "-") + this.right
+       }
+     }
+ ... (129 more added lines; see GitHub link above)
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10944-L10946` → after: `L10204-L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10204-L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10204-L10259) · [Before (L10944-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10944-L10946)

```diff
- 
-       function Zn(rr) {
-         return kW(rr, "pos") && kW(rr, "end")
+       draw(xx, Ex) {
+         return Xx.replace({
+           widget: new Hr(this.displaySize * (Ex ? xx.scaleY : xx.scaleX), Ex)
+         }).range(this.from, this.to)
+       }
+     }
+     class Hr extends Dx {
+       constructor(xx, Ex) {
+         super(), this.size = xx, this.vertical = Ex
+       }
+       eq(xx) {
+         return xx.size == this.size && xx.vertical == this.vertical
+       }
+       toDOM() {
+         let xx = document.createElement("div");
+         return this.vertical ? xx.style.height = this.size + "px" : (xx.style.width = this.size + "px", xx.style.height = "2px", xx.style.display = "inline-block"), xx
+ ... (40 more added lines; see GitHub link above)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10948-L10950` → after: `L10261-L10263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10261-L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10261-L10263) · [Before (L10948-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10948-L10950)

```diff
- 
-       function dn(rr) {
-         return 9 <= rr && rr <= 15
+       updateScaler() {
+         let xx = this.scaler;
+         return this.scaler = this.heightMap.height <= 7e6 ? or : new cr(this.heightOracle, this.heightMap, this.viewports), xx.eq(this.scaler) ? 0 : 2
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10952-L10954` → after: `L10265-L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10265-L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10265-L10268) · [Before (L10952-L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10952-L10954)

```diff
- 
-       function Rn(rr) {
-         return dn(rr.kind)
+       updateViewportLines() {
+         this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (xx => {
+           this.viewportLines.push(Tr(xx, this.scaler))
+         }))
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10956-L10964` → after: `L10270-L10339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10270-L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10270-L10339) · [Before (L10956-L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10956-L10964)

```diff
- 
-       function gn(rr) {
-         switch (rr.kind) {
-           case 211:
-           case 210:
-           case 14:
-           case 219:
-           case 232:
-             return !0
+       update(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.state = xx.state;
+         let Hx = this.stateDeco;
+         this.stateDeco = fr(this.state);
+         let rx = xx.changedRanges,
+           vx = cH.extendWithRanges(rx, function(xx, Ex, Hx) {
+             let rx = new CK;
+             return Kx.D.compare(xx, Ex, Hx, rx, 0), rx.changes
+           }(Hx, this.stateDeco, xx ? xx.changes : Kx.ChangeSet.empty(this.state.doc.length))),
+           Bx = this.heightMap.height,
+           ox = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
+         IK(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, xx.startState.doc, this.heightOracle.setDoc(this.state.doc), vx), (this.heightMap.height != Bx || VK) && (xx.flags |= 2), ox ? (this.scrollAnchorPos = xx.changes.mapPos(ox.from, -1), this.scrollAnchorHeigh … [truncated]
+         let fx = vx.length ? this.mapViewport(this.viewport, xx.changes) : this.viewport;
+         (Ex && (Ex.range.head < fx.from || Ex.range.head > fx.to) || !this.viewportIsAppropriate(fx)) && (fx = this.getViewport(0, Ex));
+         let cx = fx.from != this.viewport.from || fx.to != this.viewport.to;
+ ... (54 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10966-L10974` → after: `L10341-L10342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10341-L10342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10341-L10342) · [Before (L10966-L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10966-L10974)

```diff
-         return !1
-       }
- 
-       function Xn(rr) {
-         return 15 <= rr && rr <= 18
-       }
- 
-       function nn(rr) {
-         return Xn(rr.kind)
+         let ux = !this.viewportIsAppropriate(this.viewport, Tx) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
+         return ux && (2 & cx && (cx |= this.updateScaler()), this.viewport = this.getViewport(Tx, this.scrollTarget), cx |= this.updateForViewport()), (2 & cx || ux) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updat … [truncated]
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10976-L10979` → after: `L10344-L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10344-L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10344-L10345) · [Before (L10976-L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10976-L10979)

```diff
- 
-       function Sn(rr) {
-         const Wr = rr.kind;
-         return 17 === Wr || 18 === Wr
+       get visibleTop() {
+         return this.scaler.fromDOM(this.pixelViewport.top)
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10981-L10983` → after: `L10347-L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10347-L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10347-L10348) · [Before (L10981-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10981-L10983)

```diff
- 
-       function En(rr) {
-         return mc(rr) || dc(rr)
+       get visibleBottom() {
+         return this.scaler.fromDOM(this.pixelViewport.bottom)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10985-L10995` → after: `L10350-L10367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10350-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10350-L10367) · [Before (L10985-L10995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10985-L10995)

```diff
- 
-       function Bn(rr) {
-         switch (rr.kind) {
-           case 277:
-             return rr.isTypeOnly || 156 === rr.parent.parent.phaseModifier;
-           case 275:
-             return 156 === rr.parent.phaseModifier;
-           case 274:
-             return 156 === rr.phaseModifier;
-           case 272:
-             return rr.isTypeOnly
+       getViewport(xx, Ex) {
+         let Hx = .5 - Math.max(-.5, Math.min(.5, xx / 1e3 / 2)),
+           Kx = this.heightMap,
+           rx = this.heightOracle,
+           {
+             visibleTop: vx,
+             visibleBottom: Bx
+           } = this,
+           ox = new rr(Kx.lineAt(vx - 1e3 * Hx, kK.ByHeight, rx, 0, 0).from, Kx.lineAt(Bx + 1e3 * (1 - Hx), kK.ByHeight, rx, 0, 0).to);
+         if (Ex) {
+           let {
+             head: xx
+           } = Ex.range;
+           if (xx < ox.from || xx > ox.to) {
+             let Hx, vx = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
+               Bx = Kx.lineAt(xx, kK.ByPos, rx, 0, 0);
+ ... (2 more added lines; see GitHub link above)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10997` → after: `L10369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10369) · [Before (L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10997)

```diff
-         return !1
+         return ox
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L10999-L11009` → after: `L10371-L10374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10371-L10374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10371-L10374) · [Before (L10999-L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L10999-L11009)

```diff
- 
-       function Nn(rr) {
-         switch (rr.kind) {
-           case 282:
-             return rr.isTypeOnly || rr.parent.parent.isTypeOnly;
-           case 279:
-             return rr.isTypeOnly && !!rr.moduleSpecifier && !rr.exportClause;
-           case 281:
-             return rr.parent.isTypeOnly
-         }
-         return !1
+       mapViewport(xx, Ex) {
+         let Hx = Ex.mapPos(xx.from, -1),
+           Kx = Ex.mapPos(xx.to, 1);
+         return new rr(this.heightMap.lineAt(Hx, kK.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Kx, kK.ByPos, this.heightOracle, 0, 0).to)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11011-L11013` → after: `L10376-L10396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10376-L10396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10376-L10396) · [Before (L11011-L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11011-L11013)

```diff
- 
-       function Un(rr) {
-         return Bn(rr) || Nn(rr)
+       viewportIsAppropriate(xx) {
+         let {
+           from: Ex,
+           to: Hx
+         } = xx, Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (!this.inView) return !0;
+         let {
+           top: rx
+         } = this.heightMap.lineAt(Ex, kK.ByPos, this.heightOracle, 0, 0), {
+           bottom: vx
+         } = this.heightMap.lineAt(Hx, kK.ByPos, this.heightOracle, 0, 0), {
+           visibleTop: Bx,
+           visibleBottom: ox
+         } = this;
+         return (0 == Ex || rx <= Bx - Math.max(10, Math.min(-Kx, 250))) && (Hx == this.state.doc.length || vx >= ox + Math.max(10, Math.min(Kx, 250))) && rx > Bx - 2e3 && vx < ox + 2e3
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11015-L11017` → after: `L10398-L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10398-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10398-L10478) · [Before (L11015-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11015-L11017)

```diff
- 
-       function zn(rr) {
-         return void 0 !== Gg(rr, Un)
+       ensureLineGaps(xx, Ex) {
+         let Hx = this.heightOracle.lineWrapping,
+           rx = Hx ? 1e4 : 2e3,
+           vx = rx >> 1,
+           Bx = rx << 1;
+         if (this.defaultTextDirection != cE.LTR && !Hx) return [];
+         let ox = [],
+           fx = (rx, Bx, cx, Tx) => {
+             if (Bx - rx < vx) return;
+             let px = this.state.selection.main,
+               hx = [px.from];
+             px.empty || hx.push(px.to);
+             for (let xx of hx)
+               if (xx > rx && xx < Bx) return fx(rx, xx - 10, cx, Tx), void fx(xx + 10, Bx, cx, Tx);
+             let Px = function(xx, Ex) {
+               for (let Hx of xx)
+ ... (65 more added lines; see GitHub link above)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11019-L11021` → after: `L10480-L10482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10480-L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10480-L10482) · [Before (L11019-L11021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11019-L11021)

```diff
- 
-       function Dn(rr) {
-         return 11 === rr.kind || Xn(rr.kind)
+       gapSize(xx, Ex, Hx, Kx) {
+         let rx = Br(Kx, Hx) - Br(Kx, Ex);
+         return this.heightOracle.lineWrapping ? xx.height * rx : Kx.total * this.heightOracle.charWidth * rx
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11023-L11025` → after: `L10484-L10485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10484-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10484-L10485) · [Before (L11023-L11025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11023-L11025)

```diff
- 
-       function pn(rr) {
-         return RO(rr) || aO(rr)
+       updateLineGaps(xx) {
+         Er.same(xx, this.lineGaps) || (this.lineGaps = xx, this.lineGapDeco = Xx.set(xx.map((xx => xx.draw(this, this.heightOracle.lineWrapping)))))
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11027-L11030` → after: `L10487-L10508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10487-L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10487-L10508) · [Before (L11027-L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11027-L11030)

```diff
- 
-       function Kn(rr) {
-         var Wr;
-         return aO(rr) && void 0 !== (null == (Wr = rr.emitNode) ? void 0 : Wr.autoGenerate)
+       computeVisibleRanges(xx) {
+         let Ex = this.stateDeco;
+         this.lineGaps.length && (Ex = Ex.concat(this.lineGapDeco));
+         let Hx = [];
+         Kx.D.spans(Ex, this.viewport.from, this.viewport.to, {
+           span(xx, Ex) {
+             Hx.push({
+               from: xx,
+               to: Ex
+             })
+           },
+           point() {}
+         }, 20);
+         let rx = 0;
+         if (Hx.length != this.crx.length) rx = 12;
+         else
+ ... (6 more added lines; see GitHub link above)
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11032-L11035` → after: `L10510-L10511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10510-L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10510-L10511) · [Before (L11032-L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11032-L11035)

```diff
- 
-       function Ln(rr) {
-         var Wr;
-         return CO(rr) && void 0 !== (null == (Wr = rr.emitNode) ? void 0 : Wr.autoGenerate)
+       lineBlockAt(xx) {
+         return xx >= this.viewport.from && xx <= this.viewport.to && this.viewportLines.find((Ex => Ex.from <= xx && Ex.to >= xx)) || Tr(this.heightMap.lineAt(xx, kK.ByPos, this.heightOracle, 0, 0), this.scaler)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11037-L11040` → after: `L10513-L10514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10513-L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10513-L10514) · [Before (L11037-L11040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11037-L11040)

```diff
- 
-       function Qn(rr) {
-         const Wr = rr.emitNode.autoGenerate.flags;
-         return !!(32 & Wr) && !!(16 & Wr) && !!(8 & Wr)
+       lineBlockAtHeight(xx) {
+         return xx >= this.viewportLines[0].top && xx <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Ex => Ex.top <= xx && Ex.bottom >= xx)) || Tr(this.heightMap.lineAt(this.scaler.fromDOM(xx), kK.ByHeight, this.heightOracle, 0, 0), this.sc … [truncated]
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11042-L11044` → after: `L10516-L10517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10516-L10517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10516-L10517) · [Before (L11042-L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11042-L11044)

```diff
- 
-       function Fn(rr) {
-         return (YO(rr) || Tn(rr)) && CO(rr.name)
+       getScrollOffset() {
+         return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11046-L11048` → after: `L10519-L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10519-L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10519-L10521) · [Before (L11046-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11046-L11048)

```diff
- 
-       function an(rr) {
-         return bk(rr) && CO(rr.name)
+       scrollAnchorAt(xx) {
+         let Ex = this.lineBlockAtHeight(xx + 8);
+         return Ex.from >= this.viewport.from || this.viewportLines[0].top - xx > 200 ? Ex : this.viewportLines[0]
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11050-L11070` → after: `L10523-L10524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10523-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10523-L10524) · [Before (L11050-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11050-L11070)

```diff
- 
-       function Cn(rr) {
-         switch (rr) {
-           case 128:
-           case 129:
-           case 134:
-           case 87:
-           case 138:
-           case 90:
-           case 95:
-           case 103:
-           case 125:
-           case 123:
-           case 124:
-           case 148:
-           case 126:
- ... (5 more removed lines; see GitHub link above)
+       elementAtHeight(xx) {
+         return Tr(this.heightMap.blockAt(this.scaler.fromDOM(xx), this.heightOracle, 0, 0), this.scaler)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11072-L11074` → after: `L10526-L10527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10526-L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10526-L10527) · [Before (L11072-L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11072-L11074)

```diff
- 
-       function An(rr) {
-         return !!(31 & TL(rr))
+       get docHeight() {
+         return this.scaler.toDOM(this.heightMap.height)
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11076-L11078` → after: `L10529-L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10529-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10529-L10530) · [Before (L11076-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11076-L11078)

```diff
- 
-       function fn(rr) {
-         return An(rr) || 126 === rr || 164 === rr || 129 === rr
+       get contentHeight() {
+         return this.docHeight + this.paddingTop + this.paddingBottom
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11080-L11082` → after: `L10532-L10535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10532-L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10532-L10535) · [Before (L11080-L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11080-L11082)

```diff
- 
-       function wn(rr) {
-         return Cn(rr.kind)
+     }
+     class rr {
+       constructor(xx, Ex) {
+         this.from = xx, this.to = Ex
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11085-L11088` → after: `L10539-L10646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10539-L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10539-L10646) · [Before (L11085-L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11085-L11088)

```diff
-       function On(rr) {
-         const Wr = rr.kind;
-         return 167 === Wr || 80 === Wr
-       }
+     function vr(xx, Ex) {
+       let {
+         total: Hx,
+         Ph: Kx
+       } = xx;
+       if (Ex <= 0) return Kx[0].from;
+       if (Ex >= 1) return Kx[Kx.length - 1].to;
+       let rx = Math.floor(Hx * Ex);
+       for (let vx = 0;; vx++) {
+         let {
+           from: xx,
+           to: Ex
+         } = Kx[vx], Hx = Ex - xx;
+         if (rx <= Hx) return xx + rx;
+         rx -= Hx
+       }
+ ... (92 more added lines; see GitHub link above)
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11090-L11101` → after: `L10648-L10994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10648-L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10648-L10994) · [Before (L11090-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11090-L11101)

```diff
-       function kn(rr) {
-         const Wr = rr.kind;
-         return 80 === Wr || 81 === Wr || 11 === Wr || 9 === Wr || 168 === Wr
-       }
- 
-       function hn(rr) {
-         const Wr = rr.kind;
-         return 80 === Wr || 207 === Wr || 208 === Wr
-       }
- 
-       function cn(rr) {
-         return !!rr && In(rr.kind)
+     function Sr(xx, Ex, Hx) {
+       return new rx.b(Ex, {
+         finish: Ex => /&/.test(Ex) ? Ex.replace(/&\w*/, (Ex => {
+           if ("&" == Ex) return xx;
+           if (!Hx || !Hx[Ex]) throw new RangeError(`Unsupported selector: ${Ex}`);
+           return Hx[Ex]
+         })) : xx + " " + Ex
+       })
+     }
+     const dr = Sr("." + Pr, {
+         "&": {
+           position: "relative !important",
+           boxSizing: "border-box",
+           "&.cm-focused": {
+             outline: "1px dotted #212121"
+           },
+ ... (331 more added lines; see GitHub link above)
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11103-L11105` → after: `L10996-L10997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10996-L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10996-L10997) · [Before (L11103-L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11103-L11105)

```diff
- 
-       function bn(rr) {
-         return !!rr && (In(rr.kind) || iO(rr))
+       onScrollChanged(xx) {
+         this.view.inputState.runHandlers("scroll", xx), this.intersecting && this.view.measure()
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11107-L11109` → after: `L10999-L11000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10999-L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L10999-L11000) · [Before (L11107-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11107-L11109)

```diff
- 
-       function Gn(rr) {
-         return rr && en(rr.kind)
+       onScroll(xx) {
+         this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(xx)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11111-L11113` → after: `L11002-L11005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11002-L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11002-L11005) · [Before (L11111-L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11111-L11113)

```diff
- 
-       function tn(rr) {
-         return 112 === rr.kind || 97 === rr.kind
+       pG() {
+         this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
+           this.resizeTimeout = -1, this.view.requestMeasure()
+         }), 50))
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11115-L11128` → after: `L11007-L11010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11007-L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11007-L11010) · [Before (L11115-L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11115-L11128)

```diff
- 
-       function en(rr) {
-         switch (rr) {
-           case 263:
-           case 175:
-           case 177:
-           case 178:
-           case 179:
-           case 219:
-           case 220:
-             return !0;
-           default:
-             return !1
-         }
+       onPrint(xx) {
+         ("change" != xx.type && xx.type || xx.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
+           this.view.viewState.printing = !1, this.view.requestMeasure()
+         }), 500))
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11130-L11143` → after: `L11012-L11016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11012-L11016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11012-L11016) · [Before (L11130-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11130-L11143)

```diff
- 
-       function In(rr) {
-         switch (rr) {
-           case 174:
-           case 180:
-           case 324:
-           case 181:
-           case 182:
-           case 185:
-           case 318:
-           case 186:
-             return !0;
-           default:
-             return en(rr)
+       updateGaps(xx) {
+         if (this.gapIntersection && (xx.length != this.gaps.length || this.gaps.some(((Ex, Hx) => Ex != xx[Hx])))) {
+           this.gapIntersection.disconnect();
+           for (let Ex of xx) this.gapIntersection.observe(Ex);
+           this.gaps = xx
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11146-L11157` → after: `L11019-L11027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11019-L11027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11019-L11027) · [Before (L11146-L11157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11146-L11157)

```diff
- 
-       function vn(rr) {
-         return cc(rr) || Jh(rr) || Bh(rr) && cn(rr.parent)
-       }
- 
-       function Mn(rr) {
-         const Wr = rr.kind;
-         return 177 === Wr || 173 === Wr || 175 === Wr || 178 === Wr || 179 === Wr || 182 === Wr || 176 === Wr || 241 === Wr
-       }
- 
-       function Jn(rr) {
-         return rr && (264 === rr.kind || 232 === rr.kind)
+       onSelectionChange(xx) {
+         let Ex = this.selectionChanged;
+         if (!this.readSelectionRange() || this.delayedAndroidKey) return;
+         let {
+           view: Hx
+         } = this, Kx = this.selectionRange;
+         if (Hx.state.facet(OE) ? Hx.root.activeElement != this.dom : !Mx(this.dom, Kx)) return;
+         let rx = Kx.anchorNode && Hx.docView.tile.nearest(Kx.anchorNode);
+         rx && rx.isWidget() && rx.widget.ignoreEvent(xx) ? Ex || (this.selectionChanged = !1) : (tx.ie && tx.ie_version <= 11 || tx.android && tx.chrome) && !Hx.state.selection.main.empty && Kx.focusNode && ex(Kx.focusNode, Kx.focusOffset, Kx.anchorNode, Kx.anchorOffset) ? this.f … [truncated]
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11160-L11161` → after: `L11041-L11061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11041-L11061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11041-L11061) · [Before (L11160-L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11160-L11161)

```diff
-       function qn(rr) {
-         return rr && (178 === rr.kind || 179 === rr.kind)
+           function Kx(xx) {
+             xx.preventDefault(), xx.stopImmediatePropagation(), Hx = xx.getTargetRanges()[0]
+           }
+           return xx.contentDOM.addEventListener("beforeinput", Kx, !0), xx.dom.ownerDocument.execCommand("indent"), xx.contentDOM.removeEventListener("beforeinput", Kx, !0), Hx ? tr(xx, Hx) : null
+         }(this.view, Ex) || Ex;
+         if (!Hx || this.selectionRange.eq(Hx)) return !1;
+         let Kx = Mx(this.dom, Hx);
+         return Kx && !this.selectionChanged && xx.inputState.lastFocusTime > Date.now() - 200 && xx.inputState.lastTouchTime < Date.now() - 300 && function(xx, Ex) {
+           let Hx = Ex.focusNode,
+             Kx = Ex.focusOffset;
+           if (!Hx || Ex.anchorNode != Hx || Ex.anchorOffset != Kx) return !1;
+           for (Kx = Math.min(Kx, Wx(Hx));;)
+             if (Kx) {
+               if (1 != Hx.nodeType) return !1;
+               let xx = Hx.childNodes[Kx - 1];
+               "false" == xx.contentEditable ? Kx-- : (Hx = xx, Kx = Wx(Hx))
+ ... (5 more added lines; see GitHub link above)
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11163-L11165` → after: `L11063-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11063-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11063-L11064) · [Before (L11163-L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11163-L11165)

```diff
- 
-       function Hn(rr) {
-         return YO(rr) && kL(rr)
+       setSelectionRange(xx, Ex) {
+         this.selectionRange.set(xx.node, xx.offset, Ex.node, Ex.offset), this.selectionChanged = !1
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11167-L11169` → after: `L11066-L11067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11066-L11067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11066-L11067) · [Before (L11167-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11167-L11169)

```diff
- 
-       function un(rr) {
-         return Dz(rr) && pA(rr) ? (!sz(rr) || !nl(rr.expression)) && !iz(rr, !0) : rr.parent && Jn(rr.parent) && YO(rr) && !kL(rr)
+       clearSelectionRange() {
+         this.selectionRange.set(null, 0, null, 0)
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11171-L11179` → after: `L11069-L11080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11069-L11080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11069-L11080) · [Before (L11171-L11179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11171-L11179)

```diff
- 
-       function Tn(rr) {
-         switch (rr.kind) {
-           case 175:
-           case 178:
-           case 179:
-             return !0;
-           default:
-             return !1
+       listenForScroll() {
+         this.parentCheck = -1;
+         let xx = 0,
+           Ex = null;
+         for (let Hx = this.dom; Hx;)
+           if (1 == Hx.nodeType) !Ex && xx < this.scrollTargets.length && this.scrollTargets[xx] == Hx ? xx++ : Ex || (Ex = this.scrollTargets.slice(0, xx)), Ex && Ex.push(Hx), Hx = Hx.assignedSlot || Hx.parentNode;
+           else {
+             if (11 != Hx.nodeType) break;
+             Hx = Hx.host
+           } if (xx < this.scrollTargets.length && !Ex && (Ex = this.scrollTargets.slice(0, xx)), Ex) {
+           for (let xx of this.scrollTargets) xx.removeEventListener("scroll", this.onScroll);
+           for (let xx of this.scrollTargets = Ex) xx.addEventListener("scroll", this.onScroll)
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11182-L11209` → after: `L11083-L11088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11083-L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11083-L11088) · [Before (L11182-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11182-L11209)

```diff
- 
-       function Yn(rr) {
-         return wn(rr) || uO(rr)
-       }
- 
-       function sn(rr) {
-         const Wr = rr.kind;
-         return 181 === Wr || 180 === Wr || 172 === Wr || 174 === Wr || 182 === Wr || 178 === Wr || 179 === Wr || 355 === Wr
-       }
- 
-       function yn(rr) {
-         return sn(rr) || Mn(rr)
-       }
- 
-       function Pn(rr) {
-         const Wr = rr.kind;
- ... (12 more removed lines; see GitHub link above)
+       ignore(xx) {
+         if (!this.active) return xx();
+         try {
+           return this.stop(), xx()
+         } finally {
+           this.start(), this.clear()
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11213-L11219` → after: `L11091-L11092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11091-L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11091-L11092) · [Before (L11213-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11213-L11219)

```diff
- 
-       function WS(rr) {
-         if (rr) {
-           const Wr = rr.kind;
-           return 208 === Wr || 207 === Wr
-         }
-         return !1
+       start() {
+         this.active || (this.observer.observe(this.dom, Gr), ur && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11221-L11224` → after: `L11094-L11095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11094-L11095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11094-L11095) · [Before (L11221-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11221-L11224)

```diff
- 
-       function oS(rr) {
-         const Wr = rr.kind;
-         return 210 === Wr || 211 === Wr
+       stop() {
+         this.active && (this.active = !1, this.observer.disconnect(), ur && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11226-L11229` → after: `L11097-L11098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11097-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11097-L11098) · [Before (L11226-L11229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11226-L11229)

```diff
- 
-       function mS(rr) {
-         const Wr = rr.kind;
-         return 209 === Wr || 233 === Wr
+       clear() {
+         this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11231-L11237` → after: `L11100-L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11100-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11100-L11109) · [Before (L11231-L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11231-L11237)

```diff
- 
-       function xS(rr) {
-         switch (rr.kind) {
-           case 261:
-           case 170:
-           case 209:
-             return !0
+       delayAndroidKey(xx, Ex) {
+         var Hx;
+         if (!this.delayedAndroidKey) {
+           let xx = () => {
+             let xx = this.delayedAndroidKey;
+             if (xx) {
+               this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = xx.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && xx.force && rE(this.dom, xx.key, xx.keyCode)
+             }
+           };
+           this.flushingAndroidKey = this.view.win.requestAnimationFrame(xx)
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11239` → after: `L11111-L11115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11111-L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11111-L11115) · [Before (L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11239)

```diff
-         return !1
+         this.delayedAndroidKey && "Enter" != xx || (this.delayedAndroidKey = {
+           key: xx,
+           keyCode: Ex,
+           force: this.lastChange < Date.now() - 50 || !!(null === (Hx = this.delayedAndroidKey) || void 0 === Hx ? void 0 : Hx.force)
+         })
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11241-L11243` → after: `L11117-L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11117-L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11117-L11118) · [Before (L11241-L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11241-L11243)

```diff
- 
-       function VS(rr) {
-         return ch(rr) || HO(rr) || RS(rr) || XS(rr)
+       clearDelayedAndroidKey() {
+         this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11245-L11247` → after: `L11120-L11123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11120-L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11120-L11123) · [Before (L11245-L11247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11245-L11247)

```diff
- 
-       function ZS(rr) {
-         return dS(rr) || gS(rr)
+       flushSoon() {
+         this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
+           this.delayedFlush = -1, this.flush()
+         })))
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11249-L11256` → after: `L11125-L11126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11125-L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11125-L11126) · [Before (L11249-L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11249-L11256)

```diff
- 
-       function dS(rr) {
-         switch (rr.kind) {
-           case 207:
-           case 211:
-             return !0
-         }
-         return !1
+       forceFlush() {
+         this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11258-L11267` → after: `L11128-L11130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11128-L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11128-L11130) · [Before (L11258-L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11258-L11267)

```diff
- 
-       function RS(rr) {
-         switch (rr.kind) {
-           case 209:
-           case 304:
-           case 305:
-           case 306:
-             return !0
-         }
-         return !1
+       pendingRecords() {
+         for (let xx of this.observer.takeRecords()) this.queue.push(xx);
+         return this.queue
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11269-L11274` → after: `L11132-L11143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11132-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11132-L11143) · [Before (L11269-L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11269-L11274)

```diff
- 
-       function gS(rr) {
-         switch (rr.kind) {
-           case 208:
-           case 210:
-             return !0
+       processRecords() {
+         let xx = this.pendingRecords();
+         xx.length && (this.queue = []);
+         let Ex = -1,
+           Hx = -1,
+           Kx = !1;
+         for (let rx of xx) {
+           let xx = this.readMutation(rx);
+           xx && (xx.typeOver && (Kx = !0), -1 == Ex ? ({
+             from: Ex,
+             to: Hx
+           } = xx) : (Ex = Math.min(xx.from, Ex), Hx = Math.max(xx.to, Hx)))
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11276-L11289` → after: `L11145-L11148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11145-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11145-L11148) · [Before (L11276-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11276-L11289)

```diff
-         return !1
-       }
- 
-       function XS(rr) {
-         switch (rr.kind) {
-           case 209:
-           case 233:
-           case 231:
-           case 210:
-           case 211:
-           case 80:
-           case 212:
-           case 213:
-             return !0
+         return {
+           from: Ex,
+           to: Hx,
+           typeOver: Kx
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11293-L11296` → after: `L11151-L11162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11151-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11151-L11162) · [Before (L11293-L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11293-L11296)

```diff
- 
-       function nS(rr) {
-         const Wr = rr.kind;
-         return 212 === Wr || 167 === Wr || 206 === Wr
+       readChange() {
+         let {
+           from: xx,
+           to: Ex,
+           typeOver: Hx
+         } = this.processRecords(), Kx = this.selectionChanged && Mx(this.dom, this.selectionRange);
+         if (xx < 0 && !Kx) return null;
+         xx > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
+         let rx = new HK(this.view, xx, Ex, Hx);
+         return this.view.docView.domChanged = {
+           newSel: rx.newSel ? rx.newSel.main : null
+         }, rx
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11298-L11301` → after: `L11164-L11190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11164-L11190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11164-L11190) · [Before (L11298-L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11298-L11301)

```diff
- 
-       function SS(rr) {
-         const Wr = rr.kind;
-         return 212 === Wr || 167 === Wr
+       flush() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
+         xx && this.readSelectionRange();
+         let Ex = this.readChange();
+         if (!Ex) return this.view.requestMeasure(), !1;
+         let Hx = this.view.state,
+           Kx = rK(this.view, Ex);
+         return this.view.state == Hx && (Ex.domChanged || Ex.newSel && !oK(this.view.state.selection, Ex.newSel.main)) && this.view.update([]), Kx
+       }
+       readMutation(xx) {
+         let Ex = this.view.docView.tile.nearest(xx.target);
+         if (!Ex || Ex.isWidget()) return null;
+         if (Ex.markDirty("attributes" == xx.type), "childList" == xx.type) {
+           let Hx = Rr(Ex, xx.previousSibling || xx.target.previousSibling, -1),
+             Kx = Rr(Ex, xx.nextSibling || xx.target.nextSibling, 1);
+ ... (11 more added lines; see GitHub link above)
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11303-L11305` → after: `L11192-L11193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11192-L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11192-L11193) · [Before (L11303-L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11303-L11305)

```diff
- 
-       function ES(rr) {
-         return BS(rr) || YC(rr)
+       setWindow(xx) {
+         xx != this.win && (this.removeWindowListeners(this.win), this.win = xx, this.addWindowListeners(this.win))
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11307-L11322` → after: `L11195-L11196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11195-L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11195-L11196) · [Before (L11307-L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11307-L11322)

```diff
- 
-       function BS(rr) {
-         switch (rr.kind) {
-           case 214:
-           case 215:
-           case 216:
-           case 171:
-           case 287:
-           case 286:
-           case 290:
-             return !0;
-           case 227:
-             return 104 === rr.operatorToken.kind;
-           default:
-             return !1
-         }
+       addWindowListeners(xx) {
+         xx.addEventListener("resize", this.pG), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : xx.addEventListener("beforeprint", this.onPrint), xx.addEventListener("scrol … [truncated]
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11324-L11326` → after: `L11198-L11199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11198-L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11198-L11199) · [Before (L11324-L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11324-L11326)

```diff
- 
-       function NS(rr) {
-         return 214 === rr.kind || 215 === rr.kind
+       removeWindowListeners(xx) {
+         xx.removeEventListener("scroll", this.onScroll), xx.removeEventListener("resize", this.pG), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : xx.removeEventL … [truncated]
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11328-L11331` → after: `L11201-L11202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11201-L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11201-L11202) · [Before (L11328-L11331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11328-L11331)

```diff
- 
-       function US(rr) {
-         const Wr = rr.kind;
-         return 229 === Wr || 15 === Wr
+       update(xx) {
+         this.editContext && (this.editContext.update(xx), xx.startState.facet(OE) != xx.state.facet(OE) && (xx.view.contentDOM.editContext = xx.state.facet(OE) ? this.editContext.editContext : null))
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11333-L11335` → after: `L11204-L11208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11204-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11204-L11208) · [Before (L11333-L11335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11333-L11335)

```diff
- 
-       function zS(rr) {
-         return DS(iX(rr).kind)
+       destroy() {
+         var xx, Ex, Hx;
+         this.stop(), null === (xx = this.intersection) || void 0 === xx || xx.disconnect(), null === (Ex = this.gapIntersection) || void 0 === Ex || Ex.disconnect(), null === (Hx = this.resizeScroll) || void 0 === Hx || Hx.disconnect();
+         for (let Kx of this.scrollTargets) Kx.removeEventListener("scroll", this.onScroll);
+         this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null,  … [truncated]
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11338-L11373` → after: `L11212-L11325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11212-L11325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11212-L11325) · [Before (L11338-L11373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11338-L11373)

```diff
-       function DS(rr) {
-         switch (rr) {
-           case 212:
-           case 213:
-           case 215:
-           case 214:
-           case 285:
-           case 286:
-           case 289:
-           case 216:
-           case 210:
-           case 218:
-           case 211:
-           case 232:
-           case 219:
-           case 80:
- ... (20 more removed lines; see GitHub link above)
+     function Rr(xx, Ex, Hx) {
+       for (; Ex;) {
+         let Kx = hH.get(Ex);
+         if (Kx && Kx.parent == xx) return Kx;
+         let rx = Ex.parentNode;
+         Ex = rx != xx.dom ? rx : Hx > 0 ? Ex.nextSibling : Ex.previousSibling
+       }
+       return null
+     }
+ 
+     function tr(xx, Ex) {
+       let Hx = Ex.startContainer,
+         Kx = Ex.startOffset,
+         rx = Ex.endContainer,
+         vx = Ex.endOffset,
+         Bx = xx.docView.domAtPos(xx.state.selection.main.anchor, 1);
+ ... (98 more added lines; see GitHub link above)
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11376-L11378` → after: `L11328-L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11328-L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11328-L11345) · [Before (L11376-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11376-L11378)

```diff
- 
-       function pS(rr) {
-         return KS(iX(rr).kind)
+       applyEdits(xx) {
+         let Ex = 0,
+           Hx = !1,
+           Kx = this.pendingContextChange;
+         return xx.changes.iterChanges(((rx, vx, Bx, ox, fx) => {
+           if (Hx) return;
+           let cx = fx.length - (vx - rx);
+           if (Kx && vx >= Kx.to) {
+             if (Kx.from == rx && Kx.to == vx && Kx.insert.eq(fx)) return Kx = this.pendingContextChange = null, Ex += cx, void(this.to += cx);
+             Kx = null, this.revertPending(xx.state)
+           }
+           if (rx += Ex, (vx += Ex) <= this.from) this.from += cx, this.to += cx;
+           else if (rx < this.to) {
+             if (rx < this.from || vx > this.to || this.to - this.from + fx.length > 3e4) return void(Hx = !0);
+             this.editContext.updateText(this.toContextPos(rx), this.toContextPos(vx), fx.toString()), this.to += cx
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11380-L11393` → after: `L11347-L11350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11347-L11350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11347-L11350) · [Before (L11380-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11380-L11393)

```diff
- 
-       function KS(rr) {
-         switch (rr) {
-           case 225:
-           case 226:
-           case 221:
-           case 222:
-           case 223:
-           case 224:
-           case 217:
-             return !0;
-           default:
-             return DS(rr)
-         }
+       update(xx) {
+         let Ex = this.pendingContextChange,
+           Hx = xx.startState.selection.main;
+         this.composing && (this.composing.drifted || !xx.changes.touchesRange(Hx.from, Hx.to) && xx.transactions.some((xx => !xx.isUserEvent("input.type") && xx.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = xx.changes.mapP … [truncated]
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11395-L11404` → after: `L11352-L11356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11352-L11356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11352-L11356) · [Before (L11395-L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11395-L11404)

```diff
- 
-       function LS(rr) {
-         switch (rr.kind) {
-           case 226:
-             return !0;
-           case 225:
-             return 46 === rr.operator || 47 === rr.operator;
-           default:
-             return !1
-         }
+       resetRange(xx) {
+         let {
+           head: Ex
+         } = xx.selection.main;
+         this.from = Math.max(0, Ex - 1e4), this.to = Math.min(xx.doc.length, Ex + 1e4)
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11406-L11416` → after: `L11358-L11359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11358-L11359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11358-L11359) · [Before (L11406-L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11406-L11416)

```diff
- 
-       function lS(rr) {
-         switch (rr.kind) {
-           case 106:
-           case 112:
-           case 97:
-           case 225:
-             return !0;
-           default:
-             return Rn(rr)
-         }
+       reset(xx) {
+         this.resetRange(xx), this.editContext.updateText(0, this.editContext.text.length, xx.doc.sliceString(this.from, this.to)), this.setSelection(xx)
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11418-L11436` → after: `L11361-L11363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11361-L11363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11361-L11363) · [Before (L11418-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11418-L11436)

```diff
- 
-       function QS(rr) {
-         return function(rr) {
-           switch (rr) {
-             case 228:
-             case 230:
-             case 220:
-             case 227:
-             case 231:
-             case 235:
-             case 233:
-             case 357:
-             case 356:
-             case 239:
-               return !0;
-             default:
- ... (3 more removed lines; see GitHub link above)
+       revertPending(xx) {
+         let Ex = this.pendingContextChange;
+         this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(Ex.from), this.toContextPos(Ex.from + Ex.insert.length), xx.doc.sliceString(Ex.from, Ex.to))
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11438-L11441` → after: `L11365-L11369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11365-L11369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11365-L11369) · [Before (L11438-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11438-L11441)

```diff
- 
-       function FS(rr) {
-         const Wr = rr.kind;
-         return 217 === Wr || 235 === Wr
+       setSelection(xx) {
+         let {
+           main: Ex
+         } = xx.selection, Hx = this.toContextPos(Math.max(this.from, Math.min(this.to, Ex.anchor))), Kx = this.toContextPos(Ex.head);
+         this.editContext.selectionStart == Hx && this.editContext.selectionEnd == Kx || this.editContext.updateSelection(Hx, Kx)
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11443-L11455` → after: `L11371-L11375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11371-L11375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11371-L11375) · [Before (L11443-L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11443-L11455)

```diff
- 
-       function aS(rr, Wr) {
-         switch (rr.kind) {
-           case 249:
-           case 250:
-           case 251:
-           case 247:
-           case 248:
-             return !0;
-           case 257:
-             return Wr && aS(rr.statement, Wr)
-         }
-         return !1
+       rangeIsValid(xx) {
+         let {
+           head: Ex
+         } = xx.selection.main;
+         return !(this.from > 0 && Ex - this.from < 500 || this.to < xx.doc.length && this.to - Ex < 500 || this.to - this.from > 3e4)
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11457-L11459` → after: `L11377-L11381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11377-L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11377-L11381) · [Before (L11457-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11457-L11459)

```diff
- 
-       function CS(rr) {
-         return xc(rr) || Vc(rr)
+       toEditorPos(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
+         xx = Math.min(xx, Ex);
+         let Hx = this.composing;
+         return Hx && Hx.drifted ? Hx.editorBase + (xx - Hx.contextBase) : xx + this.from
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11461-L11463` → after: `L11383-L11385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11383-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11383-L11385) · [Before (L11461-L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11461-L11463)

```diff
- 
-       function AS(rr) {
-         return Yr(rr, CS)
+       toContextPos(xx) {
+         let Ex = this.composing;
+         return Ex && Ex.drifted ? Ex.contextBase + (xx - Ex.editorBase) : xx - this.from
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11465-L11467` → after: `L11387-L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11387-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11387-L11388) · [Before (L11465-L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11465-L11467)

```diff
- 
-       function fS(rr) {
-         return !EN(rr) && !xc(rr) && !aL(rr, 32) && !TB(rr)
+       destroy() {
+         for (let xx in this.handlers) this.editContext.removeEventListener(xx, this.handlers[xx])
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11469-L11471` → after: `L11390-L11393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11390-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11390-L11393) · [Before (L11469-L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11469-L11471)

```diff
- 
-       function wS(rr) {
-         return EN(rr) || xc(rr) || aL(rr, 32)
+     }
+     class br {
+       get state() {
+         return this.viewState.state
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11473-L11475` → after: `L11395-L11396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11395-L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11395-L11396) · [Before (L11473-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11473-L11475)

```diff
- 
-       function OS(rr) {
-         return 250 === rr.kind || 251 === rr.kind
+       get viewport() {
+         return this.viewState.viewport
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11477-L11479` → after: `L11398-L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11398-L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11398-L11399) · [Before (L11477-L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11477-L11479)

```diff
- 
-       function kS(rr) {
-         return Bh(rr) || QS(rr)
+       get crx() {
+         return this.viewState.crx
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11481-L11483` → after: `L11401-L11402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11401-L11402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11401-L11402) · [Before (L11481-L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11481-L11483)

```diff
- 
-       function hS(rr) {
-         return Bh(rr)
+       get inView() {
+         return this.viewState.inView
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11485-L11487` → after: `L11404-L11405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11404-L11405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11404-L11405) · [Before (L11485-L11487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11485-L11487)

```diff
- 
-       function cS(rr) {
-         return bh(rr) || QS(rr)
+       get composing() {
+         return !!this.inputState && this.inputState.composing > 0
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11489-L11492` → after: `L11407-L11408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11407-L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11407-L11408) · [Before (L11489-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11489-L11492)

```diff
- 
-       function bS(rr) {
-         const Wr = rr.kind;
-         return 269 === Wr || 268 === Wr || 80 === Wr
+       get compositionStarted() {
+         return !!this.inputState && this.inputState.composing >= 0
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11494-L11497` → after: `L11410-L11411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11410-L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11410-L11411) · [Before (L11494-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11494-L11497)

```diff
- 
-       function GS(rr) {
-         const Wr = rr.kind;
-         return 269 === Wr || 268 === Wr
+       get root() {
+         return this._root
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11499-L11502` → after: `L11413-L11414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11413-L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11413-L11414) · [Before (L11499-L11502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11499-L11502)

```diff
- 
-       function tS(rr) {
-         const Wr = rr.kind;
-         return 80 === Wr || 268 === Wr
+       get win() {
+         return this.dom.ownerDocument.defaultView || window
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11504-L11507` → after: `L11416-L11433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11416-L11433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11416-L11433) · [Before (L11504-L11507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11504-L11507)

```diff
- 
-       function eS(rr) {
-         const Wr = rr.kind;
-         return 276 === Wr || 275 === Wr
+       constructor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         var Ex;
+         this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollD … [truncated]
+         let {
+           dispatch: Hx
+         } = xx;
+         this.dispatchTransactions = xx.dispatchTransactions || Hx && (xx => xx.forEach((xx => Hx(xx, this)))) || (xx => this.update(xx)), this.dispatch = this.dispatch.bind(this), this._root = xx.root || function(xx) {
+           for (; xx;) {
+             if (xx && (9 == xx.nodeType || 11 == xx.nodeType && xx.host)) return xx;
+             xx = xx.assignedSlot || xx.parentNode
+           }
+           return null
+         }(xx.parent) || document, this.viewState = new Kr(this, xx.state || Kx.p.create(xx)), xx.scrollTo && xx.scrollTo.is(eE) && (this.viewState.scrollTarget = xx.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(iE).map((xx => new NE(xx)));
+         for (let Kx of this.plugins) Kx.update(this);
+         this.observer = new ar(this), this.inputState = new fK(this), this.inputState.ensureHandlers(this.plugins), this.docView = new IH(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (Ex = document.fonts) || void 0 === Ex ? … [truncated]
+ ... (2 more added lines; see GitHub link above)
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11509-L11511` → after: `L11435-L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11435-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11435-L11438) · [Before (L11509-L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11509-L11511)

```diff
- 
-       function IS(rr) {
-         return 268 === rr.kind || 267 === rr.kind
+       dispatch() {
+         for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
+         let rx = 1 == Ex.length && Ex[0] instanceof Kx.V ? Ex : 1 == Ex.length && Array.isArray(Ex[0]) ? Ex[0] : [this.state.update(...Ex)];
+         this.dispatchTransactions(rx, this)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11513-L11582` → after: `L11440-L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11440-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11440-L11475) · [Before (L11513-L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11513-L11582)

```diff
- 
-       function vS(rr) {
-         switch (rr.kind) {
-           case 220:
-           case 227:
-           case 209:
-           case 214:
-           case 180:
-           case 264:
-           case 232:
-           case 176:
-           case 177:
-           case 186:
-           case 181:
-           case 213:
-           case 267:
- ... (54 more removed lines; see GitHub link above)
+       update(xx) {
+         if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
+         let Ex, Hx = !1,
+           rx = !1,
+           vx = this.state;
+         for (let Kx of xx) {
+           if (Kx.startState != vx) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
+           vx = Kx.state
+         }
+         if (this.destroyed) return void(this.viewState.state = vx);
+         let Bx = this.hasFocus,
+           ox = 0,
+           fx = null;
+         xx.some((xx => xx.annotation(DK))) ? (this.inputState.notifiedFocused = Bx, ox = 1) : Bx != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Bx, fx = FK(vx, Bx), fx || (ox = 1));
+         let cx = this.observer.delayedAndroidKey,
+           Tx = null;
+ ... (20 more added lines; see GitHub link above)
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11585-L11620` → after: `L11486-L11497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11486-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11486-L11497) · [Before (L11585-L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11585-L11620)

```diff
- 
-       function MS(rr) {
-         switch (rr.kind) {
-           case 220:
-           case 242:
-           case 180:
-           case 270:
-           case 300:
-           case 176:
-           case 195:
-           case 177:
-           case 186:
-           case 181:
-           case 249:
-           case 250:
-           case 251:
- ... (20 more removed lines; see GitHub link above)
+       setState(xx) {
+         if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
+         if (this.destroyed) return void(this.viewState.state = xx);
+         this.updateState = 2;
+         let Ex = this.hasFocus;
+         try {
+           for (let xx of this.plugins) xx.destroy(this);
+           this.viewState = new Kr(this, xx), this.plugins = xx.facet(iE).map((xx => new NE(xx))), this.pluginMap.clear();
+           for (let xx of this.plugins) xx.update(this);
+           this.docView.destroy(), this.docView = new IH(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
+         } finally {
+           this.updateState = 0
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11623-L11625` → after: `L11501-L11529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11501-L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11501-L11529) · [Before (L11623-L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11623-L11625)

```diff
- 
-       function JS(rr) {
-         return 263 === rr || 283 === rr || 264 === rr || 265 === rr || 266 === rr || 267 === rr || 268 === rr || 273 === rr || 272 === rr || 279 === rr || 278 === rr || 271 === rr
+       updatePlugins(xx) {
+         let Ex = xx.startState.facet(iE),
+           Hx = xx.state.facet(iE);
+         if (Ex != Hx) {
+           let Kx = [];
+           for (let rx of Hx) {
+             let Hx = Ex.indexOf(rx);
+             if (Hx < 0) Kx.push(new NE(rx));
+             else {
+               let Ex = this.plugins[Hx];
+               Ex.mustUpdate = xx, Kx.push(Ex)
+             }
+           }
+           for (let Ex of this.plugins) Ex.mustUpdate != xx && Ex.destroy(this);
+           this.plugins = Kx, this.pluginMap.clear()
+         } else
+ ... (13 more added lines; see GitHub link above)
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11627-L11629` → after: `L11531-L11597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11531-L11597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11531-L11597) · [Before (L11627-L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11627-L11629)

```diff
- 
-       function qS(rr) {
-         return 253 === rr || 252 === rr || 260 === rr || 247 === rr || 245 === rr || 243 === rr || 250 === rr || 251 === rr || 249 === rr || 246 === rr || 257 === rr || 254 === rr || 256 === rr || 258 === rr || 259 === rr || 244 === rr || 248 === rr || 255 === rr || 354 === rr
+       measure() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this.destroyed) return;
+         if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
+         this.measureScheduled = 0, xx && this.observer.forceFlush();
+         let Ex = null,
+           Hx = this.viewState.scrollParent,
+           Kx = this.viewState.getScrollOffset(),
+           {
+             scrollAnchorPos: rx,
+             scrollAnchorHeight: vx
+           } = this.viewState;
+         Math.abs(Kx - this.viewState.scrollOffset) > 1 && (vx = -1), this.viewState.scrollAnchorHeight = -1;
+         try {
+           for (let xx = 0;; xx++) {
+             if (vx < 0)
+ ... (51 more added lines; see GitHub link above)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11631-L11634` → after: `L11599-L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11599-L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11599-L11600) · [Before (L11631-L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11631-L11634)

```diff
- 
-       function HS(rr) {
-         return 169 === rr.kind ? rr.parent && 346 !== rr.parent.kind || Dz(rr) : 220 === (Wr = rr.kind) || 209 === Wr || 264 === Wr || 232 === Wr || 176 === Wr || 177 === Wr || 267 === Wr || 307 === Wr || 282 === Wr || 263 === Wr || 219 === Wr || 178 === Wr || 274 === Wr || 272 = … [truncated]
-         var Wr
+       get themeClasses() {
+         return Pr + " " + (this.state.facet(hr) ? jr : Zr) + " " + this.state.facet(pr)
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11636-L11638` → after: `L11602-L11624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11602-L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11602-L11624) · [Before (L11636-L11638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11636-L11638)

```diff
- 
-       function uS(rr) {
-         return JS(rr.kind)
+       updateAttrs() {
+         let xx = Dr(this, CE, {
+             class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
+           }),
+           Ex = {
+             spellcheck: "false",
+             autocorrect: "off",
+             autocapitalize: "off",
+             writingsuggestions: "false",
+             translate: "no",
+             contenteditable: this.state.facet(OE) ? "true" : "false",
+             class: "cm-content",
+             style: `${tx.tabSize}: ${this.state.tabSize}`,
+             role: "textbox",
+             "aria-multiline": "true"
+           };
+ ... (7 more added lines; see GitHub link above)
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11640-L11642` → after: `L11626-L11632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11626-L11632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11626-L11632) · [Before (L11640-L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11640-L11642)

```diff
- 
-       function TS(rr) {
-         return qS(rr.kind)
+       showAnnouncements(xx) {
+         let Ex = !0;
+         for (let Hx of xx)
+           for (let xx of Hx.effects)
+             if (xx.is(br.announce)) {
+               Ex && (this.announceDOM.textContent = ""), Ex = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = xx.value
+             }
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11644-L11651` → after: `L11634-L11639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11634-L11639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11634-L11639) · [Before (L11644-L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11644-L11651)

```diff
- 
-       function YS(rr) {
-         const Wr = rr.kind;
-         return qS(Wr) || JS(Wr) || function(rr) {
-           if (242 !== rr.kind) return !1;
-           if (void 0 !== rr.parent && (259 === rr.parent.kind || 300 === rr.parent.kind)) return !1;
-           return !aU(rr)
-         }(rr)
+       mountStyles() {
+         this.styleModules = this.state.facet(fH);
+         let xx = this.state.facet(br.cspNonce);
+         rx.b.mount(this.root, this.styleModules.concat(dr).reverse(), xx ? {
+           nonce: xx
+         } : void 0)
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11653-L11656` → after: `L11641-L11643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11641-L11643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11641-L11643) · [Before (L11653-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11653-L11656)

```diff
- 
-       function sS(rr) {
-         const Wr = rr.kind;
-         return qS(Wr) || JS(Wr) || 242 === Wr
+       readMeasured() {
+         if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
+         0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11658-L11661` → after: `L11645-L11652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11645-L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11645-L11652) · [Before (L11658-L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11658-L11661)

```diff
- 
-       function yS(rr) {
-         const Wr = rr.kind;
-         return 284 === Wr || 167 === Wr || 80 === Wr
+       requestMeasure(xx) {
+         if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), xx) {
+           if (this.measureRequests.indexOf(xx) > -1) return;
+           if (null != xx.key)
+             for (let Ex = 0; Ex < this.measureRequests.length; Ex++)
+               if (this.measureRequests[Ex].key === xx.key) return void(this.measureRequests[Ex] = xx);
+           this.measureRequests.push(xx)
+         }
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11663-L11666` → after: `L11654-L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11654-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11654-L11656) · [Before (L11663-L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11663-L11666)

```diff
- 
-       function iS(rr) {
-         const Wr = rr.kind;
-         return 110 === Wr || 80 === Wr || 212 === Wr || 296 === Wr
+       plugin(xx) {
+         let Ex = this.pluginMap.get(xx);
+         return (void 0 === Ex || Ex && Ex.plugin != xx) && this.pluginMap.set(xx, Ex = this.plugins.find((Ex => Ex.plugin == xx)) || null), Ex && Ex.update(this).value
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11668-L11671` → after: `L11658-L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11658-L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11658-L11659) · [Before (L11668-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11668-L11671)

```diff
- 
-       function PS(rr) {
-         const Wr = rr.kind;
-         return 285 === Wr || 295 === Wr || 286 === Wr || 12 === Wr || 289 === Wr
+       get documentTop() {
+         return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11673-L11676` → after: `L11661-L11665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11661-L11665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11661-L11665) · [Before (L11673-L11676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11673-L11676)

```diff
- 
-       function jS(rr) {
-         const Wr = rr.kind;
-         return 292 === Wr || 294 === Wr
+       get documentPadding() {
+         return {
+           top: this.viewState.paddingTop,
+           bottom: this.viewState.paddingBottom
+         }
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11678-L11681` → after: `L11667-L11668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11667-L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11667-L11668) · [Before (L11678-L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11678-L11681)

```diff
- 
-       function rE(rr) {
-         const Wr = rr.kind;
-         return 11 === Wr || 295 === Wr
+       get scaleX() {
+         return this.viewState.scaleX
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11683-L11686` → after: `L11670-L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11670-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11670-L11671) · [Before (L11683-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11683-L11686)

```diff
- 
-       function WE(rr) {
-         const Wr = rr.kind;
-         return 287 === Wr || 286 === Wr
+       get scaleY() {
+         return this.viewState.scaleY
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11688-L11691` → after: `L11673-L11674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11673-L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11673-L11674) · [Before (L11688-L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11688-L11691)

```diff
- 
-       function oE(rr) {
-         const Wr = rr.kind;
-         return 287 === Wr || 286 === Wr || 290 === Wr
+       elementAtHeight(xx) {
+         return this.readMeasured(), this.viewState.elementAtHeight(xx)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11693-L11696` → after: `L11676-L11677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11676-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11676-L11677) · [Before (L11693-L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11693-L11696)

```diff
- 
-       function mE(rr) {
-         const Wr = rr.kind;
-         return 297 === Wr || 298 === Wr
+       lineBlockAtHeight(xx) {
+         return this.readMeasured(), this.viewState.lineBlockAtHeight(xx)
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11698-L11700` → after: `L11679-L11680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11679-L11680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11679-L11680) · [Before (L11698-L11700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11698-L11700)

```diff
- 
-       function xE(rr) {
-         return rr.kind >= 310 && rr.kind <= 352
+       get viewportLineBlocks() {
+         return this.viewState.viewportLines
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11702-L11704` → after: `L11682-L11683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11682-L11683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11682-L11683) · [Before (L11702-L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11702-L11704)

```diff
- 
-       function VE(rr) {
-         return 321 === rr.kind || 320 === rr.kind || 322 === rr.kind || DE(rr) || ZE(rr) || Pc(rr) || jc(rr)
+       lineBlockAt(xx) {
+         return this.viewState.lineBlockAt(xx)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11706-L11708` → after: `L11685-L11686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11685-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11685-L11686) · [Before (L11706-L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11706-L11708)

```diff
- 
-       function ZE(rr) {
-         return rr.kind >= 328 && rr.kind <= 352
+       get contentHeight() {
+         return this.viewState.contentHeight
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11710-L11712` → after: `L11688-L11689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11688-L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11688-L11689) · [Before (L11710-L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11710-L11712)

```diff
- 
-       function dE(rr) {
-         return 179 === rr.kind
+       moveByChar(xx, Ex, Hx) {
+         return OH(this, xx, eH(this, xx, Ex, Hx))
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11714-L11716` → after: `L11691-L11699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11691-L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11691-L11699) · [Before (L11714-L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11714-L11716)

```diff
- 
-       function RE(rr) {
-         return 178 === rr.kind
+       moveByGroup(xx, Ex) {
+         return OH(this, xx, eH(this, xx, Ex, (Ex => function(xx, Ex, Hx) {
+           let rx = xx.state.charCategorizer(Ex),
+             vx = rx(Hx);
+           return xx => {
+             let Ex = rx(xx);
+             return vx == Kx.k.Space && (vx = Ex), vx == Ex
+           }
+         }(this, xx.head, Ex))))
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11718-L11724` → after: `L11701-L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11701-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11701-L11705) · [Before (L11718-L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11718-L11724)

```diff
- 
-       function gE(rr) {
-         if (!aD(rr)) return !1;
-         const {
-           jsDoc: Wr
-         } = rr;
-         return !!Wr && Wr.length > 0
+       visualLineSide(xx, Ex) {
+         let Hx = this.bidiSpans(xx),
+           rx = this.textDirectionAt(xx.from),
+           vx = Hx[Ex ? Hx.length - 1 : 0];
+         return Kx.o.cursor(vx.side(Ex, rx) + xx.from, vx.forward(!Ex, rx) ? 1 : -1)
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11726-L11728` → after: `L11707-L11751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11707-L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11707-L11751) · [Before (L11726-L11728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11726-L11728)

```diff
- 
-       function XE(rr) {
-         return !!rr.type
+       moveToLineBoundary(xx, Ex) {
+         return function(xx, Ex, Hx, rx) {
+           let vx = JH(xx, Ex.head, Ex.assoc || -1),
+             Bx = rx && vx.type == Fx.Text && (xx.lineWrapping || vx.widgetLineBreaks) ? xx.coordsAtPos(Ex.assoc < 0 && Ex.head > vx.from ? Ex.head - 1 : Ex.head) : null;
+           if (Bx) {
+             let Ex = xx.dom.getBoundingClientRect(),
+               rx = xx.textDirectionAt(vx.from),
+               ox = xx.posAtCoords({
+                 x: Hx == (rx == cE.LTR) ? Ex.right - 1 : Ex.left + 1,
+                 y: (Bx.top + Bx.bottom) / 2
+               });
+             if (null != ox) return Kx.o.cursor(ox, Hx ? -1 : 1)
+           }
+           return Kx.o.cursor(Hx ? vx.to : vx.from, Hx ? -1 : 1)
+         }(this, xx, Ex, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11730-L11732` → after: `L11753-L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11753-L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11753-L11755) · [Before (L11730-L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11730-L11732)

```diff
- 
-       function nE(rr) {
-         return !!rr.initializer
+       domAtPos(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return this.docView.domAtPos(xx, Ex)
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11734-L11746` → after: `L11757-L11759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11757-L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11757-L11759) · [Before (L11734-L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11734-L11746)

```diff
- 
-       function SE(rr) {
-         switch (rr.kind) {
-           case 261:
-           case 170:
-           case 209:
-           case 173:
-           case 304:
-           case 307:
-             return !0;
-           default:
-             return !1
-         }
+       posAtDOM(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.docView.posFromDOM(xx, Ex)
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11748-L11750` → after: `L11761-L11765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11761-L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11761-L11765) · [Before (L11748-L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11748-L11750)

```diff
- 
-       function EE(rr) {
-         return 292 === rr.kind || 294 === rr.kind || Pn(rr)
+       posAtCoords(xx) {
+         let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this.readMeasured();
+         let Hx = iH(this, xx, Ex);
+         return Hx && Hx.pos
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11752-L11754` → after: `L11767-L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11767-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11767-L11769) · [Before (L11752-L11754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11752-L11754)

```diff
- 
-       function BE(rr) {
-         return 184 === rr.kind || 234 === rr.kind
+       posAndSideAtCoords(xx) {
+         let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return this.readMeasured(), iH(this, xx, Ex)
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11756-L11766` → after: `L11771-L11778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11771-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11771-L11778) · [Before (L11756-L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11756-L11766)

```diff
-       var NE = 1073741823;
- 
-       function UE(rr) {
-         let Wr = NE;
-         for (const or of rr) {
-           if (!or.length) continue;
-           let rr = 0;
-           for (; rr < or.length && rr < Wr && XR(or.charCodeAt(rr)); rr++);
-           if (rr < Wr && (Wr = rr), 0 === Wr) return 0
-         }
-         return Wr === NE ? void 0 : Wr
+       coordsAtPos(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.readMeasured();
+         let Hx = this.docView.coordsAt(xx, Ex);
+         if (!Hx || Hx.left == Hx.right) return Hx;
+         let Kx = this.state.doc.lineAt(xx),
+           rx = this.bidiSpans(Kx);
+         return ix(Hx, rx[GE.find(rx, xx - Kx.from, -1, Ex)].dir == cE.LTR == Ex > 0)
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11768-L11770` → after: `L11780-L11781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11780-L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11780-L11781) · [Before (L11768-L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11768-L11770)

```diff
- 
-       function zE(rr) {
-         return 11 === rr.kind || 15 === rr.kind
+       coordsForChar(xx) {
+         return this.readMeasured(), this.docView.coordsForChar(xx)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11772-L11774` → after: `L11783-L11784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11783-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11783-L11784) · [Before (L11772-L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11772-L11774)

```diff
- 
-       function DE(rr) {
-         return 325 === rr.kind || 326 === rr.kind || 327 === rr.kind
+       get defaultCharacterWidth() {
+         return this.viewState.heightOracle.charWidth
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11776-L11779` → after: `L11786-L11787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11786-L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11786-L11787) · [Before (L11776-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11776-L11779)

```diff
- 
-       function pE(rr) {
-         const Wr = LW(rr.parameters);
-         return !!Wr && KE(Wr)
+       get defaultLineHeight() {
+         return this.viewState.heightOracle.lineHeight
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11781-L11784` → after: `L11789-L11790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11789-L11790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11789-L11790) · [Before (L11781-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11781-L11784)

```diff
- 
-       function KE(rr) {
-         const Wr = Eb(rr) ? rr.typeExpression && rr.typeExpression.type : rr.type;
-         return void 0 !== rr.dotDotDotToken || !!Wr && 319 === Wr.kind
+       get textDirection() {
+         return this.viewState.defaultTextDirection
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11786-L11788` → after: `L11792-L11793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11792-L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11792-L11793) · [Before (L11786-L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11786-L11788)

```diff
- 
-       function LE(rr, Wr) {
-         return Wr.text.substring(rr.pos, rr.end).includes("@internal")
+       textDirectionAt(xx) {
+         return !this.state.facet(UE) || xx < this.viewport.from || xx > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(xx))
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11790-L11801` → after: `L11795-L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11795-L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11795-L11796) · [Before (L11790-L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11790-L11801)

```diff
- 
-       function lE(rr, Wr) {
-         Wr ?? (Wr = oB(rr));
-         const or = eg(rr);
-         if (or && 170 === or.kind) {
-           const mr = or.parent.parameters.indexOf(or),
-             xr = mr > 0 ? or.parent.parameters[mr - 1] : void 0,
-             Vr = Wr.text,
-             Zr = xr ? yr(cR(Vr, pR(Vr, xr.end + 1, !1, !0)), hR(Vr, rr.pos)) : cR(Vr, pR(Vr, rr.pos, !1, !0));
-           return Yr(Zr) && LE(lW(Zr), Wr)
-         }
-         return !!Sr(or && xU(or, Wr), (rr => LE(rr, Wr)))
+       get lineWrapping() {
+         return this.viewState.heightOracle.lineWrapping
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11803-L11813` → after: `L11798-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11798-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11798-L11805) · [Before (L11803-L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11803-L11813)

```diff
-       var QE = [],
-         FE = "tslib",
-         aE = 160,
-         CE = 1e6,
-         AE = 500;
- 
-       function fE(rr, Wr) {
-         const or = rr.declarations;
-         if (or)
-           for (const mr of or)
-             if (mr.kind === Wr) return mr
+       bidiSpans(xx) {
+         if (xx.length > Qr) return bE(xx.length);
+         let Ex, Hx = this.textDirectionAt(xx.from);
+         for (let rx of this.bidiCache)
+           if (rx.from == xx.from && rx.dir == Hx && (rx.fresh || uE(rx.isolates, Ex = vH(this, xx)))) return rx.order;
+         Ex || (Ex = vH(this, xx));
+         let Kx = AE(xx.text, Hx, Ex);
+         return this.bidiCache.push(new wr(xx.from, xx.to, Hx, Ex, !0, Kx)), Kx
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11815-L11817` → after: `L11807-L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11807-L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11807-L11809) · [Before (L11815-L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11815-L11817)

```diff
- 
-       function wE(rr, Wr) {
-         return Ar(rr.declarations || gr, (rr => rr.kind === Wr))
+       get hasFocus() {
+         var xx;
+         return (this.dom.ownerDocument.hasFocus() || tx.safari && (null === (xx = this.inputState) || void 0 === xx ? void 0 : xx.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11819-L11824` → after: `L11811-L11814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11811-L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11811-L11814) · [Before (L11819-L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11819-L11824)

```diff
- 
-       function OE(rr) {
-         const Wr = new Map;
-         if (rr)
-           for (const or of rr) Wr.set(or.escapedName, or);
-         return Wr
+       focus() {
+         this.observer.ignore((() => {
+           HE(this.contentDOM), this.docView.updateSelection()
+         }))
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11826-L11828` → after: `L11816-L11817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11816-L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11816-L11817) · [Before (L11826-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11826-L11828)

```diff
- 
-       function kE(rr) {
-         return 0 !== (33554432 & rr.flags)
+       setRoot(xx) {
+         this._root != xx && (this._root = xx, this.observer.setWindow((9 == xx.nodeType ? xx : xx.ownerDocument).defaultView || window), this.mountStyles())
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11830-L11832` → after: `L11819-L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11819-L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11819-L11822) · [Before (L11830-L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11830-L11832)

```diff
- 
-       function hE(rr) {
-         return !!(1536 & rr.flags) && 34 === rr.escapedName.charCodeAt(0)
+       destroy() {
+         this.root.activeElement == this.contentDOM && this.contentDOM.blur();
+         for (let xx of this.plugins) xx.destroy(this);
+         this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11834-L11869` → after: `L11824-L11827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11824-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11824-L11827) · [Before (L11834-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11834-L11869)

```diff
-       var cE = function() {
-         var rr = "";
-         const Wr = Wr => rr += Wr;
-         return {
-           getText: () => rr,
-           write: Wr,
-           rawWrite: Wr,
-           writeKeyword: Wr,
-           writeOperator: Wr,
-           writePunctuation: Wr,
-           writeSpace: Wr,
-           writeStringLiteral: Wr,
-           writeLiteral: Wr,
-           writeParameter: Wr,
-           writeProperty: Wr,
-           writeSymbol: (rr, or) => Wr(rr),
- ... (20 more removed lines; see GitHub link above)
+       static scrollIntoView(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         var Hx, rx, vx, Bx;
+         return eE.of(new JE("number" == typeof xx ? Kx.o.cursor(xx) : xx, null !== (Hx = Ex.y) && void 0 !== Hx ? Hx : "nearest", null !== (rx = Ex.x) && void 0 !== rx ? rx : "nearest", null !== (vx = Ex.yMargin) && void 0 !== vx ? vx : 5, null !== (Bx = Ex.xMargin) && void 0 !== … [truncated]
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11871-L11873` → after: `L11829-L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11829-L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11829-L11834) · [Before (L11871-L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11871-L11873)

```diff
- 
-       function GE(rr, Wr) {
-         return tE(rr, Wr, Qe)
+       scrollSnapshot() {
+         let {
+           scrollTop: xx,
+           scrollLeft: Ex
+         } = this.scrollDOM, Hx = this.viewState.scrollAnchorAt(xx);
+         return eE.of(new JE(Kx.o.cursor(Hx.from), "start", "start", Hx.top - xx, Ex, !0))
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11875-L11877` → after: `L11836-L11837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11836-L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11836-L11837) · [Before (L11875-L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11875-L11877)

```diff
- 
-       function tE(rr, Wr, or) {
-         return rr !== Wr && or.some((or => !lC(PF(rr, or), PF(Wr, or))))
+       setTabFocusMode(xx) {
+         null == xx ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof xx ? this.inputState.tabFocusMode = xx ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + xx)
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11879-L11887` → after: `L11839-L11842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11839-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11839-L11842) · [Before (L11879-L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11879-L11887)

```diff
- 
-       function eE(rr, Wr) {
-         for (;;) {
-           const or = Wr(rr);
-           if ("quit" === or) return;
-           if (void 0 !== or) return or;
-           if (cc(rr)) return;
-           rr = rr.parent
-         }
+       static domEventHandlers(xx) {
+         return zE.define((() => ({})), {
+           eventHandlers: xx
+         })
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11889-L11895` → after: `L11844-L11847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11844-L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11844-L11847) · [Before (L11889-L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11889-L11895)

```diff
- 
-       function IE(rr, Wr) {
-         const or = rr.entries();
-         for (const [mr, xr] of or) {
-           const rr = Wr(xr, mr);
-           if (rr) return rr
-         }
+       static domEventObservers(xx) {
+         return zE.define((() => ({})), {
+           eventObservers: xx
+         })
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11897-L11903` → after: `L11849-L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11849-L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11849-L11852) · [Before (L11897-L11903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11897-L11903)

```diff
- 
-       function vE(rr, Wr) {
-         const or = rr.keys();
-         for (const mr of or) {
-           const rr = Wr(mr);
-           if (rr) return rr
-         }
+       static theme(xx, Ex) {
+         let Hx = rx.b.newName(),
+           Kx = [pr.of(Hx), fH.of(Sr(`.${Hx}`, xx))];
+         return Ex && Ex.dark && Kx.push(hr.of(!0)), Kx
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11905-L11909` → after: `L11854-L11855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11854-L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11854-L11855) · [Before (L11905-L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11905-L11909)

```diff
- 
-       function ME(rr, Wr) {
-         rr.forEach(((rr, or) => {
-           Wr.set(or, rr)
-         }))
+       static baseTheme(xx) {
+         return Kx.w.lowest(fH.of(Sr("." + Pr, xx, Yr)))
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11911-L11917` → after: `L11857-L11874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11857-L11874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11857-L11874) · [Before (L11911-L11917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11911-L11917)

```diff
- 
-       function JE(rr) {
-         const Wr = cE.getText();
-         try {
-           return rr(cE), cE.getText()
-         } finally {
-           cE.clear(), cE.writeKeyword(Wr)
+       static findFromDOM(xx) {
+         var Ex;
+         let Hx = xx.querySelector(".cm-content"),
+           Kx = Hx && hH.get(Hx) || hH.get(xx);
+         return (null === (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.root) || void 0 === Ex ? void 0 : Ex.view) || null
+       }
+     }
+     br.styleModule = fH, br.inputHandler = VE, br.clipboardInputFilter = lE, br.clipboardOutputFilter = yE, br.scrollHandler = ME, br.focusChangeEffect = IE, br.perLineTextDirection = UE, br.exceptionSink = qE, br.updateListener = gE, br.editable = OE, br.mouseSelectionStyle = XE … [truncated]
+       combine: xx => {
+         let Ex = 5,
+           Hx = 5;
+         for (let Kx of xx) "number" == typeof Kx ? Ex = Hx = Kx : ({
+           x: Ex,
+           y: Hx
+         } = Kx);
+         return {
+ ... (2 more added lines; see GitHub link above)
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11920-L11922` → after: `L11877-L11886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11877-L11886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11877-L11886) · [Before (L11920-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11920-L11922)

```diff
- 
-       function qE(rr) {
-         return rr.end - rr.pos
+     }), br.scrollMargins = BH, br.darkTheme = hr, br.cspNonce = Kx.s.define({
+       combine: xx => xx.length ? xx[0] : ""
+     }), br.contentAttributes = sE, br.editorAttributes = CE, br.lineWrapping = br.contentAttributes.of({
+       class: "cm-lineWrapping"
+     }), br.announce = Kx.L.define();
+     const Qr = 4096,
+       nr = {};
+     class wr {
+       constructor(xx, Ex, Hx, Kx, rx, vx) {
+         this.from = xx, this.to = Ex, this.dir = Hx, this.isolates = Kx, this.fresh = rx, this.order = vx
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11924-L11926` → after: `L11888-L11896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11888-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11888-L11896) · [Before (L11924-L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11924-L11926)

```diff
- 
-       function HE(rr, Wr) {
-         return rr.path === Wr.path && !rr.prepend === !Wr.prepend && !rr.circular === !Wr.circular
+       static update(xx, Ex) {
+         if (Ex.empty && !xx.some((xx => xx.fresh))) return xx;
+         let Hx = [],
+           Kx = xx.length ? xx[xx.length - 1].dir : cE.LTR;
+         for (let rx = Math.max(0, xx.length - 10); rx < xx.length; rx++) {
+           let vx = xx[rx];
+           vx.dir != Kx || Ex.touchesRange(vx.from, vx.to) || Hx.push(new wr(Ex.mapPos(vx.from, 1), Ex.mapPos(vx.to, -1), vx.dir, vx.isolates, !1, vx.order))
+         }
+         return Hx
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11928-L11931` → after: `L11898-L12036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L11898-L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L11898-L12036) · [Before (L11928-L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11928-L11931)

```diff
- 
-       function uE(rr, Wr) {
-         return rr === Wr || rr.resolvedModule === Wr.resolvedModule || !!rr.resolvedModule && !!Wr.resolvedModule && rr.resolvedModule.isExternalLibraryImport === Wr.resolvedModule.isExternalLibraryImport && rr.resolvedModule.extension === Wr.resolvedModule.extension && rr.resolv … [truncated]
-         var or, mr
+     }
+ 
+     function Dr(xx, Ex, Hx) {
+       for (let Kx = xx.state.facet(Ex), rx = Kx.length - 1; rx >= 0; rx--) {
+         let Ex = Kx[rx],
+           vx = "function" == typeof Ex ? Ex(xx) : Ex;
+         vx && Ax(vx, Hx)
+       }
+       return Hx
+     }
+     const Fr = tx.mac ? "mac" : tx.windows ? "win" : tx.linux ? "linux" : "key";
+ 
+     function Xr(xx, Ex, Hx) {
+       return Ex.altKey && (xx = "Alt-" + xx), Ex.ctrlKey && (xx = "Ctrl-" + xx), Ex.metaKey && (xx = "Meta-" + xx), !1 !== Hx && Ex.shiftKey && (xx = "Shift-" + xx), xx
+     }
+     const qr = Kx.w.default(br.domEventHandlers({
+ ... (123 more added lines; see GitHub link above)
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11933-L11935` → after: `L12038-L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12038-L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12038-L12040) · [Before (L11933-L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11933-L11935)

```diff
- 
-       function TE(rr) {
-         return rr.resolvedModule
+       draw() {
+         let xx = document.createElement("div");
+         return xx.className = this.className, this.adjust(xx), xx
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11937-L11939` → after: `L12042-L12043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12042-L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12042-L12043) · [Before (L11937-L11939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11937-L11939)

```diff
- 
-       function YE(rr) {
-         return rr.resolvedTypeReferenceDirective
+       update(xx, Ex) {
+         return Ex.className == this.className && (this.adjust(xx), !0)
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11941-L11951` → after: `L12045-L12046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12045-L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12045-L12046) · [Before (L11941-L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11941-L11951)

```diff
- 
-       function sE(rr, Wr, or, mr, xr) {
-         var Vr;
-         const Zr = null == (Vr = Wr.getResolvedModule(rr, or, mr)) ? void 0 : Vr.alternateResult,
-           dr = Zr && (2 === FF(Wr.getCompilerOptions()) ? [wd.There_are_types_at_0_but_this_result_could_not_be_resolved_under_your_current_moduleResolution_setting_Consider_updating_to_node16_nodenext_or_bundler, [Zr]] : [wd.There_are_types_at_0_but_this_result_could_not_be_reso … [truncated]
-           Rr = dr ? mF(void 0, dr[0], ...dr[1]) : Wr.typesPackageExists(xr) ? mF(void 0, wd.If_the_0_package_actually_exposes_this_module_consider_sending_a_pull_request_to_amend_https_Colon_Slash_Slashgithub_com_SlashDefinitelyTyped_SlashDefinitelyTyped_Slashtree_Slashmaster_Sla … [truncated]
-         return Rr && (Rr.repopulateInfo = () => ({
-           moduleReference: or,
-           mode: mr,
-           packageName: xr === or ? void 0 : xr
-         })), Rr
+       adjust(xx) {
+         xx.style.left = this.left + "px", xx.style.top = this.top + "px", null != this.width && (xx.style.width = this.width + "px"), xx.style.height = this.height + "px"
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11953-L11959` → after: `L12048-L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12048-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12048-L12049) · [Before (L11953-L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11953-L11959)

```diff
- 
-       function yE(rr) {
-         const Wr = gC(rr.fileName),
-           or = rr.packageJsonScope,
-           mr = ".ts" === Wr ? ".mts" : ".js" === Wr ? ".mjs" : void 0,
-           xr = or && !or.contents.packageJsonContent.type ? mr ? mF(void 0, wd.To_convert_this_file_to_an_ECMAScript_module_change_its_file_extension_to_0_or_add_the_field_type_Colon_module_to_1, mr, rd(or.packageDirectory, "package.json")) : mF(void 0, wd.To_convert_this_file_to … [truncated]
-         return xr.repopulateInfo = () => !0, xr
+       eq(xx) {
+         return this.left == xx.left && this.top == xx.top && this.width == xx.width && this.height == xx.height && this.className == xx.className
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11961-L11983` → after: `L12051-L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12051-L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12051-L12056) · [Before (L11961-L11983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11961-L11983)

```diff
- 
-       function iE(rr) {
-         let {
-           name: Wr,
-           subModuleName: or
-         } = rr;
-         return or ? `${Wr}/${or}` : Wr
-       }
- 
-       function PE(rr) {
-         return `${iE(rr)}@${rr.version}${rr.peerDependencies??""}`
-       }
- 
-       function jE(rr, Wr) {
-         return rr === Wr || rr.resolvedTypeReferenceDirective === Wr.resolvedTypeReferenceDirective || !!rr.resolvedTypeReferenceDirective && !!Wr.resolvedTypeReferenceDirective && rr.resolvedTypeReferenceDirective.resolvedFileName === Wr.resolvedTypeReferenceDirective.resolvedFi … [truncated]
-       }
- ... (7 more removed lines; see GitHub link above)
+       static forRange(xx, Ex, Hx) {
+         if (Hx.empty) {
+           let Kx = xx.coordsAtPos(Hx.head, Hx.assoc || 1);
+           if (!Kx) return [];
+           let rx = er(xx);
+           return [new Jr(Ex, Kx.left - rx.left, Kx.top - rx.top, null, Kx.bottom - Kx.top)]
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L11985-L11991` → after: `L12058-L12081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12058-L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12058-L12081) · [Before (L11985-L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L11985-L11991)

```diff
-         return !1
-       }
- 
-       function WB(rr) {
-         return function(rr) {
-           if (!(2097152 & rr.flags)) {
-             (0 !== (262144 & rr.flags) || ht(rr, WB)) && (rr.flags |= 1048576), rr.flags |= 2097152
+         return function(xx, Ex, Hx) {
+           if (Hx.to <= xx.viewport.from || Hx.from >= xx.viewport.to) return [];
+           let Kx = Math.max(Hx.from, xx.viewport.from),
+             rx = Math.min(Hx.to, xx.viewport.to),
+             vx = xx.textDirection == cE.LTR,
+             Bx = xx.contentDOM,
+             ox = Bx.getBoundingClientRect(),
+             fx = er(xx),
+             cx = Bx.querySelector(".cm-line"),
+             Tx = cx && window.getComputedStyle(cx),
+             px = ox.left + (Tx ? parseInt(Tx.paddingLeft) + Math.min(0, parseInt(Tx.textIndent)) : 0),
+             hx = ox.right - (Tx ? parseInt(Tx.paddingRight) : 0),
+             Px = JH(xx, Kx, 1),
+             Zx = JH(xx, rx, -1),
+             jx = Px.type == Fx.Text ? Px : null,
+             Yx = Zx.type == Fx.Text ? Zx : null;
+ ... (8 more added lines; see GitHub link above)
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12009-L12047` → after: `L12084-L12086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12084-L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12084-L12086) · [Before (L12009-L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12009-L12047)

```diff
-       function VB(rr) {
-         switch (rr.kind) {
-           case 242:
-           case 270:
-           case 249:
-           case 250:
-           case 251:
-             return !0
-         }
-         return !1
-       }
- 
-       function ZB(rr, Wr) {
-         return pm.assert(rr >= 0), VR(Wr)[rr]
-       }
- 
- ... (23 more removed lines; see GitHub link above)
+           function Sx(xx, Hx, Kx, rx) {
+             return new Jr(Ex, xx - fx.left, Hx - fx.top, Math.max(0, Kx - xx), rx - Hx)
+           }
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12049-L12051` → after: `L12088-L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12088-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12088-L12096) · [Before (L12049-L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12049-L12051)

```diff
-       function XB(rr) {
-         return void 0 === rr || rr.pos === rr.end && rr.pos >= 0 && 1 !== rr.kind
-       }
+           function dx(xx) {
+             let {
+               top: Ex,
+               bottom: Hx,
+               horizontal: Kx
+             } = xx, rx = [];
+             for (let vx = 0; vx < Kx.length; vx += 2) rx.push(Sx(Kx[vx], Ex, Kx[vx + 1], Hx));
+             return rx
+           }
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12053-L12055` → after: `L12098-L12101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12098-L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12098-L12101) · [Before (L12053-L12055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12053-L12055)

```diff
-       function nB(rr) {
-         return !XB(rr)
-       }
+           function Gx(Ex, Hx, Kx) {
+             let rx = 1e9,
+               Bx = -1e9,
+               ox = [];
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12057-L12059` → after: `L12103-L12127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12103-L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12103-L12127) · [Before (L12057-L12059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12057-L12059)

```diff
-       function SB(rr, Wr) {
-         return qO(rr) ? Wr === rr.expression : iO(rr) ? Wr === rr.modifiers : TO(rr) ? Wr === rr.initializer : YO(rr) ? Wr === rr.questionToken && Hn(rr) : wc(rr) ? Wr === rr.modifiers || Wr === rr.questionToken || Wr === rr.exclamationToken || EB(rr.modifiers, Wr, Yn) : Oc(rr) ? … [truncated]
-       }
+             function fx(Ex, Hx, fx, cx, Tx) {
+               let Px = xx.coordsAtPos(Ex, Ex == Kx.to ? -2 : 2),
+                 Zx = xx.coordsAtPos(fx, fx == Kx.from ? 2 : -2);
+               Px && Zx && (rx = Math.min(Px.top, Zx.top, rx), Bx = Math.max(Px.bottom, Zx.bottom, Bx), Tx == cE.LTR ? ox.push(vx && Hx ? px : Px.left, vx && cx ? hx : Zx.right) : ox.push(!vx && cx ? px : Zx.left, !vx && Hx ? hx : Px.right))
+             }
+             let cx = null !== Ex && void 0 !== Ex ? Ex : Kx.from,
+               Tx = null !== Hx && void 0 !== Hx ? Hx : Kx.to;
+             for (let vx of xx.crx)
+               if (vx.to > cx && vx.from < Tx)
+                 for (let Kx = Math.max(vx.from, cx), rx = Math.min(vx.to, Tx);;) {
+                   let vx = xx.state.doc.lineAt(Kx);
+                   for (let Bx of xx.bidiSpans(vx)) {
+                     let xx = Bx.from + vx.from,
+                       ox = Bx.to + vx.from;
+                     if (xx >= rx) break;
+                     ox > Kx && fx(Math.max(xx, Kx), null == Ex && xx <= cx, Math.min(ox, rx), null == Hx && ox >= Tx, Bx.dir)
+ ... (9 more added lines; see GitHub link above)
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12061-L12062` → after: `L12129-L12137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12129-L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12129-L12137) · [Before (L12061-L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12061-L12062)

```diff
-       function EB(rr, Wr, or) {
-         return !(!rr || oo(Wr) || !or(Wr)) && Fr(rr, Wr)
+           function ux(xx, Ex) {
+             let Hx = ox.top + (Ex ? xx.top : xx.bottom);
+             return {
+               top: Hx,
+               bottom: Hx,
+               horizontal: []
+             }
+           }
+         }(xx, Ex, Hx)
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12065-L12069` → after: `L12141-L12145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12141-L12145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12141-L12145) · [Before (L12065-L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12065-L12069)

```diff
-       function BB(rr, Wr, or) {
-         if (void 0 === Wr || 0 === Wr.length) return rr;
-         let mr = 0;
-         for (; mr < rr.length && or(rr[mr]); ++mr);
-         return rr.splice(mr, 0, ...Wr), rr
+     function er(xx) {
+       let Ex = xx.scrollDOM.getBoundingClientRect();
+       return {
+         left: (xx.textDirection == cE.LTR ? Ex.left : Ex.right - xx.scrollDOM.clientWidth * xx.scaleX) - xx.scrollDOM.scrollLeft * xx.scaleX,
+         top: Ex.top - xx.scrollDOM.scrollTop * xx.scaleY
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12072-L12076` → after: `L12149-L12164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12149-L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12149-L12164) · [Before (L12072-L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12072-L12076)

```diff
-       function NB(rr, Wr, or) {
-         if (void 0 === Wr) return rr;
-         let mr = 0;
-         for (; mr < rr.length && or(rr[mr]); ++mr);
-         return rr.splice(mr, 0, Wr), rr
+     function mr(xx, Ex, Hx, Kx) {
+       let rx = xx.coordsAtPos(Ex, 2 * Hx);
+       if (!rx) return Kx;
+       let vx = xx.dom.getBoundingClientRect(),
+         Bx = (rx.top + rx.bottom) / 2,
+         ox = xx.posAtCoords({
+           x: vx.left + 1,
+           y: Bx
+         }),
+         fx = xx.posAtCoords({
+           x: vx.right - 1,
+           y: Bx
+         });
+       return null == ox || null == fx ? Kx : {
+         from: Math.max(Kx.from, Math.min(ox, fx)),
+         to: Math.min(Kx.to, Math.max(ox, fx))
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12078-L12080` → after: `L12166-L12172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12166-L12172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12166-L12172) · [Before (L12078-L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12078-L12080)

```diff
- 
-       function UB(rr) {
-         return jN(rr) || !!(2097152 & tB(rr))
+     }
+     class Lr {
+       constructor(xx, Ex) {
+         this.view = xx, this.layer = Ex, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
+           read: this.measure.bind(this),
+           write: this.draw.bind(this)
+         }, this.dom = xx.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), Ex.above && this.dom.classList.add("cm-layer-above"), Ex.class && this.dom.classList.add(Ex.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this. … [truncated]
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12082-L12084` → after: `L12174-L12175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12174-L12175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12174-L12175) · [Before (L12082-L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12082-L12084)

```diff
- 
-       function zB(rr, Wr) {
-         return BB(rr, Wr, jN)
+       update(xx) {
+         xx.startState.facet(Or) != xx.state.facet(Or) && this.setOrder(xx.state), (this.layer.update(xx, this.dom) || xx.geometryChanged) && (this.scale(), xx.view.requestMeasure(this.measureReq))
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12086-L12088` → after: `L12177-L12178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12177-L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12177-L12178) · [Before (L12086-L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12086-L12088)

```diff
- 
-       function DB(rr, Wr) {
-         return BB(rr, Wr, UB)
+       docViewUpdate(xx) {
+         !1 !== this.layer.updateOnDocViewUpdate && xx.requestMeasure(this.measureReq)
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12090-L12092` → after: `L12180-L12184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12180-L12184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12180-L12184) · [Before (L12090-L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12090-L12092)

```diff
- 
-       function pB(rr, Wr) {
-         return NB(rr, Wr, jN)
+       setOrder(xx) {
+         let Ex = 0,
+           Hx = xx.facet(Or);
+         for (; Ex < Hx.length && Hx[Ex] != this.layer;) Ex++;
+         this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - Ex)
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12094-L12096` → after: `L12186-L12187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12186-L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12186-L12187) · [Before (L12094-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12094-L12096)

```diff
- 
-       function KB(rr, Wr) {
-         return NB(rr, Wr, UB)
+       measure() {
+         return this.layer.markers(this.view)
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12098-L12102` → after: `L12189-L12208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12189-L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12189-L12208) · [Before (L12098-L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12098-L12102)

```diff
- 
-       function LB(rr, Wr, or) {
-         if (47 === rr.charCodeAt(Wr + 1) && Wr + 2 < or && 47 === rr.charCodeAt(Wr + 2)) {
-           const mr = rr.substring(Wr, or);
-           return !!(ZU.test(mr) || gU.test(mr) || XU.test(mr) || dU.test(mr) || RU.test(mr) || nU.test(mr))
+       scale() {
+         let {
+           scaleX: xx,
+           scaleY: Ex
+         } = this.view;
+         xx == this.scaleX && Ex == this.scaleY || (this.scaleX = xx, this.scaleY = Ex, this.dom.style.transform = `scale(${1/xx}, ${1/Ex})`)
+       }
+       draw(xx) {
+         if (xx.length != this.drawn.length || xx.some(((xx, Ex) => {
+             return Hx = xx, Kx = this.drawn[Ex], !(Hx.constructor == Kx.constructor && Hx.eq(Kx));
+             var Hx, Kx
+           }))) {
+           let Ex = this.dom.firstChild,
+             Hx = 0;
+           for (let Kx of xx) Kx.update && Ex && Kx.constructor && this.drawn[Hx].constructor && Kx.update(Ex, this.drawn[Hx]) ? (Ex = Ex.nextSibling, Hx++) : this.dom.insertBefore(Kx.draw(), Ex);
+           for (; Ex;) {
+ ... (4 more added lines; see GitHub link above)
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12106-L12108` → after: `L12211-L12212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12211-L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12211-L12212) · [Before (L12106-L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12106-L12108)

```diff
- 
-       function lB(rr, Wr) {
-         return 42 === rr.charCodeAt(Wr + 1) && 33 === rr.charCodeAt(Wr + 2)
+       destroy() {
+         this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12111-L12121` → after: `L12217-L12359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12217-L12359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12217-L12359) · [Before (L12111-L12121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12111-L12121)

```diff
-       function QB(rr, Wr) {
-         const or = new Map(Wr.map((Wr => [`${gR(rr,Wr.range.end).line}`, Wr]))),
-           mr = new Map;
-         return {
-           getUnusedExpectations: function() {
-             return eW(or.entries()).filter((rr => {
-               let [Wr, or] = rr;
-               return 0 === or.type && !mr.get(Wr)
-             })).map((rr => {
-               let [Wr, or] = rr;
-               return or
+     function Wr(xx) {
+       return [zE.define((Ex => new Lr(Ex, xx))), Or.of(xx)]
+     }
+     const ir = Kx.s.define({
+       combine: xx => (0, Kx.bb)(xx, {
+         cursorBlinkRate: 1200,
+         drawRangeCursor: !0,
+         iosSelectionHandles: !0
+       }, {
+         cursorBlinkRate: (xx, Ex) => Math.min(xx, Ex),
+         drawRangeCursor: (xx, Ex) => xx || Ex
+       })
+     });
+ 
+     function zr() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+ ... (127 more added lines; see GitHub link above)
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12124-L12126` → after: `L12362-L12369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12362-L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12362-L12369) · [Before (L12124-L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12124-L12126)

```diff
-           markUsed: function(rr) {
-             if (!or.has(`${rr}`)) return !1;
-             return mr.set(`${rr}`, !0), !0
+           dragleave(xx) {
+             xx.target != this.view.contentDOM && this.view.contentDOM.contains(xx.relatedTarget) || this.setDropPos(null)
+           },
+           dragend() {
+             this.setDropPos(null)
+           },
+           drop() {
+             this.setDropPos(null)
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12129` → after: `L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12372) · [Before (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12129)

```diff
-       }
+       });
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12131-L12138` → after: `L12374-L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12374-L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12374-L12401) · [Before (L12131-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12131-L12138)

```diff
-       function FB(rr, Wr, or) {
-         if (XB(rr)) return rr.pos;
-         if (xE(rr) || 12 === rr.kind) return pR((Wr ?? oB(rr)).text, rr.pos, !1, !0);
-         if (or && gE(rr)) return FB(rr.jsDoc[0], Wr);
-         if (353 === rr.kind) {
-           Wr ?? (Wr = oB(rr));
-           const mr = zW(fb(rr, Wr));
-           if (mr) return FB(mr, Wr, or)
+     function vv() {
+       return [Kv, rv]
+     }
+ 
+     function Bv(xx, Ex, Hx, Kx, rx) {
+       Ex.lastIndex = 0;
+       for (let vx, Bx = xx.iterRange(Hx, Kx), ox = Hx; !Bx.next().done; ox += Bx.value.length)
+         if (!Bx.lineBreak)
+           for (; vx = Ex.exec(Bx.value);) rx(ox + vx.index, vx)
+     }
+     class ov {
+       constructor(xx) {
+         const {
+           regexp: Ex,
+           decoration: Hx,
+           decorate: Kx,
+ ... (12 more added lines; see GitHub link above)
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12140` → after: `L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12403) · [Before (L12140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12140)

```diff
-         return pR((Wr ?? oB(rr)).text, rr.pos, !1, !1, Lz(rr))
+         this.boundary = rx, this.maxLength = vx
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12142-L12145` → after: `L12405-L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12405-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12405-L12427) · [Before (L12142-L12145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12142-L12145)

```diff
- 
-       function aB(rr, Wr) {
-         const or = !XB(rr) && mt(rr) ? Lr(rr.modifiers, uO) : void 0;
-         return or ? pR((Wr || oB(rr)).text, or.end) : FB(rr, Wr)
+       createDeco(xx) {
+         let Ex = new Kx.A,
+           Hx = Ex.add.bind(Ex);
+         for (let {
+             from: Kx,
+             to: rx
+           }
+           of
+           function(xx, Ex) {
+             let Hx = xx.crx;
+             if (1 == Hx.length && Hx[0].from == xx.viewport.from && Hx[0].to == xx.viewport.to) return Hx;
+             let Kx = [];
+             for (let {
+                 from: rx,
+                 to: vx
+               }
+ ... (7 more added lines; see GitHub link above)
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12147-L12150` → after: `L12429-L12470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12429-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12429-L12470) · [Before (L12147-L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12147-L12150)

```diff
- 
-       function CB(rr, Wr) {
-         const or = !XB(rr) && mt(rr) && rr.modifiers ? lW(rr.modifiers) : void 0;
-         return or ? pR((Wr || oB(rr)).text, or.end) : FB(rr, Wr)
+       updateDeco(xx, Ex) {
+         let Hx = 1e9,
+           Kx = -1;
+         return xx.docChanged && xx.changes.iterChanges(((Ex, rx, vx, Bx) => {
+           Bx >= xx.view.viewport.from && vx <= xx.view.viewport.to && (Hx = Math.min(vx, Hx), Kx = Math.max(Bx, Kx))
+         })), xx.viewportMoved || Kx - Hx > 1e3 ? this.createDeco(xx.view) : Kx > -1 ? this.updateRange(xx.view, Ex.map(xx.changes), Hx, Kx) : Ex
+       }
+       updateRange(xx, Ex, Hx, Kx) {
+         for (let rx of xx.crx) {
+           let vx = Math.max(rx.from, Hx),
+             Bx = Math.min(rx.to, Kx);
+           if (Bx >= vx) {
+             let Hx = xx.state.doc.lineAt(vx),
+               Kx = Hx.to < Bx ? xx.state.doc.lineAt(Bx) : Hx,
+               ox = Math.max(rx.from, Hx.from),
+               fx = Math.min(rx.to, Kx.to);
+ ... (26 more added lines; see GitHub link above)
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12152-L12155` → after: `L12472-L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12472-L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12472-L12513) · [Before (L12152-L12155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12152-L12155)

```diff
- 
-       function AB(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         return hB(rr.text, Wr, or)
+     }
+     const fv = null != /x/.unicode ? "gu" : "g",
+       cv = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", fv),
+       Tv = {
+         0: "null",
+         7: "bell",
+         8: "backspace",
+         10: "newline",
+         11: "vertical tab",
+         13: "carriage return",
+         27: "escape",
+         8203: "zero width space",
+         8204: "zero width non-joiner",
+         8205: "zero width joiner",
+         8206: "left-to-right mark",
+         8207: "right-to-left mark",
+ ... (26 more added lines; see GitHub link above)
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12158-L12159` → after: `L12517-L12569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12517-L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12517-L12569) · [Before (L12158-L12159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12158-L12159)

```diff
-       function fB(rr) {
-         return !!(Vc(rr) && rr.exportClause && Wc(rr.exportClause) && kB(rr.exportClause.name))
+     function Pv() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [hv.of(xx), Zv || (Zv = zE.fromClass(class {
+         constructor(xx) {
+           this.view = xx, this.mK = Xx.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(xx.state.facet(hv)), this.mK = this.decorator.createDeco(xx)
+         }
+         makeDecorator(xx) {
+           return new ov({
+             regexp: xx.specialChars,
+             decoration: (Ex, Hx, rx) => {
+               let {
+                 doc: vx
+               } = Hx.state, Bx = (0, Kx.Y)(Ex[0], 0);
+               if (9 == Bx) {
+                 let xx = vx.lineAt(rx),
+                   Ex = Hx.state.tabSize,
+ ... (37 more added lines; see GitHub link above)
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12161-L12163` → after: `L12571-L12572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12571-L12572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12571-L12572) · [Before (L12161-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12161-L12163)

```diff
- 
-       function wB(rr) {
-         return 11 === rr.kind ? rr.text : vg(rr.escapedText)
+       ignoreEvent() {
+         return !1
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12165-L12167` → after: `L12574-L12577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12574-L12577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12574-L12577) · [Before (L12165-L12167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12165-L12167)

```diff
- 
-       function OB(rr) {
-         return 11 === rr.kind ? Ig(rr.text) : rr.escapedText
+     }
+     class Yv extends Dx {
+       constructor(xx) {
+         super(), this.width = xx
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12169-L12171` → after: `L12579-L12580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12579-L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12579-L12580) · [Before (L12169-L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12169-L12171)

```diff
- 
-       function kB(rr) {
-         return "default" === (11 === rr.kind ? rr.text : rr.escapedText)
+       eq(xx) {
+         return xx.width == this.width
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12173-L12180` → after: `L12582-L12584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12582-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12582-L12584) · [Before (L12173-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12173-L12180)

```diff
- 
-       function hB(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (XB(Wr)) return "";
-         let mr = rr.substring(or ? Wr.pos : pR(rr, Wr.pos), Wr.end);
-         return function(rr) {
-           return !!Gg(rr, Gc)
-         }(Wr) && (mr = mr.split(/\r\n|\n|\r/).map((rr => rr.replace(/^\s*\*/, "").trimStart())).join("\n")), mr
+       toDOM() {
+         let xx = document.createElement("span");
+         return xx.textContent = "\t", xx.className = "cm-tab", xx.style.width = this.width + "px", xx
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12182-L12185` → after: `L12586-L12587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12586-L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12586-L12587) · [Before (L12182-L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12182-L12185)

```diff
- 
-       function cB(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return AB(oB(rr), rr, Wr)
+       ignoreEvent() {
+         return !1
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12188-L12189` → after: `L12591-L12635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12591-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12591-L12635) · [Before (L12188-L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12188-L12189)

```diff
-       function bB(rr) {
-         return rr.pos
+     function Sv() {
+       return Gv
+     }
+     const dv = Xx.line({
+         class: "cm-activeLine"
+       }),
+       Gv = zE.fromClass(class {
+         constructor(xx) {
+           this.mK = this.getDeco(xx)
+         }
+         update(xx) {
+           (xx.docChanged || xx.selectionSet) && (this.mK = this.getDeco(xx.view))
+         }
+         getDeco(xx) {
+           let Ex = -1,
+             Hx = [];
+ ... (29 more added lines; see GitHub link above)
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12191-L12193` → after: `L12637-L12638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12637-L12638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12637-L12638) · [Before (L12191-L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12191-L12193)

```diff
- 
-       function GB(rr, Wr) {
-         return AW(rr, Wr, bB, Co)
+       ignoreEvent() {
+         return !1
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12196-L12199` → after: `L12642-L12741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12642-L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12642-L12741) · [Before (L12196-L12199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12196-L12199)

```diff
-       function tB(rr) {
-         const Wr = rr.emitNode;
-         return Wr && Wr.flags || 0
-       }
+     function av(xx) {
+       let Ex = zE.fromClass(class {
+         constructor(Ex) {
+           this.view = Ex, this.placeholder = xx ? Xx.set([Xx.widget({
+             widget: new uv(xx),
+             side: 1
+           }).range(0)]) : Xx.none
+         }
+         get mK() {
+           return this.view.state.doc.length ? Xx.none : this.placeholder
+         }
+       }, {
+         mK: xx => xx.mK
+       });
+       return "string" == typeof xx ? [Ex, br.contentAttributes.of({
+         "aria-placeholder": xx
+ ... (84 more added lines; see GitHub link above)
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12201-L12400` → after: `L12743-L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12743-L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12743-L12762) · [Before (L12201-L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12201-L12400)

```diff
-       function eB(rr) {
-         const Wr = rr.emitNode;
-         return Wr && Wr.internalFlags || 0
-       }
-       var IB = Do((() => new Map(Object.entries({
-           Array: new Map(Object.entries({
-             es2015: ["find", "findIndex", "fill", "copyWithin", "entries", "keys", "values"],
-             es2016: ["includes"],
-             es2019: ["flat", "flatMap"],
-             es2022: ["at"],
-             es2023: ["findLastIndex", "findLast", "toReversed", "toSorted", "toSpliced", "with"]
-           })),
-           Iterator: new Map(Object.entries({
-             es2015: gr
-           })),
-           AsyncIterator: new Map(Object.entries({
- ... (184 more removed lines; see GitHub link above)
+     function wv() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         [Ex, Hx] = Qv[xx.key || "Alt"],
+         Kx = zE.fromClass(class {
+           constructor(xx) {
+             this.view = xx, this.isDown = !1
+           }
+           set(xx) {
+             this.isDown != xx && (this.isDown = xx, this.view.update([]))
+           }
+         }, {
+           eventObservers: {
+             keydown(xx) {
+               this.set(xx.keyCode == Ex || Hx(xx))
+             },
+             keyup(xx) {
+ ... (4 more added lines; see GitHub link above)
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12409-L12423` → after: `L12765-L12799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12765-L12799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12765-L12799) · [Before (L12409-L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12409-L12423)

```diff
-           case 15:
-           case 16:
-           case 17:
-           case 18: {
-             const Wr = 1 & or || 16777216 & tB(rr) ? UK : DK,
-               mr = rr.rawText ?? dK(Wr(rr.text, 96));
-             switch (rr.kind) {
-               case 15:
-                 return "`" + mr + "`";
-               case 16:
-                 return "`" + mr + "${";
-               case 17:
-                 return "}" + mr + "${";
-               case 18:
-                 return "}" + mr + "`"
+         });
+       return [Kx, br.contentAttributes.of((xx => {
+         var Ex;
+         return (null === (Ex = xx.plugin(Kx)) || void 0 === Ex ? void 0 : Ex.isDown) ? nv : null
+       }))]
+     }
+     const Dv = "-10000px";
+     class Fv {
+       constructor(xx, Ex, Hx, Kx) {
+         this.facet = Ex, this.createTooltipView = Hx, this.removeTooltipView = Kx, this.input = xx.state.facet(Ex), this.tooltips = this.input.filter((xx => xx));
+         let rx = null;
+         this.tooltipViews = this.tooltips.map((xx => rx = Hx(xx, rx)))
+       }
+       update(xx, Ex) {
+         var Hx;
+         let Kx = xx.state.facet(this.facet),
+ ... (19 more added lines; see GitHub link above)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12433-L12441` → after: `L12803-L12804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12803-L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12803-L12804) · [Before (L12433-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12433-L12441)

```diff
-         return pm.fail(`Literal kind '${rr.kind}' not accounted for.`)
-       }
- 
-       function JB(rr) {
-         return xo(rr) ? `"${UK(rr)}"` : "" + rr
-       }
- 
-       function qB(rr) {
-         return TZ(rr).replace(/^(\d)/, "_$1").replace(/\W/g, "_")
+         for (let ox of this.tooltipViews) vx.indexOf(ox) < 0 && (this.removeTooltipView(ox), null === (Hx = ox.destroy) || void 0 === Hx || Hx.call(ox));
+         return Ex && (Bx.forEach(((xx, Hx) => Ex[Hx] = xx)), Ex.length = Bx.length), this.input = Kx, this.tooltips = rx, this.tooltipViews = vx, !0
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12444-L12450` → after: `L12808-L12814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R12808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L12808-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L12808-L12814) · [Before (L12444-L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12444-L12450)

```diff
-       function HB(rr) {
-         return 0 !== (7 & Og(rr)) || uB(rr)
-       }
- 
-       function uB(rr) {
-         const Wr = Tp(rr);
-         return 261 === Wr.kind && 300 === Wr.parent.kind
+     function Xv(xx) {
+       let Ex = xx.dom.ownerDocument.documentElement;
+       return {
+         top: 0,
+         left: 0,
+         bottom: Ex.clientHeight,
+         right: Ex.clientWidth
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12453-L12454` → after: `L13006-L13084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13006-L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13006-L13084) · [Before (L12453-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12453-L12454)

```diff
-       function TB(rr) {
-         return Mh(rr) && (11 === rr.name.kind || PB(rr))
+     function Iv(xx, Ex) {
+       let Hx = parseInt(xx.style.left, 10);
+       (isNaN(Hx) || Math.abs(Ex - Hx) > 1) && (xx.style.left = Ex + "px")
+     }
+     const lv = br.baseTheme({
+         ".cm-tooltip": {
+           zIndex: 500,
+           boxSizing: "border-box"
+         },
+         "&light .cm-tooltip": {
+           border: "1px solid #bbb",
+           backgroundColor: "#f5f5f5"
+         },
+         "&light .cm-tooltip-section:not(:first-child)": {
+           borderTop: "1px solid #bbb"
+         },
+ ... (63 more added lines; see GitHub link above)
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12456-L12458` → after: `L13086-L13087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13086-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13086-L13087) · [Before (L12456-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12456-L12458)

```diff
- 
-       function YB(rr) {
-         return Mh(rr) && 11 === rr.name.kind
+       constructor(xx) {
+         this.view = xx, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Fv(xx, kv, ((xx, Ex) => this.createHostedView(xx, Ex)), (xx => xx.dom.remove()))
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12460-L12462` → after: `L13089-L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13089-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13089-L13091) · [Before (L12460-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12460-L12462)

```diff
- 
-       function sB(rr) {
-         return Mh(rr) && RO(rr.name)
+       createHostedView(xx, Ex) {
+         let Hx = xx.create(this.view);
+         return Hx.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Hx.dom, Ex ? Ex.dom.nextSibling : this.dom.firstChild), this.mounted && Hx.mount && Hx.mount(this.view), Hx
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12464-L12467` → after: `L13093-L13095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13093-L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13093-L13095) · [Before (L12464-L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12464-L12467)

```diff
- 
-       function yB(rr) {
-         return !!(Wr = rr.valueDeclaration) && 268 === Wr.kind && !Wr.body;
-         var Wr
+       mount(xx) {
+         for (let Ex of this.manager.tooltipViews) Ex.mount && Ex.mount(xx);
+         this.mounted = !0
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12469-L12471` → after: `L13097-L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13097-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13097-L13098) · [Before (L12469-L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12469-L12471)

```diff
- 
-       function iB(rr) {
-         return 308 === rr.kind || 268 === rr.kind || bn(rr)
+       positioned(xx) {
+         for (let Ex of this.manager.tooltipViews) Ex.positioned && Ex.positioned(xx)
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12473-L12475` → after: `L13100-L13101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13100-L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13100-L13101) · [Before (L12473-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12473-L12475)

```diff
- 
-       function PB(rr) {
-         return !!(2048 & rr.flags)
+       update(xx) {
+         this.manager.update(xx)
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12477-L12479` → after: `L13103-L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13103-L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13103-L13105) · [Before (L12477-L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12477-L12479)

```diff
- 
-       function jB(rr) {
-         return TB(rr) && rN(rr)
+       destroy() {
+         var xx;
+         for (let Ex of this.manager.tooltipViews) null === (xx = Ex.destroy) || void 0 === xx || xx.call(Ex)
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12481-L12487` → after: `L13107-L13113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13107-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13107-L13113) · [Before (L12481-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12481-L12487)

```diff
- 
-       function rN(rr) {
-         switch (rr.parent.kind) {
-           case 308:
-             return vt(rr.parent);
-           case 269:
-             return TB(rr.parent.parent) && cc(rr.parent.parent.parent) && !vt(rr.parent.parent.parent)
+       passProp(xx) {
+         let Ex;
+         for (let Hx of this.manager.tooltipViews) {
+           let Kx = Hx[xx];
+           if (void 0 !== Kx)
+             if (void 0 === Ex) Ex = Kx;
+             else if (Ex !== Kx) return
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12489` → after: `L13115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13115) · [Before (L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12489)

```diff
-         return !1
+         return Ex
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12491-L12494` → after: `L13117-L13118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13117-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13117-L13118) · [Before (L12491-L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12491-L12494)

```diff
- 
-       function WN(rr) {
-         var Wr;
-         return null == (Wr = rr.declarations) ? void 0 : Wr.find((rr => !jB(rr) && !(Mh(rr) && PB(rr))))
+       get offset() {
+         return this.passProp("offset")
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12496-L12499` → after: `L13120-L13121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13120-L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13120-L13121) · [Before (L12496-L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12496-L12499)

```diff
- 
-       function oN(rr, Wr) {
-         return vt(rr) || (1 === (or = QF(Wr)) || 100 <= or && or <= 199) && !!rr.commonJsModuleIndicator;
-         var or
+       get getCoords() {
+         return this.passProp("getCoords")
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12501-L12512` → after: `L13123-L13124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13123-L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13123-L13124) · [Before (L12501-L12512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12501-L12512)

```diff
- 
-       function mN(rr, Wr) {
-         switch (rr.scriptKind) {
-           case 1:
-           case 3:
-           case 2:
-           case 4:
-             break;
-           default:
-             return !1
-         }
-         return !rr.isDeclarationFile && (!!uF(Wr, "alwaysStrict") || (!!ib(rr.statements) || !(!vt(rr) && !CF(Wr))))
+       get overlap() {
+         return this.passProp("overlap")
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12514-L12516` → after: `L13126-L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13126-L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13126-L13127) · [Before (L12514-L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12514-L12516)

```diff
- 
-       function xN(rr) {
-         return !!(33554432 & rr.flags) || aL(rr, 128)
+       get resize() {
+         return this.passProp("resize")
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12518-L12541` → after: `L13129-L13192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13129-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13129-L13192) · [Before (L12518-L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12518-L12541)

```diff
- 
-       function VN(rr, Wr) {
-         switch (rr.kind) {
-           case 308:
-           case 270:
-           case 300:
-           case 268:
-           case 249:
-           case 250:
-           case 251:
-           case 177:
-           case 175:
-           case 178:
-           case 179:
-           case 263:
-           case 219:
- ... (8 more removed lines; see GitHub link above)
+     }
+     const Jv = Uv.compute([kv], (xx => {
+       let Ex = xx.facet(kv);
+       return 0 === Ex.length ? null : {
+         pos: Math.min(...Ex.map((xx => xx.pos))),
+         end: Math.max(...Ex.map((xx => {
+           var Ex;
+           return null !== (Ex = xx.end) && void 0 !== Ex ? Ex : xx.pos
+         }))),
+         create: Mv.create,
+         above: Ex[0].above,
+         arrow: Ex.some((xx => xx.arrow))
+       }
+     }));
+     class ev {
+       constructor(xx, Ex, Hx, Kx, rx) {
+ ... (48 more added lines; see GitHub link above)
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12543-L12552` → after: `L13194-L13197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13194-L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13194-L13197) · [Before (L12543-L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12543-L12552)

```diff
- 
-       function ZN(rr) {
-         switch (pm.type(rr), rr.kind) {
-           case 339:
-           case 347:
-           case 324:
-             return !0;
-           default:
-             return dN(rr)
-         }
+       get tooltip() {
+         let xx = this.view.plugin(Vv),
+           Ex = xx ? xx.manager.tooltips.findIndex((xx => xx.create == Mv.create)) : -1;
+         return Ex > -1 ? xx.manager.tooltipViews[Ex] : null
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12554-L12578` → after: `L13199-L13238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13199-L13238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13199-L13238) · [Before (L12554-L12578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12554-L12578)

```diff
- 
-       function dN(rr) {
-         switch (pm.type(rr), rr.kind) {
-           case 180:
-           case 181:
-           case 174:
-           case 182:
-           case 185:
-           case 186:
-           case 318:
-           case 264:
-           case 232:
-           case 265:
-           case 266:
-           case 346:
-           case 263:
- ... (9 more removed lines; see GitHub link above)
+       mousemove(xx) {
+         var Ex, Hx;
+         this.lastMove = {
+           x: xx.clientX,
+           y: xx.clientY,
+           target: xx.target,
+           time: Date.now()
+         }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
+         let {
+           active: Kx,
+           tooltip: rx
+         } = this;
+         if (Kx.length && rx && ! function(xx, Ex) {
+             let Hx, {
+               left: Kx,
+               right: rx,
+ ... (24 more added lines; see GitHub link above)
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12581-L12588` → after: `L13241-L13252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13241-L13252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13241-L13252) · [Before (L12581-L12588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12581-L12588)

```diff
- 
-       function RN(rr) {
-         switch (rr.kind) {
-           case 273:
-           case 272:
-             return !0;
-           default:
-             return !1
+       mouseleave(xx) {
+         clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
+         let {
+           active: Ex
+         } = this;
+         if (Ex.length) {
+           let {
+             tooltip: Ex
+           } = this;
+           Ex && Ex.dom.contains(xx.relatedTarget) ? this.watchTooltipLeave(Ex.dom) : this.view.dispatch({
+             effects: this.setHover.of([])
+           })
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12591-L12593` → after: `L13255-L13261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13255-L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13255-L13261) · [Before (L12591-L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12591-L12593)

```diff
- 
-       function gN(rr) {
-         return RN(rr) || az(rr)
+       watchTooltipLeave(xx) {
+         let Ex = Hx => {
+           xx.removeEventListener("mouseleave", Ex), this.active.length && !this.view.dom.contains(Hx.relatedTarget) && this.view.dispatch({
+             effects: this.setHover.of([])
+           })
+         };
+         xx.addEventListener("mouseleave", Ex)
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12595-L12597` → after: `L13263-L13264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13263-L13264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13263-L13264) · [Before (L12595-L12597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12595-L12597)

```diff
- 
-       function XN(rr) {
-         return RN(rr) || fz(rr)
+       destroy() {
+         clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12600-L12614` → after: `L13269-L13344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13269-L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13269-L13344) · [Before (L12600-L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12600-L12614)

```diff
-       function nN(rr) {
-         switch (rr.kind) {
-           case 273:
-           case 272:
-           case 244:
-           case 264:
-           case 263:
-           case 268:
-           case 266:
-           case 265:
-           case 267:
-             return !0;
-           default:
-             return !1
-         }
+     function Lv(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Hx = Kx.L.define(),
+         rx = Kx.P.define({
+           create: () => [],
+           update(xx, rx) {
+             if (xx.length && (Ex.hideOnChange && (rx.docChanged || rx.selection) ? xx = [] : Ex.hideOn && (xx = xx.filter((xx => !Ex.hideOn(rx, xx)))), rx.docChanged)) {
+               let Ex = [];
+               for (let Hx of xx) {
+                 let xx = rx.changes.mapPos(Hx.pos, -1, Kx.v.TrackDel);
+                 if (null != xx) {
+                   let Kx = Object.assign(Object.create(null), Hx);
+                   Kx.pos = xx, null != Kx.end && (Kx.end = rx.changes.mapPos(Kx.end)), Ex.push(Kx)
+                 }
+               }
+               xx = Ex
+ ... (60 more added lines; see GitHub link above)
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12616-L12618` → after: `L13346-L13347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13346-L13347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13346-L13347) · [Before (L12616-L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12616-L12618)

```diff
- 
-       function SN(rr) {
-         return EN(rr) || Mh(rr) || Ck(rr) || yN(rr)
+       destroy() {
+         this.top.sync([]), this.bottom.sync([])
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12621-L12622` → after: `L13431-L13457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13431-L13457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13431-L13457) · [Before (L12621-L12622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12621-L12622)

```diff
-       function EN(rr) {
-         return RN(rr) || Vc(rr)
+           function Bx(Ex) {
+             vx.contains(vx.ownerDocument.activeElement) && xx.focus(), Hx(Ex)
+           }
+           return vx.classList.add("cm-dialog"), {
+             dom: vx,
+             top: Ex.top,
+             mount: () => {
+               if (Ex.focus) {
+                 let xx;
+                 xx = "string" == typeof Ex.focus ? Kx.querySelector(Ex.focus) : Kx.querySelector("input") || Kx.querySelector("button"), xx && "select" in xx ? xx.select() : xx && "focus" in xx && xx.focus()
+               }
+             }
+           }
+         }(xx, Ex, Hx);
+       xx.state.field(HB, !1) ? xx.dispatch({
+         effects: KB.of(vx)
+ ... (11 more added lines; see GitHub link above)
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12624-L12626` → after: `L13459-L13472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13459-L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13459-L13472) · [Before (L12624-L12626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12624-L12626)

```diff
- 
-       function BN(rr) {
-         return Gg(rr.parent, (rr => !!(1 & yJ(rr))))
+     }
+     const HB = Kx.P.define({
+         create: () => [],
+         update(xx, Ex) {
+           for (let Hx of Ex.effects) Hx.is(KB) ? xx = [Hx.value].concat(xx) : Hx.is(rB) && (xx = xx.filter((xx => xx != Hx.value)));
+           return xx
+         },
+         provide: xx => xB.computeN([xx], (Ex => Ex.field(xx)))
+       }),
+       KB = Kx.L.define(),
+       rB = Kx.L.define();
+     class vB extends Kx.H {
+       compare(xx) {
+         return this == xx || this.constructor == xx.constructor && this.eq(xx)
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12628-L12630` → after: `L13474-L13475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13474-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13474-L13475) · [Before (L12628-L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12628-L12630)

```diff
- 
-       function NN(rr) {
-         return Gg(rr.parent, (rr => VN(rr, rr.parent)))
+       eq(xx) {
+         return !1
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12633-L12635` → after: `L13497-L13574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13497-L13574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13497-L13574) · [Before (L12633-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12633-L12635)

```diff
-       function UN(rr, Wr) {
-         let or = NN(rr);
-         for (; or;) Wr(or), or = NN(or)
+     function TB(xx) {
+       return [hB(), cB.of({
+         ...fB,
+         ...xx
+       })]
+     }
+     const pB = Kx.s.define({
+       combine: xx => xx.some((xx => xx))
+     });
+ 
+     function hB(xx) {
+       let Ex = [PB];
+       return xx && !1 === xx.fixed && Ex.push(pB.of(!0)), Ex
+     }
+     const PB = zE.fromClass(class {
+       constructor(xx) {
+ ... (62 more added lines; see GitHub link above)
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12638-L12640` → after: `L13596-L13598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13596-L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13596-L13598) · [Before (L12638-L12640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12638-L12640)

```diff
-       function zN(rr) {
-         return rr && 0 !== qE(rr) ? cB(rr) : "(Missing)"
-       }
+     function ZB(xx) {
+       return Array.isArray(xx) ? xx : [xx]
+     }
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12642-L12643` → after: `L13600-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13600-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13600-L13605) · [Before (L12642-L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12642-L12643)

```diff
-       function DN(rr) {
-         return rr.declaration ? zN(rr.declaration.parameters[0].name) : void 0
+     function jB(xx, Ex, Hx) {
+       for (; xx.value && xx.from <= Hx;) xx.from == Hx && Ex.push(xx.value), xx.next()
+     }
+     class YB {
+       constructor(xx, Ex, Hx) {
+         this.gutter = xx, this.height = Hx, this.i = 0, this.cursor = Kx.D.iter(xx.markers, Ex.from)
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12645-L12647` → after: `L13607-L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13607-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13607-L13655) · [Before (L12645-L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12645-L12647)

```diff
- 
-       function pN(rr) {
-         return 168 === rr.kind && !fp(rr.expression)
+       addElement(xx, Ex, Hx) {
+         let {
+           gutter: Kx
+         } = this, rx = (Ex.top - this.height) / xx.scaleY, vx = Ex.height / xx.scaleY;
+         if (this.i == Kx.elements.length) {
+           let Ex = new dB(xx, vx, rx, Hx);
+           Kx.elements.push(Ex), Kx.dom.appendChild(Ex.dom)
+         } else Kx.elements[this.i].update(xx, vx, rx, Hx);
+         this.height = Ex.bottom, this.i++
+       }
+       line(xx, Ex, Hx) {
+         let Kx = [];
+         jB(this.cursor, Kx, Ex.from), Hx.length && (Kx = Kx.concat(Hx));
+         let rx = this.gutter.config.lineMarker(xx, Ex, Kx);
+         rx && Kx.unshift(rx);
+         let vx = this.gutter;
+ ... (33 more added lines; see GitHub link above)
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12649-L12666` → after: `L13657-L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13657-L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13657-L13661) · [Before (L12649-L12666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12649-L12666)

```diff
- 
-       function KN(rr) {
-         var Wr;
-         switch (rr.kind) {
-           case 80:
-           case 81:
-             return (null == (Wr = rr.emitNode) ? void 0 : Wr.autoGenerate) ? void 0 : rr.escapedText;
-           case 11:
-           case 9:
-           case 10:
-           case 15:
-             return Ig(rr.text);
-           case 168:
-             return fp(rr.expression) ? Ig(rr.expression.text) : void 0;
-           case 296:
-             return BA(rr);
- ... (2 more removed lines; see GitHub link above)
+       update(xx) {
+         let Ex = this.markers;
+         if (this.markers = ZB(this.config.markers(xx.view)), this.spacer && this.config.updateSpacer) {
+           let Ex = this.config.updateSpacer(this.spacer.markers[0], xx);
+           Ex != this.spacer.markers[0] && this.spacer.update(xx.view, 0, 0, [Ex])
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12669-L12671` → after: `L13666-L13667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13666-L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13666-L13667) · [Before (L12669-L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12669-L12671)

```diff
- 
-       function LN(rr) {
-         return pm.checkDefined(KN(rr))
+       destroy() {
+         for (let xx of this.elements) xx.destroy()
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12673-L12690` → after: `L13669-L13708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13669-L13708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13669-L13708) · [Before (L12673-L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12673-L12690)

```diff
- 
-       function lN(rr) {
-         switch (rr.kind) {
-           case 110:
-             return "this";
-           case 81:
-           case 80:
-             return 0 === qE(rr) ? Mg(rr) : cB(rr);
-           case 167:
-             return lN(rr.left) + "." + lN(rr.right);
-           case 212:
-             return aO(rr.name) || CO(rr.name) ? lN(rr.expression) + "." + lN(rr.name) : pm.assertNever(rr.name);
-           case 312:
-             return lN(rr.left) + "#" + lN(rr.right);
-           case 296:
-             return lN(rr.namespace) + ":" + lN(rr.name);
- ... (2 more removed lines; see GitHub link above)
+     }
+     class dB {
+       constructor(xx, Ex, Hx, Kx) {
+         this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(xx, Ex, Hx, Kx)
+       }
+       update(xx, Ex, Hx, Kx) {
+         this.height != Ex && (this.height = Ex, this.dom.style.height = Ex + "px"), this.above != Hx && (this.dom.style.marginTop = (this.above = Hx) ? Hx + "px" : ""),
+           function(xx, Ex) {
+             if (xx.length != Ex.length) return !1;
+             for (let Hx = 0; Hx < xx.length; Hx++)
+               if (!xx[Hx].compare(Ex[Hx])) return !1;
+             return !0
+           }(this.markers, Kx) || this.setMarkers(xx, Kx)
+       }
+       setMarkers(xx, Ex) {
+         let Hx = "cm-gutterElement",
+ ... (24 more added lines; see GitHub link above)
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12693-L12697` → after: `L13712-L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13712-L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13712-L13713) · [Before (L12693-L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12693-L12697)

```diff
- 
-       function QN(rr, Wr) {
-         const or = oB(rr);
-         for (var mr = arguments.length, xr = new Array(mr > 2 ? mr - 2 : 0), Vr = 2; Vr < mr; Vr++) xr[Vr - 2] = arguments[Vr];
-         return aN(or, rr, Wr, ...xr)
+       destroy() {
+         this.setMarkers(null, [])
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12700-L12703` → after: `L13796-L13876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13796-L13876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13796-L13876) · [Before (L12700-L12703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12700-L12703)

```diff
-       function FN(rr, Wr, or) {
-         const mr = pR(rr.text, Wr.pos);
-         for (var xr = arguments.length, Vr = new Array(xr > 3 ? xr - 3 : 0), Zr = 3; Zr < xr; Zr++) Vr[Zr - 3] = arguments[Zr];
-         return jQ(rr, mr, Wr.end - mr, or, ...Vr)
+     function DB() {
+       return wB
+     }
+   },
+   53449: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Kx,
+       f: () => Px,
+       i: () => Bx,
+       j: () => Tx,
+       n: () => cx,
+       q: () => qx,
+       r: () => Vx,
+       v: () => gx,
+       y: () => Zx
+     });
+ ... (65 more added lines; see GitHub link above)
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12705-L12709` → after: `L13878-L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13878-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13878-L13879) · [Before (L12705-L12709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12705-L12709)

```diff
- 
-       function aN(rr, Wr, or) {
-         const mr = tN(rr, Wr);
-         for (var xr = arguments.length, Vr = new Array(xr > 3 ? xr - 3 : 0), Zr = 3; Zr < xr; Zr++) Vr[Zr - 3] = arguments[Zr];
-         return jQ(rr, mr.start, mr.length, or, ...Vr)
+       prop(xx) {
+         return this.props[xx.id]
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12711-L12714` → after: `L13881-L13882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13881-L13882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13881-L13882) · [Before (L12711-L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12711-L12714)

```diff
- 
-       function CN(rr, Wr, or, mr) {
-         const xr = tN(rr, Wr);
-         return wN(rr, xr.start, xr.length, or, mr)
+       get isTop() {
+         return (1 & this.flags) > 0
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12716-L12719` → after: `L13884-L13885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13884-L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13884-L13885) · [Before (L12716-L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12716-L12719)

```diff
- 
-       function AN(rr, Wr, or, mr) {
-         const xr = pR(rr.text, Wr.pos);
-         return wN(rr, xr, Wr.end - xr, or, mr)
+       get isSkipped() {
+         return (2 & this.flags) > 0
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12721-L12723` → after: `L13887-L13888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13887-L13888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13887-L13888) · [Before (L12721-L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12721-L12723)

```diff
- 
-       function fN(rr, Wr, or) {
-         pm.assertGreaterThanOrEqual(Wr, 0), pm.assertGreaterThanOrEqual(or, 0), pm.assertLessThanOrEqual(Wr, rr.length), pm.assertLessThanOrEqual(Wr + or, rr.length)
+       get isError() {
+         return (4 & this.flags) > 0
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12725-L12735` → after: `L13890-L13897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13890-L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13890-L13897) · [Before (L12725-L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12725-L12735)

```diff
- 
-       function wN(rr, Wr, or, mr, xr) {
-         return fN(rr.text, Wr, or), {
-           file: rr,
-           start: Wr,
-           length: or,
-           code: mr.code,
-           category: mr.category,
-           messageText: mr.next ? mr : mr.messageText,
-           relatedInformation: xr,
-           canonicalHead: mr.canonicalHead
+       get isAnonymous() {
+         return (8 & this.flags) > 0
+       }
+       is(xx) {
+         if ("string" == typeof xx) {
+           if (this.name == xx) return !0;
+           let Ex = this.prop(Bx.group);
+           return !!Ex && Ex.indexOf(xx) > -1
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12738-L12747` → after: `L13901-L13909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13901-L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13901-L13909) · [Before (L12738-L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12738-L12747)

```diff
- 
-       function ON(rr, Wr, or) {
-         return {
-           file: rr,
-           start: 0,
-           length: 0,
-           code: Wr.code,
-           category: Wr.category,
-           messageText: Wr.next ? Wr : Wr.messageText,
-           relatedInformation: or
+       static match(xx) {
+         let Ex = Object.create(null);
+         for (let Hx in xx)
+           for (let Kx of Hx.split(" ")) Ex[Kx] = xx[Hx];
+         return xx => {
+           for (let Hx = xx.prop(Bx.group), Kx = -1; Kx < (Hx ? Hx.length : 0); Kx++) {
+             let rx = Ex[Kx < 0 ? xx.name : Hx[Kx]];
+             if (rx) return rx
+           }
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12750-L12757` → after: `L13912-L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13912-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13912-L13918) · [Before (L12750-L12757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12750-L12757)

```diff
- 
-       function kN(rr) {
-         return "string" === typeof rr.messageText ? {
-           code: rr.code,
-           category: rr.category,
-           messageText: rr.messageText,
-           next: rr.next
-         } : rr.messageText
+     }
+     cx.none = new cx("", Object.create(null), 0, 8);
+     class Tx {
+       constructor(xx) {
+         this.types = xx;
+         for (let Ex = 0; Ex < xx.length; Ex++)
+           if (xx[Ex].id != Ex) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12759-L12767` → after: `L13920-L13934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13920-L13934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13920-L13934) · [Before (L12759-L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12759-L12767)

```diff
- 
-       function hN(rr, Wr, or) {
-         return {
-           file: rr,
-           start: Wr.pos,
-           length: Wr.end - Wr.pos,
-           code: or.code,
-           category: or.category,
-           messageText: or.message
+       extend() {
+         let xx = [];
+         for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
+         for (let rx of this.types) {
+           let Ex = null;
+           for (let xx of Hx) {
+             let Hx = xx(rx);
+             if (Hx) {
+               Ex || (Ex = Object.assign({}, rx.props));
+               let xx = Hx[1],
+                 Kx = Hx[0];
+               Kx.combine && Kx.id in Ex && (xx = Kx.combine(Ex[Kx.id], xx)), Ex[Kx.id] = xx
+             }
+           }
+           xx.push(Ex ? new cx(rx.name, Ex, rx.id, rx.flags) : rx)
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12770-L12775` → after: `L13938-L13949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13938-L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13938-L13949) · [Before (L12770-L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12770-L12775)

```diff
- 
-       function cN(rr) {
-         for (var Wr = arguments.length, or = new Array(Wr > 1 ? Wr - 1 : 0), mr = 1; mr < Wr; mr++) or[mr - 1] = arguments[mr];
-         return {
-           code: rr.code,
-           messageText: rF(rr, ...or)
+     }
+     const px = new WeakMap,
+       hx = new WeakMap;
+     var Px;
+     ! function(xx) {
+       xx[xx.ExcludeBuffers = 1] = "ExcludeBuffers", xx[xx.IncludeAnonymous = 2] = "IncludeAnonymous", xx[xx.IgnoreMounts = 4] = "IgnoreMounts", xx[xx.IgnoreOverlays = 8] = "IgnoreOverlays", xx[xx.EnterBracketed = 16] = "EnterBracketed"
+     }(Px || (Px = {}));
+     class Zx {
+       constructor(xx, Ex, Hx, Kx, rx) {
+         if (this.type = xx, this.children = Ex, this.positions = Hx, this.length = Kx, this.props = null, rx && rx.length) {
+           this.props = Object.create(null);
+           for (let [xx, Ex] of rx) this.props["number" == typeof xx ? xx : xx.id] = Ex
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12778-L12782` → after: `L13952-L13960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13952-L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13952-L13960) · [Before (L12778-L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12778-L12782)

```diff
- 
-       function bN(rr, Wr) {
-         const or = IR(rr.languageVersion, !0, rr.languageVariant, rr.text, void 0, Wr);
-         or.scan();
-         return Ug(or.getTokenStart(), or.getTokenEnd())
+       toString() {
+         let xx = ox.get(this);
+         if (xx && !xx.overlay) return xx.tree.toString();
+         let Ex = "";
+         for (let Hx of this.children) {
+           let xx = Hx.toString();
+           xx && (Ex && (Ex += ","), Ex += xx)
+         }
+         return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (Ex.length ? "(" + Ex + ")" : "") : Ex
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12784-L12787` → after: `L13962-L13964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13962-L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13962-L13964) · [Before (L12784-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12784-L12787)

```diff
- 
-       function GN(rr, Wr) {
-         const or = IR(rr.languageVersion, !0, rr.languageVariant, rr.text, void 0, Wr);
-         return or.scan(), or.getToken()
+       cursor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return new nx(this.topNode, xx)
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12789-L12825` → after: `L13966-L13997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13966-L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13966-L13997) · [Before (L12789-L12825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12789-L12825)

```diff
- 
-       function tN(rr, Wr) {
-         let or = Wr;
-         switch (Wr.kind) {
-           case 308: {
-             const Wr = pR(rr.text, 0, !1);
-             return Wr === rr.text.length ? Ng(0, 0) : bN(rr, Wr)
-           }
-           case 261:
-           case 209:
-           case 264:
-           case 232:
-           case 265:
-           case 268:
-           case 267:
-           case 307:
- ... (21 more removed lines; see GitHub link above)
+       cursorAt(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = px.get(this) || this.topNode,
+           Kx = new nx(Hx);
+         return Kx.moveTo(xx, Ex), px.set(this, Kx._tree), Kx
+       }
+       get topNode() {
+         return new ux(this, 0, 0, null)
+       }
+       resolve(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = dx(px.get(this) || this.topNode, xx, Ex, !1);
+         return px.set(this, Hx), Hx
+       }
+       resolveInner(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+ ... (16 more added lines; see GitHub link above)
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12827-L12845` → after: `L13999-L14017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13999-L14017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L13999-L14017) · [Before (L12827-L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12827-L12845)

```diff
-               return Ug(or, Wr.end)
-             }(rr, Wr);
-           case 297:
-           case 298:
-             return Ug(pR(rr.text, Wr.pos), Wr.statements.length > 0 ? Wr.statements[0].pos : Wr.end);
-           case 254:
-           case 230:
-             return bN(rr, pR(rr.text, Wr.pos));
-           case 239:
-             return bN(rr, pR(rr.text, Wr.expression.end));
-           case 351:
-             return bN(rr, pR(rr.text, Wr.tagName.pos));
-           case 177: {
-             const or = Wr,
-               mr = pR(rr.text, or.pos),
-               xr = IR(rr.languageVersion, !0, rr.languageVariant, rr.text, void 0, mr);
- ... (3 more removed lines; see GitHub link above)
+             } return rx ? bx(rx) : Kx
+         }(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
+       }
+       iterate(xx) {
+         let {
+           enter: Ex,
+           leave: Hx,
+           from: Kx = 0,
+           to: rx = this.length
+         } = xx, vx = xx.mode || 0, Bx = (vx & Px.IncludeAnonymous) > 0;
+         for (let ox = this.cursor(vx | Px.IncludeAnonymous);;) {
+           let xx = !1;
+           if (ox.from <= rx && ox.to >= Kx && (!Bx && ox.type.isAnonymous || !1 !== Ex(ox))) {
+             if (ox.firstChild()) continue;
+             xx = !0
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12854-L12856` → after: `L14021-L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14021-L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14021-L14022) · [Before (L12854-L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12854-L12856)

```diff
- 
-       function eN(rr) {
-         return 308 === rr.kind && !IN(rr)
+       prop(xx) {
+         return xx.perNode ? this.props ? this.props[xx.id] : void 0 : this.type.prop(xx)
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12858-L12860` → after: `L14024-L14028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14024-L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14024-L14028) · [Before (L12858-L12860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12858-L12860)

```diff
- 
-       function IN(rr) {
-         return void 0 !== (rr.externalModuleIndicator || rr.commonJsModuleIndicator)
+       get propValues() {
+         let xx = [];
+         if (this.props)
+           for (let Ex in this.props) xx.push([+Ex, this.props[Ex]]);
+         return xx
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12862-L12864` → after: `L14030-L14032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14030-L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14030-L14032) · [Before (L12862-L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12862-L12864)

```diff
- 
-       function vN(rr) {
-         return 6 === rr.scriptKind
+       balance() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return this.children.length <= 8 ? this : Xx(cx.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((xx, Ex, Hx) => new Zx(this.type, xx, Ex, Hx, this.propValues)), xx.makeTree || ((xx, Ex, Hx) => new Zx(cx.none, xx, Ex, Hx)))
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12867-L12869` → after: `L14045-L14084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14045-L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14045-L14084) · [Before (L12867-L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12867-L12869)

```diff
-       function MN(rr) {
-         return !!(4096 & fg(rr))
-       }
+           function Px(xx, Ex, Hx, Kx, Bx, Zx) {
+             let {
+               id: jx,
+               start: tx,
+               end: Ax,
+               size: bx
+             } = cx, Qx = hx, nx = px;
+             if (bx < 0) {
+               if (cx.next(), -1 == bx) {
+                 let Ex = ox[jx];
+                 return Hx.push(Ex), void Kx.push(tx - xx)
+               }
+               if (-3 == bx) return void(px = jx);
+               if (-4 == bx) return void(hx = jx);
+               throw new RangeError(`Unrecognized record size: ${bx}`)
+             }
+ ... (24 more added lines; see GitHub link above)
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12871-L12873` → after: `L14086-L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14086-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14086-L14109) · [Before (L12871-L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12871-L12873)

```diff
-       function JN(rr) {
-         return !(!(8 & fg(rr)) || Qg(rr, rr.parent))
-       }
+           function Sx(xx, Ex, Hx, Kx) {
+             let Bx = [],
+               ox = 0,
+               fx = -1;
+             for (; cx.pos > Ex;) {
+               let {
+                 id: xx,
+                 start: Ex,
+                 end: Hx,
+                 size: Kx
+               } = cx;
+               if (Kx > 4) cx.next();
+               else {
+                 if (fx > -1 && Ex < fx) break;
+                 fx < 0 && (fx = Hx - vx), Bx.push(xx, Ex, Hx), ox++, cx.next()
+               }
+ ... (8 more added lines; see GitHub link above)
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12875-L12877` → after: `L14111-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14111-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14111-L14121) · [Before (L12875-L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12875-L12877)

```diff
-       function qN(rr) {
-         return 6 === (7 & Og(rr))
-       }
+           function dx(xx, Ex) {
+             return (Hx, Kx, rx) => {
+               let vx, ox, fx = 0,
+                 cx = Hx.length - 1;
+               if (cx >= 0 && (vx = Hx[cx]) instanceof Zx) {
+                 if (!cx && vx.type == xx && vx.length == rx) return vx;
+                 (ox = vx.prop(Bx.lookAhead)) && (fx = Kx[cx] + vx.length + ox)
+               }
+               return ux(xx, Hx, Kx, rx, fx, Ex)
+             }
+           }
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12879-L12881` → after: `L14123-L14128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14123-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14123-L14128) · [Before (L12879-L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12879-L12881)

```diff
-       function HN(rr) {
-         return 4 === (7 & Og(rr))
-       }
+           function Gx(xx, Ex, Hx, Kx, vx, Bx, ox, fx, cx) {
+             let Tx = [],
+               px = [];
+             for (; xx.length > Kx;) Tx.push(xx.pop()), px.push(Ex.pop() + Hx - vx);
+             xx.push(ux(rx.types[ox], Tx, px, Bx - vx, fx - Bx, cx)), Ex.push(vx - Hx)
+           }
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12883-L12885` → after: `L14130-L14140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14130-L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14130-L14140) · [Before (L12883-L12885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12883-L12885)

```diff
-       function uN(rr) {
-         return 2 === (7 & Og(rr))
-       }
+           function ux(xx, Ex, Hx, Kx, rx, vx, ox) {
+             if (vx) {
+               let xx = [Bx.contextHash, vx];
+               ox = ox ? [xx].concat(ox) : [xx]
+             }
+             if (rx > 25) {
+               let xx = [Bx.lookAhead, rx];
+               ox = ox ? [xx].concat(ox) : [xx]
+             }
+             return new Zx(xx, Ex, Hx, Kx, ox)
+           }
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12887-L12890` → after: `L14142-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14142-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14142-L14173) · [Before (L12887-L12890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12887-L12890)

```diff
-       function TN(rr) {
-         const Wr = 7 & Og(rr);
-         return 2 === Wr || 4 === Wr || 6 === Wr
-       }
+           function ax(xx, Ex) {
+             let Hx = cx.fork(),
+               Kx = 0,
+               rx = 0,
+               Bx = 0,
+               ox = Hx.end - vx,
+               Tx = {
+                 size: 0,
+                 start: 0,
+                 skip: 0
+               };
+             xx: for (let vx = Hx.pos - xx; Hx.pos > vx;) {
+               let xx = Hx.size;
+               if (Hx.id == Ex && xx >= 0) {
+                 Tx.size = Kx, Tx.start = rx, Tx.skip = Bx, Bx += 4, Kx += 4, Hx.next();
+                 continue
+ ... (16 more added lines; see GitHub link above)
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12892-L12893` → after: `L14175-L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14175-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14175-L14197) · [Before (L12892-L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12892-L12893)

```diff
-       function YN(rr) {
-         return 1 === (7 & Og(rr))
+           function Rx(xx, Ex, Hx) {
+             let {
+               id: Kx,
+               start: rx,
+               end: vx,
+               size: Bx
+             } = cx;
+             if (cx.next(), Bx >= 0 && Kx < fx) {
+               let ox = Hx;
+               if (Bx > 4) {
+                 let Kx = cx.pos - (Bx - 4);
+                 for (; cx.pos > Kx;) Hx = Rx(xx, Ex, Hx)
+               }
+               Ex[--Hx] = ox, Ex[--Hx] = vx - xx, Ex[--Hx] = rx - xx, Ex[--Hx] = Kx
+             } else - 3 == Bx ? px = Kx : -4 == Bx && (hx = Kx);
+             return Hx
+ ... (7 more added lines; see GitHub link above)
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12895-L12897` → after: `L14199-L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14199-L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14199-L14203) · [Before (L12895-L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12895-L12897)

```diff
- 
-       function sN(rr) {
-         return 214 === rr.kind && 108 === rr.expression.kind
+     }
+     Zx.empty = new Zx(cx.none, [], [], 0);
+     class jx {
+       constructor(xx, Ex) {
+         this.buffer = xx, this.index = Ex
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12899-L12903` → after: `L14205-L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14205-L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14205-L14206) · [Before (L12899-L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12899-L12903)

```diff
- 
-       function yN(rr) {
-         if (214 !== rr.kind) return !1;
-         const Wr = rr.expression;
-         return 102 === Wr.kind || Rh(Wr) && 102 === Wr.keywordToken && "defer" === Wr.name.escapedText
+       get id() {
+         return this.buffer[this.index - 4]
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12905-L12907` → after: `L14208-L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14208-L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14208-L14209) · [Before (L12905-L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12905-L12907)

```diff
- 
-       function iN(rr) {
-         return Rh(rr) && 102 === rr.keywordToken && "meta" === rr.name.escapedText
+       get start() {
+         return this.buffer[this.index - 3]
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12909-L12911` → after: `L14211-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14211-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14211-L14212) · [Before (L12909-L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12909-L12911)

```diff
- 
-       function PN(rr) {
-         return Ck(rr) && ak(rr.argument) && RO(rr.argument.literal)
+       get end() {
+         return this.buffer[this.index - 2]
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12913-L12915` → after: `L14214-L14215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14214-L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14214-L14215) · [Before (L12913-L12915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12913-L12915)

```diff
- 
-       function jN(rr) {
-         return 245 === rr.kind && 11 === rr.expression.kind
+       get size() {
+         return this.buffer[this.index - 1]
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12917-L12919` → after: `L14217-L14218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14217-L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14217-L14218) · [Before (L12917-L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12917-L12919)

```diff
- 
-       function rU(rr) {
-         return !!(2097152 & tB(rr))
+       get pos() {
+         return this.index
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12921-L12923` → after: `L14220-L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14220-L14221) · [Before (L12921-L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12921-L12923)

```diff
- 
-       function WU(rr) {
-         return rU(rr) && Gh(rr)
+       next() {
+         this.index -= 4
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12925-L12927` → after: `L14223-L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14223-L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14223-L14224) · [Before (L12925-L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12925-L12927)

```diff
- 
-       function oU(rr) {
-         return aO(rr.name) && !rr.initializer
+       fork() {
+         return new jx(this.buffer, this.index)
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12929-L12931` → after: `L14226-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14226-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14226-L14229) · [Before (L12929-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12929-L12931)

```diff
- 
-       function mU(rr) {
-         return rU(rr) && Nh(rr) && pr(rr.declarationList.declarations, oU)
+     }
+     class Yx {
+       constructor(xx, Ex, Hx) {
+         this.buffer = xx, this.length = Ex, this.set = Hx
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12933-L12935` → after: `L14231-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14231-L14232) · [Before (L12933-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12933-L12935)

```diff
- 
-       function xU(rr, Wr) {
-         return 12 !== rr.kind ? hR(Wr.text, rr.pos) : void 0
+       get type() {
+         return cx.none
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L12937-L13010` → after: `L14234-L14247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14234-L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14234-L14247) · [Before (L12937-L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L12937-L13010)

```diff
- 
-       function VU(rr, Wr) {
-         return Ar(170 === rr.kind || 169 === rr.kind || 219 === rr.kind || 220 === rr.kind || 218 === rr.kind || 261 === rr.kind || 282 === rr.kind ? yr(cR(Wr, rr.pos), hR(Wr, rr.pos)) : hR(Wr, rr.pos), (or => or.end <= rr.end && 42 === Wr.charCodeAt(or.pos + 1) && 42 === Wr.char … [truncated]
-       }
-       var ZU = /^\/\/\/\s*<reference\s+path\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         dU = /^\/\/\/\s*<reference\s+types\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         RU = /^\/\/\/\s*<reference\s+lib\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         gU = /^\/\/\/\s*<amd-dependency\s+path\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         XU = /^\/\/\/\s*<amd-module\s+(?:\S.*?)??\/>/,
-         nU = /^\/\/\/\s*<reference\s+no-default-lib\s*=\s*(?:'[^']*'|"[^"]*")\s*\/>/;
- 
-       function SU(rr) {
-         if (183 <= rr.kind && rr.kind <= 206) return !0;
-         switch (rr.kind) {
-           case 133:
-           case 159:
- ... (58 more removed lines; see GitHub link above)
+       toString() {
+         let xx = [];
+         for (let Ex = 0; Ex < this.buffer.length;) xx.push(this.childString(Ex)), Ex = this.buffer[Ex + 3];
+         return xx.join(",")
+       }
+       childString(xx) {
+         let Ex = this.buffer[xx],
+           Hx = this.buffer[xx + 3],
+           Kx = this.set.types[Ex],
+           rx = Kx.name;
+         if (/\W/.test(rx) && !Kx.isError && (rx = JSON.stringify(rx)), Hx == (xx += 4)) return rx;
+         let vx = [];
+         for (; xx < Hx;) vx.push(this.childString(xx)), xx = this.buffer[xx + 3];
+         return rx + "(" + vx.join(",") + ")"
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13012-L13014` → after: `L14249-L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14249-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14249-L14254) · [Before (L13012-L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13012-L13014)

```diff
- 
-       function EU(rr) {
-         return Lb(rr.parent) || rb(rr.parent) || Ac(rr.parent) && !Vl(rr)
+       findChild(xx, Ex, Hx, Kx, rx) {
+         let {
+           buffer: vx
+         } = this, Bx = -1;
+         for (let ox = xx; ox != Ex && !(Sx(rx, Kx, vx[ox + 1], vx[ox + 2]) && (Bx = ox, Hx > 0)); ox = vx[ox + 3]);
+         return Bx
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13016-L13039` → after: `L14256-L14282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14256-L14282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14256-L14282) · [Before (L13016-L13039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13016-L13039)

```diff
- 
-       function BU(rr, Wr) {
-         return function rr(or) {
-           switch (or.kind) {
-             case 254:
-               return Wr(or);
-             case 270:
-             case 242:
-             case 246:
-             case 247:
-             case 248:
-             case 249:
-             case 250:
-             case 251:
-             case 255:
-             case 256:
- ... (8 more removed lines; see GitHub link above)
+       slice(xx, Ex, Hx) {
+         let Kx = this.buffer,
+           rx = new Uint16Array(Ex - xx),
+           vx = 0;
+         for (let Bx = xx, ox = 0; Bx < Ex;) {
+           rx[ox++] = Kx[Bx++], rx[ox++] = Kx[Bx++] - Hx;
+           let Ex = rx[ox++] = Kx[Bx++] - Hx;
+           rx[ox++] = Kx[Bx++] - xx, vx = Math.max(vx, Ex)
+         }
+         return new Yx(rx, vx, this.set)
+       }
+     }
+ 
+     function Sx(xx, Ex, Hx, Kx) {
+       switch (xx) {
+         case -2:
+ ... (11 more added lines; see GitHub link above)
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13042-L13059` → after: `L14286-L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14286-L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14286-L14290) · [Before (L13042-L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13042-L13059)

```diff
-       function NU(rr, Wr) {
-         return function rr(or) {
-           switch (or.kind) {
-             case 230:
-               Wr(or);
-               const mr = or.expression;
-               return void(mr && rr(mr));
-             case 267:
-             case 265:
-             case 268:
-             case 266:
-               return;
-             default:
-               if (cn(or)) {
-                 if (or.name && 168 === or.name.kind) return void rr(or.name.expression)
-               } else SU(or) || ht(or, rr)
- ... (2 more removed lines; see GitHub link above)
+     function dx(xx, Ex, Hx, Kx) {
+       for (var rx; xx.from == xx.to || (Hx < 1 ? xx.from >= Ex : xx.from > Ex) || (Hx > -1 ? xx.to <= Ex : xx.to < Ex);) {
+         let Ex = !Kx && xx instanceof ux && xx.index < 0 ? null : xx.parent;
+         if (!Ex) return xx;
+         xx = Ex
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13061-L13063` → after: `L14292-L14298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14292-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14292-L14298) · [Before (L13061-L13063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13061-L13063)

```diff
- 
-       function UU(rr) {
-         return rr && 189 === rr.kind ? rr.elementType : rr && 184 === rr.kind ? QW(rr.typeArguments) : void 0
+       let vx = Kx ? 0 : Px.IgnoreOverlays;
+       if (Kx)
+         for (let Bx = xx, ox = Bx.parent; ox; Bx = ox, ox = Bx.parent) Bx instanceof ux && Bx.index < 0 && (null === (rx = ox.enter(Ex, Hx, vx)) || void 0 === rx ? void 0 : rx.from) != Bx.from && (xx = ox);
+       for (;;) {
+         let Kx = xx.enter(Ex, Hx, vx);
+         if (!Kx) return xx;
+         xx = Kx
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13065-L13075` → after: `L14300-L14303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14300-L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14300-L14303) · [Before (L13065-L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13065-L13075)

```diff
- 
-       function zU(rr) {
-         switch (rr.kind) {
-           case 265:
-           case 264:
-           case 232:
-           case 188:
-             return rr.members;
-           case 211:
-             return rr.properties
-         }
+     }
+     class Gx {
+       cursor() {
+         return new nx(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13077-L13090` → after: `L14305-L14307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14305-L14307) · [Before (L13077-L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13077-L13090)

```diff
- 
-       function DU(rr) {
-         if (rr) switch (rr.kind) {
-           case 209:
-           case 307:
-           case 170:
-           case 304:
-           case 173:
-           case 172:
-           case 305:
-           case 261:
-             return !0
-         }
-         return !1
+       getChild(xx) {
+         let Ex = ax(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
+         return Ex.length ? Ex[0] : null
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13092-L13094` → after: `L14309-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14309-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14309-L14310) · [Before (L13092-L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13092-L13094)

```diff
- 
-       function pU(rr) {
-         return 262 === rr.parent.kind && 244 === rr.parent.parent.kind
+       getChildren(xx) {
+         return ax(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13096-L13098` → after: `L14312-L14313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14312-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14312-L14313) · [Before (L13096-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13096-L13098)

```diff
- 
-       function KU(rr) {
-         return !!Dz(rr) && (ck(rr.parent) && ik(rr.parent.parent) && 2 === Hz(rr.parent.parent) || LU(rr.parent))
+       resolve(xx) {
+         return dx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13100-L13102` → after: `L14315-L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14315-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14315-L14316) · [Before (L13100-L13102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13100-L13102)

```diff
- 
-       function LU(rr) {
-         return !!Dz(rr) && (ik(rr) && 1 === Hz(rr))
+       resolveInner(xx) {
+         return dx(this, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13104-L13106` → after: `L14318-L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14318-L14319) · [Before (L13104-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13104-L13106)

```diff
- 
-       function lU(rr) {
-         return (ch(rr) ? uN(rr) && aO(rr.name) && pU(rr) : YO(rr) ? hL(rr) && AL(rr) : TO(rr) && hL(rr)) || LU(rr)
+       matchContext(xx) {
+         return Rx(this.parent, xx)
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13108-L13118` → after: `L14321-L14327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14321-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14321-L14327) · [Before (L13108-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13108-L13118)

```diff
- 
-       function QU(rr) {
-         switch (rr.kind) {
-           case 175:
-           case 174:
-           case 177:
-           case 178:
-           case 179:
-           case 263:
-           case 219:
-             return !0
+       enterUnfinishedNodesBefore(xx) {
+         let Ex = this.childBefore(xx),
+           Hx = this;
+         for (; Ex;) {
+           let xx = Ex.lastChild;
+           if (!xx || xx.to != Ex.to) break;
+           xx.type.isError && xx.from == xx.to ? (Hx = Ex, Ex = xx.prevSibling) : Ex = xx
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13120` → after: `L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14329) · [Before (L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13120)

```diff
-         return !1
+         return Hx
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13122-L13127` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14331-L14332) · [Before (L13122-L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13122-L13127)

```diff
- 
-       function FU(rr, Wr) {
-         for (;;) {
-           if (Wr && Wr(rr), 257 !== rr.statement.kind) return rr.statement;
-           rr = rr.statement
-         }
+       get node() {
+         return this
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13129-L13131` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14334-L14335) · [Before (L13129-L13131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13129-L13131)

```diff
- 
-       function aU(rr) {
-         return rr && 242 === rr.kind && cn(rr.parent)
+       get next() {
+         return this.parent
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13133-L13135` → after: `L14337-L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14337-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14337-L14340) · [Before (L13133-L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13133-L13135)

```diff
- 
-       function CU(rr) {
-         return rr && 175 === rr.kind && 211 === rr.parent.kind
+     }
+     class ux extends Gx {
+       constructor(xx, Ex, Hx, Kx) {
+         super(), this._tree = xx, this.from = Ex, this.index = Hx, this._parent = Kx
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13137-L13143` → after: `L14342-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14342-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14342-L14343) · [Before (L13137-L13143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13137-L13143)

```diff
- 
-       function AU(rr) {
-         return (175 === rr.kind || 178 === rr.kind || 179 === rr.kind) && (211 === rr.parent.kind || 232 === rr.parent.kind)
-       }
- 
-       function fU(rr) {
-         return rr && 1 === rr.kind
+       get type() {
+         return this._tree.type
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13145-L13147` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14345-L14346) · [Before (L13145-L13147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13145-L13147)

```diff
- 
-       function wU(rr) {
-         return rr && 0 === rr.kind
+       get name() {
+         return this._tree.type.name
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13149-L13155` → after: `L14348-L14349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14348-L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14348-L14349) · [Before (L13149-L13155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13149-L13155)

```diff
- 
-       function OU(rr, Wr, or, mr) {
-         return Sr(null == rr ? void 0 : rr.properties, (rr => {
-           if (!wc(rr)) return;
-           const xr = KN(rr.name);
-           return Wr === xr || mr && mr === xr ? or(rr) : void 0
-         }))
+       get to() {
+         return this.from + this._tree.length
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13157-L13160` → after: `L14351-L14373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14351-L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14351-L14373) · [Before (L13157-L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13157-L13160)

```diff
- 
-       function kU(rr) {
-         if (rr && rr.statements.length) {
-           return Zo(rr.statements[0].expression, ck)
+       nextChild(xx, Ex, Hx, Kx) {
+         let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         for (let vx = this;;) {
+           for (let {
+               children: Bx,
+               positions: fx
+             } = vx._tree, cx = Ex > 0 ? Bx.length : -1; xx != cx; xx += Ex) {
+             let cx, Tx = Bx[xx],
+               px = fx[xx] + vx.from;
+             if (rx & Px.EnterBracketed && Tx instanceof Zx && (cx = ox.get(Tx)) && !cx.overlay && cx.bracketed && Hx >= px && Hx <= px + Tx.length || Sx(Kx, Hx, px, px + Tx.length))
+               if (Tx instanceof Yx) {
+                 if (rx & Px.ExcludeBuffers) continue;
+                 let Bx = Tx.findChild(0, Tx.buffer.length, Ex, Hx - px, Kx);
+                 if (Bx > -1) return new Ax(new tx(vx, Tx, xx, px), null, Bx)
+               } else if (rx & Px.IncludeAnonymous || !Tx.type.isAnonymous || wx(Tx)) {
+               let Bx;
+ ... (7 more added lines; see GitHub link above)
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13163-L13165` → after: `L14376-L14377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14376-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14376-L14377) · [Before (L13163-L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13163-L13165)

```diff
- 
-       function hU(rr, Wr, or) {
-         return cU(rr, Wr, (rr => hk(rr.initializer) ? Kr(rr.initializer.elements, (rr => RO(rr) && rr.text === or)) : void 0))
+       get firstChild() {
+         return this.nextChild(0, 1, 0, 4)
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13167-L13169` → after: `L14379-L14380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14379-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14379-L14380) · [Before (L13167-L13169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13167-L13169)

```diff
- 
-       function cU(rr, Wr, or) {
-         return OU(kU(rr), Wr, or)
+       get lastChild() {
+         return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13171-L13173` → after: `L14382-L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14382-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14382-L14383) · [Before (L13171-L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13171-L13173)

```diff
- 
-       function bU(rr) {
-         return Gg(rr.parent, cn)
+       childAfter(xx) {
+         return this.nextChild(0, 1, xx, 2)
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13175-L13177` → after: `L14385-L14386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14385-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14385-L14386) · [Before (L13175-L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13175-L13177)

```diff
- 
-       function GU(rr) {
-         return Gg(rr.parent, Gn)
+       childBefore(xx) {
+         return this.nextChild(this._tree.children.length - 1, -1, xx, -2)
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13179-L13181` → after: `L14388-L14389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14388-L14389) · [Before (L13179-L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13179-L13181)

```diff
- 
-       function tU(rr) {
-         return Gg(rr.parent, Jn)
+       prop(xx) {
+         return this._tree.prop(xx)
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13183-L13185` → after: `L14391-L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14391-L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14391-L14403) · [Before (L13183-L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13183-L13185)

```diff
- 
-       function eU(rr) {
-         return Gg(rr.parent, (rr => Jn(rr) || cn(rr) ? "quit" : iO(rr)))
+       enter(xx, Ex) {
+         let Hx, Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (!(Kx & Px.IgnoreOverlays) && (Hx = ox.get(this._tree)) && Hx.overlay) {
+           let rx = xx - this.from,
+             vx = Kx & Px.EnterBracketed && Hx.bracketed;
+           for (let {
+               from: xx,
+               to: Kx
+             }
+             of Hx.overlay)
+             if ((Ex > 0 || vx ? xx <= rx : xx < rx) && (Ex < 0 || vx ? Kx >= rx : Kx > rx)) return new ux(Hx.tree, Hx.overlay[0].from + this.from, -1, this)
+         }
+         return this.nextChild(0, 1, xx, Ex, Kx)
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13187-L13189` → after: `L14405-L14408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14405-L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14405-L14408) · [Before (L13187-L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13187-L13189)

```diff
- 
-       function IU(rr) {
-         return Gg(rr.parent, bn)
+       nextSignificantParent() {
+         let xx = this;
+         for (; xx.type.isAnonymous && xx._parent;) xx = xx._parent;
+         return xx
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13191-L13194` → after: `L14410-L14411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14410-L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14410-L14411) · [Before (L13191-L13194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13191-L13194)

```diff
- 
-       function vU(rr) {
-         const Wr = Gg(rr.parent, (rr => Jn(rr) ? "quit" : uO(rr)));
-         return Wr && Jn(Wr.parent) ? tU(Wr.parent) : tU(Wr ?? rr)
+       get parent() {
+         return this._parent ? this._parent.nextSignificantParent() : null
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13196-L13228` → after: `L14413-L14414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14413-L14414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14413-L14414) · [Before (L13196-L13228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13196-L13228)

```diff
- 
-       function MU(rr, Wr, or) {
-         for (pm.assert(308 !== rr.kind);;) {
-           if (!(rr = rr.parent)) return pm.fail();
-           switch (rr.kind) {
-             case 168:
-               if (or && Jn(rr.parent.parent)) return rr;
-               rr = rr.parent.parent;
-               break;
-             case 171:
-               170 === rr.parent.kind && Mn(rr.parent.parent) ? rr = rr.parent.parent : Mn(rr.parent) && (rr = rr.parent);
-               break;
-             case 220:
-               if (!Wr) continue;
-             case 263:
-             case 219:
- ... (17 more removed lines; see GitHub link above)
+       get nextSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13230-L13250` → after: `L14416-L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14416-L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14416-L14417) · [Before (L13230-L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13230-L13250)

```diff
- 
-       function JU(rr) {
-         switch (rr.kind) {
-           case 220:
-           case 263:
-           case 219:
-           case 173:
-             return !0;
-           case 242:
-             switch (rr.parent.kind) {
-               case 177:
-               case 175:
-               case 178:
-               case 179:
-                 return !0;
-               default:
- ... (5 more removed lines; see GitHub link above)
+       get prevSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13252-L13255` → after: `L14419-L14420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14419-L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14419-L14420) · [Before (L13252-L13255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13252-L13255)

```diff
- 
-       function qU(rr) {
-         aO(rr) && (th(rr.parent) || Gh(rr.parent)) && rr.parent.name === rr && (rr = rr.parent);
-         return cc(MU(rr, !0, !1))
+       get tree() {
+         return this._tree
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13257-L13265` → after: `L14422-L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14422-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14422-L14423) · [Before (L13257-L13265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13257-L13265)

```diff
- 
-       function HU(rr) {
-         const Wr = MU(rr, !1, !1);
-         if (Wr) switch (Wr.kind) {
-           case 177:
-           case 263:
-           case 219:
-             return Wr
-         }
+       toTree() {
+         return this._tree
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L13267-L13291` → after: `L14425-L14426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R14425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L14425-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/327.js#L14425-L14426) · [Before (L13267-L13291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/327.js#L13267-L13291)

```diff
- 
-       function uU(rr, Wr) {
-         for (;;) {
-           if (!(rr = rr.parent)) return;
-           switch (rr.kind) {
-             case 168:
-               rr = rr.parent;
-               break;
-             case 263:
-             case 219:
-             case 220:
-               if (!Wr) continue;
-             case 173:
-             case 172:
-             case 175:
-             case 174:
- ... (9 more removed lines; see GitHub link above)
+       toString() {
+         return this._tree.toString()
```
