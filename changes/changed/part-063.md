# Changed — Bundle Modifications Report (Part 063 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `63 / 134` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 062](part-062.md) · [Part 064 →](part-064.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/628.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/628.js` (209 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb)

#### 30. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L237-L241` → after: `L399-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L399-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L399-L417) · [Before (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L237-L241)

```diff
-     }
-     class Re extends me {
-       constructor(ee, Me) {
-         super(), this.children = ee, this.length = Me, this.lines = 0;
-         for (let Pe of ee) this.lines += Pe.lines
+       updateSel() {
+         let rr = this.view.state.field(this.stateField),
+           Lr = rr.open;
+         (Lr.selected > -1 && Lr.selected < this.range.from || Lr.selected >= this.range.to) && (this.range = fr(Lr.options.length, Lr.selected, this.view.state.facet(jr).maxRenderedOptions), this.showOptions(Lr.options, rr.id));
+         let tr = this.updateSelectedOption(Lr.selected);
+         if (tr) {
+           this.destroyInfo();
+           let {
+             completion: pr
+           } = Lr.options[Lr.selected], {
+             info: Kr
+           } = pr;
+           if (!Kr) return;
+           let Cr = "string" === typeof Kr ? document.createTextNode(Kr) : Kr(pr);
+           if (!Cr) return;
+           "then" in Cr ? Cr.then((Lr => {
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L243-L249` → after: `L419-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L419-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L419-L428) · [Before (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L243-L249)

```diff
-       lineInner(ee, Me, Pe, Be) {
-         for (let fe = 0;; fe++) {
-           let Ee = this.children[fe],
-             Ne = Be + Ee.length,
-             Qe = Pe + Ee.lines - 1;
-           if ((Me ? Qe : Ne) >= ee) return Ee.lineInner(ee, Me, Pe, Be);
-           Be = Ne + 1, Pe = Qe + 1
+       addInfoPane(rr, Lr) {
+         this.destroyInfo();
+         let tr = this.info = document.createElement("div");
+         if (tr.className = "cm-tooltip cm-completionInfo", tr.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != rr.nodeType) tr.appendChild(rr), this.infoDestroy = null;
+         else {
+           let {
+             dom: Lr,
+             destroy: pr
+           } = rr;
+           tr.appendChild(Lr), this.infoDestroy = pr || null
```

#### 32. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L252-L258` → after: `L432-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L432-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L432-L455) · [Before (L252-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L252-L258)

```diff
-       decompose(ee, Me, Pe, Be) {
-         for (let fe = 0, Ee = 0; Ee <= Me && fe < this.children.length; fe++) {
-           let Ne = this.children[fe],
-             Qe = Ee + Ne.length;
-           if (ee <= Qe && Me >= Ee) {
-             let fe = Be & ((Ee <= ee ? 1 : 0) | (Qe >= Me ? 2 : 0));
-             Ee >= ee && Qe <= Me && !fe ? Pe.push(Ne) : Ne.decompose(ee - Ee, Me - Ee, Pe, fe)
+       updateSelectedOption(rr) {
+         let Lr = null;
+         for (let tr = this.list.firstChild, pr = this.range.from; tr; tr = tr.nextSibling, pr++) "LI" == tr.nodeName && tr.id ? pr == rr ? tr.hasAttribute("aria-selected") || (tr.setAttribute("aria-selected", "true"), Lr = tr) : tr.hasAttribute("aria-selected") && (tr.removeAttri … [truncated]
+         return Lr && function(rr, Lr) {
+           let tr = rr.getBoundingClientRect(),
+             pr = Lr.getBoundingClientRect(),
+             sr = tr.height / rr.offsetHeight;
+           pr.top < tr.top ? rr.scrollTop -= (tr.top - pr.top) / sr : pr.bottom > tr.bottom && (rr.scrollTop += (pr.bottom - tr.bottom) / sr)
+         }(this.list, Lr), Lr
+       }
+       measureInfo() {
+         let rr = this.dom.querySelector("[aria-selected]");
+         if (!rr || !this.info) return null;
+         let Lr = this.dom.getBoundingClientRect(),
+           tr = this.info.getBoundingClientRect(),
+           pr = rr.getBoundingClientRect(),
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L263-L273` → after: `L460-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L460-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L460-L481) · [Before (L263-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L263-L273)

```diff
-       replace(ee, Me, Pe) {
-         if ([ee, Me] = be(this, ee, Me), Pe.lines < this.lines)
-           for (let Be = 0, fe = 0; Be < this.children.length; Be++) {
-             let Ee = this.children[Be],
-               Ne = fe + Ee.length;
-             if (ee >= fe && Me <= Ne) {
-               let Qe = Ee.replace(ee - fe, Me - fe, Pe),
-                 Fe = this.lines - Ee.lines + Qe.lines;
-               if (Qe.lines < Fe >> 4 && Qe.lines > Fe >> 6) {
-                 let fe = this.children.slice();
-                 return fe[Be] = Qe, new Re(fe, this.length - (Me - ee) + Pe.length)
+       placeInfo(rr) {
+         this.info && (rr ? (rr.style && (this.info.style.cssText = rr.style), this.info.className = "cm-tooltip cm-completionInfo " + (rr.class || "")) : this.info.style.cssText = "top: -1e6px")
+       }
+       createListBox(rr, Lr, tr) {
+         const pr = document.createElement("ul");
+         pr.id = Lr, pr.setAttribute("role", "listbox"), pr.setAttribute("aria-expanded", "true"), pr.setAttribute("aria-label", this.view.state.phrase("Completions")), pr.addEventListener("mousedown", (rr => {
+           rr.target == pr && rr.preventDefault()
+         }));
+         let sr = null;
+         for (let Kr = tr.from; Kr < tr.to; Kr++) {
+           let {
+             completion: Cr,
+             match: br
+           } = rr[Kr], {
+             section: kr
+           } = Cr;
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L279-L289` → after: `L484-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L484-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L484-L491) · [Before (L279-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L279-L289)

```diff
-         return super.replace(ee, Me, Pe)
-       }
-       sliceString(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
-           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
-         [ee, Me] = be(this, ee, Me);
-         let Be = "";
-         for (let fe = 0, Ee = 0; fe < this.children.length && Ee <= Me; fe++) {
-           let Ne = this.children[fe],
-             Qe = Ee + Ne.length;
-           Ee > ee && fe && (Be += Pe), ee < Qe && Me > Ee && (Be += Ne.sliceString(ee - Ee, Me - Ee, Pe)), Ee = Qe + 1
+           const Sr = pr.appendChild(document.createElement("li"));
+           Sr.id = Lr + "-" + Kr, Sr.setAttribute("role", "option");
+           let Rr = this.optionClass(Cr);
+           Rr && (Sr.className = Rr);
+           for (let rr of this.optionContent) {
+             let Lr = rr(Cr, this.view.state, this.view, br);
+             Lr && Sr.appendChild(Lr)
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L291-L294` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L493) · [Before (L291-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L291-L294)

```diff
-         return Be
-       }
-       flatten(ee) {
-         for (let Me of this.children) Me.flatten(ee)
+         return tr.from && pr.classList.add("cm-completionListIncompleteTop"), tr.to < rr.length && pr.classList.add("cm-completionListIncompleteBottom"), pr
```

#### 36. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L296-L306` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L495-L496) · [Before (L296-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L296-L306)

```diff
-       scanIdentical(ee, Me) {
-         if (!(ee instanceof Re)) return 0;
-         let Pe = 0,
-           [Be, fe, Ee, Ne] = Me > 0 ? [0, 0, this.children.length, ee.children.length] : [this.children.length - 1, ee.children.length - 1, -1, -1];
-         for (;; Be += Me, fe += Me) {
-           if (Be == Ee || fe == Ne) return Pe;
-           let Qe = this.children[Be],
-             Fe = ee.children[fe];
-           if (Qe != Fe) return Pe + Qe.scanIdentical(Fe, Me);
-           Pe += Qe.length + 1
-         }
+       destroyInfo() {
+         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
```

#### 37. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L308-L336` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L498-L499) · [Before (L308-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L308-L336)

```diff
-       static from(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.reduce(((ee, Me) => ee + Me.length + 1), -1),
-           Pe = 0;
-         for (let ke of ee) Pe += ke.lines;
-         if (Pe < 32) {
-           let Pe = [];
-           for (let Me of ee) Me.flatten(Pe);
-           return new Oe(Pe, Me)
-         }
-         let Be = Math.max(32, Pe >> 5),
-           fe = Be << 1,
-           Ee = Be >> 1,
-           Ne = [],
-           Qe = 0,
-           Fe = -1,
-           ge = [];
- ... (13 more removed lines; see GitHub link above)
+       destroy() {
+         this.destroyInfo()
```

#### 38. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L341-L348` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L504) · [Before (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L341-L348)

```diff
-       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let fe = 0, Ee = 0, Ne = !0; Ee < ee.length && fe <= Be; Ee++) {
-         let Qe = ee[Ee],
-           Fe = fe + Qe.length;
-         Fe >= Pe && (Fe > Be && (Qe = Qe.slice(0, Be - fe)), fe < Pe && (Qe = Qe.slice(Pe - fe)), Ne ? (Me[Me.length - 1] += Qe, Ne = !1) : Me.push(Qe)), fe = Fe + 1
-       }
-       return Me
+       return tr => new ur(tr, rr, Lr)
```

#### 39. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L351-L352` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L507-L508) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L351-L352)

```diff
-     function Ze(ee, Me, Pe) {
-       return ue(ee, [""], Me, Pe)
+     function Er(rr) {
+       return 100 * (rr.boost || 0) + (rr.apply ? 10 : 0) + (rr.info ? 5 : 0) + (rr.type ? 1 : 0)
```

#### 40. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L356-L385` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L511-L512) · [Before (L356-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L356-L385)

```diff
-       constructor(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = Me, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ee], this.offsets = [Me > 0 ? 1 : (ee instanceof Oe ? ee.text.length : ee.children.length) << 1]
-       }
-       nextInner(ee, Me) {
-         for (this.done = this.lineBreak = !1;;) {
-           let Pe = this.nodes.length - 1,
-             Be = this.nodes[Pe],
-             fe = this.offsets[Pe],
-             Ee = fe >> 1,
-             Ne = Be instanceof Oe ? Be.text.length : Be.children.length;
-           if (Ee == (Me > 0 ? Ne : 0)) {
-             if (0 == Pe) return this.done = !0, this.value = "", this;
-             Me > 0 && this.offsets[Pe - 1]++, this.nodes.pop(), this.offsets.pop()
-           } else if ((1 & fe) == (Me > 0 ? 0 : 1)) {
-             if (this.offsets[Pe] += Me, 0 == ee) return this.lineBreak = !0, this.value = "\n", this;
- ... (14 more removed lines; see GitHub link above)
+       constructor(rr, Lr, tr, pr, sr, Kr) {
+         this.options = rr, this.attrs = Lr, this.tooltip = tr, this.timestamp = pr, this.selected = sr, this.disabled = Kr
```

#### 41. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L387-L390` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L514-L515) · [Before (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L387-L390)

```diff
-     }
-     class re {
-       constructor(ee, Me, Pe) {
-         this.value = "", this.done = !1, this.cursor = new Se(ee, Me > Pe ? -1 : 1), this.pos = Me > Pe ? ee.length : 0, this.from = Math.min(Me, Pe), this.to = Math.max(Me, Pe)
+       setSelected(rr, Lr) {
+         return rr == this.selected || rr >= this.options.length ? this : new Yr(this.options, Dr(Lr, rr), this.tooltip, this.timestamp, rr, this.disabled)
```

#### 42. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L392-L400` → after: `L517-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L517-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L517-L592) · [Before (L392-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L392-L400)

```diff
-       nextInner(ee, Me) {
-         if (Me < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         ee += Math.max(0, Me < 0 ? this.pos - this.to : this.from - this.pos);
-         let Pe = Me < 0 ? this.pos - this.from : this.to - this.pos;
-         ee > Pe && (ee = Pe), Pe -= ee;
-         let {
-           value: Be
-         } = this.cursor.next(ee);
-         return this.pos += (Be.length + ee) * Me, this.value = Be.length <= Pe ? Be : Me < 0 ? Be.slice(Be.length - Pe) : Be.slice(0, Pe), this.done = !this.value, this
+       static build(rr, Lr, tr, pr, sr, Kr) {
+         if (pr && !Kr && rr.some((rr => rr.isPending))) return pr.setDisabled();
+         let Cr = function(rr, Lr) {
+           let tr = [],
+             pr = null,
+             sr = null,
+             Kr = rr => {
+               tr.push(rr);
+               let {
+                 section: Lr
+               } = rr.completion;
+               if (Lr) {
+                 pr || (pr = []);
+                 let rr = "string" == typeof Lr ? Lr : Lr.name;
+                 pr.some((Lr => Lr.name == rr)) || pr.push("string" == typeof Lr ? {
+                   name: rr
+ ... (60 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L402-L404` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L594-L598) · [Before (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L402-L404)

```diff
-       next() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return ee < 0 ? ee = Math.max(ee, this.from - this.pos) : ee > 0 && (ee = Math.min(ee, this.to - this.pos)), this.nextInner(ee, this.cursor.dir)
+       map(rr) {
+         return new Yr(this.options, this.attrs, {
+           ...this.tooltip,
+           pos: rr.mapPos(this.tooltip.pos)
+         }, this.timestamp, this.selected, this.disabled)
```

#### 44. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L406-L407` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L600-L601) · [Before (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L406-L407)

```diff
-       get lineBreak() {
-         return this.cursor.lineBreak && "" != this.value
+       setDisabled() {
+         return new Yr(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
```

#### 45. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L411-L412` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L605-L606) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L411-L412)

```diff
-       constructor(ee) {
-         this.inner = ee, this.afterBreak = !0, this.value = "", this.done = !1
+       constructor(rr, Lr, tr) {
+         this.active = rr, this.id = Lr, this.open = tr
```

#### 46. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L414-L421` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L608-L609) · [Before (L414-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L414-L421)

```diff
-       next() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: Me,
-             lineBreak: Pe,
-             value: Be
-           } = this.inner.next(ee);
-         return Me && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Me ? (this.done = !0, this.value = "") : Pe ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Be, this.afterBreak = !1), this
+       static start() {
+         return new Fr(Tr, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
```

#### 47. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L423-L424` → after: `L611-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L611-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L611-L630) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L423-L424)

```diff
-       get lineBreak() {
-         return !1
+       update(rr) {
+         let {
+           state: Lr
+         } = rr, tr = Lr.facet(jr), pr = (tr.override || Lr.languageDataAt("autocomplete", Nr(Lr)).map(er)).map((Lr => (this.active.find((rr => rr.source == Lr)) || new Wr(Lr, this.active.some((rr => 0 != rr.state)) ? 1 : 0)).update(rr, tr)));
+         pr.length == this.active.length && pr.every(((rr, Lr) => rr == this.active[Lr])) && (pr = this.active);
+         let sr = this.open,
+           Kr = rr.effects.some((rr => rr.is(or)));
+         sr && rr.docChanged && (sr = sr.map(rr.changes)), rr.selection || pr.some((Lr => Lr.hasResult() && rr.changes.touchesRange(Lr.from, Lr.to))) || ! function(rr, Lr) {
+           if (rr == Lr) return !0;
+           for (let tr = 0, pr = 0;;) {
+             for (; tr < rr.length && !rr[tr].hasResult();) tr++;
+             for (; pr < Lr.length && !Lr[pr].hasResult();) pr++;
+             let sr = tr == rr.length,
+               Kr = pr == Lr.length;
+             if (sr || Kr) return sr == Kr;
+             if (rr[tr++].result != Lr[pr++].result) return !1
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L426-L434` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L632-L633) · [Before (L426-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L426-L434)

```diff
-     }
-     "undefined" != typeof Symbol && (me.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, Se.prototype[Symbol.iterator] = re.prototype[Symbol.iterator] = Ie.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class De {
-       constructor(ee, Me, Pe, Be) {
-         this.from = ee, this.to = Me, this.number = Pe, this.text = Be
+       get tooltip() {
+         return this.open ? this.open.tooltip : null
```

#### 49. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L436-L437` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L635-L636) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L436-L437)

```diff
-       get length() {
-         return this.to - this.from
+       get attrs() {
+         return this.open ? this.open.attrs : this.active.length ? ir : nr
```

#### 50. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L440-L443` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L639-L642) · [Before (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L440-L443)

```diff
- 
-     function be(ee, Me, Pe) {
-       return [Me = Math.max(0, Math.min(ee.length, Me)), Math.max(Me, Math.min(ee.length, Pe))]
-     }
+     const ir = {
+         "aria-autocomplete": "list"
+       },
+       nr = {};
```

#### 51. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L446` → after: `L645-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L645-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L645-L650) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L446)

```diff
-       return Fe(ee, Me, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       let tr = {
+         "aria-autocomplete": "list",
+         "aria-haspopup": "listbox",
+         "aria-controls": rr
+       };
+       return Lr > -1 && (tr["aria-activedescendant"] = rr + "-" + Lr), tr
```

#### 52. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L450-L464` → after: `L655-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L655-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L655-L660) · [Before (L450-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L450-L464)

```diff
-       let Pe = ee.charCodeAt(Me);
-       if (!((Be = Pe) >= 55296 && Be < 56320) || Me + 1 == ee.length) return Pe;
-       var Be;
-       let fe = ee.charCodeAt(Me + 1);
-       return function(ee) {
-         return ee >= 56320 && ee < 57344
-       }(fe) ? fe - 56320 + (Pe - 55296 << 10) + 65536 : Pe
-     }
- 
-     function Ae(ee) {
-       return ee <= 65535 ? String.fromCharCode(ee) : (ee -= 65536, String.fromCharCode(55296 + (ee >> 10), 56320 + (1023 & ee)))
-     }
- 
-     function ae(ee) {
-       return ee < 65536 ? 1 : 2
+       if (rr.isUserEvent("input.complete")) {
+         let tr = rr.annotation(qr);
+         if (tr && Lr.activateOnCompletion(tr)) return 12
+       }
+       let tr = rr.isUserEvent("input.type");
+       return tr && Lr.activateOnTyping ? 5 : tr ? 1 : rr.isUserEvent("delete.backward") ? 2 : rr.selection ? 8 : rr.docChanged ? 16 : 0
```

#### 53. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L471-L472` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L663-L665) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L471-L472)

```diff
-       constructor(ee) {
-         this.sections = ee
+       constructor(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.source = rr, this.state = Lr, this.explicit = tr
```

#### 54. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L474-L477` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L667-L668) · [Before (L474-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L474-L477)

```diff
-       get length() {
-         let ee = 0;
-         for (let Me = 0; Me < this.sections.length; Me += 2) ee += this.sections[Me];
-         return ee
+       hasResult() {
+         return !1
```

#### 55. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L479-L484` → after: `L670-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L670-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L670-L681) · [Before (L479-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L479-L484)

```diff
-       get newLength() {
-         let ee = 0;
-         for (let Me = 0; Me < this.sections.length; Me += 2) {
-           let Pe = this.sections[Me + 1];
-           ee += Pe < 0 ? this.sections[Me] : Pe
-         }
+       get isPending() {
+         return 1 == this.state
+       }
+       update(rr, Lr) {
+         let tr = Jr(rr, Lr),
+           pr = this;
+         (8 & tr || 16 & tr && this.touches(rr)) && (pr = new Wr(pr.source, 0)), 4 & tr && 0 == pr.state && (pr = new Wr(this.source, 1)), pr = pr.updateFor(rr, tr);
+         for (let sr of rr.effects)
+           if (sr.is(Zr)) pr = new Wr(pr.source, 1, sr.value);
+           else if (sr.is(vr)) pr = new Wr(pr.source, 0);
+         else if (sr.is(or))
+           for (let rr of sr.value) rr.source == pr.source && (pr = rr);
```

#### 56. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L487-L488` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L684-L685) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L487-L488)

```diff
-       get empty() {
-         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
+       updateFor(rr, Lr) {
+         return this.map(rr.changes)
```

#### 57. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L490-L495` → after: `L687-L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L687-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L687-L14197) · [Before (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L490-L495)

```diff
-       iterGaps(ee) {
-         for (let Me = 0, Pe = 0, Be = 0; Me < this.sections.length;) {
-           let fe = this.sections[Me++],
-             Ee = this.sections[Me++];
-           Ee < 0 ? (ee(Pe, Be, fe), Be += fe) : Be += Ee, Pe += fe
-         }
+       map(rr) {
+         return this
+       }
+       touches(rr) {
+         return rr.changes.touchesRange(Nr(rr.state))
+       }
+     }
+     class Pr extends Wr {
+       constructor(rr, Lr, tr, pr, sr, Kr) {
+         super(rr, 3, Lr), this.limit = tr, this.result = pr, this.from = sr, this.to = Kr
+       }
+       hasResult() {
+         return !0
+       }
+       updateFor(rr, Lr) {
+         var tr;
+ ... (13495 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L497-L498` → after: `L14199-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14199-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14199-L14232) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L497-L498)

```diff
-       iterChangedRanges(ee) {
-         Ve(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+     }
+     Br.empty = new Br(Sr.none, [], [], 0);
+     class ar {
+       constructor(rr, Lr) {
+         this.buffer = rr, this.index = Lr
+       }
+       get id() {
+         return this.buffer[this.index - 4]
+       }
+       get start() {
+         return this.buffer[this.index - 3]
+       }
+       get end() {
+         return this.buffer[this.index - 2]
+       }
+       get size() {
+ ... (18 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L500` → after: `L14234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14234) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L500)

```diff
-       get invertedDesc() {
+       toString() {
```

#### 60. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L502-L507` → after: `L14236-L14237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14236-L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14236-L14237) · [Before (L502-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L502-L507)

```diff
-         for (let Me = 0; Me < this.sections.length;) {
-           let Pe = this.sections[Me++],
-             Be = this.sections[Me++];
-           Be < 0 ? ee.push(Pe, Be) : ee.push(Be, Pe)
-         }
-         return new Je(ee)
+         for (let Lr = 0; Lr < this.buffer.length;) rr.push(this.childString(Lr)), Lr = this.buffer[Lr + 3];
+         return rr.join(",")
```

#### 61. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L509-L510` → after: `L14239-L14247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14239-L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14239-L14247) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L509-L510)

```diff
-       composeDesc(ee) {
-         return this.empty ? ee : ee.empty ? this : Le(this, ee)
+       childString(rr) {
+         let Lr = this.buffer[rr],
+           tr = this.buffer[rr + 3],
+           pr = this.set.types[Lr],
+           sr = pr.name;
+         if (/\W/.test(sr) && !pr.isError && (sr = JSON.stringify(sr)), tr == (rr += 4)) return sr;
+         let Kr = [];
+         for (; rr < tr;) Kr.push(this.childString(rr)), rr = this.buffer[rr + 3];
+         return sr + "(" + Kr.join(",") + ")"
```

#### 62. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L512-L514` → after: `L14249-L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14249-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14249-L14254) · [Before (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L512-L514)

```diff
-       mapDesc(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return ee.empty ? this : ye(this, ee, Me)
+       findChild(rr, Lr, tr, pr, sr) {
+         let {
+           buffer: Kr
+         } = this, Cr = -1;
+         for (let br = rr; br != Lr && !(Zr(sr, pr, Kr[br + 1], Kr[br + 2]) && (Cr = br, tr > 0)); br = Kr[br + 3]);
+         return Cr
```

#### 63. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L516-L519` → after: `L14256-L14258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14256-L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14256-L14258) · [Before (L516-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L516-L519)

```diff
-       mapPos(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
-           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : we.Simple,
-           Be = 0,
+       slice(rr, Lr, tr) {
+         let pr = this.buffer,
+           sr = new Uint16Array(Lr - rr),
```

#### 64. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L521-L533` → after: `L14260-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14260-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14260-L14263) · [Before (L521-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L521-L533)

```diff
-         for (let Ee = 0; Ee < this.sections.length;) {
-           let Ne = this.sections[Ee++],
-             Qe = this.sections[Ee++],
-             Fe = Be + Ne;
-           if (Qe < 0) {
-             if (Fe > ee) return fe + (ee - Be);
-             fe += Ne
-           } else {
-             if (Pe != we.Simple && Fe >= ee && (Pe == we.TrackDel && Be < ee && Fe > ee || Pe == we.TrackBefore && Be < ee || Pe == we.TrackAfter && Fe > ee)) return null;
-             if (Fe > ee || Fe == ee && Me < 0 && !Ne) return ee == Be || Me < 0 ? fe : fe + Qe;
-             fe += Qe
-           }
-           Be = Fe
+         for (let Cr = rr, br = 0; Cr < Lr;) {
+           sr[br++] = pr[Cr++], sr[br++] = pr[Cr++] - tr;
+           let Lr = sr[br++] = pr[Cr++] - tr;
+           sr[br++] = pr[Cr++] - rr, Kr = Math.max(Kr, Lr)
```

#### 65. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L535-L536` → after: `L14265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14265) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L535-L536)

```diff
-         if (ee > Be) throw new RangeError(`Position ${ee} is out of range for changeset of length ${Be}`);
-         return fe
+         return new er(sr, Kr, this.set)
```

#### 66. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L538-L545` → after: `L14267-L14282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14267-L14282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14267-L14282) · [Before (L538-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L538-L545)

```diff
-       touchesRange(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
-         for (let Pe = 0, Be = 0; Pe < this.sections.length && Be <= Me;) {
-           let fe = Be + this.sections[Pe++];
-           if (this.sections[Pe++] >= 0 && Be <= Me && fe >= ee) return !(Be < ee && fe > Me) || "cover";
-           Be = fe
-         }
-         return !1
+     }
+ 
+     function Zr(rr, Lr, tr, pr) {
+       switch (rr) {
+         case -2:
+           return tr < Lr;
+         case -1:
+           return pr >= Lr && tr < Lr;
+         case 0:
+           return tr < Lr && pr > Lr;
+         case 1:
+           return tr <= Lr && pr > Lr;
+         case 2:
+           return pr > Lr;
+         case 4:
+           return !0
```

#### 67. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L547-L552` → after: `L14284-L14327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14284-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14284-L14327) · [Before (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L547-L552)

```diff
-       toString() {
-         let ee = "";
-         for (let Me = 0; Me < this.sections.length;) {
-           let Pe = this.sections[Me++],
-             Be = this.sections[Me++];
-           ee += (ee ? " " : "") + Pe + (Be >= 0 ? ":" + Be : "")
+     }
+ 
+     function vr(rr, Lr, tr, pr) {
+       for (var sr; rr.from == rr.to || (tr < 1 ? rr.from >= Lr : rr.from > Lr) || (tr > -1 ? rr.to <= Lr : rr.to < Lr);) {
+         let Lr = !pr && rr instanceof xr && rr.index < 0 ? null : rr.parent;
+         if (!Lr) return rr;
+         rr = Lr
+       }
+       let Kr = pr ? 0 : qr.IgnoreOverlays;
+       if (pr)
+         for (let Cr = rr, br = Cr.parent; br; Cr = br, br = Cr.parent) Cr instanceof xr && Cr.index < 0 && (null === (sr = br.enter(Lr, tr, Kr)) || void 0 === sr ? void 0 : sr.from) != Cr.from && (rr = br);
+       for (;;) {
+         let pr = rr.enter(Lr, tr, Kr);
+         if (!pr) return rr;
+         rr = pr
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L556-L561` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14331-L14332) · [Before (L556-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L556-L561)

```diff
-       toJSON() {
-         return this.sections
-       }
-       static fromJSON(ee) {
-         if (!Array.isArray(ee) || ee.length % 2 || ee.some((ee => "number" != typeof ee))) throw new RangeError("Invalid JSON representation of ChangeDesc");
-         return new Je(ee)
+       get node() {
+         return this
```

#### 69. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L563-L564` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14334-L14335) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L563-L564)

```diff
-       static create(ee) {
-         return new Je(ee)
+       get next() {
+         return this.parent
```

#### 70. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L568-L569` → after: `L14339-L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14339-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14339-L14340) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L568-L569)

```diff
-       constructor(ee, Me) {
-         super(ee), this.inserted = Me
+       constructor(rr, Lr, tr, pr) {
+         super(), this._tree = rr, this.from = Lr, this.index = tr, this._parent = pr
```

#### 71. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L571-L573` → after: `L14342-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14342-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14342-L14343) · [Before (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L571-L573)

```diff
-       apply(ee) {
-         if (this.length != ee.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return Ve(this, ((Me, Pe, Be, fe, Ee) => ee = ee.replace(Be, Be + (Pe - Me), Ee)), !1), ee
+       get type() {
+         return this._tree.type
```

#### 72. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L575-L576` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14345-L14346) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L575-L576)

```diff
-       mapDesc(ee) {
-         return ye(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
+       get name() {
+         return this._tree.type.name
```

#### 73. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L578-L588` → after: `L14348-L14370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14348-L14370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14348-L14370) · [Before (L578-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L578-L588)

```diff
-       invert(ee) {
-         let Me = this.sections.slice(),
-           Pe = [];
-         for (let Be = 0, fe = 0; Be < Me.length; Be += 2) {
-           let Ee = Me[Be],
-             Ne = Me[Be + 1];
-           if (Ne >= 0) {
-             Me[Be] = Ne, Me[Be + 1] = Ee;
-             let Qe = Be >> 1;
-             for (; Pe.length < Qe;) Pe.push(me.empty);
-             Pe.push(Ee ? ee.slice(fe, fe + Ee) : me.empty)
+       get to() {
+         return this.from + this._tree.length
+       }
+       nextChild(rr, Lr, tr, pr) {
+         let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         for (let Kr = this;;) {
+           for (let {
+               children: Cr,
+               positions: kr
+             } = Kr._tree, Sr = Lr > 0 ? Cr.length : -1; rr != Sr; rr += Lr) {
+             let Sr, Rr = Cr[rr],
+               Nr = kr[rr] + Kr.from;
+             if (sr & qr.EnterBracketed && Rr instanceof Br && (Sr = br.get(Rr)) && !Sr.overlay && Sr.bracketed && tr >= Nr && tr <= Nr + Rr.length || Zr(pr, tr, Nr, Nr + Rr.length))
+               if (Rr instanceof er) {
+                 if (sr & qr.ExcludeBuffers) continue;
+                 let Cr = Rr.findChild(0, Rr.buffer.length, Lr, tr - Nr, pr);
+ ... (7 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L590` → after: `L14372-L14373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14372-L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14372-L14373) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L590)

```diff
-           fe += Ee
+           if (sr & qr.IncludeAnonymous || !Kr.type.isAnonymous) return null;
+           if (rr = Kr.index >= 0 ? Kr.index + Lr : Lr < 0 ? -1 : Kr._parent._tree.children.length, Kr = Kr._parent, !Kr) return null
```

#### 75. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L594-L595` → after: `L14376-L14377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14376-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14376-L14377) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L594-L595)

```diff
-       compose(ee) {
-         return this.empty ? ee : ee.empty ? this : Le(this, ee, !0)
+       get firstChild() {
+         return this.nextChild(0, 1, 0, 4)
```

#### 76. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L597-L599` → after: `L14379-L14380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14379-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14379-L14380) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L597-L599)

```diff
-       map(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return ee.empty ? this : ye(this, ee, Me, !0)
+       get lastChild() {
+         return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
```

#### 77. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L601-L602` → after: `L14382-L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14382-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14382-L14383) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L601-L602)

```diff
-       iterChanges(ee) {
-         Ve(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       childAfter(rr) {
+         return this.nextChild(0, 1, rr, 2)
```

#### 78. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L604-L605` → after: `L14385-L14386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14385-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14385-L14386) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L604-L605)

```diff
-       get desc() {
-         return Je.create(this.sections)
+       childBefore(rr) {
+         return this.nextChild(this._tree.children.length - 1, -1, rr, -2)
```

#### 79. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L607-L631` → after: `L14388-L14389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14388-L14389) · [Before (L607-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L607-L631)

```diff
-       filter(ee) {
-         let Me = [],
-           Pe = [],
-           Be = [],
-           fe = new Ce(this);
-         ee: for (let Ee = 0, Ne = 0;;) {
-           let Qe = Ee == ee.length ? 1e9 : ee[Ee++];
-           for (; Ne < Qe || Ne == Qe && 0 == fe.len;) {
-             if (fe.done) break ee;
-             let ee = Math.min(fe.len, Qe - Ne);
-             le(Be, ee, -1);
-             let Ee = -1 == fe.ins ? -1 : 0 == fe.off ? fe.ins : 0;
-             le(Me, ee, Ee), Ee > 0 && Ge(Pe, Me, fe.text), fe.forward(ee), Ne += ee
-           }
-           let Fe = ee[Ee++];
-           for (; Ne < Fe;) {
- ... (9 more removed lines; see GitHub link above)
+       prop(rr) {
+         return this._tree.prop(rr)
```

#### 80. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L633-L638` → after: `L14391-L14401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14391-L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14391-L14401) · [Before (L633-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L633-L638)

```diff
-       toJSON() {
-         let ee = [];
-         for (let Me = 0; Me < this.sections.length; Me += 2) {
-           let Pe = this.sections[Me],
-             Be = this.sections[Me + 1];
-           Be < 0 ? ee.push(Pe) : 0 == Be ? ee.push([Pe]) : ee.push([Pe].concat(this.inserted[Me >> 1].toJSON()))
+       enter(rr, Lr) {
+         let tr, pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (!(pr & qr.IgnoreOverlays) && (tr = br.get(this._tree)) && tr.overlay) {
+           let sr = rr - this.from,
+             Kr = pr & qr.EnterBracketed && tr.bracketed;
+           for (let {
+               from: rr,
+               to: pr
+             }
+             of tr.overlay)
+             if ((Lr > 0 || Kr ? rr <= sr : rr < sr) && (Lr < 0 || Kr ? pr >= sr : pr > sr)) return new xr(tr.tree, tr.overlay[0].from + this.from, -1, this)
```

#### 81. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L642-L646` → after: `L14410-L14428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14410-L14428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14410-L14428) · [Before (L642-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L642-L646)

```diff
-       static of (ee, Me, Pe) {
-         let Be = [],
-           fe = [],
-           Ee = 0,
-           Ne = null;
+       get parent() {
+         return this._parent ? this._parent.nextSignificantParent() : null
+       }
+       get nextSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
+       }
+       get prevSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
+       }
+       get tree() {
+         return this._tree
+       }
+       toTree() {
+         return this._tree
+       }
+       toString() {
+ ... (3 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L648-L672` → after: `L14430-L14450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14430-L14450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14430-L14450) · [Before (L648-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L648-L672)

```diff
-         function Qe() {
-           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Be.length) return;
-           Ee < Me && le(Be, Me - Ee, -1);
-           let ee = new Xe(Be, fe);
-           Ne = Ne ? Ne.compose(ee.map(Ne)) : ee, Be = [], fe = [], Ee = 0
-         }
-         return function ee(Fe) {
-           if (Array.isArray(Fe))
-             for (let Me of Fe) ee(Me);
-           else if (Fe instanceof Xe) {
-             if (Fe.length != Me) throw new RangeError(`Mismatched change set length (got ${Fe.length}, expected ${Me})`);
-             Qe(), Ne = Ne ? Ne.compose(Fe.map(Ne)) : Fe
-           } else {
-             let {
-               from: ee,
-               to: Ne = ee,
- ... (9 more removed lines; see GitHub link above)
+     function jr(rr, Lr, tr, pr) {
+       let sr = rr.cursor(),
+         Kr = [];
+       if (!sr.firstChild()) return Kr;
+       if (null != tr)
+         for (let Cr = !1; !Cr;)
+           if (Cr = sr.type.is(tr), !sr.nextSibling()) return Kr;
+       for (;;) {
+         if (null != pr && sr.type.is(pr)) return Kr;
+         if (sr.type.is(Lr) && Kr.push(sr.node), !sr.nextSibling()) return null == pr ? Kr : []
+       }
+     }
+ 
+     function gr(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lr.length - 1;
+       for (let pr = rr; tr >= 0; pr = pr.parent) {
+ ... (5 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L674-L675` → after: `L14452-L14456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14452-L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14452-L14456) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L674-L675)

```diff
-       static empty(ee) {
-         return new Xe(ee ? [ee, -1] : [], [])
+       return !0
+     }
+     class cr {
+       constructor(rr, Lr, tr, pr) {
+         this.parent = rr, this.buffer = Lr, this.index = tr, this.start = pr
```

#### 84. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L677-L678` → after: `L14458-L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14458-L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14458-L14521) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L677-L678)

```diff
-       static fromJSON(ee) {
-         if (!Array.isArray(ee)) throw new RangeError("Invalid JSON representation of ChangeSet");
+     }
+     class lr extends wr {
+       get name() {
+         return this.type.name
+       }
+       get from() {
+         return this.context.start + this.context.buffer.buffer[this.index + 1]
+       }
+       get to() {
+         return this.context.start + this.context.buffer.buffer[this.index + 2]
+       }
+       constructor(rr, Lr, tr) {
+         super(), this.context = rr, this._parent = Lr, this.index = tr, this.type = rr.buffer.set.types[rr.buffer.buffer[tr]]
+       }
+       child(rr, Lr, tr) {
+         let {
+ ... (48 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L680-L691` → after: `L14523-L14531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14523-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14523-L14531) · [Before (L680-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L680-L691)

```diff
-           Pe = [];
-         for (let Be = 0; Be < ee.length; Be++) {
-           let fe = ee[Be];
-           if ("number" == typeof fe) Me.push(fe, -1);
-           else {
-             if (!Array.isArray(fe) || "number" != typeof fe[0] || fe.some(((ee, Me) => Me && "string" != typeof ee))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == fe.length) Me.push(fe[0], 0);
-             else {
-               for (; Pe.length < Be;) Pe.push(me.empty);
-               Pe[Be] = me.of(fe.slice(1)), Me.push(fe[0], Pe[Be].length)
-             }
-           }
+           Lr = [],
+           {
+             buffer: tr
+           } = this.context,
+           pr = this.index + 4,
+           sr = tr.buffer[this.index + 3];
+         if (sr > pr) {
+           let Kr = tr.buffer[this.index + 1];
+           rr.push(tr.slice(pr, sr, Kr)), Lr.push(0)
```

#### 86. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L693` → after: `L14533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14533) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L693)

```diff
-         return new Xe(Me, Pe)
+         return new Br(this.type, rr, Lr, this.to - this.from)
```

#### 87. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L695-L696` → after: `L14535-L14536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14535-L14536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14535-L14536) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L695-L696)

```diff
-       static createSet(ee, Me) {
-         return new Xe(ee, Me)
+       toString() {
+         return this.context.buffer.childString(this.index)
```

#### 88. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L700-L704` → after: `L14540-L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14540-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14540-L14550) · [Before (L700-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L700-L704)

```diff
-     function le(ee, Me, Pe) {
-       let Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == Me && Pe <= 0) return;
-       let fe = ee.length - 2;
-       fe >= 0 && Pe <= 0 && Pe == ee[fe + 1] ? ee[fe] += Me : fe >= 0 && 0 == Me && 0 == ee[fe] ? ee[fe + 1] += Pe : Be ? (ee[fe] += Me, ee[fe + 1] += Pe) : ee.push(Me, Pe)
+     function fr(rr) {
+       if (!rr.length) return null;
+       let Lr = 0,
+         tr = rr[0];
+       for (let Kr = 1; Kr < rr.length; Kr++) {
+         let pr = rr[Kr];
+         (pr.from > tr.from || pr.to < tr.to) && (tr = pr, Lr = Kr)
+       }
+       let pr = tr instanceof xr && tr.index < 0 ? null : tr.parent,
+         sr = rr.slice();
+       return pr ? sr[Lr] = pr : sr.splice(Lr, 1), new ur(sr, tr)
```

#### 89. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L706-L713` → after: `L14552-L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14552-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14552-L14557) · [Before (L706-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L706-L713)

```diff
- 
-     function Ge(ee, Me, Pe) {
-       if (0 == Pe.length) return;
-       let Be = Me.length - 2 >> 1;
-       if (Be < ee.length) ee[ee.length - 1] = ee[ee.length - 1].append(Pe);
-       else {
-         for (; ee.length < Be;) ee.push(me.empty);
-         ee.push(Pe)
+     class ur {
+       constructor(rr, Lr) {
+         this.heads = rr, this.node = Lr
+       }
+       get next() {
+         return fr(this.heads)
```

#### 90. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L716-L722` → after: `L14560-L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14560-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14560-L14566) · [Before (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L716-L722)

```diff
- 
-     function Ve(ee, Me, Pe) {
-       let Be = ee.inserted;
-       for (let fe = 0, Ee = 0, Ne = 0; Ne < ee.sections.length;) {
-         let Qe = ee.sections[Ne++],
-           Fe = ee.sections[Ne++];
-         if (Fe < 0) fe += Qe, Ee += Qe;
+     class Hr {
+       get name() {
+         return this.type.name
+       }
+       constructor(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = Lr & ~qr.EnterBracketed, rr instanceof xr) this.yieldNode(rr);
```

#### 91. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L724-L728` → after: `L14568-L14570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14568-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14568-L14570) · [Before (L724-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L724-L728)

```diff
-           let ge = fe,
-             Ue = Ee,
-             Ke = me.empty;
-           for (; ge += Qe, Ue += Fe, Fe && Be && (Ke = Ke.append(Be[Ne - 2 >> 1])), !(Pe || Ne == ee.sections.length || ee.sections[Ne + 1] < 0);) Qe = ee.sections[Ne++], Fe = ee.sections[Ne++];
-           Me(fe, ge, Ee, Ue, Ke), fe = ge, Ee = Ue
+           this._tree = rr.context.parent, this.buffer = rr.context;
+           for (let Lr = rr._parent; Lr; Lr = Lr._parent) this.stack.unshift(Lr.index);
+           this.bufferNode = rr, this.yieldBuf(rr.index)
```

#### 92. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L731-L752` → after: `L14573-L14626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14573-L14626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14573-L14626) · [Before (L731-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L731-L752)

```diff
-     }
- 
-     function ye(ee, Me, Pe) {
-       let Be = [],
-         fe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         Ee = new Ce(ee),
-         Ne = new Ce(Me),
-         Qe = 0;
-       for (let Fe = -1;;) {
-         if (++Qe > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (Ee.done && Ne.len || Ne.done && Ee.len) throw new Error("Mismatched change set lengths");
-         if (-1 == Ee.ins && -1 == Ne.ins) {
-           let ee = Math.min(Ee.len, Ne.len);
-           le(Be, ee, -1), Ee.forward(ee), Ne.forward(ee)
-         } else if (Ne.ins >= 0 && (Ee.ins < 0 || Fe == Ee.i || 0 == Ee.off && (Ne.len < Ee.len || Ne.len == Ee.len && !Pe))) {
-           let ee = Ne.len;
- ... (6 more removed lines; see GitHub link above)
+       yieldNode(rr) {
+         return !!rr && (this._tree = rr, this.type = rr.type, this.from = rr.from, this.to = rr.to, !0)
+       }
+       yieldBuf(rr, Lr) {
+         this.index = rr;
+         let {
+           start: tr,
+           buffer: pr
+         } = this.buffer;
+         return this.type = Lr || pr.set.types[pr.buffer[rr]], this.from = tr + pr.buffer[rr + 1], this.to = tr + pr.buffer[rr + 2], !0
+       }
+       yield(rr) {
+         return !!rr && (rr instanceof xr ? (this.buffer = null, this.yieldNode(rr)) : (this.buffer = rr.context, this.yieldBuf(rr.index, rr.type)))
+       }
+       toString() {
+         return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
+ ... (38 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L754-L768` → after: `L14628-L14716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14628-L14716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14628-L14716) · [Before (L754-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L754-L768)

```diff
-           if (!(Ee.ins >= 0)) {
-             if (Ee.done && Ne.done) return fe ? Xe.createSet(Be, fe) : Je.create(Be);
-             throw new Error("Mismatched change set lengths")
-           } {
-             let ee = 0,
-               Me = Ee.len;
-             for (; Me;) {
-               if (++Qe > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
-               if (-1 == Ne.ins) {
-                 let Pe = Math.min(Me, Ne.len);
-                 ee += Pe, Me -= Pe, Ne.forward(Pe)
-               } else {
-                 if (!(0 == Ne.ins && Ne.len < Me)) break;
-                 Me -= Ne.len, Ne.next()
-               }
+           let rr = Lr.buffer[this.index + 3];
+           if (rr < (tr < 0 ? Lr.buffer.length : Lr.buffer[this.stack[tr] + 3])) return this.yieldBuf(rr)
+         }
+         return tr < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + rr, rr, 0, 4, this.mode))
+       }
+       nextSibling() {
+         return this.sibling(1)
+       }
+       prevSibling() {
+         return this.sibling(-1)
+       }
+       atLastNode(rr) {
+         let Lr, tr, {
+           buffer: pr
+         } = this;
+         if (pr) {
+ ... (73 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L770` → after: `L14718-L14739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14718-L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14718-L14739) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L770)

```diff
-             le(Be, ee, Fe < Ee.i ? Ee.ins : 0), fe && Fe < Ee.i && Ge(fe, Be, Ee.text), Fe = Ee.i, Ee.forward(Ee.len - Me)
+             this.type.isAnonymous || (pr = !0)
+           }
+           for (;;) {
+             if (pr && Lr && Lr(this), pr = this.type.isAnonymous, !tr) return;
+             if (this.nextSibling()) break;
+             this.parent(), tr--, pr = !0
+           }
+         }
+       }
+       matchContext(rr) {
+         if (!this.buffer) return gr(this.node.parent, rr);
+         let {
+           buffer: Lr
+         } = this.buffer, {
+           types: tr
+         } = Lr.set;
+ ... (6 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L777-L795` → after: `L14752-L14759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14752-L14759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14752-L14759) · [Before (L777-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L777-L795)

```diff
-       let Pe = [],
-         Be = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         fe = new Ce(ee),
-         Ee = new Ce(Me),
-         Ne = 0;
-       for (let Qe = !1;;) {
-         if (++Ne > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (fe.done && Ee.done) return Be ? Xe.createSet(Pe, Be) : Je.create(Pe);
-         if (0 == fe.ins) le(Pe, fe.len, 0, Qe), fe.next();
-         else if (0 != Ee.len || Ee.done) {
-           if (fe.done || Ee.done) throw new Error("Mismatched change set lengths");
-           {
-             let ee = Math.min(fe.len2, Ee.len),
-               Me = Pe.length;
-             if (-1 == fe.ins) {
-               let Me = -1 == Ee.ins ? -1 : Ee.off ? 0 : Ee.ins;
- ... (3 more removed lines; see GitHub link above)
+       if (!rr.isAnonymous || Lr instanceof er || Lr.type != rr) return 1;
+       let tr = Yr.get(Lr);
+       if (null == tr) {
+         tr = 1;
+         for (let pr of Lr.children) {
+           if (pr.type != rr || !(pr instanceof Br)) {
+             tr = 1;
+             break
```

#### 96. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L797` → after: `L14761-L14763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14761-L14763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14761-L14763) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L797)

```diff
-         } else le(Pe, 0, Ee.ins, Qe), Be && Ge(Be, Pe, Ee.text), Ee.next()
+           tr += Fr(rr, pr)
+         }
+         Yr.set(Lr, tr)
```

#### 97. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L801-L808` → after: `L14800-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14800-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14800-L14801) · [Before (L801-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L801-L808)

```diff
-       constructor(ee) {
-         this.set = ee, this.i = 0, this.next()
-       }
-       next() {
-         let {
-           sections: ee
-         } = this.set;
-         this.i < ee.length ? (this.len = ee[this.i++], this.ins = ee[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
+       constructor() {
+         this.map = new WeakMap
```

#### 98. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L810-L811` → after: `L14803-L14805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14803-L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14803-L14805) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L810-L811)

```diff
-       get done() {
-         return -2 == this.ins
+       setBuffer(rr, Lr, tr) {
+         let pr = this.map.get(rr);
+         pr || this.map.set(rr, pr = new Map), pr.set(Lr, tr)
```

#### 99. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L813-L814` → after: `L14807-L14809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14807-L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14807-L14809) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L813-L814)

```diff
-       get len2() {
-         return this.ins < 0 ? this.len : this.ins
+       getBuffer(rr, Lr) {
+         let tr = this.map.get(rr);
+         return tr && tr.get(Lr)
```

#### 100. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L816-L820` → after: `L14811-L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14811-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14811-L14812) · [Before (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L816-L820)

```diff
-       get text() {
-         let {
-           inserted: ee
-         } = this.set, Me = this.i - 2 >> 1;
-         return Me >= ee.length ? me.empty : ee[Me]
+       set(rr, Lr) {
+         rr instanceof lr ? this.setBuffer(rr.context.buffer, rr.index, Lr) : rr instanceof xr && this.map.set(rr.tree, Lr)
```

#### 101. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L822-L826` → after: `L14814-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14814-L14815) · [Before (L822-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L822-L826)

```diff
-       textBit(ee) {
-         let {
-           inserted: Me
-         } = this.set, Pe = this.i - 2 >> 1;
-         return Pe >= Me.length && !ee ? me.empty : Me[Pe].slice(this.off, null == ee ? void 0 : this.off + ee)
+       get(rr) {
+         return rr instanceof lr ? this.getBuffer(rr.context.buffer, rr.index) : rr instanceof xr ? this.map.get(rr.tree) : void 0
```

#### 102. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L828-L829` → after: `L14817-L14818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14817-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14817-L14818) · [Before (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L828-L829)

```diff
-       forward(ee) {
-         ee == this.len ? this.next() : (this.len -= ee, this.off += ee)
+       cursorSet(rr, Lr) {
+         rr.buffer ? this.setBuffer(rr.buffer.buffer, rr.index, Lr) : this.map.set(rr.tree, Lr)
```

#### 103. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L831-L832` → after: `L14820-L14821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14820-L14821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14820-L14821) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L831-L832)

```diff
-       forward2(ee) {
-         -1 == this.ins ? this.forward(ee) : ee == this.ins ? this.next() : (this.ins -= ee, this.off += ee)
+       cursorGet(rr) {
+         return rr.buffer ? this.getBuffer(rr.buffer.buffer, rr.index) : this.map.get(rr.tree)
```

#### 104. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L836-L840` → after: `L14825-L14828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14825-L14828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14825-L14828) · [Before (L836-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L836-L840)

```diff
-       constructor(ee, Me, Pe) {
-         this.from = ee, this.to = Me, this.flags = Pe
-       }
-       get anchor() {
-         return 32 & this.flags ? this.to : this.from
+       constructor(rr, Lr, tr, pr) {
+         let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         this.from = rr, this.to = Lr, this.tree = tr, this.offset = pr, this.open = (sr ? 1 : 0) | (Kr ? 2 : 0)
```

#### 105. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L842-L843` → after: `L14830-L14831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14830-L14831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14830-L14831) · [Before (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L842-L843)

```diff
-       get head() {
-         return 32 & this.flags ? this.from : this.to
+       get openStart() {
+         return (1 & this.open) > 0
```

#### 106. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L845-L846` → after: `L14833-L14834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14833-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14833-L14834) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L845-L846)

```diff
-       get empty() {
-         return this.from == this.to
+       get openEnd() {
+         return (2 & this.open) > 0
```

#### 107. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L848-L849` → after: `L14836-L14841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14836-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14836-L14841) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L848-L849)

```diff
-       get assoc() {
-         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
+       static addTree(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           pr = [new Dr(0, rr.length, rr, 0, !1, tr)];
+         for (let sr of Lr) sr.to > rr.length && pr.push(sr);
+         return pr
```

#### 108. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L851-L853` → after: `L14843-L14866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14843-L14866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14843-L14866) · [Before (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L851-L853)

```diff
-       get bidiLevel() {
-         let ee = 7 & this.flags;
-         return 7 == ee ? null : ee
+       static applyChanges(rr, Lr) {
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
+         if (!Lr.length) return rr;
+         let pr = [],
+           sr = 1,
+           Kr = rr.length ? rr[0] : null;
+         for (let Cr = 0, br = 0, kr = 0;; Cr++) {
+           let Sr = Cr < Lr.length ? Lr[Cr] : null,
+             Rr = Sr ? Sr.fromA : 1e9;
+           if (Rr - br >= tr)
+             for (; Kr && Kr.from < Rr;) {
+               let Lr = Kr;
+               if (br >= Lr.from || Rr <= Lr.to || kr) {
+                 let rr = Math.max(Lr.from, br) - kr,
+                   tr = Math.min(Lr.to, Rr) - kr;
+                 Lr = rr >= tr ? null : new Dr(rr, tr, Lr.tree, Lr.offset + kr, Cr > 0, !!Sr)
+ ... (8 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L855-L857` → after: `L14868-L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14868-L14871) · [Before (L855-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L855-L857)

```diff
-       get goalColumn() {
-         let ee = this.flags >> 6;
-         return 16777215 == ee ? void 0 : ee
+     }
+     class Tr {
+       startParse(rr, Lr, tr) {
+         return "string" == typeof rr && (rr = new Jr(rr)), tr = tr ? tr.length ? tr.map((rr => new Kr(rr.from, rr.to))) : [new Kr(0, 0)] : [new Kr(0, rr.length)], this.createParse(rr, Lr || [], tr)
```

#### 110. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L859-L861` → after: `L14873-L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14873-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14873-L14878) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L859-L861)

```diff
-       map(ee) {
-         let Me, Pe, Be = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return this.empty ? Me = Pe = ee.mapPos(this.from, Be) : (Me = ee.mapPos(this.from, 1), Pe = ee.mapPos(this.to, -1)), Me == this.from && Pe == this.to ? this : new We(Me, Pe, this.flags)
+       parse(rr, Lr, tr) {
+         let pr = this.startParse(rr, Lr, tr);
+         for (;;) {
+           let rr = pr.advance();
+           if (rr) return rr
+         }
```

#### 111. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L863-L868` → after: `L14880-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14880-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14880-L14883) · [Before (L863-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L863-L868)

```diff
-       extend(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
-           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (ee <= this.anchor && Me >= this.anchor) return Ye.range(ee, Me, void 0, void 0, Pe);
-         let Be = Math.abs(ee - this.anchor) > Math.abs(Me - this.anchor) ? ee : Me;
-         return Ye.range(this.anchor, Be, void 0, void 0, Pe)
+     }
+     class Jr {
+       constructor(rr) {
+         this.string = rr
```

#### 112. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L870-L872` → after: `L14885-L14886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14885-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14885-L14886) · [Before (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L870-L872)

```diff
-       eq(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.anchor == ee.anchor && this.head == ee.head && this.goalColumn == ee.goalColumn && (!Me || !this.empty || this.assoc == ee.assoc)
+       get length() {
+         return this.string.length
```

#### 113. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L874-L878` → after: `L14888-L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14888-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14888-L14889) · [Before (L874-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L874-L878)

```diff
-       toJSON() {
-         return {
-           anchor: this.anchor,
-           head: this.head
-         }
+       chunk(rr) {
+         return this.string.slice(rr)
```

#### 114. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L880-L882` → after: `L14891-L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14891-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14891-L14892) · [Before (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L880-L882)

```diff
-       static fromJSON(ee) {
-         if (!ee || "number" != typeof ee.anchor || "number" != typeof ee.head) throw new RangeError("Invalid JSON representation for SelectionRange");
-         return Ye.range(ee.anchor, ee.head)
+       get lineChunks() {
+         return !1
```

#### 115. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L884-L885` → after: `L14894-L14895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14894-L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14894-L14895) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L884-L885)

```diff
-       static create(ee, Me, Pe) {
-         return new We(ee, Me, Pe)
+       read(rr, Lr) {
+         return this.string.slice(rr, Lr)
```

#### 116. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L889-L890` → after: `L14912-L14913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14912-L14913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14912-L14913) · [Before (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L889-L890)

```diff
-       constructor(ee, Me) {
-         this.OO = ee, this.mainIndex = Me
+       constructor(rr, Lr, tr, pr) {
+         this.name = rr, this.set = Lr, this.base = tr, this.modified = pr, this.id = sr++
```

#### 117. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L892-L894` → after: `L14915-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14915-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14915-L14920) · [Before (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L892-L894)

```diff
-       map(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return ee.empty ? this : Ye.create(this.OO.map((Pe => Pe.map(ee, Me))), this.mainIndex)
+       toString() {
+         let {
+           name: rr
+         } = this;
+         for (let Lr of this.modified) Lr.name && (rr = `${Lr.name}(${rr})`);
+         return rr
```

#### 118. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L896-L901` → after: `L14922-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14922-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14922-L14928) · [Before (L896-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L896-L901)

```diff
-       eq(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.OO.length != ee.OO.length || this.mainIndex != ee.mainIndex) return !1;
-         for (let Pe = 0; Pe < this.OO.length; Pe++)
-           if (!this.OO[Pe].eq(ee.OO[Pe], Me)) return !1;
-         return !0
+       static define(rr, Lr) {
+         let tr = "string" == typeof rr ? rr : "?";
+         if (rr instanceof Kr && (Lr = rr), null === Lr || void 0 === Lr ? void 0 : Lr.base) throw new Error("Can not derive from a modified tag");
+         let pr = new Kr(tr, [], null, []);
+         if (pr.set.push(pr), Lr)
+           for (let sr of Lr.set) pr.set.push(sr);
+         return pr
```

#### 119. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L903-L904` → after: `L14930-L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14930-L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14930-L14932) · [Before (L903-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L903-L904)

```diff
-       get main() {
-         return this.OO[this.mainIndex]
+       static defineModifier(rr) {
+         let Lr = new br(rr);
+         return rr => rr.modified.indexOf(Lr) > -1 ? rr : br.get(rr.base || rr, rr.modified.concat(Lr).sort(((rr, Lr) => rr.id - Lr.id)))
```

#### 120. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L906-L907` → after: `L14934-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14934-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14934-L14938) · [Before (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L906-L907)

```diff
-       asSingle() {
-         return 1 == this.OO.length ? this : new Ye([this.main], 0)
+     }
+     let Cr = 0;
+     class br {
+       constructor(rr) {
+         this.name = rr, this.instances = [], this.id = Cr++
```

#### 121. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L909-L911` → after: `L14940-L14961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14940-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14940-L14961) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L909-L911)

```diff
-       addRange(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return Ye.create([ee].concat(this.OO), Me ? 0 : this.mainIndex + 1)
+       static get(rr, Lr) {
+         if (!Lr.length) return rr;
+         let tr = Lr[0].instances.find((tr => {
+           return tr.base == rr && (pr = Lr, sr = tr.modified, pr.length == sr.length && pr.every(((rr, Lr) => rr == sr[Lr])));
+           var pr, sr
+         }));
+         if (tr) return tr;
+         let pr = [],
+           sr = new Kr(rr.name, pr, rr, Lr);
+         for (let Kr of Lr) Kr.instances.push(sr);
+         let Cr = function(rr) {
+           let Lr = [
+             []
+           ];
+           for (let tr = 0; tr < rr.length; tr++)
+             for (let pr = 0, sr = Lr.length; pr < sr; pr++) Lr.push(Lr[pr].concat(rr[tr]));
+ ... (6 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L913-L916` → after: `L14963-L14996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14963-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14963-L14996) · [Before (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L913-L916)

```diff
-       replaceRange(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
-           Pe = this.OO.slice();
-         return Pe[Me] = ee, Ye.create(Pe, this.mainIndex)
+     }
+ 
+     function kr(rr) {
+       let Lr = Object.create(null);
+       for (let tr in rr) {
+         let pr = rr[tr];
+         Array.isArray(pr) || (pr = [pr]);
+         for (let rr of tr.split(" "))
+           if (rr) {
+             let tr = [],
+               sr = 2,
+               Kr = rr;
+             for (let Lr = 0;;) {
+               if ("..." == Kr && Lr > 0 && Lr + 3 == rr.length) {
+                 sr = 1;
+                 break
+ ... (18 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L918-L921` → after: `L14998-L15006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR14998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L14998-L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L14998-L15006) · [Before (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L918-L921)

```diff
-       toJSON() {
-         return {
-           OO: this.OO.map((ee => ee.toJSON())),
-           main: this.mainIndex
+       return Sr.add(Lr)
+     }
+     const Sr = new pr.i({
+       combine(rr, Lr) {
+         let tr, pr, sr;
+         for (; rr || Lr;) {
+           if (!rr || Lr && rr.depth >= Lr.depth ? (sr = Lr, Lr = Lr.next) : (sr = rr, rr = rr.next), tr && tr.mode == sr.mode && !sr.context && !tr.context) continue;
+           let Kr = new Rr(sr.tags, sr.mode, sr.context);
+           tr ? tr.next = Kr : pr = Kr, tr = Kr
```

#### 124. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L924-L930` → after: `L15010-L15013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15010-L15013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15010-L15013) · [Before (L924-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L924-L930)

```diff
-       static fromJSON(ee) {
-         if (!ee || !Array.isArray(ee.OO) || "number" != typeof ee.main || ee.main >= ee.OO.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new Ye(ee.OO.map((ee => We.fromJSON(ee))), ee.main)
-       }
-       static single(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee;
-         return new Ye([Ye.range(ee, Me)], 0)
+     });
+     class Rr {
+       constructor(rr, Lr, tr, pr) {
+         this.tags = rr, this.mode = Lr, this.context = tr, this.next = pr
```

#### 125. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L932-L940` → after: `L15015-L15016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15015-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15015-L15016) · [Before (L932-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L932-L940)

```diff
-       static create(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == ee.length) throw new RangeError("A selection needs at least one range");
-         for (let Pe = 0, Be = 0; Be < ee.length; Be++) {
-           let fe = ee[Be];
-           if (fe.empty ? fe.from <= Pe : fe.from < Pe) return Ye.normalized(ee.slice(), Me);
-           Pe = fe.to
-         }
-         return new Ye(ee, Me)
+       get opaque() {
+         return 0 == this.mode
```

#### 126. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L942-L946` → after: `L15018-L15019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15018-L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15018-L15019) · [Before (L942-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L942-L946)

```diff
-       static cursor(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Pe = arguments.length > 2 ? arguments[2] : void 0,
-           Be = arguments.length > 3 ? arguments[3] : void 0;
-         return We.create(ee, ee, (0 == Me ? 0 : Me < 0 ? 8 : 16) | (null == Pe ? 7 : Math.min(6, Pe)) | (null !== Be && void 0 !== Be ? Be : 16777215) << 6)
+       get inherit() {
+         return 1 == this.mode
```

#### 127. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L948-L950` → after: `L15021-L15022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15021-L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15021-L15022) · [Before (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L948-L950)

```diff
-       static range(ee, Me, Pe, Be, fe) {
-         let Ee = (null !== Pe && void 0 !== Pe ? Pe : 16777215) << 6 | (null == Be ? 7 : Math.min(6, Be));
-         return fe || ee == Me || (fe = Me < ee ? 1 : -1), Me < ee ? We.create(Me, ee, 48 | Ee) : We.create(ee, Me, (fe ? fe < 0 ? 8 : 16 : 0) | Ee)
+       sort(rr) {
+         return !rr || rr.depth < this.depth ? (this.next = rr, this) : (rr.next = this.sort(rr.next), rr)
```

#### 128. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L952-L965` → after: `L15024-L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15024-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15024-L15025) · [Before (L952-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L952-L965)

```diff
-       static normalized(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Pe = ee[Me];
-         ee.sort(((ee, Me) => ee.from - Me.from)), Me = ee.indexOf(Pe);
-         for (let Be = 1; Be < ee.length; Be++) {
-           let Pe = ee[Be],
-             fe = ee[Be - 1];
-           if (Pe.empty ? Pe.from <= fe.to : Pe.from < fe.to) {
-             let Ee = fe.from,
-               Ne = Math.max(Pe.to, fe.to);
-             Be <= Me && Me--, ee.splice(--Be, 2, Pe.anchor > Pe.head ? Ye.range(Ne, Ee) : Ye.range(Ee, Ne))
-           }
-         }
-         return new Ye(ee, Me)
+       get depth() {
+         return this.context ? this.context.length : 0
```

#### 129. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L970-L997` → after: `L15030-L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15030-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15030-L15052) · [Before (L970-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L970-L997)

```diff
-       for (let Pe of ee.OO)
-         if (Pe.to > Me) throw new RangeError("Selection points outside of document")
-     }
-     let xe = 0;
-     class He {
-       constructor(ee, Me, Pe, Be, fe) {
-         this.combine = ee, this.compareInput = Me, this.compare = Pe, this.isStatic = Be, this.id = xe++, this.default = ee([]), this.extensions = "function" == typeof fe ? fe(this) : fe
-       }
-       get reader() {
-         return this
-       }
-       static define() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         return new He(ee.combine || (ee => ee), ee.compareInput || ((ee, Me) => ee === Me), ee.compare || (ee.combine ? (ee, Me) => ee === Me : qe), !!ee.static, ee.enables)
-       }
-       of(ee) {
- ... (12 more removed lines; see GitHub link above)
+       let tr = Object.create(null);
+       for (let Kr of rr)
+         if (Array.isArray(Kr.tag))
+           for (let rr of Kr.tag) tr[rr.id] = Kr.class;
+         else tr[Kr.tag.id] = Kr.class;
+       let {
+         scope: pr,
+         all: sr = null
+       } = Lr || {};
+       return {
+         style: rr => {
+           let Lr = sr;
+           for (let pr of rr)
+             for (let rr of pr.set) {
+               let pr = tr[rr.id];
+               if (pr) {
+ ... (7 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1001-L1002` → after: `L15056-L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15056-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15056-L15060) · [Before (L1001-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1001-L1002)

```diff
-     function qe(ee, Me) {
-       return ee == Me || ee.length == Me.length && ee.every(((ee, Pe) => ee === Me[Pe]))
+     function yr(rr, Lr, tr) {
+       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rr.length,
+         Kr = new qr(pr, Array.isArray(Lr) ? Lr : [Lr], tr);
+       Kr.highlightRange(rr.cursor(), pr, sr, "", Kr.highlighters), Kr.flush(sr)
```

#### 131. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1005-L1006` → after: `L15064-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15064-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15064-L15065) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1005-L1006)

```diff
-       constructor(ee, Me, Pe, Be) {
-         this.dependencies = ee, this.facet = Me, this.type = Pe, this.value = Be, this.id = xe++
+       constructor(rr, Lr, tr) {
+         this.at = rr, this.highlighters = Lr, this.span = tr, this.class = ""
```

#### 132. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1008-L1024` → after: `L15067-L15091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15067-L15091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15067-L15091) · [Before (L1008-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1008-L1024)

```diff
-       dynamicSlot(ee) {
-         var Me;
-         let Pe = this.value,
-           Be = this.facet.compareInput,
-           fe = this.id,
-           Ee = ee[fe] >> 1,
-           Ne = 2 == this.type,
-           Qe = !1,
-           Fe = !1,
-           ge = [];
-         for (let Ue of this.dependencies) "doc" == Ue ? Qe = !0 : "selection" == Ue ? Fe = !0 : 0 == (1 & (null !== (Me = ee[Ue.id]) && void 0 !== Me ? Me : 1)) && ge.push(ee[Ue.id]);
-         return {
-           create: ee => (ee.values[Ee] = Pe(ee), 1),
-           update(ee, Me) {
-             if (Qe && Me.docChanged || Fe && (Me.docChanged || Me.selection) || ce(ee, ge)) {
-               let Me = Pe(ee);
- ... (1 more removed lines; see GitHub link above)
+       startSpan(rr, Lr) {
+         Lr != this.class && (this.flush(rr), rr > this.at && (this.at = rr), this.class = Lr)
+       }
+       flush(rr) {
+         rr > this.at && this.class && this.span(this.at, rr, this.class)
+       }
+       highlightRange(rr, Lr, tr, sr, Kr) {
+         let {
+           type: Cr,
+           from: br,
+           to: kr
+         } = rr;
+         if (br >= tr || kr <= Lr) return;
+         Cr.isTop && (Kr = this.highlighters.filter((rr => !rr.scope || rr.scope(Cr))));
+         let Nr = sr,
+           yr = function(rr) {
+ ... (9 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1026-L1034` → after: `L15093-L15109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15093-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15093-L15109) · [Before (L1026-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1026-L1034)

```diff
-             return 0
-           },
-           reconfigure: (ee, Me) => {
-             let Qe, Fe = Me.config.address[fe];
-             if (null != Fe) {
-               let fe = UM(Me, Fe);
-               if (this.dependencies.every((Pe => Pe instanceof He ? Me.facet(Pe) === ee.facet(Pe) : !(Pe instanceof he) || Me.field(Pe, !1) == ee.field(Pe, !1))) || (Ne ? pe(Qe = Pe(ee), fe, Be) : Be(Qe = Pe(ee), fe))) return ee.values[Ee] = fe, 0
-             } else Qe = Pe(ee);
-             return ee.values[Ee] = Qe, 1
+             return tr
+           }(Kr, yr.tags);
+         if (qr && (Nr && (Nr += " "), Nr += qr, 1 == yr.mode && (sr += (sr ? " " : "") + qr)), this.startSpan(Math.max(Lr, br), Nr), yr.opaque) return;
+         let Br = rr.tree && rr.tree.prop(pr.i.mounted);
+         if (Br && Br.overlay) {
+           let pr = rr.node.enter(Br.overlay[0].from + br, 1),
+             Cr = this.highlighters.filter((rr => !rr.scope || rr.scope(Br.tree.type))),
+             Sr = rr.firstChild();
+           for (let Rr = 0, yr = br;; Rr++) {
+             let qr = Rr < Br.overlay.length ? Br.overlay[Rr] : null,
+               ar = qr ? qr.from + br : kr,
+               er = Math.max(Lr, yr),
+               Zr = Math.min(tr, ar);
+             if (er < Zr && Sr)
+               for (; rr.from < Zr && (this.highlightRange(rr, er, Zr, sr, Kr), this.startSpan(Math.min(Zr, rr.to), Nr), !(rr.to >= ar) && rr.nextSibling()););
+             if (!qr || ar > tr) break;
+ ... (1 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1039-L1044` → after: `L15124-L15227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15124-L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15124-L15227) · [Before (L1039-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1039-L1044)

```diff
- 
-     function pe(ee, Me, Pe) {
-       if (ee.length != Me.length) return !1;
-       for (let Be = 0; Be < ee.length; Be++)
-         if (!Pe(ee[Be], Me[Be])) return !1;
-       return !0
+     const Br = Kr.define,
+       ar = Br(),
+       er = Br(),
+       Zr = Br(er),
+       vr = Br(er),
+       wr = Br(),
+       xr = Br(wr),
+       jr = Br(wr),
+       gr = Br(),
+       cr = Br(gr),
+       lr = Br(),
+       fr = Br(),
+       ur = Br(),
+       Hr = Br(ur),
+       Er = Br(),
+       Yr = {
+ ... (88 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1048-L1050` → after: `L15341-L15349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15341-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15341-L15349) · [Before (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1048-L1050)

```diff
-       let Pe = !1;
-       for (let Be of Me) 1 & gM(ee, Be) && (Pe = !0);
-       return Pe
+       return tr => {
+         let {
+           state: pr,
+           dispatch: sr
+         } = tr;
+         if (pr.readOnly) return !1;
+         let Kr = rr(Lr, pr);
+         return !!Kr && (sr(pr.update(Kr)), !0)
+       }
```

#### 136. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1052-L1059` → after: `L15351-L15353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15351-L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15351-L15353) · [Before (L1052-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1052-L1059)

```diff
- 
-     function je(ee, Me, Pe) {
-       let Be = Pe.map((Me => ee[Me.id])),
-         fe = Pe.map((ee => ee.type)),
-         Ee = Be.filter((ee => !(1 & ee))),
-         Ne = ee[Me.id] >> 1;
- 
-       function Qe(ee) {
+     const Nr = Rr(Zr, 0),
+       yr = Rr(er, 0),
+       qr = Rr(((rr, Lr) => er(rr, Lr, function(rr) {
```

#### 137. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1061-L1085` → after: `L15355-L15363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15355-L15363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15355-L15363) · [Before (L1061-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1061-L1085)

```diff
-         for (let Me = 0; Me < Be.length; Me++) {
-           let Ee = UM(ee, Be[Me]);
-           if (2 == fe[Me])
-             for (let ee of Ee) Pe.push(ee);
-           else Pe.push(Ee)
-         }
-         return Me.combine(Pe)
-       }
-       return {
-         create(ee) {
-           for (let Me of Be) gM(ee, Me);
-           return ee.values[Ne] = Qe(ee), 1
-         },
-         update(ee, Pe) {
-           if (!ce(ee, Ee)) return 0;
-           let Be = Qe(ee);
- ... (9 more removed lines; see GitHub link above)
+         for (let tr of rr.selection.Ye) {
+           let pr = rr.doc.lineAt(tr.from),
+             sr = tr.to <= pr.to ? pr : rr.doc.lineAt(tr.to);
+           sr.from > pr.from && sr.from == tr.to && (sr = tr.to == pr.to + 1 ? pr : rr.doc.lineAt(tr.to - 1));
+           let Kr = Lr.length - 1;
+           Kr >= 0 && Lr[Kr].to > pr.from ? Lr[Kr].to = sr.to : Lr.push({
+             from: pr.from + /^\s*/.exec(pr.text)[0].length,
+             to: sr.to
+           })
```

#### 138. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1087` → after: `L15365-L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15365-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15365-L15370) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1087)

```diff
-       }
+         return Lr
+       }(Lr))), 0);
+ 
+     function Br(rr, Lr) {
+       let tr = rr.languageDataAt("commentTokens", Lr, 1);
+       return tr.length ? tr[0] : {}
```

#### 139. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1089-L1111` → after: `L15372-L15405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15372-L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15372-L15405) · [Before (L1089-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1089-L1111)

```diff
-     const se = He.define({
-       static: !0
-     });
-     class he {
-       constructor(ee, Me, Pe, Be, fe) {
-         this.id = ee, this.createF = Me, this.updateF = Pe, this.compareF = Be, this.spec = fe, this.provides = void 0
-       }
-       static define(ee) {
-         let Me = new he(xe++, ee.create, ee.update, ee.compare || ((ee, Me) => ee === Me), ee);
-         return ee.provide && (Me.provides = ee.provide(Me)), Me
-       }
-       create(ee) {
-         let Me = ee.facet(se).find((ee => ee.field == this));
-         return ((null === Me || void 0 === Me ? void 0 : Me.create) || this.createF)(ee)
-       }
-       slot(ee) {
- ... (7 more removed lines; see GitHub link above)
+     const ar = 50;
+ 
+     function er(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lr.selection.Ye,
+         pr = tr.map((rr => Br(Lr, rr.from).block));
+       if (!pr.every((rr => rr))) return null;
+       let sr = tr.map(((rr, tr) => function(rr, Lr, tr, pr) {
+         let sr, Kr, {
+             open: Cr,
+             close: br
+           } = Lr,
+           kr = rr.sliceDoc(tr - ar, tr),
+           Sr = rr.sliceDoc(pr, pr + ar),
+           Rr = /\s*$/.exec(kr)[0].length,
+           Nr = /^\s*/.exec(Sr)[0].length,
+           yr = kr.length - Rr;
+ ... (18 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1113-L1116` → after: `L15407-L15409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15407-L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15407-L15409) · [Before (L1113-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1113-L1116)

```diff
-           reconfigure: (ee, Pe) => {
-             let Be, fe = ee.facet(se),
-               Ee = Pe.facet(se);
-             return (Be = fe.find((ee => ee.field == this))) && Be != Ee.find((ee => ee.field == this)) ? (ee.values[Me] = Be.create(ee), 1) : null != Pe.config.address[this.id] ? (ee.values[Me] = Pe.field(this), 0) : (ee.values[Me] = this.create(ee), 1)
+           close: {
+             pos: pr - Br - br.length,
+             margin: /\s/.test(Kr.charAt(er - 1)) ? 1 : 0
```

#### 141. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1120-L1128` → after: `L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15442) · [Before (L1120-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1120-L1128)

```diff
-       init(ee) {
-         return [this, se.of({
-           field: this,
-           create: ee
-         })]
-       }
-       get extension() {
-         return this
-       }
+       return null
```

#### 142. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1135-L1152` → after: `L15445-L15477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15445-L15477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15445-L15477) · [Before (L1135-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1135-L1152)

```diff
-     function BM(ee) {
-       return Me => new EM(Me, ee)
-     }
-     const fM = {
-       highest: BM(0),
-       high: BM(PM),
-       default: BM(MM),
-       low: BM(eM),
-       lowest: BM(te)
-     };
-     class EM {
-       constructor(ee, Me) {
-         this.inner = ee, this.prec = Me
-       }
-     }
-     class NM {
- ... (2 more removed lines; see GitHub link above)
+     function Zr(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lr.selection.Ye,
+         pr = [],
+         sr = -1;
+       rr: for (let {
+           from: Kr,
+           to: Cr
+         }
+         of tr) {
+         let rr, tr = pr.length,
+           br = 1e9;
+         for (let kr = Kr; kr <= Cr;) {
+           let tr = Lr.doc.lineAt(kr);
+           if (void 0 == rr && (rr = Br(Lr, tr.from).line, !rr)) continue rr;
+           if (tr.from > sr && (Kr == Cr || Cr > tr.from)) {
+             sr = tr.from;
+ ... (17 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1154-L1158` → after: `L15479-L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15479-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15479-L15496) · [Before (L1154-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1154-L1158)

```diff
-       reconfigure(ee) {
-         return NM.reconfigure.of({
-           compartment: this,
-           extension: ee
-         })
+       if (2 != rr && pr.some((rr => rr.comment < 0 && (!rr.empty || rr.single)))) {
+         let rr = [];
+         for (let {
+             line: Lr,
+             token: sr,
+             indent: Kr,
+             empty: Cr,
+             single: br
+           }
+           of pr) !br && Cr || rr.push({
+           from: Lr.from + Kr,
+           insert: sr + " "
+         });
+         let tr = Lr.changes(rr);
+         return {
+           changes: tr,
+ ... (2 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1160-L1161` → after: `L15498-L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15498-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15498-L15515) · [Before (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1160-L1161)

```diff
-       get(ee) {
-         return ee.config.compartments.get(this)
+       if (1 != rr && pr.some((rr => rr.comment >= 0))) {
+         let rr = [];
+         for (let {
+             line: Lr,
+             comment: tr,
+             token: sr
+           }
+           of pr)
+           if (tr >= 0) {
+             let pr = Lr.from + tr,
+               Kr = pr + sr.length;
+             " " == Lr.text[Kr - Lr.from] && Kr++, rr.push({
+               from: pr,
+               to: Kr
+             })
+           } return {
+ ... (2 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1164-L1166` → after: `L15519-L15568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15519-L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15519-L15568) · [Before (L1164-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1164-L1166)

```diff
-     class QM {
-       constructor(ee, Me) {
-         this.compartment = ee, this.inner = Me
+     const vr = Cr.d.define(),
+       wr = Cr.d.define(),
+       xr = Cr.r.define(),
+       jr = Cr.r.define({
+         combine: rr => (0, Cr.V)(rr, {
+           minDepth: 100,
+           newGroupDelay: 500,
+           joinToEvent: (rr, Lr) => Lr
+         }, {
+           minDepth: Math.max,
+           newGroupDelay: Math.min,
+           joinToEvent: (rr, Lr) => (tr, pr) => rr(tr, pr) || Lr(tr, pr)
+         })
+       }),
+       gr = Cr.I.define({
+         create: () => or.empty,
+ ... (34 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1170-L1171` → after: `L15576-L15577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15576-L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15576-L15577) · [Before (L1170-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1170-L1171)

```diff
-       constructor(ee, Me, Pe, Be, fe, Ee) {
-         for (this.base = ee, this.compartments = Me, this.dynamicSlots = Pe, this.address = Be, this.staticValues = fe, this.facets = Ee, this.statusTemplate = []; this.statusTemplate.length < Pe.length;) this.statusTemplate.push(0)
+       constructor(rr, Lr, tr, pr, sr) {
+         this.changes = rr, this.effects = Lr, this.mapped = tr, this.startSelection = pr, this.selectionsAfter = sr
```

#### 147. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1173-L1175` → after: `L15579-L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15579-L15580) · [Before (L1173-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1173-L1175)

```diff
-       staticFacet(ee) {
-         let Me = this.address[ee.id];
-         return null == Me ? ee.default : this.staticValues[Me >> 1]
+       setSelAfter(rr) {
+         return new Er(this.changes, this.effects, this.mapped, this.startSelection, rr)
```

#### 148. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1177-L1233` → after: `L15582-L15588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15582-L15588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15582-L15588) · [Before (L1177-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1177-L1233)

```diff
-       static resolve(ee, Me, Pe) {
-         let Be = [],
-           fe = Object.create(null),
-           Ee = new Map;
-         for (let Ke of function(ee, Me, Pe) {
-             let Be = [
-                 [],
-                 [],
-                 [],
-                 [],
-                 []
-               ],
-               fe = new Map;
- 
-             function Ee(ee, Ne) {
-               let Qe = fe.get(ee);
- ... (41 more removed lines; see GitHub link above)
+       toJSON() {
+         var rr, Lr, tr;
+         return {
+           changes: null === (rr = this.changes) || void 0 === rr ? void 0 : rr.toJSON(),
+           mapped: null === (Lr = this.mapped) || void 0 === Lr ? void 0 : Lr.toJSON(),
+           startSelection: null === (tr = this.startSelection) || void 0 === tr ? void 0 : tr.toJSON(),
+           selectionsAfter: this.selectionsAfter.map((rr => rr.toJSON()))
```

#### 149. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1235-L1236` → after: `L15590-L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15590-L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15590-L15603) · [Before (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1235-L1236)

```diff
-         let Ue = Fe.map((ee => ee(Ne)));
-         return new FM(ee, Ee, Ue, Ne, Qe, fe)
+       }
+       static fromJSON(rr) {
+         return new Er(rr.changes && Cr.ChangeSet.fromJSON(rr.changes), [], rr.mapped && Cr.g.fromJSON(rr.mapped), rr.startSelection && Cr.m.fromJSON(rr.startSelection), rr.selectionsAfter.map(Cr.m.fromJSON))
+       }
+       static fromTransaction(rr, Lr) {
+         let tr = ir;
+         for (let pr of rr.startState.facet(xr)) {
+           let Lr = pr(rr);
+           Lr.length && (tr = tr.concat(Lr))
+         }
+         return !tr.length && rr.changes.empty ? null : new Er(rr.changes.invert(rr.startState.doc), tr, void 0, Lr || rr.startState.selection, ir)
+       }
+       static selection(rr) {
+         return new Er(void 0, ir, void 0, void 0, rr)
```

#### 150. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1240-L1248` → after: `L15607-L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15607-L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15607-L15610) · [Before (L1240-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1240-L1248)

```diff
-     function gM(ee, Me) {
-       if (1 & Me) return 2;
-       let Pe = Me >> 1,
-         Be = ee.status[Pe];
-       if (4 == Be) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & Be) return Be;
-       ee.status[Pe] = 4;
-       let fe = ee.computeSlot(ee, ee.config.dynamicSlots[Pe]);
-       return ee.status[Pe] = 2 | fe
+     function Yr(rr, Lr, tr, pr) {
+       let sr = Lr + 1 > tr + 20 ? Lr - tr - 1 : 0,
+         Kr = rr.slice(sr, Lr);
+       return Kr.push(pr), Kr
```

#### 151. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1252` → after: `L15614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15614) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1252)

```diff
-       return 1 & Me ? ee.config.staticValues[Me >> 1] : ee.values[Me >> 1]
+       return rr.length ? Lr.length ? rr.concat(Lr) : rr : Lr
```

#### 152. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1254-L1274` → after: `L15616-L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15616-L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15616-L15623) · [Before (L1254-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1254-L1274)

```diff
-     const KM = He.define(),
-       kM = He.define({
-         combine: ee => ee.some((ee => ee)),
-         static: !0
-       }),
-       iM = He.define({
-         combine: ee => ee.length ? ee[0] : void 0,
-         static: !0
-       }),
-       dM = He.define(),
-       mM = He.define(),
-       OM = He.define(),
-       RM = He.define({
-         combine: ee => !!ee.length && ee[0]
-       });
-     class uM {
- ... (5 more removed lines; see GitHub link above)
+     const ir = [],
+       nr = 200;
+ 
+     function Dr(rr, Lr) {
+       if (rr.length) {
+         let tr = rr[rr.length - 1],
+           pr = tr.selectionsAfter.slice(Math.max(0, tr.selectionsAfter.length - nr));
+         return pr.length && pr[pr.length - 1].eq(Lr) ? rr : (pr.push(Lr), Yr(rr, rr.length - 1, 1e9, tr.setSelAfter(pr)))
```

#### 153. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1277-L1280` → after: `L15627-L15631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15627-L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15627-L15631) · [Before (L1277-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1277-L1280)

```diff
-     class ZM {
-       of(ee) {
-         return new uM(this, ee)
-       }
+ 
+     function Tr(rr) {
+       let Lr = rr[rr.length - 1],
+         tr = rr.slice();
+       return tr[rr.length - 1] = Lr.setSelAfter(Lr.selectionsAfter.slice(0, Lr.selectionsAfter.length - 1)), tr
```

#### 154. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1282-L1287` → after: `L15633-L15644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15633-L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15633-L15644) · [Before (L1282-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1282-L1287)

```diff
-     class SM {
-       constructor(ee) {
-         this.map = ee
-       }
-       of(ee) {
-         return new rM(this, ee)
+ 
+     function Jr(rr, Lr) {
+       if (!rr.length) return rr;
+       let tr = rr.length,
+         pr = ir;
+       for (; tr;) {
+         let sr = Wr(rr[tr - 1], Lr, pr);
+         if (sr.changes && !sr.changes.empty || sr.effects.length) {
+           let Lr = rr.slice(0, tr);
+           return Lr[tr - 1] = sr, Lr
+         }
+         Lr = sr.mapped, tr--, pr = sr.selectionsAfter
```

#### 155. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1292` → after: `L15660-L15662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15660-L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15660-L15662) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1292)

```diff
-         this.type = ee, this.value = Me
+         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
+         this.done = rr, this.undone = Lr, this.prevTime = tr, this.prevUserEvent = pr
```

#### 156. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1294-L1296` → after: `L15664-L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15664-L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15664-L15665) · [Before (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1294-L1296)

```diff
-       map(ee) {
-         let Me = this.type.map(this.value, ee);
-         return void 0 === Me ? void 0 : Me == this.value ? this : new rM(this.type, Me)
+       isolate() {
+         return this.prevTime ? new or(this.done, this.undone) : this
```

#### 157. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1298-L1299` → after: `L15667-L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15667-L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15667-L15680) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1298-L1299)

```diff
-       is(ee) {
-         return this.type == ee
+       addChanges(rr, Lr, tr, pr, sr) {
+         let Kr = this.done,
+           br = Kr[Kr.length - 1];
+         return Kr = br && br.changes && !br.changes.empty && rr.changes && (!tr || Pr.test(tr)) && (!br.selectionsAfter.length && Lr - this.prevTime < pr.newGroupDelay && pr.joinToEvent(sr, function(rr, Lr) {
+           let tr = [],
+             pr = !1;
+           return rr.iterChangedRanges(((rr, Lr) => tr.push(rr, Lr))), Lr.iterChangedRanges(((rr, Lr, sr, Kr) => {
+             for (let Cr = 0; Cr < tr.length;) {
+               let rr = tr[Cr++],
+                 Lr = tr[Cr++];
+               Kr >= rr && sr <= Lr && (pr = !0)
+             }
+           })), pr
+         }(br.changes, rr.changes)) || "input.type.compose" == tr) ? Yr(Kr, Kr.length - 1, pr.minDepth, new Er(rr.changes.compose(br.changes), Fr(Cr.F.mapEffects(rr.effects, br.changes), br.effects), br.mapped, br.startSelection, ir)) : Yr(Kr, Kr.length, pr.minDepth, rr), new or(K … [truncated]
```

#### 158. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1301-L1302` → after: `L15682-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15682-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15682-L15685) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1301-L1302)

```diff
-       static define() {
-         return new SM((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (ee => ee))
+       addSelection(rr, Lr, tr, pr) {
+         let sr = this.done.length ? this.done[this.done.length - 1].selectionsAfter : ir;
+         return sr.length > 0 && Lr - this.prevTime < pr && tr == this.prevUserEvent && tr && /^select($|\.)/.test(tr) && (Kr = sr[sr.length - 1], Cr = rr, Kr.Ye.length == Cr.Ye.length && 0 === Kr.Ye.filter(((rr, Lr) => rr.empty != Cr.Ye[Lr].empty)).length) ? this : new or(Dr(this … [truncated]
+         var Kr, Cr
```

#### 159. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1304-L1309` → after: `L15687-L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15687-L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15687-L15719) · [Before (L1304-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1304-L1309)

```diff
-       static mapEffects(ee, Me) {
-         if (!ee.length) return ee;
-         let Pe = [];
-         for (let Be of ee) {
-           let ee = Be.map(Me);
-           ee && Pe.push(ee)
+       addMapping(rr) {
+         return new or(Jr(this.done, rr), Jr(this.undone, rr), this.prevTime, this.prevUserEvent)
+       }
+       pop(rr, Lr, tr) {
+         let pr = 0 == rr ? this.done : this.undone;
+         if (0 == pr.length) return null;
+         let sr = pr[pr.length - 1],
+           Kr = sr.selectionsAfter[0] || (sr.startSelection ? sr.startSelection.map(sr.changes.invertedDesc, 1) : Lr.selection);
+         if (tr && sr.selectionsAfter.length) return Lr.update({
+           selection: sr.selectionsAfter[sr.selectionsAfter.length - 1],
+           annotations: vr.of({
+             side: rr,
+             rest: Tr(pr),
+             selection: Kr
+           }),
+           userEvent: 0 == rr ? "select.undo" : "select.redo",
+ ... (17 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1311` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15721) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1311)

```diff
-         return Pe
+         return null
```

#### 161. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1314-L1343` → after: `L15724-L15800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15724-L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15724-L15800) · [Before (L1314-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1314-L1343)

```diff
-     rM.reconfigure = rM.define(), rM.appendConfig = rM.define();
-     class IM {
-       constructor(ee, Me, Pe, Be, fe, Ee) {
-         this.startState = ee, this.changes = Me, this.selection = Pe, this.effects = Be, this.annotations = fe, this.scrollIntoView = Ee, this._doc = null, this._state = null, Pe && Te(Pe, Me.newLength), fe.some((ee => ee.type == IM.time)) || (this.annotations = fe.concat(IM.time … [truncated]
-       }
-       static create(ee, Me, Pe, Be, fe, Ee) {
-         return new IM(ee, Me, Pe, Be, fe, Ee)
-       }
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
-       }
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
-       }
-       get state() {
-         return this._state || this.startState.applyTransaction(this), this._state
- ... (14 more removed lines; see GitHub link above)
+     or.empty = new or(ir, ir);
+     const Or = [{
+       key: "Mod-z",
+       run: lr,
+       preventDefault: !0
+     }, {
+       key: "Mod-y",
+       mac: "Mod-Shift-z",
+       run: fr,
+       preventDefault: !0
+     }, {
+       linux: "Ctrl-Shift-z",
+       run: fr,
+       preventDefault: !0
+     }, {
+       key: "Mod-u",
+ ... (61 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1348-L1355` → after: `L15806-L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15806-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15806-L15830) · [Before (L1348-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1348-L1355)

```diff
-       let Pe = [];
-       for (let Be = 0, fe = 0;;) {
-         let Ee, Ne;
-         if (Be < ee.length && (fe == Me.length || Me[fe] >= ee[Be])) Ee = ee[Be++], Ne = ee[Be++];
-         else {
-           if (!(fe < Me.length)) return Pe;
-           Ee = Me[fe++], Ne = Me[fe++]
-         }!Pe.length || Pe[Pe.length - 1] < Ee ? Pe.push(Ee, Ne) : Pe[Pe.length - 1] < Ne && (Pe[Pe.length - 1] = Ne)
+       return Ir(rr, (tr => {
+         if (!tr.empty) return Xr(tr, Lr);
+         let pr = rr.moveVertically(tr, Lr);
+         return pr.head != tr.head ? pr : rr.moveToLineBoundary(tr, Lr)
+       }))
+     }
+     const rL = rr => Ur(rr, !1),
+       LL = rr => Ur(rr, !0);
+ 
+     function tL(rr) {
+       let Lr, tr = rr.scrollDOM.clientHeight < rr.scrollDOM.scrollHeight - 2,
+         pr = 0,
+         sr = 0;
+       if (tr) {
+         for (let Lr of rr.state.facet(br.j.scrollMargins)) {
+           let tr = Lr(rr);
+ ... (9 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1359-L1367` → after: `L15834-L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15834-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15834-L15849) · [Before (L1359-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1359-L1367)

```diff
-     function bM(ee, Me, Pe) {
-       var Be;
-       let fe, Ee, Ne;
-       return Pe ? (fe = Me.changes, Ee = Xe.empty(Me.changes.length), Ne = ee.changes.compose(Me.changes)) : (fe = Me.changes.map(ee.changes), Ee = ee.changes.mapDesc(Me.changes, !0), Ne = ee.changes.compose(fe)), {
-         changes: Ne,
-         selection: Me.selection ? Me.selection.map(Ee) : null === (Be = ee.selection) || void 0 === Be ? void 0 : Be.map(fe),
-         effects: rM.mapEffects(ee.effects, fe).concat(rM.mapEffects(Me.effects, Ee)),
-         annotations: ee.annotations.length ? ee.annotations.concat(Me.annotations) : Me.annotations,
-         scrollIntoView: ee.scrollIntoView || Me.scrollIntoView
+     function pL(rr, Lr) {
+       let tr, pr = tL(rr),
+         {
+           state: sr
+         } = rr,
+         Kr = Ar(sr.selection, (tr => tr.empty ? rr.moveVertically(tr, Lr, pr.height) : Xr(tr, Lr)));
+       if (Kr.eq(sr.selection)) return !1;
+       if (pr.selfScroll) {
+         let Lr = rr.coordsAtPos(sr.selection.main.head),
+           Cr = rr.scrollDOM.getBoundingClientRect(),
+           kr = Cr.top + pr.marginTop,
+           Sr = Cr.bottom - pr.marginBottom;
+         Lr && Lr.top > kr && Lr.bottom < Sr && (tr = br.j.scrollIntoView(Kr.main.head, {
+           y: "start",
+           yMargin: Lr.top - kr
+         }))
```

#### 164. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1372-L1379` → after: `L15859-L15863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15859-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15859-L15863) · [Before (L1372-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1372-L1379)

```diff
-       let Be = Me.selection,
-         fe = aM(Me.annotations);
-       return Me.userEvent && (fe = fe.concat(IM.userEvent.of(Me.userEvent))), {
-         changes: Me.changes instanceof Xe ? Me.changes : Xe.of(Me.changes || [], Pe, ee.facet(iM)),
-         selection: Be && (Be instanceof Ye ? Be : Ye.single(Be.anchor, Be.head)),
-         effects: aM(Me.effects),
-         annotations: fe,
-         scrollIntoView: !!Me.scrollIntoView
+       let pr = rr.lineBlockAt(Lr.head),
+         sr = rr.moveToLineBoundary(Lr, tr);
+       if (sr.head == Lr.head && sr.head != (tr ? pr.to : pr.from) && (sr = rr.moveToLineBoundary(Lr, tr, !1)), !tr && sr.head == pr.from && pr.length) {
+         let tr = /^\s*/.exec(rr.state.sliceDoc(pr.from, Math.min(pr.from + 100, pr.to)))[0].length;
+         tr && Lr.head != pr.from + tr && (sr = Cr.m.cursor(pr.from + tr))
```

#### 165. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1384-L1402` → after: `L15869-L15872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15869-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15869-L15872) · [Before (L1384-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1384-L1402)

```diff
-       let Be = vM(ee, Me.length ? Me[0] : {}, ee.doc.length);
-       Me.length && !1 === Me[0].filter && (Pe = !1);
-       for (let Ee = 1; Ee < Me.length; Ee++) {
-         !1 === Me[Ee].filter && (Pe = !1);
-         let fe = !!Me[Ee].sequential;
-         Be = bM(Be, vM(ee, Me[Ee], fe ? Be.changes.newLength : ee.doc.length), fe)
-       }
-       let fe = IM.create(ee, Be.changes, Be.selection, Be.effects, Be.annotations, Be.scrollIntoView);
-       return function(ee) {
-         let Me = ee.startState,
-           Pe = Me.facet(OM),
-           Be = ee;
-         for (let fe = Pe.length - 1; fe >= 0; fe--) {
-           let Ee = Pe[fe](ee);
-           Ee && Object.keys(Ee).length && (Be = bM(Be, vM(Me, Ee, ee.changes.newLength), !0))
-         }
- ... (3 more removed lines; see GitHub link above)
+       let pr = !1,
+         sr = Ar(rr.selection, (Lr => {
+           let sr = (0, kr.db)(rr, Lr.head, -1) || (0, kr.db)(rr, Lr.head, 1) || Lr.head > 0 && (0, kr.db)(rr, Lr.head - 1, 1) || Lr.head < rr.doc.length && (0, kr.db)(rr, Lr.head + 1, -1);
+           if (!sr || !sr.end) return Lr;
```

#### 166. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1404-L1427` → after: `L15874-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15874-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15874-L15877) · [Before (L1404-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1404-L1427)

```diff
-         for (let fe of Me.facet(dM)) {
-           let Me = fe(ee);
-           if (!1 === Me) {
-             Pe = !1;
-             break
-           }
-           Array.isArray(Me) && (Pe = !0 === Pe ? Me : DM(Pe, Me))
-         }
-         if (!0 !== Pe) {
-           let Be, fe;
-           if (!1 === Pe) fe = ee.changes.invertedDesc, Be = Xe.empty(Me.doc.length);
-           else {
-             let Me = ee.changes.filter(Pe);
-             Be = Me.changes, fe = Me.filtered.mapDesc(Me.changes).invertedDesc
-           }
-           ee = IM.create(Me, Be, ee.selection && ee.selection.map(fe), rM.mapEffects(ee.effects, fe), ee.annotations, ee.scrollIntoView)
- ... (8 more removed lines; see GitHub link above)
+           let Kr = sr.start.from == Lr.head ? sr.end.to : sr.end.from;
+           return tr ? Cr.m.range(Lr.anchor, Kr) : Cr.m.cursor(Kr)
+         }));
+       return !!pr && (Lr(dr(rr, sr)), !0)
```

#### 167. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1432-L1433` → after: `L15880-L15885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15880-L15885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15880-L15885) · [Before (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1432-L1433)

```diff
-     function aM(ee) {
-       return null == ee ? AM : Array.isArray(ee) ? ee : [ee]
+     function kL(rr, Lr) {
+       let tr = Ar(rr.state.selection, (rr => {
+         let tr = Lr(rr);
+         return Cr.m.range(rr.anchor, tr.head, tr.goalColumn, tr.bidiLevel || void 0, tr.assoc)
+       }));
+       return !tr.eq(rr.state.selection) && (rr.dispatch(dr(rr.state, tr)), !0)
```

#### 168. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1444-L1451` → after: `L15888-L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15888-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15888-L15959) · [Before (L1444-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1444-L1451)

```diff
-     function XM(ee) {
-       return Me => {
-         if (!/\S/.test(Me)) return oM.Space;
-         if (function(ee) {
-             if (JM) return JM.test(ee);
-             for (let Me = 0; Me < ee.length; Me++) {
-               let Pe = ee[Me];
-               if (/\w/.test(Pe) || Pe > "\x80" && (Pe.toUpperCase() != Pe.toLowerCase() || wM.test(Pe))) return !0
+     function SL(rr, Lr) {
+       return kL(rr, (tr => rr.moveByChar(tr, Lr)))
+     }
+     const RL = rr => SL(rr, !hr(rr)),
+       NL = rr => SL(rr, hr(rr));
+ 
+     function yL(rr, Lr) {
+       return kL(rr, (tr => rr.moveByGroup(tr, Lr)))
+     }
+ 
+     function qL(rr, Lr) {
+       return kL(rr, (tr => rr.moveVertically(tr, Lr)))
+     }
+     const BL = rr => qL(rr, !1),
+       aL = rr => qL(rr, !0);
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1453-L1457` → after: `L15961-L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15961-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15961-L15963) · [Before (L1453-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1453-L1457)

```diff
-             return !1
-           }(Me)) return oM.Word;
-         for (let Pe = 0; Pe < ee.length; Pe++)
-           if (Me.indexOf(ee[Pe]) > -1) return oM.Word;
-         return oM.Other
+             if (Kr.head == tr.head) break;
+             tr = Kr
+           }
```

#### 170. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1460-L1480` → after: `L15967-L15977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15967-L15977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15967-L15977) · [Before (L1460-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1460-L1480)

```diff
-     class lM {
-       constructor(ee, Me, Pe, Be, fe, Ee) {
-         this.config = ee, this.doc = Me, this.selection = Pe, this.values = Be, this.status = ee.statusTemplate.slice(), this.computeSlot = fe, Ee && (Ee._state = this);
-         for (let Ne = 0; Ne < this.config.dynamicSlots.length; Ne++) gM(this, Ne << 1);
-         this.computeSlot = null
-       }
-       field(ee) {
-         let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Pe = this.config.address[ee.id];
-         if (null != Pe) return gM(this, Pe), UM(this, Pe);
-         if (Me) throw new RangeError("Field is not present in this state")
-       }
-       update() {
-         for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
-         return nM(this, Me, !0)
-       }
- ... (5 more removed lines; see GitHub link above)
+ 
+     function lL(rr, Lr) {
+       if (rr.state.readOnly) return !1;
+       let tr = "delete.selection",
+         {
+           state: pr
+         } = rr,
+         sr = pr.changeByRange((pr => {
+           let {
+             from: sr,
+             to: Kr
```

#### 171. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1482-L1544` → after: `L15979-L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR15979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L15979-L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L15979-L15990) · [Before (L1482-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1482-L1544)

```diff
-         for (let Ne of ee.effects) Ne.is(NM.reconfigure) ? (Pe && (fe = new Map, Pe.compartments.forEach(((ee, Me) => fe.set(Me, ee))), Pe = null), fe.set(Ne.value.compartment, Ne.value.extension)) : Ne.is(rM.reconfigure) ? (Pe = null, Be = Ne.value) : Ne.is(rM.appendConfig) && ( … [truncated]
-         if (Pe) Me = ee.startState.values.slice();
-         else {
-           Pe = FM.resolve(Be, fe, this), Me = new lM(Pe, this.doc, this.selection, Pe.dynamicSlots.map((() => null)), ((ee, Me) => Me.reconfigure(ee, this)), null).values
-         }
-         let Ee = ee.startState.facet(kM) ? ee.newSelection : ee.newSelection.asSingle();
-         new lM(Pe, ee.newDoc, Ee, Me, ((Me, Pe) => Pe.update(Me, ee)), ee)
-       }
-       replaceSelection(ee) {
-         return "string" == typeof ee && (ee = this.toText(ee)), this.changeByRange((Me => ({
-           changes: {
-             from: Me.from,
-             to: Me.to,
-             insert: ee
-           },
-           range: Ye.cursor(Me.from + ee.length)
- ... (47 more removed lines; see GitHub link above)
+           if (sr == Kr) {
+             let Cr = Lr(pr);
+             Cr < sr ? (tr = "delete.backward", Cr = fL(rr, Cr, !1)) : Cr > sr && (tr = "delete.forward", Cr = fL(rr, Cr, !0)), sr = Math.min(sr, Cr), Kr = Math.max(Kr, Cr)
+           } else sr = fL(rr, sr, !1), Kr = fL(rr, Kr, !0);
+           return sr == Kr ? {
+             range: pr
+           } : {
+             changes: {
+               from: sr,
+               to: Kr
+             },
+             range: Cr.m.cursor(sr, sr < pr.head ? -1 : 1)
```

#### 172. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1547-L1585` → after: `L16020-L16032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16020-L16032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16020-L16032) · [Before (L1547-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1547-L1585)

```diff
-       }
-       static fromJSON(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Pe = arguments.length > 2 ? arguments[2] : void 0;
-         if (!ee || "string" != typeof ee.doc) throw new RangeError("Invalid JSON representation for EditorState");
-         let Be = [];
-         if (Pe)
-           for (let fe in Pe)
-             if (Object.prototype.hasOwnProperty.call(ee, fe)) {
-               let Me = Pe[fe],
-                 Ee = ee[fe];
-               Be.push(Me.init((ee => Me.spec.fromJSON(Ee, ee))))
-             } return lM.create({
-           doc: ee.doc,
-           selection: Ye.fromJSON(ee.selection),
-           extensions: Me.extensions ? Be.concat([Me.extensions]) : Be
- ... (23 more removed lines; see GitHub link above)
+       })),
+       HL = rr => uL(rr, !1, !0),
+       EL = rr => uL(rr, !0, !1),
+       YL = (rr, Lr) => lL(rr, (tr => {
+         let pr = tr.head,
+           {
+             state: sr
+           } = rr,
+           Kr = sr.doc.lineAt(pr),
+           br = sr.charCategorizer(pr);
+         for (let rr = null;;) {
+           if (pr == (Lr ? Kr.to : Kr.from)) {
+             pr == tr.head && Kr.number != (Lr ? sr.doc.lines : 1) && (pr += Lr ? 1 : -1);
```

#### 173. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1587-L1618` → after: `L16034-L16039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16034-L16039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16034-L16039) · [Before (L1587-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1587-L1618)

```diff
-           } return Pe.length && (ee = ee.replace(/\$(\$|\d*)/g, ((ee, Me) => {
-           if ("$" == Me) return "$";
-           let Be = +(Me || 1);
-           return !Be || Be > Pe.length ? ee : Pe[Be - 1]
-         }))), ee
-       }
-       languageDataAt(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
-           Be = [];
-         for (let fe of this.facet(KM))
-           for (let Ee of fe(this, Me, Pe)) Object.prototype.hasOwnProperty.call(Ee, ee) && Be.push(Ee[ee]);
-         return Be
-       }
-       charCategorizer(ee) {
-         let Me = this.languageDataAt("wordChars", ee);
-         return XM(Me.length ? Me[0] : "")
- ... (16 more removed lines; see GitHub link above)
+           }
+           let kr = (0, Cr.Z)(Kr.text, pr - Kr.from, Lr) + Kr.from,
+             Sr = Kr.text.slice(Math.min(pr, kr) - Kr.from, Math.max(pr, kr) - Kr.from),
+             Rr = br(Sr);
+           if (null != rr && Rr != rr) break;
+           " " == Sr && pr == tr.head || (rr = Rr), pr = kr
```

#### 174. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1620` → after: `L16041-L16059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16041-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16041-L16059) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1620)

```diff
-         return Ee == Ne ? null : Ye.range(Ee + Pe, Ne + Pe)
+         return pr
+       })),
+       FL = rr => YL(rr, !1);
+ 
+     function iL(rr) {
+       let Lr = [],
+         tr = -1;
+       for (let pr of rr.selection.Ye) {
+         let sr = rr.doc.lineAt(pr.from),
+           Kr = rr.doc.lineAt(pr.to);
+         if (pr.empty || pr.to != Kr.from || (Kr = rr.doc.lineAt(pr.to - 1)), tr >= sr.number) {
+           let rr = Lr[Lr.length - 1];
+           rr.to = Kr.to, rr.Ye.push(pr)
+         } else Lr.push({
+           from: sr.from,
+           to: Kr.to,
+ ... (3 more added lines; see GitHub link above)
```

#### 175. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1624-L1636` → after: `L16064-L16089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16064-L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16064-L16089) · [Before (L1624-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1624-L1636)

```diff
-     function GM(ee, Me) {
-       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         Be = {};
-       for (let fe of ee)
-         for (let ee of Object.keys(fe)) {
-           let Me = fe[ee],
-             Ee = Be[ee];
-           if (void 0 === Ee) Be[ee] = Me;
-           else if (Ee === Me || void 0 === Me);
-           else {
-             if (!Object.hasOwnProperty.call(Pe, ee)) throw new Error("Config merge conflict for field " + ee);
-             Be[ee] = Pe[ee](Ee, Me)
-           }
+     function nL(rr, Lr, tr) {
+       if (rr.readOnly) return !1;
+       let pr = [],
+         sr = [];
+       for (let Kr of iL(rr)) {
+         if (tr ? Kr.to == rr.doc.length : 0 == Kr.from) continue;
+         let Lr = rr.doc.lineAt(tr ? Kr.to + 1 : Kr.from - 1),
+           br = Lr.length + 1;
+         if (tr) {
+           pr.push({
+             from: Kr.to,
+             to: Lr.to
+           }, {
+             from: Kr.from,
+             insert: Lr.text + rr.lineBreak
+           });
+ ... (10 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1660-L1669` → after: `L16100-L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16100-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16100-L16168) · [Before (L1660-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1660-L1669)

```diff
-     function yM(ee, Me) {
-       return ee == Me || ee.constructor == Me.constructor && ee.eq(Me)
-     }
-     VM.prototype.startSide = VM.prototype.endSide = 0, VM.prototype.point = !1, VM.prototype.mapMode = we.TrackDel;
-     class LM {
-       constructor(ee, Me, Pe) {
-         this.from = ee, this.to = Me, this.value = Pe
-       }
-       static create(ee, Me, Pe) {
-         return new LM(ee, Me, Pe)
+     function DL(rr, Lr, tr) {
+       if (rr.readOnly) return !1;
+       let pr = [];
+       for (let Kr of iL(rr)) tr ? pr.push({
+         from: Kr.from,
+         insert: rr.doc.slice(Kr.from, Kr.to) + rr.lineBreak
+       }) : pr.push({
+         from: Kr.to,
+         insert: rr.lineBreak + rr.doc.slice(Kr.from, Kr.to)
+       });
+       let sr = rr.changes(pr);
+       return Lr(rr.update({
+         changes: sr,
+         selection: rr.selection.map(sr, tr ? 1 : -1),
+         scrollIntoView: !0,
+         userEvent: "input.copyline"
+ ... (53 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1674-L1713` → after: `L16173-L16178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16173-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16173-L16178) · [Before (L1674-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1674-L1713)

```diff
-       return ee.from - Me.from || ee.value.startSide - Me.value.startSide
-     }
-     class WM {
-       constructor(ee, Me, Pe, Be) {
-         this.from = ee, this.to = Me, this.value = Pe, this.RFe = Be
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(ee, Me, Pe) {
-         let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           fe = Pe ? this.to : this.from;
-         for (let Ee = Be, Ne = fe.length;;) {
-           if (Ee == Ne) return Ee;
-           let Be = Ee + Ne >> 1,
-             Qe = fe[Be] - ee || (Pe ? this.value[Be].endSide : this.value[Be].startSide) - Me;
- ... (24 more removed lines; see GitHub link above)
+       let tr = -1;
+       return rr.changeByRange((pr => {
+         let sr = [];
+         for (let Cr = pr.from; Cr <= pr.to;) {
+           let Kr = rr.doc.lineAt(Cr);
+           Kr.number > tr && (pr.empty || pr.to > Kr.from) && (Lr(Kr, sr, pr), tr = Kr.number), Cr = Kr.to + 1
```

#### 178. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1716-L1717` → after: `L16182-L16183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16182-L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16182-L16183) · [Before (L1716-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1716-L1717)

```diff
-           mapped: Pe.length ? new WM(Be, fe, Pe, Ne) : null,
-           pos: Ee
+           changes: sr,
+           range: Cr.m.range(Kr.mapPos(pr.anchor, 1), Kr.mapPos(pr.head, 1))
```

#### 179. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1719` → after: `L16185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16185) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1719)

```diff
-       }
+       }))
```

#### 180. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1721-L1741` → after: `L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16187) · [Before (L1721-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1721-L1741)

```diff
-     class YM {
-       constructor(ee, Me, Pe, Be) {
-         this.chunkPos = ee, this.chunk = Me, this.nextLayer = Pe, this.RFe = Be
-       }
-       static create(ee, Me, Pe, Be) {
-         return new YM(ee, Me, Pe, Be)
-       }
-       get length() {
-         let ee = this.chunk.length - 1;
-         return ee < 0 ? 0 : Math.max(this.chunkEnd(ee), this.nextLayer.length)
-       }
-       get size() {
-         if (this.iK) return 0;
-         let ee = this.nextLayer.size;
-         for (let Me of this.chunk) ee += Me.value.length;
-         return ee
- ... (5 more removed lines; see GitHub link above)
+     const PL = rr => {
```

#### 181. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1743-L1776` → after: `L16189-L16293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16189-L16293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16189-L16293) · [Before (L1743-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1743-L1776)

```diff
-           add: Me = [],
-           sort: Pe = !1,
-           filterFrom: Be = 0,
-           filterTo: fe = this.length
-         } = ee, Ee = ee.filter;
-         if (0 == Me.length && !Ee) return this;
-         if (Pe && (Me = Me.slice().sort(CM)), this.iK) return Me.length ? YM.of(Me) : this;
-         let Ne = new HM(this, null, -1).goto(0),
-           Qe = 0,
-           Fe = [],
-           ge = new TM;
-         for (; Ne.value || Qe < Me.length;)
-           if (Qe < Me.length && (Ne.from - Me[Qe].from || Ne.startSide - Me[Qe].value.startSide) >= 0) {
-             let ee = Me[Qe++];
-             ge.addInner(ee.from, ee.to, ee.value) || Fe.push(ee)
-           } else 1 == Ne.rangeIndex && Ne.chunkIndex < this.chunk.length && (Qe == Me.length || this.chunkEnd(Ne.chunkIndex) < Me[Qe].from) && (!Ee || Be > this.chunkEnd(Ne.chunkIndex) || fe < this.chunkPos[Ne.chunkIndex]) && ge.addChunk(this.chunkPos[Ne.chunkIndex], this.chunk[N … [truncated]
- ... (18 more removed lines; see GitHub link above)
+           state: Lr,
+           dispatch: tr
+         } = rr;
+         return !Lr.readOnly && (tr(Lr.update(WL(Lr, ((rr, tr) => {
+           tr.push({
+             from: rr.from,
+             insert: Lr.facet(kr.ab)
+           })
+         })), {
+           userEvent: "input.indent"
+         })), !0)
+       },
+       oL = rr => {
+         let {
+           state: Lr,
+           dispatch: tr
+ ... (89 more added lines; see GitHub link above)
```

#### 182. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1778-L1782` → after: `L16295-L16303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16295-L16303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16295-L16303) · [Before (L1778-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1778-L1782)

```diff
-               mapped: Ee,
-               pos: Qe
-             } = Ne.map(fe, ee);
-             Ee && (Be = Math.max(Be, Ee.RFe), Me.push(Ee), Pe.push(Qe))
-           }
+               from: tr,
+               to: pr
+             } = rr;
+             return Cr.m.range(tr, Math.min(pr + 1, Lr.doc.length))
+           }));
+           return tr(Lr.update({
+             selection: Cr.m.create(pr),
+             userEvent: "select"
+           })), !0
```

#### 183. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1784-L1792` → after: `L16305-L16768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16305-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16305-L16768) · [Before (L1784-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1784-L1792)

```diff
-         let fe = this.nextLayer.map(ee);
-         return 0 == Me.length ? fe : new YM(Pe, Me, fe || YM.empty, Be)
-       }
-       between(ee, Me, Pe) {
-         if (!this.iK) {
-           for (let Be = 0; Be < this.chunk.length; Be++) {
-             let fe = this.chunkPos[Be],
-               Ee = this.chunk[Be];
-             if (Me >= fe && ee <= fe + Ee.length && !1 === Ee.between(fe, ee - fe, Me - fe, Pe)) return
+       }, {
+         key: "Mod-i",
+         run: rr => {
+           let {
+             state: Lr,
+             dispatch: tr
+           } = rr, pr = Ar(Lr.selection, (rr => {
+             let tr = (0, kr.lb)(Lr),
+               pr = tr.resolveStack(rr.from, 1);
+             if (rr.empty) {
+               let Lr = tr.resolveStack(rr.from, -1);
+               Lr.node.from >= pr.node.from && Lr.node.to <= pr.node.to && (pr = Lr)
+             }
+             for (let Lr = pr; Lr; Lr = Lr.next) {
+               let {
+                 node: tr
+ ... (448 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1797-L1802` → after: `L16830-L16835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16830-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16830-L16835) · [Before (L1797-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1797-L1802)

```diff
-       iter() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return qM.from([this]).goto(ee)
-       }
-       get iK() {
-         return this.nextLayer == this
+     }, {
+       dark: !1
+     });
+     class Bt {
+       constructor(rr, Lr) {
+         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = Lr, this.timeoutMS = Lr, this.callbacks.push(rr)
```

#### 185. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1804-L1831` → after: `L16837-L16847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16837-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16837-L16847) · [Before (L1804-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1804-L1831)

```diff
-       static iter(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return qM.from(ee).goto(Me)
-       }
-       static compare(ee, Me, Pe, Be) {
-         let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-           Ee = ee.filter((ee => ee.RFe > 0 || !ee.iK && ee.RFe >= fe)),
-           Ne = Me.filter((ee => ee.RFe > 0 || !ee.iK && ee.RFe >= fe)),
-           Qe = xM(Ee, Ne, Pe),
-           Fe = new pM(Ee, Qe, fe),
-           ge = new pM(Ne, Qe, fe);
-         Pe.iterGaps(((ee, Me, Pe) => cM(Fe, ee, ge, Me, Pe, Be))), Pe.empty && 0 == Pe.length && cM(Fe, 0, ge, 0, 0, Be)
-       }
-       static eq(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Be = arguments.length > 3 ? arguments[3] : void 0;
- ... (12 more removed lines; see GitHub link above)
+       ON() {
+         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
+           this.isTimeExhausted = !0;
+           var rr = this.callbacks.slice();
+           this.callbacks.length = 0, rr.forEach((rr => {
+             try {
+               rr()
+             } catch (Lr) {
+               console.error("TimeoutLatch callback error:", Lr)
+             }
+           }))
```

#### 186. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1834-L1847` → after: `L16850-L16851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16850-L16851) · [Before (L1834-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1834-L1847)

```diff
-       static spans(ee, Me, Pe, Be) {
-         let fe = new pM(ee, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(Me),
-           Ee = Me,
-           Ne = fe.openStart;
-         for (;;) {
-           let ee = Math.min(fe.to, Pe);
-           if (fe.point) {
-             let Pe = fe.activeForPoint(fe.to),
-               Qe = fe.pointFrom < Me ? Pe.length + 1 : fe.point.startSide < 0 ? Pe.length : Math.min(Pe.length, Ne);
-             Be.point(Ee, ee, fe.point, Pe, Qe, fe.pointRank), Ne = Math.min(fe.openEnd(ee), Pe.length)
-           } else ee > Ee && (Be.span(Ee, ee, fe.active, Ne), Ne = fe.openEnd(ee));
-           if (fe.to > Pe) return Ne + (fe.point && fe.to > Pe ? 1 : 0);
-           Ee = fe.to, fe.next()
-         }
+       cancel() {
+         this.isCancelled = !0, this.callbacks.length = 0
```

#### 187. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1849-L1861` → after: `L16853-L16854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16853-L16854) · [Before (L1849-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1849-L1861)

```diff
-       static of (ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Pe = new TM;
-         for (let Be of ee instanceof LM ? [ee] : Me ? function(ee) {
-             if (ee.length > 1)
-               for (let Me = ee[0], Pe = 1; Pe < ee.length; Pe++) {
-                 let Be = ee[Pe];
-                 if (CM(Me, Be) > 0) return ee.slice().sort(CM);
-                 Me = Be
-               }
-             return ee
-           }(ee) : ee) Pe.add(Be.from, Be.to, Be.value);
-         return Pe.finish()
+       reset() {
+         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
```

#### 188. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1863-L1868` → after: `L16856-L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16856-L16857) · [Before (L1863-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1863-L1868)

```diff
-       static join(ee) {
-         if (!ee.length) return YM.empty;
-         let Me = ee[ee.length - 1];
-         for (let Pe = ee.length - 2; Pe >= 0; Pe--)
-           for (let Be = ee[Pe]; Be != YM.empty; Be = Be.nextLayer) Me = new YM(Be.chunkPos, Be.chunk, Me, Math.max(Be.RFe, Me.RFe));
-         return Me
+       get isDone() {
+         return this.isCancelled || this.isTimeExhausted
```

#### 189. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1877` → after: `L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16862) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1877)

```diff
-         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.RFe = -1, this.setMaxPoint = -1, this.nextLayer = null
+         this.interval = null, this.latches = new Set
```

#### 190. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1879-L1880` → after: `L16864-L16865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16864-L16865) · [Before (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1879-L1880)

```diff
-       add(ee, Me, Pe) {
-         this.addInner(ee, Me, Pe) || (this.nextLayer || (this.nextLayer = new TM)).add(ee, Me, Pe)
+       add(rr) {
+         this.latches.add(rr), this.start()
```

#### 191. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1882-L1885` → after: `L16867-L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16867-L16868) · [Before (L1882-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1882-L1885)

```diff
-       addInner(ee, Me, Pe) {
-         let Be = ee - this.lastTo || Pe.startSide - this.last.endSide;
-         if (Be <= 0 && (ee - this.lastFrom || Pe.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
-         return !(Be < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = ee), this.from.push(ee - this.chunkStart), this.to.push(Me - this.chunkStart), this.last = Pe, this.lastFrom = ee, this.lastTo = Me, this.value.push(Pe), Pe.poi … [truncated]
+       remove(rr) {
+         this.latches.delete(rr), 0 === this.latches.size && this.stop()
```

#### 192. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1887-L1894` → after: `L16870-L16875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16870-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16870-L16875) · [Before (L1887-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1887-L1894)

```diff
-       addChunk(ee, Me) {
-         if ((ee - this.lastTo || Me.value[0].startSide - this.last.endSide) < 0) return !1;
-         this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, Me.RFe), this.chunks.push(Me), this.chunkPos.push(ee);
-         let Pe = Me.value.length - 1;
-         return this.last = Me.value[Pe], this.lastFrom = Me.from[Pe] + ee, this.lastTo = Me.to[Pe] + ee, !0
-       }
-       finish() {
-         return this.finishInner(YM.empty)
+       start() {
+         null === this.interval && (this.interval = setInterval((() => {
+           this.latches.forEach((rr => {
+             rr.ON(), rr.isDone && this.remove(rr)
+           }))
+         }), 1))
```

#### 193. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1896-L1899` → after: `L16877-L16878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16877-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16877-L16878) · [Before (L1896-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1896-L1899)

```diff
-       finishInner(ee) {
-         if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return ee;
-         let Me = YM.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(ee) : ee, this.setMaxPoint);
-         return this.from = null, Me
+       stop() {
+         null !== this.interval && (clearInterval(this.interval), this.interval = null)
```

#### 194. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1903-L1911` → after: `L16885-L16923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16885-L16923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16885-L16923) · [Before (L1903-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1903-L1911)

```diff
-     function xM(ee, Me, Pe) {
-       let Be = new Map;
-       for (let Ee of ee)
-         for (let ee = 0; ee < Ee.chunk.length; ee++) Ee.chunk[ee].RFe <= 0 && Be.set(Ee.chunk[ee], Ee.chunkPos[ee]);
-       let fe = new Set;
-       for (let Ee of Me)
-         for (let ee = 0; ee < Ee.chunk.length; ee++) {
-           let Me = Be.get(Ee.chunk[ee]);
-           null == Me || (Pe ? Pe.mapPos(Me) : Me) != Ee.chunkPos[ee] || (null === Pe || void 0 === Pe ? void 0 : Pe.touchesRange(Me, Me + Ee.chunk[ee].length)) || fe.add(Ee.chunk[ee])
+     function xt(rr) {
+       var {
+         value: Lr,
+         selection: tr,
+         onChange: pr,
+         onStatistics: sr,
+         onCreateEditor: kr,
+         onUpdate: Sr,
+         extensions: Rr = wt,
+         autoFocus: Nr,
+         theme: yr = "light",
+         height: qr = null,
+         minHeight: Br = null,
+         maxHeight: ar = null,
+         width: er = null,
+         minWidth: Zr = null,
+ ... (23 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1913-L1934` → after: `L16925-L16935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16925-L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16925-L16935) · [Before (L1913-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1913-L1934)

```diff
-       return fe
-     }
-     class HM {
-       constructor(ee, Me, Pe) {
-         let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.layer = ee, this.skip = Me, this.uFe = Pe, this.rank = Be
-       }
-       get startSide() {
-         return this.value ? this.value.startSide : 0
-       }
-       get endSide() {
-         return this.value ? this.value.endSide : 0
-       }
-       goto(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(ee, Me, !1), this
- ... (6 more removed lines; see GitHub link above)
+       }), Jr = br.j.updateListener.of((rr => {
+         if (rr.docChanged && "function" === typeof pr && !rr.transactions.some((rr => rr.annotation(vt)))) {
+           nr.current ? nr.current.reset() : (nr.current = new Bt((() => {
+             if (Dr.current) {
+               var rr = Dr.current;
+               Dr.current = null, rr()
+             }
+             nr.current = null
+           }), 200), ("undefined" === typeof window ? new et : (Zt || (Zt = new et), Zt)).add(nr.current));
+           var Lr = rr.state.doc.toString();
+           pr(Lr, rr)
```

#### 196. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1936-L1938` → after: `L16937-L16971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16937-L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16937-L16971) · [Before (L1936-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1936-L1938)

```diff
-         if (this.chunkIndex < this.layer.chunk.length) {
-           let Be = this.layer.chunk[this.chunkIndex].findIndex(ee - this.layer.chunkPos[this.chunkIndex], Me, !0);
-           (!Pe || this.rangeIndex < Be) && this.setRangeIndex(Be)
+         sr && sr((rr => ({
+           line: rr.state.doc.lineAt(rr.state.selection.main.from),
+           lineCount: rr.state.doc.lines,
+           lineBreak: rr.state.lineBreak,
+           length: rr.state.doc.length,
+           readOnly: rr.state.readOnly,
+           tabSize: rr.state.tabSize,
+           selection: rr.state.selection,
+           selectionAsSingle: rr.state.selection.asSingle().main,
+           Ye: rr.state.selection.Ye,
+           selectionCode: rr.state.sliceDoc(rr.state.selection.main.from, rr.state.selection.main.to),
+           selections: rr.state.selection.Ye.map((Lr => rr.state.sliceDoc(Lr.from, Lr.to))),
+           selectedText: rr.state.selection.Ye.some((rr => !rr.empty))
+         }))(rr))
+       })), Wr = function(rr) {
+         void 0 === rr && (rr = {});
+ ... (19 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1940-L1954` → after: `L16973-L16996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16973-L16996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16973-L16996) · [Before (L1940-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1940-L1954)

```diff
-         this.next()
-       }
-       forward(ee, Me) {
-         (this.to - ee || this.endSide - Me) < 0 && this.gotoInner(ee, Me, !0)
-       }
-       next() {
-         for (;;) {
-           if (this.chunkIndex == this.layer.chunk.length) {
-             this.from = this.to = 1e9, this.value = null;
-             break
-           } {
-             let ee = this.layer.chunkPos[this.chunkIndex],
-               Me = this.layer.chunk[this.chunkIndex],
-               Pe = ee + Me.from[this.rangeIndex];
-             if (this.from = Pe, this.to = ee + Me.to[this.rangeIndex], this.value = Me.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.uFe < 0 || this.value.point && this.to - this.from >= this.uFe) break
+         return !1 === tr && Sr.push(br.j.editable.of(!1)), pr && Sr.push(Cr.n.readOnly.of(!0)), [...Sr]
+       }({
+         theme: yr,
+         editable: xr,
+         readOnly: jr,
+         placeholder: wr,
+         indentWithTab: gr,
+         basicSetup: cr
+       }), Pr = [Jr, Tr, ...Wr];
+       return Sr && "function" === typeof Sr && Pr.push(br.j.updateListener.of(Sr)), Pr = Pr.concat(Rr), (0, Kr.useLayoutEffect)((() => {
+         if (ur && !Fr) {
+           var rr = {
+               doc: Lr,
+               selection: tr,
+               extensions: Pr
+             },
+ ... (8 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1957-L1969` → after: `L16999-L17035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR16999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L16999-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L16999-L17035) · [Before (L1957-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1957-L1969)

```diff
-       }
-       setRangeIndex(ee) {
-         if (ee == this.layer.chunk[this.chunkIndex].value.length) {
-           if (this.chunkIndex++, this.skip)
-             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
-           this.rangeIndex = 0
-         } else this.rangeIndex = ee
-       }
-       nextChunk() {
-         this.chunkIndex++, this.rangeIndex = 0, this.next()
-       }
-       compare(ee) {
-         return this.from - ee.from || this.startSide - ee.startSide || this.rank - ee.rank || this.to - ee.to || this.endSide - ee.endSide
+         return () => {
+           Er && (ir(void 0), Yr(void 0))
+         }
+       }), [ur, Fr]), (0, Kr.useEffect)((() => {
+         rr.container && Hr(rr.container)
+       }), [rr.container]), (0, Kr.useEffect)((() => () => {
+         Er && (Er.destroy(), Yr(void 0)), nr.current && (nr.current.cancel(), nr.current = null)
+       }), [Er]), (0, Kr.useEffect)((() => {
+         Nr && Er && Er.focus()
+       }), [Nr, Er]), (0, Kr.useEffect)((() => {
+         Er && Er.dispatch({
+           effects: Cr.F.reconfigure.of(Pr)
+         })
+       }), [yr, Rr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, pr, Sr]), (0, Kr.useEffect)((() => {
+         if (void 0 !== Lr) {
+           var rr = Er ? Er.state.doc.toString() : "";
+ ... (21 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L1972-L2003` → after: `L17038-L17123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17038-L17123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17038-L17123) · [Before (L1972-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L1972-L2003)

```diff
-     class qM {
-       constructor(ee) {
-         this.heap = ee
-       }
-       static from(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
-           Be = [];
-         for (let fe = 0; fe < ee.length; fe++)
-           for (let Ee = ee[fe]; !Ee.iK; Ee = Ee.nextLayer) Ee.RFe >= Pe && Be.push(new HM(Ee, Me, Pe, fe));
-         return 1 == Be.length ? Be[0] : new qM(Be)
-       }
-       get startSide() {
-         return this.value ? this.value.startSide : 0
-       }
-       goto(ee) {
- ... (16 more removed lines; see GitHub link above)
+     var jt = tr(1423),
+       gt = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly",  … [truncated]
+       ct = (0, Kr.forwardRef)(((rr, Lr) => {
+         var {
+           className: tr,
+           value: Cr = "",
+           selection: br,
+           extensions: kr = [],
+           onChange: Sr,
+           onStatistics: Rr,
+           onCreateEditor: Nr,
+           onUpdate: yr,
+           autoFocus: qr,
+           theme: Br = "light",
+           height: ar,
+           minHeight: er,
+ ... (70 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2008-L2013` → after: `L17130-L17135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17130-L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17130-L17135) · [Before (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2008-L2013)

```diff
-       for (let Pe = ee[Me];;) {
-         let Be = 1 + (Me << 1);
-         if (Be >= ee.length) break;
-         let fe = ee[Be];
-         if (Be + 1 < ee.length && fe.compare(ee[Be + 1]) >= 0 && (fe = ee[Be + 1], Be++), Pe.compare(fe) < 0) break;
-         ee[Be] = Pe, ee[Me] = fe, Me = Be
+       if ("string" == typeof Lr) rr.appendChild(document.createTextNode(Lr));
+       else if (null == Lr);
+       else if (null != Lr.nodeType) rr.appendChild(Lr);
+       else {
+         if (!Array.isArray(Lr)) throw new RangeError("Unsupported child node: " + Lr);
+         for (var tr = 0; tr < Lr.length; tr++) sr(rr, Lr[tr])
```

#### 201. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2017-L2018` → after: `L17150-L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17150-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17150-L17174) · [Before (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2017-L2018)

```diff
-       constructor(ee, Me, Pe) {
-         this.uFe = Pe, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = qM.from(ee, Me, Pe)
+       constructor(rr, Lr) {
+         this.rules = [];
+         let {
+           finish: tr
+         } = Lr || {};
+ 
+         function pr(rr) {
+           return /^@/.test(rr) ? [rr] : rr.split(/,\s*/)
+         }
+ 
+         function sr(rr, Lr, Kr, Cr) {
+           let br = [],
+             kr = /^@(\w+)\b/.exec(rr[0]),
+             Sr = kr && "keyframes" == kr[1];
+           if (kr && null == Lr) return Kr.push(rr[0] + ";");
+           for (let tr in Lr) {
+ ... (9 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2020-L2022` → after: `L17176-L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17176-L17177) · [Before (L2020-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2020-L2022)

```diff
-       goto(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(ee, Me), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ee, this.endSide = Me, this.openStart = -1, this.next(), this
+       getRules() {
+         return this.rules.join("\n")
```

#### 203. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2024-L2026` → after: `L17179-L17181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17179-L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17179-L17181) · [Before (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2024-L2026)

```diff
-       forward(ee, Me) {
-         for (; this.minActive > -1 && (this.activeTo[this.minActive] - ee || this.active[this.minActive].endSide - Me) < 0;) this.removeActive(this.minActive);
-         this.cursor.forward(ee, Me)
+       static newName() {
+         let rr = Kr[pr] || 1;
+         return Kr[pr] = rr + 1, "\u037c" + rr.toString(36)
```

#### 204. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2028-L2029` → after: `L17183-L17186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17183-L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17183-L17186) · [Before (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2028-L2029)

```diff
-       removeActive(ee) {
-         sM(this.active, ee), sM(this.activeTo, ee), sM(this.activeRank, ee), this.minActive = tM(this.active, this.activeTo)
+       static mount(rr, Lr, tr) {
+         let pr = rr[sr],
+           Kr = tr && tr.nonce;
+         pr ? Kr && pr.setNonce(Kr) : pr = new kr(rr, Kr), pr.mount(Array.isArray(Lr) ? Lr : [Lr], rr)
```

#### 205. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2031-L2039` → after: `L17188-L17199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17188-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17188-L17199) · [Before (L2031-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2031-L2039)

```diff
-       addActive(ee) {
-         let Me = 0,
-           {
-             value: Pe,
-             to: Be,
-             rank: fe
-           } = this.cursor;
-         for (; Me < this.activeRank.length && (fe - this.activeRank[Me] || Be - this.activeTo[Me]) > 0;) Me++;
-         hM(this.active, Me, Pe), hM(this.activeTo, Me, Be), hM(this.activeRank, Me, fe), ee && hM(ee, Me, this.cursor.from), this.minActive = tM(this.active, this.activeTo)
+     }
+     let br = new Map;
+     class kr {
+       constructor(rr, Lr) {
+         let tr = rr.ownerDocument || rr,
+           pr = tr.defaultView;
+         if (!rr.head && rr.adoptedStyleSheets && pr.CSSStyleSheet) {
+           let Lr = br.get(tr);
+           if (Lr) return rr[sr] = Lr;
+           this.sheet = new pr.CSSStyleSheet, br.set(tr, this)
+         } else this.styleTag = tr.createElement("style"), Lr && this.styleTag.setAttribute("nonce", Lr);
+         this.modules = [], rr[sr] = this
```

#### 206. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2041-L2053` → after: `L17201-L17210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17201-L17210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17201-L17210) · [Before (L2041-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2041-L2053)

```diff
-       next() {
-         let ee = this.to,
-           Me = this.point;
-         this.point = null;
-         let Pe = this.openStart < 0 ? [] : null;
-         for (;;) {
-           let Be = this.minActive;
-           if (Be > -1 && (this.activeTo[Be] - this.cursor.from || this.active[Be].endSide - this.cursor.startSide) < 0) {
-             if (this.activeTo[Be] > ee) {
-               this.to = this.activeTo[Be], this.endSide = this.active[Be].endSide;
-               break
-             }
-             this.removeActive(Be), Pe && sM(Pe, Be)
+       mount(rr, Lr) {
+         let tr = this.sheet,
+           pr = 0,
+           sr = 0;
+         for (let Kr = 0; Kr < rr.length; Kr++) {
+           let Lr = rr[Kr],
+             Cr = this.modules.indexOf(Lr);
+           if (Cr < sr && Cr > -1 && (this.modules.splice(Cr, 1), sr--, Cr = -1), -1 == Cr) {
+             if (this.modules.splice(sr++, 0, Lr), tr)
+               for (let rr = 0; rr < Lr.rules.length; rr++) tr.insertRule(Lr.rules[rr], pr++)
```

#### 207. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2055-L2071` → after: `L17212-L17213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17212-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17212-L17213) · [Before (L2055-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2055-L2071)

```diff
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
-             }
-             if (this.cursor.from > ee) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let ee = this.cursor.value;
-               if (ee.point) {
-                 if (!(Me && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = ee, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = ee.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(Pe), this.cursor.next()
- ... (1 more removed lines; see GitHub link above)
+             for (; sr < Cr;) pr += this.modules[sr++].rules.length;
+             pr += Lr.rules.length, sr++
```

#### 208. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2074-L2076` → after: `L17216-L17222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17216-L17222) · [Before (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2074-L2076)

```diff
-         if (Pe) {
-           this.openStart = 0;
-           for (let Me = Pe.length - 1; Me >= 0 && Pe[Me] < ee; Me--) this.openStart++
+         if (tr) Lr.adoptedStyleSheets.indexOf(this.sheet) < 0 && (Lr.adoptedStyleSheets = [this.sheet, ...Lr.adoptedStyleSheets]);
+         else {
+           let rr = "";
+           for (let Lr = 0; Lr < this.modules.length; Lr++) rr += this.modules[Lr].getRules() + "\n";
+           this.styleTag.textContent = rr;
+           let tr = Lr.head || Lr;
+           this.styleTag.parentNode != tr && tr.insertBefore(this.styleTag, tr.firstChild)
```

#### 209. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L2079-L2143` → after: `L17225-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR17225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/628.js#L17225-L17226) · [Before (L2079-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/628.js#L2079-L2143)

```diff
-       activeForPoint(ee) {
-         if (!this.active.length) return this.active;
-         let Me = [];
-         for (let Pe = this.active.length - 1; Pe >= 0 && !(this.activeRank[Pe] < this.pointRank); Pe--)(this.activeTo[Pe] > ee || this.activeTo[Pe] == ee && this.active[Pe].endSide >= this.point.endSide) && Me.push(this.active[Pe]);
-         return Me.reverse()
-       }
-       openEnd(ee) {
-         let Me = 0;
-         for (let Pe = this.activeTo.length - 1; Pe >= 0 && this.activeTo[Pe] > ee; Pe--) Me++;
-         return Me
-       }
-     }
- 
-     function cM(ee, Me, Pe, Be, fe, Ee) {
-       ee.goto(Me), Pe.goto(Be);
-       let Ne = Be + fe,
- ... (49 more removed lines; see GitHub link above)
+       setNonce(rr) {
+         this.styleTag && this.styleTag.getAttribute("nonce") != rr && this.styleTag.setAttribute("nonce", rr)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/629.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/629.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec)

#### 1. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L4) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L4-L11)

```diff
-   55073: ee => {
-     function Me(ee) {
-       var Me = new Error("Cannot find module '" + ee + "'");
-       throw Me.code = "MODULE_NOT_FOUND", Me
-     }
-     Me.keys = () => [], Me.resolve = Me, Me.id = 55073, ee.exports = Me
-   },
-   55132: (ee, Me, Pe) => {
+   54619: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L13-L14` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L6-L28) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L13-L14)

```diff
-       c: () => Be,
-       d: () => fe
+       d: () => vL,
+       g: () => ir,
+       ChangeSet: () => nr,
+       k: () => YL,
+       m: () => Ar,
+       n: () => DL,
+       r: () => Xr,
+       s: () => Fr,
+       u: () => sL,
+       x: () => AL,
+       w: () => dL,
+       B: () => JL,
+       F: () => jL,
+       I: () => zr,
+       K: () => ar,
+       L: () => gL,
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L16-L19` → after: `L30-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L30-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L30-L42) · [Before (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L16-L19)

```diff
-     const Be = "Sends one question to the AI",
-       fe = {
-         title: Be,
-         "data-asks-ai": !0
+     let pr = [],
+       sr = [];
+ 
+     function Kr(rr) {
+       if (rr < 768) return !1;
+       for (let Lr = 0, tr = pr.length;;) {
+         let Kr = Lr + tr >> 1;
+         if (rr < pr[Kr]) tr = Kr;
+         else {
+           if (!(rr >= sr[Kr])) return !0;
+           Lr = Kr + 1
+         }
+         if (Lr == tr) return !1
```

#### 4. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L21-L24` → after: `L44-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L44-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L44-L430) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L21-L24)

```diff
-   },
-   55042: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Be
+     }
+ 
+     function Cr(rr) {
+       return rr >= 127462 && rr <= 127487
+     }(() => {
+       let rr = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+       for (let Lr = 0, tr = 0; Lr < rr.length; Lr++)(Lr % 2 ? sr : pr).push(tr += rr[Lr])
+     })();
+     const br = 8205;
+ 
+     function kr(rr, Lr) {
+       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Sr : Rr)(rr, Lr, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     }
+ 
+     function Sr(rr, Lr, tr) {
+       if (Lr == rr.length) return Lr;
+ ... (371 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L26-L35` → after: `L432-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L432-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L432-L646) · [Before (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L26-L35)

```diff
-     const Be = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
+     class cr {
+       constructor(rr, Lr, tr, pr) {
+         this.from = rr, this.to = Lr, this.number = tr, this.text = pr
+       }
+       get length() {
+         return this.to - this.from
+       }
+     }
+ 
+     function lr(rr, Lr, tr) {
+       return [Lr = Math.max(0, Math.min(rr.length, Lr)), Math.max(Lr, Math.min(rr.length, tr))]
+     }
+ 
+     function fr(rr, Lr) {
+       return kr(rr, Lr, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     }
+ ... (199 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L37-L41` → after: `L648-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L648-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L648-L698) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L37-L41)

```diff
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
+         function br() {
+           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !pr.length) return;
+           Kr < Lr && Dr(pr, Lr - Kr, -1);
+           let rr = new nr(pr, sr);
+           Cr = Cr ? Cr.compose(rr.map(Cr)) : rr, pr = [], sr = [], Kr = 0
+         }
+         return function rr(kr) {
+           if (Array.isArray(kr))
+             for (let Lr of kr) rr(Lr);
+           else if (kr instanceof nr) {
+             if (kr.length != Lr) throw new RangeError(`Mismatched change set length (got ${kr.length}, expected ${Lr})`);
+             br(), Cr = Cr ? Cr.compose(kr.map(Cr)) : kr
+           } else {
+             let {
+               from: rr,
+               to: Cr = rr,
+ ... (35 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L43-L1856` → after: `L700-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L700-L705) · [Before (L43-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L43-L1856)

```diff
- 	interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
-  * @param entityId
-  */
- getPosition(entityId: EntityId): Pos
- /**
- ... (1798 more removed lines; see GitHub link above)
+     function Dr(rr, Lr, tr) {
+       let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == Lr && tr <= 0) return;
+       let sr = rr.length - 2;
+       sr >= 0 && tr <= 0 && tr == rr[sr + 1] ? rr[sr] += Lr : sr >= 0 && 0 == Lr && 0 == rr[sr] ? rr[sr + 1] += tr : pr ? (rr[sr] += Lr, rr[sr + 1] += tr) : rr.push(Lr, tr)
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L1858-L2223` → after: `L707-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L707-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L707-L715) · [Before (L1858-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L1858-L2223)

```diff
- calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
- /**
-  * Add a custom killfeed message to the killfeed
-  * @param killer - The entity ID or a custom name and colour for the killer
-  * @param victim - The entity ID or a custom name and colour for the victim
-  * @param withItem - The item used
-  */
- addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
- /**
-  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
-  *
-  *
-  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
-  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
-  *
-  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
- ... (350 more removed lines; see GitHub link above)
+     function Tr(rr, Lr, tr) {
+       if (0 == tr.length) return;
+       let pr = Lr.length - 2 >> 1;
+       if (pr < rr.length) rr[rr.length - 1] = rr[rr.length - 1].append(tr);
+       else {
+         for (; rr.length < pr;) rr.push(ar.empty);
+         rr.push(tr)
+       }
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2225-L2267` → after: `L717-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L717-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L717-L731) · [Before (L2225-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2225-L2267)

```diff
- 	}
- 	/** Game API */
- 	declare const api: GameApi;
- type EntityId = string
- type Pos = [number, number, number]
- type LifeformId = EntityId
- type PlayerId = LifeformId
- type PlayerDbId = string
- type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
- interface PlayerAttemptDamageOtherPlayerOpts {
- 	eId: PlayerId
- 	hitEId: PlayerId
- 	attemptedDmgAmt: number
- 	withItem: string
- 	bodyPartHit?: LifeformBodyPart
- 	attackDir?: number[]
- ... (27 more removed lines; see GitHub link above)
+     function Jr(rr, Lr, tr) {
+       let pr = rr.inserted;
+       for (let sr = 0, Kr = 0, Cr = 0; Cr < rr.sections.length;) {
+         let br = rr.sections[Cr++],
+           kr = rr.sections[Cr++];
+         if (kr < 0) sr += br, Kr += br;
+         else {
+           let Sr = sr,
+             Rr = Kr,
+             Nr = ar.empty;
+           for (; Sr += br, Rr += kr, kr && pr && (Nr = Nr.append(pr[Cr - 2 >> 1])), !(tr || Cr == rr.sections.length || rr.sections[Cr + 1] < 0);) br = rr.sections[Cr++], kr = rr.sections[Cr++];
+           Lr(sr, Sr, Kr, Rr, Nr), sr = Sr, Kr = Rr
+         }
+       }
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2269-L2272` → after: `L733-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L733-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L733-L774) · [Before (L2269-L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2269-L2272)

```diff
- 	// Armour
- 	| "Protection"
- 	| "Health"
- 	| "Health Regen"
+     function Wr(rr, Lr, tr) {
+       let pr = [],
+         sr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
+         Kr = new or(rr),
+         Cr = new or(Lr),
+         br = 0;
+       for (let kr = -1;;) {
+         if (++br > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
+         if (Kr.done && Cr.len || Cr.done && Kr.len) throw new Error("Mismatched change set lengths");
+         if (-1 == Kr.ins && -1 == Cr.ins) {
+           let rr = Math.min(Kr.len, Cr.len);
+           Dr(pr, rr, -1), Kr.forward(rr), Cr.forward(rr)
+         } else if (Cr.ins >= 0 && (Kr.ins < 0 || kr == Kr.i || 0 == Kr.off && (Cr.len < Kr.len || Cr.len == Kr.len && !tr))) {
+           let rr = Cr.len;
+           for (Dr(pr, Cr.ins, -1); rr;) {
+             if (++br > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
+ ... (26 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2274-L2276` → after: `L776-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L776-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L776-L999) · [Before (L2274-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2274-L2276)

```diff
- 	// Special Armour
- 	| "Stomp Damage"
- 	| "Knockback Resist"
+     function Pr(rr, Lr) {
+       let tr = [],
+         pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
+         sr = new or(rr),
+         Kr = new or(Lr),
+         Cr = 0;
+       for (let br = !1;;) {
+         if (++Cr > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
+         if (sr.done && Kr.done) return pr ? nr.createSet(tr, pr) : ir.create(tr);
+         if (0 == sr.ins) Dr(tr, sr.len, 0, br), sr.next();
+         else if (0 != Kr.len || Kr.done) {
+           if (sr.done || Kr.done) throw new Error("Mismatched change set lengths");
+           {
+             let rr = Math.min(sr.len2, Kr.len),
+               Lr = tr.length;
+             if (-1 == sr.ins) {
+ ... (208 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2278-L2281` → after: `L1001-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1001-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1001-L1038) · [Before (L2278-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2278-L2281)

```diff
- 	// Bows & Crossbows
- 	| "Arrow Speed"
- 	| "Arrow Damage"
- 	| "Quick Charge"
+     function Mr(rr, Lr) {
+       return rr == Lr || rr.length == Lr.length && rr.every(((rr, tr) => rr === Lr[tr]))
+     }
+     class hr {
+       constructor(rr, Lr, tr, pr) {
+         this.dependencies = rr, this.facet = Lr, this.type = tr, this.value = pr, this.id = Ir++
+       }
+       dynamicSlot(rr) {
+         var Lr;
+         let tr = this.value,
+           pr = this.facet.compareInput,
+           sr = this.id,
+           Kr = rr[sr] >> 1,
+           Cr = 2 == this.type,
+           br = !1,
+           kr = !1,
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2283-L2291` → after: `L1040-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1040-L1045) · [Before (L2283-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2283-L2291)

```diff
- 	// Tools
- 	| "Break Speed"
- 	| "Momentum"
- 	| "Mining Yield"
- 	| "Farming Yield"
- 	| "Mining Aura"
- 	| "Digging Aura"
- 	| "Lumber Aura"
- 	| "Farming Aura"
+     function mr(rr, Lr, tr) {
+       if (rr.length != Lr.length) return !1;
+       for (let pr = 0; pr < rr.length; pr++)
+         if (!tr(rr[pr], Lr[pr])) return !1;
+       return !0
+     }
```

#### 14. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2293-L2295` → after: `L1047-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1047-L1051) · [Before (L2293-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2293-L2295)

```diff
- 	// Sticks
- 	| "Horizontal Knockback"
- 	| "Vertical Knockback"
+     function Gr(rr, Lr) {
+       let tr = !1;
+       for (let pr of Lr) 1 & SL(rr, pr) && (tr = !0);
+       return tr
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2297-L2590` → after: `L1053-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1053-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1053-L1057) · [Before (L2297-L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2297-L2590)

```diff
- 	// Hang Gliders
- 	| "Firecracker Cooldown"
- 	| "Firecracker Boost"
- 	| "Gliding Speed"
- type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
- type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
- type TranslatedText = {
- 	translationKey: string
- 	params?: Record<string, string | number | boolean | EntityName>
- }
- type EntityName = {
- 	entityName: string
- 	ranks?: Readonly<Rank[]>
- 	style?: {
- 		color?: string
- 		colour?: string
- ... (278 more removed lines; see GitHub link above)
+     function Qr(rr, Lr, tr) {
+       let pr = tr.map((Lr => rr[Lr.id])),
+         sr = tr.map((rr => rr.type)),
+         Kr = pr.filter((rr => !(1 & rr))),
+         Cr = rr[Lr.id] >> 1;
```

#### 16. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2592-L2966` → after: `L1059-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1059-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1059-L1133) · [Before (L2592-L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2592-L2966)

```diff
- 	// Not defined on client, must be defined on server
- 	boughtCallback?: (
- 		playerId: PlayerId,
- 		cost: number,
- 		currency: string,
- 		categoryKey: ShopCategoryKey,
- 		itemKey: ShopItemKey,
- 		userInput: string,
- 		amount: number | undefined,
- 	) => void
- 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
- 	sortPriority?: number // Descending, bigger number means closer to the top
- 	hidden?: boolean
- 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
- 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
- 	bedwars?: BedwarsShopItemMeta // Set by classic Bedwars only, for its shop skin
- ... (359 more removed lines; see GitHub link above)
+       function br(rr) {
+         let tr = [];
+         for (let Lr = 0; Lr < pr.length; Lr++) {
+           let Kr = RL(rr, pr[Lr]);
+           if (2 == sr[Lr])
+             for (let rr of Kr) tr.push(rr);
+           else tr.push(Kr)
+         }
+         return Lr.combine(tr)
+       }
+       return {
+         create(rr) {
+           for (let Lr of pr) SL(rr, Lr);
+           return rr.values[Cr] = br(rr), 1
+         },
+         update(rr, tr) {
+ ... (59 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2968-L2969` → after: `L1135-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1135-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1135-L1189) · [Before (L2968-L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2968-L2969)

```diff
- 	msPerRound?: number // computed from fireRate
- 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
+     function pL(rr) {
+       return Lr => new KL(Lr, rr)
+     }
+     const sL = {
+       highest: pL(0),
+       high: pL(tL),
+       default: pL(LL),
+       low: pL(rL),
+       lowest: pL(Ur)
+     };
+     class KL {
+       constructor(rr, Lr) {
+         this.inner = rr, this.prec = Lr
+       }
+     }
+     class CL {
+ ... (39 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2971-L2972` → after: `L1191-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1191-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1191-L1238) · [Before (L2971-L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2971-L2972)

```diff
- 	altYVelocityInaccuracy?: number
- 	altInaccuracyFromJump?: number
+             function Kr(rr, Cr) {
+               let br = sr.get(rr);
+               if (null != br) {
+                 if (br <= Cr) return;
+                 let Lr = pr[br].indexOf(rr);
+                 Lr > -1 && pr[br].splice(Lr, 1), rr instanceof bL && tr.delete(rr.compartment)
+               }
+               if (sr.set(rr, Cr), Array.isArray(rr))
+                 for (let Lr of rr) Kr(Lr, Cr);
+               else if (rr instanceof bL) {
+                 if (tr.has(rr.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
+                 let pr = Lr.get(rr.compartment) || rr.inner;
+                 tr.set(rr.compartment, pr), Kr(pr, Cr)
+               } else if (rr instanceof KL) Kr(rr.inner, rr.prec);
+               else if (rr instanceof zr) pr[Cr].push(rr), rr.provides && Kr(rr.provides, Cr);
+               else if (rr instanceof hr) pr[Cr].push(rr), rr.facet.extensions && Kr(rr.facet.extensions, LL);
+ ... (32 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2974` → after: `L1240-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1240-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1240-L1249) · [Before (L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2974)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function SL(rr, Lr) {
+       if (1 & Lr) return 2;
+       let tr = Lr >> 1,
+         pr = rr.status[tr];
+       if (4 == pr) throw new Error("Cyclic dependency between fields and/or facets");
+       if (2 & pr) return pr;
+       rr.status[tr] = 4;
+       let sr = rr.computeSlot(rr, rr.config.dynamicSlots[tr]);
+       return rr.status[tr] = 2 | sr
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2976` → after: `L1251-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1251-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1251-L1345) · [Before (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2976)

```diff
- 	keepScopeOnShot?: boolean
+     function RL(rr, Lr) {
+       return 1 & Lr ? rr.config.staticValues[Lr >> 1] : rr.values[Lr >> 1]
+     }
+     const NL = Xr.define(),
+       yL = Xr.define({
+         combine: rr => rr.some((rr => rr)),
+         static: !0
+       }),
+       qL = Xr.define({
+         combine: rr => rr.length ? rr[0] : void 0,
+         static: !0
+       }),
+       BL = Xr.define(),
+       aL = Xr.define(),
+       eL = Xr.define(),
+       ZL = Xr.define({
+ ... (79 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2978` → after: `L1347-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1347-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1347-L1357) · [Before (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2978)

```diff
- 	aimZoomFactor?: number
+     function cL(rr, Lr) {
+       let tr = [];
+       for (let pr = 0, sr = 0;;) {
+         let Kr, Cr;
+         if (pr < rr.length && (sr == Lr.length || Lr[sr] >= rr[pr])) Kr = rr[pr++], Cr = rr[pr++];
+         else {
+           if (!(sr < Lr.length)) return tr;
+           Kr = Lr[sr++], Cr = Lr[sr++]
+         }!tr.length || tr[tr.length - 1] < Kr ? tr.push(Kr, Cr) : tr[tr.length - 1] < Cr && (tr[tr.length - 1] = Cr)
+       }
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2980-L2989` → after: `L1359-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1359-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1359-L1369) · [Before (L2980-L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2980-L2989)

```diff
- 	// Kickback
- 	kickbackDecreaseRate: number
- 	minKickback?: number
- 	maxKickback?: number
- 	kickbackRate?: number
- }
- type NonOverridableStats =
- 	// Precomputed values
- 	| "msPerRound"
- 	| "msPerRoundTouchScreen"
+     function lL(rr, Lr, tr) {
+       var pr;
+       let sr, Kr, Cr;
+       return tr ? (sr = Lr.changes, Kr = nr.empty(Lr.changes.length), Cr = rr.changes.compose(Lr.changes)) : (sr = Lr.changes.map(rr.changes), Kr = rr.changes.mapDesc(Lr.changes, !0), Cr = rr.changes.compose(sr)), {
+         changes: Cr,
+         selection: Lr.selection ? Lr.selection.map(Kr) : null === (pr = rr.selection) || void 0 === pr ? void 0 : pr.map(sr),
+         effects: jL.mapEffects(rr.effects, sr).concat(jL.mapEffects(Lr.effects, Kr)),
+         annotations: rr.annotations.length ? rr.annotations.concat(Lr.annotations) : Lr.annotations,
+         scrollIntoView: rr.scrollIntoView || Lr.scrollIntoView
+       }
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L2991-L3113` → after: `L1371-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1371-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1371-L1381) · [Before (L2991-L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L2991-L3113)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function fL(rr, Lr, tr) {
+       let pr = Lr.selection,
+         sr = EL(Lr.annotations);
+       return Lr.userEvent && (sr = sr.concat(gL.userEvent.of(Lr.userEvent))), {
+         changes: Lr.changes instanceof nr ? Lr.changes : nr.of(Lr.changes || [], tr, rr.facet(qL)),
+         selection: pr && (pr instanceof Ar ? pr : Ar.single(pr.anchor, pr.head)),
+         effects: EL(Lr.effects),
+         annotations: sr,
+         scrollIntoView: !!Lr.scrollIntoView
+       }
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L3115-L3117` → after: `L1383-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1383-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1383-L1430) · [Before (L3115-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L3115-L3117)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function uL(rr, Lr, tr) {
+       let pr = fL(rr, Lr.length ? Lr[0] : {}, rr.doc.length);
+       Lr.length && !1 === Lr[0].filter && (tr = !1);
+       for (let Kr = 1; Kr < Lr.length; Kr++) {
+         !1 === Lr[Kr].filter && (tr = !1);
+         let sr = !!Lr[Kr].sequential;
+         pr = lL(pr, fL(rr, Lr[Kr], sr ? pr.changes.newLength : rr.doc.length), sr)
+       }
+       let sr = gL.create(rr, pr.changes, pr.selection, pr.effects, pr.annotations, pr.scrollIntoView);
+       return function(rr) {
+         let Lr = rr.startState,
+           tr = Lr.facet(eL),
+           pr = rr;
+         for (let sr = tr.length - 1; sr >= 0; sr--) {
+           let Kr = tr[sr](rr);
+           Kr && Object.keys(Kr).length && (pr = lL(pr, fL(Lr, Kr, rr.changes.newLength), !0))
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L3119-L4053` → after: `L1432-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1432-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1432-L1442) · [Before (L3119-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L3119-L4053)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (919 more removed lines; see GitHub link above)
+     function EL(rr) {
+       return null == rr ? HL : Array.isArray(rr) ? rr : [rr]
+     }
+     var YL = function(rr) {
+       return rr[rr.Word = 0] = "Word", rr[rr.Space = 1] = "Space", rr[rr.Other = 2] = "Other", rr
+     }(YL || (YL = {}));
+     const FL = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
+     let iL;
+     try {
+       iL = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
+     } catch (tt) {}
```

#### 26. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L4306-L4307` → after: `L1445-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L1445-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L1445-L2145) · [Before (L4306-L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L4306-L4307)

```diff
-       var Me = new Error("Cannot find module '" + ee + "'");
-       throw Me.code = "MODULE_NOT_FOUND", Me
+       return Lr => {
+         if (!/\S/.test(Lr)) return YL.Space;
+         if (function(rr) {
+             if (iL) return iL.test(rr);
+             for (let Lr = 0; Lr < rr.length; Lr++) {
+               let tr = rr[Lr];
+               if (/\w/.test(tr) || tr > "\x80" && (tr.toUpperCase() != tr.toLowerCase() || FL.test(tr))) return !0
+             }
+             return !1
+           }(Lr)) return YL.Word;
+         for (let tr = 0; tr < rr.length; tr++)
+           if (Lr.indexOf(rr[tr]) > -1) return YL.Word;
+         return YL.Other
+       }
+     }
+     class DL {
+ ... (685 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L4309-L4318` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/629.js#L2147) · [Before (L4309-L4318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/629.js#L4309-L4318)

```diff
-     Me.keys = () => [], Me.resolve = Me, Me.id = 55108, ee.exports = Me
-   },
-   55067: () => {},
-   55099: () => {},
-   55087: () => {},
-   55117: () => {},
-   55091: () => {},
-   55089: () => {},
-   55079: () => {},
-   55101: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/630.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/630.js` (100 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9)

#### 1. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L4)

```diff
-   55052: (ee, Me, Pe) => {
+   54698: rr => {
+     function Lr(rr) {
+       var Lr = new Error("Cannot find module '" + rr + "'");
+       throw Lr.code = "MODULE_NOT_FOUND", Lr
+     }
+     Lr.keys = () => [], Lr.resolve = Lr, Lr.id = 54698, rr.exports = Lr
+   },
+   54762: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => pr,
+       g: () => sr
+     });
+     const pr = "Sends one question to the AI",
+       sr = {
+         title: pr,
+         "data-asks-ai": !0
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L8-L736` → after: `L26-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L26-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L26-L57) · [Before (L8-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L8-L736)

```diff
-     const Be = String.raw`interface Map<K, V> {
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
- ... (713 more removed lines; see GitHub link above)
+     const pr = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
+ 
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L738` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L59-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L59-L63) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L738)

```diff
-  * Describes a user-defined {@link Iterator} that is also iterable.
+  * Set position of a player / entity.
+  * @param entityId
+  * @param x Can also be an array, in which case y and z shouldn't be passed
+  * @param y
+  * @param z
```

#### 4. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L740-L743` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L65) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L740-L743)

```diff
- interface IterableIterator<T, TReturn = any, TNext = any> extends Iterator<T, TReturn, TNext> {
-     [Symbol.iterator](): IterableIterator<T, TReturn, TNext>;
- }
- 
+ setPosition(entityId: EntityId, x: number | number[], y?: number, z?: number): void
```

#### 5. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L745` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L67-L68) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L745)

```diff
-  * Describes an {@link Iterator} produced by the runtime that inherits from the intrinsic \`Iterator.prototype\`.
+  * Get the scale of a lifeform.
+  * @param lifeformId
```

#### 6. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L747-L1178` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L70) · [Before (L747-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L747-L1178)

```diff
- interface IteratorObject<T, TReturn = unknown, TNext = unknown> extends Iterator<T, TReturn, TNext> {
-     [Symbol.iterator](): IteratorObject<T, TReturn, TNext>;
- }
- 
- interface ArrayIterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
-     [Symbol.iterator](): ArrayIterator<T>;
- }
- 
- interface Array<T> {
-     /** Iterator */
-     [Symbol.iterator](): ArrayIterator<T>;
- 
-     /**
-      * Returns an iterable of key, value pairs for every entry in the array
-      */
-     entries(): ArrayIterator<[number, T]>;
- ... (416 more removed lines; see GitHub link above)
+ getLifeformScale(lifeformId: LifeformId): number
```

#### 7. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1180-L1181` → after: `L72-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L72-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L72-L77) · [Before (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L1180-L1181)

```diff
-  * Defines the \`TReturn\` type used for built-in iterators produced by \`Array\`, \`Map\`, \`Set\`, and others.
-  * This is \`undefined\` when \`strictBuiltInIteratorReturn\` is \`true\`; otherwise, this is \`any\`.
+  * Set the visual + physical scale of a lifeform. A scale of 1 is the default size.
+  * Bodies stop growing at 25 blocks wide and 90 tall (a player's at scale 50); past that only the model grows.
+  * getLifeformScale returns the scale rounded to 32-bit precision (0.7 reads back as 0.699999988079071).
+  *
+  * @param lifeformId
+  * @param scale Must be a positive number, from about 1.4e-45 to 3.4e38.
```

#### 8. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1183-L3029` → after: `L79-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L79-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L79-L1615) · [Before (L1183-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L1183-L3029)

```diff
- type BuiltinIteratorReturn = intrinsic;
- 
- interface ProxyHandler<T extends object> {
-     /**
-      * A trap method for a function call.
-      * @param target The original callable object which is being proxied.
-      */
-     apply?(target: T, thisArg: any, argArray: any[]): any;
- 
-     /**
-      * A trap for the \`new\` operator.
-      * @param target The original object which is being proxied.
-      * @param newTarget The constructor that was originally called.
-      */
-     construct?(target: T, argArray: any[], newTarget: Function): object;
- 
- ... (1831 more removed lines; see GitHub link above)
+ setLifeformScale(lifeformId: LifeformId, scale: number): void
+ /**
+  * Get all the player ids.
+  */
+ getPlayerIds(): PlayerId[]
+ /**
+  * Whether a player is currently in the game
+  *
+  * @param playerId
+  */
+ playerIsInGame(playerId: PlayerId): boolean
+ /**
+  * Whether a player is signed in to a Bloxd account: false for guests, who are still in the game.
+  * To check that a player is still in the game, use playerIsInGame.
+  * @param playerId
+  * @returns
+ ... (1521 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L3031` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1617) · [Before (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L3031)

```diff
-  * Creates a new function.
+  * Check whether the player has any qteRequests
```

#### 10. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L3033-L3952` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1619) · [Before (L3033-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L3033-L3952)

```diff
- interface Function {
-     /**
-      * Calls the function, substituting the specified object for the this value of the function, and the specified array for the arguments of the function.
-      * @param thisArg The object to be used as the this object.
-      * @param argArray A set of arguments to be passed to the function.
-      */
-     apply(this: Function, thisArg: any, argArray?: any): any;
- 
-     /**
-      * Calls a method of an object, substituting another object for the current object.
-      * @param thisArg The object to be used as the current object.
-      * @param argArray A list of arguments to be passed to the method.
-      */
-     call(this: Function, thisArg: any, ...argArray: any[]): any;
- 
-     /**
- ... (904 more removed lines; see GitHub link above)
+ hasActiveQTE(playerId: PlayerId): boolean
```

#### 11. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L3954-L3957` → after: `L1621-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1621-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1621-L1624) · [Before (L3954-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L3954-L3957)

```diff
-  * Represents a raw buffer of binary data, which is used to store data for the
-  * different typed arrays. ArrayBuffers cannot be read from or written to directly,
-  * but can be passed to a typed array or DataView Object to interpret the raw
-  * buffer as needed.
+  * Delete a request for a player.
+  *
+  * @param playerId
+  * @param id Returned from the addUiRequest call you want to cancel
```

#### 12. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L3959-L3970` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1626) · [Before (L3959-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L3959-L3970)

```diff
- interface ArrayBuffer {
-     /**
-      * Read-only. The length of the ArrayBuffer (in bytes).
-      */
-     readonly byteLength: number;
- 
-     /**
-      * Returns a section of an ArrayBuffer.
-      */
-     slice(begin?: number, end?: number): ArrayBuffer;
- }
- 
+ deleteUiRequest(playerId: PlayerId, id: UiRequestId): void
```

#### 13. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L3972` → after: `L1628-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1628-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1628-L1633) · [Before (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L3972)

```diff
-  * Allowed ArrayBuffer types for the buffer of an ArrayBufferView and related Typed Arrays.
+  * Show a message over the shop in the same place that a shop item's onBoughtMessage is shown.
+  * Displays for a couple seconds before disappearing
+  * Use case is to show a dynamic message when player buys an item
+  *
+  * @param playerId
+  * @param info
```

#### 14. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L3974-L4000` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1635) · [Before (L3974-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L3974-L4000)

```diff
- interface ArrayBufferTypes {
-     ArrayBuffer: ArrayBuffer;
- }
- 
- interface ArrayBufferConstructor {
-     readonly prototype: ArrayBuffer;
-     new (byteLength: number): ArrayBuffer;
-     isView(arg: any): arg is ArrayBufferView;
- }
- 
- interface ArrayBufferView<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
-     /**
-      * The ArrayBuffer instance referenced by the array.
-      */
-     readonly buffer: TArrayBuffer;
- 
- ... (11 more removed lines; see GitHub link above)
+ sendOverShopInfo(playerId: PlayerId, info: string | CustomTextStyling): void
```

#### 15. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4002-L4003` → after: `L1637-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1637-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1637-L1644) · [Before (L4002-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L4002-L4003)

```diff
-  * A typed array of 8-bit integer values. The contents are initialized to 0. If the requested
-  * number of bytes could not be allocated an exception is raised.
+  * Open the shop UI for a player
+  *
+  * @param playerId
+  * @param toggle Whether to close the shop if it's already open. Leave this off when opening from an
+  * interaction: holding the interact button re-fires the alt action every ~50-150ms, so a toggle would
+  * flicker the shop open and closed until release.
+  * @param forceCategoryKey If set, will change the shop to this category
+  * @param onlyIfNonEmpty If true, will only open the shop if the category (or shop, if no category is provided) is non-empty
```

#### 16. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4005-L4282` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1646) · [Before (L4005-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L4005-L4282)

```diff
- interface Int8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
-     /**
-      * The size in bytes of each element in the array.
-      */
-     readonly BYTES_PER_ELEMENT: number;
- 
-     /**
-      * The ArrayBuffer instance referenced by the array.
-      */
-     readonly buffer: TArrayBuffer;
- 
-     /**
-      * The length in bytes of the array.
-      */
-     readonly byteLength: number;
- 
- ... (262 more removed lines; see GitHub link above)
+ openShop(playerId: PlayerId, toggle?: boolean, forceCategoryKey?: ShopCategoryKey | null, onlyIfNonEmpty?: boolean): void
```

#### 17. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4284-L4285` → after: `L1648-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1648-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1648-L1658) · [Before (L4284-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L4284-L4285)

```diff
-  * A typed array of 8-bit unsigned integer values. The contents are initialized to 0. If the
-  * requested number of bytes could not be allocated an exception is raised.
+  * Apply an effect to a lifeform.
+  * Can be an inbuilt effect E.g. "Speed" (speed boost), "Damage" (damage boost).
+  * For inbuilt just pass the name of the effect and the functionality is handled in-engine.
+  * For custom effect, you pass customEffectInfo. The icon can be an InGameIconName or a bloxd item name.
+  * The custom effect onEndCb is an optional helper within which you can undo the effect you applied.
+  * Note that onEndCb will not work for press to code boards, code blocks or world code.
+  *
+  * @param lifeformId
+  * @param effectName
+  * @param duration
+  * @param customEffectInfo
```

#### 18. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4287-L4563` → after: `L1660-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1660-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1660-L1856) · [Before (L4287-L4563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L4287-L4563)

```diff
- interface Uint8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
-     /**
-      * The size in bytes of each element in the array.
-      */
-     readonly BYTES_PER_ELEMENT: number;
- 
-     /**
-      * The ArrayBuffer instance referenced by the array.
-      */
-     readonly buffer: TArrayBuffer;
- 
-     /**
-      * The length in bytes of the array.
-      */
-     readonly byteLength: number;
- 
- ... (261 more removed lines; see GitHub link above)
+ applyEffect(lifeformId: LifeformId, effectName: string, duration: number | null, customEffectInfo: { icon?: IngameIconName | ItemName; onEndCb?: () => void; displayName?: string | TranslatedText } & Partial<InbuiltEffectInfo>): void
+ /**
+  * Check if a lifeform has an effect.
+  *
+  * @param lifeformId
+  * @param name
+  * @param atOrAboveLevel Checks whether the effect is at or above the given level
+  */
+ hasEffect(lifeformId: LifeformId, name: string, atOrAboveLevel?: number): boolean
+ /**
+  * Get the level of an effect on a lifeform, or 0 if they don't have it.
+  *
+  * @param lifeformId
+  * @param name
+  */
+ getEffectLevel(lifeformId: LifeformId, name: string): number
+ ... (181 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4566-L4567` → after: `L1935-L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1935-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1935-L1947) · [Before (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L4566-L4567)

```diff
-  * A typed array of 16-bit signed integer values. The contents are initialized to 0. If the
-  * requested number of bytes could not be allocated an exception is raised.
+  * Register an event for analytics. Custom games only: anywhere else, World Code gets an error.
+  * Special value is eventType "match" and eventValue "match_started" to mark the start of a match when calculating average quantities
+  * Each player can send 20 events a minute. Each day a game can have 20 game categories, 20 event types in each and
+  * 50 event values for each type; once it goes past one, events at that level are dropped until midnight UTC
+  *
+  * @param playerId - The player associated with the event
+  * @param eventType - The type of event e.g. "shop" or "death", at most 64 characters
+  * @param eventValue - The detail of the event e.g. the item bought or cause of death, at most 128 characters
+  * @param gameCategoryId - The game category id e.g. the map you're playing on or the variant of the game to filter by or compare, at most 128 characters
+  * @param gameStartTimeMs - The time the game or match started in milliseconds since 1970, within the last 30 days - use to get event times relative to the start of the game.
+  * Each event also records the player's lifetime playtime
+  * @param position - Where the event happened, e.g. where the player died or the block they broke, shown on Studio's heatmap. In the same frame of reference as the game's registerAnalyticsPlayerPosition positions for this category. Without one, no position is recorded
+  * @param numericValue - A number the event measures, e.g. the coins earned, the round's score or the seconds it took.
```

#### 20. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4569-L4845` → after: `L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1949) · [Before (L4569-L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L4569-L4845)

```diff
- interface Int16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
-     /**
-      * The size in bytes of each element in the array.
-      */
-     readonly BYTES_PER_ELEMENT: number;
- 
-     /**
-      * The ArrayBuffer instance referenced by the array.
-      */
-     readonly buffer: TArrayBuffer;
- 
-     /**
-      * The length in bytes of the array.
-      */
-     readonly byteLength: number;
- 
- ... (261 more removed lines; see GitHub link above)
+ registerAnalyticsEvent(playerId: string, eventType: string, eventValue: string | null, gameCategoryId: string | null, gameStartTimeMs: number, position?: Pos | null, numericValue?: number | null): void
```

#### 21. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4847-L4848` → after: `L1951-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1951-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1951-L1959) · [Before (L4847-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L4847-L4848)

```diff
-  * A typed array of 16-bit unsigned integer values. The contents are initialized to 0. If the
-  * requested number of bytes could not be allocated an exception is raised.
+  * Record where a player is for the analytics heatmap. Call it at a regular interval (e.g. once a second).
+  * Custom games only: anywhere else, World Code gets an error.
+  * Each player can send 120 positions a minute. Each day a game can send 100,000 different blocks (event positions
+  * included); once it goes past that, positions are dropped until midnight UTC
+  *
+  * @param playerId - The player whose position to record
+  * @param gameCategoryId - The game category id e.g. the map you're playing on or the variant of the game to filter by, at most 128 characters
+  * @param gameStartTimeMs - The time the game or match started in milliseconds since 1970, within the last 30 days - used to get a playback of positions
+  * @param position - The position of the player to record. Defaults to the player's global position.
```

#### 22. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4850-L5127` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1961) · [Before (L4850-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L4850-L5127)

```diff
- interface Uint16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
-     /**
-      * The size in bytes of each element in the array.
-      */
-     readonly BYTES_PER_ELEMENT: number;
- 
-     /**
-      * The ArrayBuffer instance referenced by the array.
-      */
-     readonly buffer: TArrayBuffer;
- 
-     /**
-      * The length in bytes of the array.
-      */
-     readonly byteLength: number;
- 
- ... (262 more removed lines; see GitHub link above)
+ registerAnalyticsPlayerPosition(playerId: string, gameCategoryId: string | null, gameStartTimeMs: number, position?: Pos | null): void
```

#### 23. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L5129-L5130` → after: `L1963-L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1963-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1963-L1964) · [Before (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L5129-L5130)

```diff
-  * A typed array of 32-bit signed integer values. The contents are initialized to 0. If the
-  * requested number of bytes could not be allocated an exception is raised.
+  * Gets a database value that is saved per lobby.
+  * @param key
```

#### 24. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L5132-L5409` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1966) · [Before (L5132-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L5132-L5409)

```diff
- interface Int32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
-     /**
-      * The size in bytes of each element in the array.
-      */
-     readonly BYTES_PER_ELEMENT: number;
- 
-     /**
-      * The ArrayBuffer instance referenced by the array.
-      */
-     readonly buffer: TArrayBuffer;
- 
-     /**
-      * The length in bytes of the array.
-      */
-     readonly byteLength: number;
- 
- ... (262 more removed lines; see GitHub link above)
+ getLobbyDbValue(key: string): string | number | null
```

#### 25. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L5411-L5412` → after: `L1968-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1968-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1968-L1970) · [Before (L5411-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L5411-L5412)

```diff
-  * A typed array of 32-bit unsigned integer values. The contents are initialized to 0. If the
-  * requested number of bytes could not be allocated an exception is raised.
+  * Sets a database value that is saved per lobby. This persists between sessions.
+  * @param key
+  * @param value
```

#### 26. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L5414-L5690` → after: `L1972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1972) · [Before (L5414-L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L5414-L5690)

```diff
- interface Uint32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
-     /**
-      * The size in bytes of each element in the array.
-      */
-     readonly BYTES_PER_ELEMENT: number;
- 
-     /**
-      * The ArrayBuffer instance referenced by the array.
-      */
-     readonly buffer: TArrayBuffer;
- 
-     /**
-      * The length in bytes of the array.
-      */
-     readonly byteLength: number;
- 
- ... (261 more removed lines; see GitHub link above)
+ setLobbyDbValue(key: string, value: string | number): void
```

#### 27. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L5692-L5693` → after: `L1974-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1974-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1974-L1975) · [Before (L5692-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L5692-L5693)

```diff
-  * A typed array of 32-bit float values. The contents are initialized to 0. If the requested number
-  * of bytes could not be allocated an exception is raised.
+  * Deletes a database value that is saved per lobby.
+  * @param key
```

#### 28. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L5695-L5972` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1977) · [Before (L5695-L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L5695-L5972)

```diff
- interface Float32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
-     /**
-      * The size in bytes of each element in the array.
-      */
-     readonly BYTES_PER_ELEMENT: number;
- 
-     /**
-      * The ArrayBuffer instance referenced by the array.
-      */
-     readonly buffer: TArrayBuffer;
- 
-     /**
-      * The length in bytes of the array.
-      */
-     readonly byteLength: number;
- 
- ... (262 more removed lines; see GitHub link above)
+ deleteLobbyDbValue(key: string): void
```

#### 29. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L5974-L5975` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1979) · [Before (L5974-L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L5974-L5975)

```diff
-  * A typed array of 64-bit float values. The contents are initialized to 0. If the requested
-  * number of bytes could not be allocated an exception is raised.
+  * Deletes all database values that are saved per lobby.
```

#### 30. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L5977-L6275` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1981) · [Before (L5977-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L5977-L6275)

```diff
- interface Float64Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
-     /**
-      * The size in bytes of each element in the array.
-      */
-     readonly BYTES_PER_ELEMENT: number;
- 
-     /**
-      * The ArrayBuffer instance referenced by the array.
-      */
-     readonly buffer: TArrayBuffer;
- 
-     /**
-      * The length in bytes of the array.
-      */
-     readonly byteLength: number;
- 
- ... (283 more removed lines; see GitHub link above)
+ deleteAllLobbyDbValues(): void
```

#### 31. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6277` → after: `L1983-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1983-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1983-L1985) · [Before (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6277)

```diff
-  * Extracts the type of the 'this' parameter of a function type, or 'unknown' if the function type has no 'this' parameter.
+  * Gets a database value that is saved per player.
+  * @param playerId
+  * @param key
```

#### 32. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6279-L6280` → after: `L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1987) · [Before (L6279-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6279-L6280)

```diff
- type ThisParameterType<T> = T extends (this: infer U, ...args: never) => any ? U : unknown;
- 
+ getPlayerDbValue(playerId: PlayerId, key: string): string | number | null
```

#### 33. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6282` → after: `L1989-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1989-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1989-L1993) · [Before (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6282)

```diff
-  * Removes the 'this' parameter from a function type.
+  * Sets a database value that is saved per player. For custom games this persists between sessions and
+  * between lobbies, and is shared across all of the game's variations (e.g. a hub and its sub-modes).
+  * @param playerId
+  * @param key
+  * @param value
```

#### 34. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6284-L6285` → after: `L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1995) · [Before (L6284-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6284-L6285)

```diff
- type OmitThisParameter<T> = unknown extends ThisParameterType<T> ? T : T extends (...args: infer A) => infer R ? (...args: A) => R : T;
- 
+ setPlayerDbValue(playerId: PlayerId, key: string, value: string | number): void
```

#### 35. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6287` → after: `L1997-L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L1997-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L1997-L1999) · [Before (L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6287)

```diff
-  * Make all properties in T optional
+  * Deletes a database value that is saved per player.
+  * @param playerId
+  * @param key
```

#### 36. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6289-L6292` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2001) · [Before (L6289-L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6289-L6292)

```diff
- type Partial<T> = {
-     [P in keyof T]?: T[P];
- };
- 
+ deletePlayerDbValue(playerId: PlayerId, key: string): void
```

#### 37. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6294` → after: `L2003-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2003-L2004) · [Before (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6294)

```diff
-  * Make all properties in T required
+  * Deletes all database values that are saved per player, including persisted currencies.
+  * @param playerId
```

#### 38. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6296-L6299` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2006) · [Before (L6296-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6296-L6299)

```diff
- type Required<T> = {
-     [P in keyof T]-?: T[P];
- };
- 
+ deleteAllPlayerDbValues(playerId: PlayerId): void
```

#### 39. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6301` → after: `L2008-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2008-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2008-L2019) · [Before (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6301)

```diff
-  * Make all properties in T readonly
+  * Dynamically define a currency for a player and show it on the HUD.
+  * Amounts will persist between sessions if \`persistent\` is set to true.
+  * Persistent currencies count towards db length limits.
+  *
+  * Example usage:
+  * \`\`\`js
+  * api.setCurrency(myId, "myCurrency", { amount: 100, icon: "coins", iconColour: "blue", persistent: true })
+  * \`\`\`
+  *
+  * @param playerId
+  * @param currencyId
+  * @param info - { amount, icon } are required (icon is an icon name such as "coins"); iconColour, persistent, hidden and subtext are optional
```

#### 40. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6303-L6306` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2021) · [Before (L6303-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6303-L6306)

```diff
- type Readonly<T> = {
-     readonly [P in keyof T]: T[P];
- };
- 
+ setCurrency(playerId: PlayerId, currencyId: string, info: UgcCurrencyInfo): void
```

#### 41. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6308` → after: `L2023-L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2023-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2023-L2025) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6308)

```diff
-  * From T, pick a set of properties whose keys are in the union K
+  * Delete a currency from a player. This will make the currency unknown to the player.
+  * @param playerId
+  * @param currencyId
```

#### 42. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6310-L6313` → after: `L2027-L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2027-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2027-L2127) · [Before (L6310-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6310-L6313)

```diff
- type Pick<T, K extends keyof T> = {
-     [P in K]: T[P];
- };
- 
+ deleteCurrency(playerId: PlayerId, currencyId: string): void
+ /**
+  * Set the amount of a currency a player has. For persistent currencies, amount/subtext count towards db length limits.
+  * @param playerId
+  * @param currencyId
+  * @param amount
+  * @param subtext
+  */
+ setCurrencyAmount(playerId: PlayerId, currencyId: string, amount: number, subtext?: string | CustomTextStyling): void
+ /**
+  * Give a player an amount of currency. Can be negative to remove money.
+  * The currency must exist for the player first, or this throws: make it with setCurrency (with an icon), e.g. in onPlayerJoin.
+  * @param playerId
+  * @param currencyId
+  * @param amount
+  */
+ ... (85 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6315` → after: `L2129-L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2129-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2129-L2137) · [Before (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6315)

```diff
-  * Construct a type with a set of properties K of type T
+  * Schedule text to be displayed in the crosshair.
+  * This text will be removed after the duration.
+  * Stacking queued texts will schedule them to be displayed one after the other.
+  * NOTE: Overriding the crosshairText client option may cause queued texts to be displayed incorrectly.
+  *
+  * @param playerId The ID of the player to display the text to.
+  * @param text The text to display.
+  * @param duration The duration of the text in milliseconds.
+  * @returns The ID of the queued command.
```

#### 44. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6317-L6320` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2139) · [Before (L6317-L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6317-L6320)

```diff
- type Record<K extends keyof any, T> = {
-     [P in K]: T;
- };
- 
+ queueCrosshairText(playerId: PlayerId, text: string | CustomTextStyling, duration: number): QueuedCommandId
```

#### 45. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6322` → after: `L2141-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2141-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2141-L2144) · [Before (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6322)

```diff
-  * Exclude from T those types that are assignable to U
+  * Get the status of a queued command.
+  *
+  * @param id The ID of the queued command to get the status of.
+  * @returns NOT_IN_QUEUE, WAITING_TO_RUN, or CURRENTLY_RUNNING.
```

#### 46. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6324-L6325` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2146) · [Before (L6324-L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6324-L6325)

```diff
- type Exclude<T, U> = T extends U ? never : T;
- 
+ getQueuedStatus(id: QueuedCommandId): QueuedStatusString
```

#### 47. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6327` → after: `L2148-L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2148-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2148-L2150) · [Before (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6327)

```diff
-  * Extract from T those types that are assignable to U
+  * Remove a queued command from the queue.
+  *
+  * @param id The ID of the queued command to remove.
```

#### 48. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6329-L6330` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2152) · [Before (L6329-L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6329-L6330)

```diff
- type Extract<T, U> = T extends U ? T : never;
- 
+ removeFromQueue(id: QueuedCommandId): void
```

#### 49. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6332` → after: `L2154-L2176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2154-L2176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2154-L2176) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6332)

```diff
-  * Construct a type with the properties of T except for those in type K.
+  * Add a request for the player to answer in the top right corner. E.g. accepting or denying a tprequest.
+  *
+  * Use onUiRequestResponded to handle the response.
+  *
+  * Example Usage:
+  * \`\`\`js
+  * const myRequestId = api.addUiRequest(playerId, {
+  *   type: "standard",
+  *   title: "Do you want to join the game?",
+  * }, 5000)
+  *
+  * onUiRequestResponded = (playerId, uiRequestId, response) => {
+  *   if (uiRequestId === myRequestId) {
+  *     api.log(response)
+  *   }
+  * }
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6334-L6341` → after: `L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2178) · [Before (L6334-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6334-L6341)

```diff
- type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
- 
- type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
- 
- declare var NaN: number;
- 
- declare var Infinity: number;
- 
+ addUiRequest(playerId: PlayerId, parameters: UiRequestClientParameters, timeoutAfterMs?: number): UiRequestId
```

#### 51. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6343` → after: `L2180-L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2180-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2180-L2197) · [Before (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6343)

```diff
-  * Provides functionality common to all JavaScript objects.
+  * Add a request for the player to answer in the form of a popup. This blocks the player from doing anything else until they respond.
+  *
+  * Use onUiRequestResponded to handle the response.
+  *
+  * Example Usage:
+  * \`\`\`js
+  * const myRequestId = api.addUiRequestPopup(playerId, "Do you want to join the game?")
+  *
+  * onUiRequestResponded = (playerId, uiRequestId, response) => {
+  *   if (uiRequestId === myRequestId) {
+  *     api.log(response)
+  *   }
+  * }
+  * \`\`\`
+  *
+  * @param playerId The ID of the player to add the request to.
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6345-L6348` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2199) · [Before (L6345-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6345-L6348)

```diff
- declare var Object: ObjectConstructor;
- 
- declare var Function: FunctionConstructor;
- 
+ addUiRequestPopup(playerId: PlayerId, requestText: string): UiRequestId | null
```

#### 53. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6350` → after: `L2201-L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2201-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2201-L2205) · [Before (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6350)

```diff
-  * Allows manipulation and formatting of text strings and determination and location of substrings within strings.
+  * Matchmake a player into a sub-variation of the current custom game.
+  * Pass \`"default"\` for the default variation.
+  *
+  * @param playerId The player to matchmake
+  * @param varname Sub-variation name (\`[A-Za-z0-9_-]\`, 1-32 chars), or \`"default"\`
```

#### 54. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6352-L6365` → after: `L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2207) · [Before (L6352-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6352-L6365)

```diff
- declare var String: StringConstructor;
- 
- declare var Boolean: BooleanConstructor;
- 
- /** An object that represents a number of any kind. All JavaScript numbers are 64-bit floating-point numbers. */
- declare var Number: NumberConstructor;
- 
- /** An intrinsic object that provides basic mathematics functionality and constants. */
- declare var Math: Math;
- 
- declare var RegExp: RegExpConstructor;
- 
- declare var Error: ErrorConstructor;
- 
+ matchmakeToVariation(playerId: PlayerId, varname: string): void
```

#### 55. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6367` → after: `L2209-L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2209-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2209-L2210) · [Before (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6367)

```diff
-  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
+  * Get the current sub-variation name.
+  * Returns \`"default"\` when there is no named sub-variation.
```

#### 56. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6369-L6390` → after: `L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2212) · [Before (L6369-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6369-L6390)

```diff
- declare var JSON: JSON;
- 
- declare var Array: ArrayConstructor;
- 
- declare var ArrayBuffer: ArrayBufferConstructor;
- 
- declare var Int8Array: Int8ArrayConstructor;
- 
- declare var Uint8Array: Uint8ArrayConstructor;
- 
- declare var Int16Array: Int16ArrayConstructor;
- 
- declare var Uint16Array: Uint16ArrayConstructor;
- 
- declare var Int32Array: Int32ArrayConstructor;
- 
- ... (6 more removed lines; see GitHub link above)
+ getVariation(): string
```

#### 57. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6392-L6393` → after: `L2214-L2217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2214-L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2214-L2217) · [Before (L6392-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6392-L6393)

```diff
-  * Evaluates JavaScript code and executes it.
-  * @param x A String value that contains valid JavaScript code.
+  * Whether the player joined with this custom game's texture pack applied. False if they skipped applying it
+  * (kicking them shows the prompt again when they rejoin).
+  * Only published custom games prompt for their pack, so anywhere else this says so and returns true.
+  * @param playerId
```

#### 58. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6395-L6691` → after: `L2219-L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2219-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2219-L2223) · [Before (L6395-L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6395-L6691)

```diff
- declare function eval(x: string): any;
- 
- interface ErrorConstructor {
-     /**
-      * Indicates whether the argument provided is a built-in Error instance or not.
-      */
-     isError(error: unknown): error is Error;
- }
- 
- interface Math {
-     /**
-      * Returns the nearest half precision float representation of a number.
-      * @param x A numeric expression.
-      */
-     f16round(x: number): number;
- }`
- ... (281 more removed lines; see GitHub link above)
+ isUsingCustomGameTexturePack(playerId: PlayerId): boolean
+ /**
+  * Log a message to chat.
+ */
+ log(message: any): void
```

#### 59. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6693-L6703` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2225) · [Before (L6693-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6693-L6703)

```diff
- declare global {
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	const myId: string | null
- 	/** The position of the code block or press to code board */
- 	const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	const lobbyOwnerId: string | null
- 	const console: Console
+ 	}
```

#### 60. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6705-L7098` → after: `L2227-L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2227-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2227-L2454) · [Before (L6705-L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L6705-L7098)

```diff
- 	const api: GameApi
- 
- 	/**
- 	 * Called every tick, 20 times per second
- 	 * @param ms - The fixed timestep, can be used as "milliseconds since last tick"
- 	 */
- 	var tick: (ms: number) => void
- 
- 	/**
- 	 * Called when the lobby is shutting down
- 	 * @param serverIsShuttingDown - Whether the server is shutting down
- 	 */
- 	var onClose: (serverIsShuttingDown: boolean) => void
- 
- 	/**
- 	 * Called when a player joins the lobby. A player shown an ad as they join holds their place in the lobby during it, but only joins, and is only in getPlayerIds, once it ends, unless the game turns that off (api.setJoinsWaitForAds)
- ... (378 more removed lines; see GitHub link above)
+ 	declare const api: GameApi;
+ type EntityId = string
+ type Pos = [number, number, number]
+ type LifeformId = EntityId
+ type PlayerId = LifeformId
+ type PlayerDbId = string
+ type LifeformBodyPart = (_TypeOf["lifeformBodyParts"])[number]
+ interface PlayerAttemptDamageOtherPlayerOpts {
+ 	eId: PlayerId
+ 	hitEId: PlayerId
+ 	attemptedDmgAmt: number
+ 	withItem: string
+ 	bodyPartHit?: LifeformBodyPart
+ 	attackDir?: number[]
+ 	showCritParticles?: boolean
+ 	reduceVerticalKbVelocity?: boolean
+ ... (212 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7100-L7105` → after: `L2456-L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2456-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2456-L2459) · [Before (L7100-L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7100-L7105)

```diff
- 	 * Called when a player is damaging another player
- 	 * Return "preventDamage" to prevent damage
- 	 * Return number to change damage dealt to that amount
- 	 * Sometimes the damager will have left the game (e.g. spikes placer);
- 	 * in this case, attackingPlayer will be the damagedPlayer,
- 	 * but we pass damagerDbId for use cases where it's important.
+ 	 * What the offset is from. "feet" (default): the target's feet. "eye": a player's or mob's eye (anything else's
+ 	 * position), looking where the target looks, their heading and pitch, unless lookAt or lookDirection is set: watch
+ 	 * another player through their eyes. A player's body is hidden while the camera is inside it. The player's own eye
+ 	 * looks level.
```

#### 62. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7107-L7208` → after: `L2461-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2461-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2461-L2483) · [Before (L7107-L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7107-L7208)

```diff
- 	var onPlayerDamagingOtherPlayer: (attackingPlayer: PlayerId, damagedPlayer: PlayerId, damageDealt: number, withItem: string, bodyPartHit: LifeformBodyPart, damagerDbId: PlayerDbId, damageInfo: DamageInfo) => number | void | "preventDamage"
- 
- 	/**
- 	 * Called when a player is damaging a mob
- 	 * Return "preventDamage" to prevent damage
- 	 * Return number to change damage dealt to that amount
- 	 */
- 	var onPlayerDamagingMob: (playerId: PlayerId, mobId: MobId, damageDealt: number, withItem: string, damagerDbId: PlayerDbId, damageInfo: DamageInfo) => number | void | "preventDamage"
- 
- 	/**
- 	 * Called when a mob is damaging a player
- 	 * Return "preventDamage" to prevent damage
- 	 * Return number to change damage dealt to that amount
- 	 * @param attackingMob the id of the mob damaging the player
- 	 * @param damagedPlayer the id of the player being damaged
- 	 * @param damageDealt the amount of damage dealt
- ... (86 more removed lines; see GitHub link above)
+ 	anchor?: CameraFollowAnchor
+ 	/** Where the camera sits relative to the anchor, in blocks. Default [0, 0, 0]. */
+ 	offset?: Pos
+ 	/** "world" (default) keeps the offset on world axes; "target" turns it with the target's heading, +z ahead of the target. */
+ 	offsetSpace?: CameraOffsetSpace
+ 	/** What to look at. Defaults to the target. */
+ 	lookAt?: CameraTarget
+ 	lookDirection?: Pos
+ 	/** Trail behind the target by about this many ms. 0 sticks to it. */
+ 	smoothMs?: number
+ 	/** Move in towards the target rather than go through terrain between them, for side-on and chase cameras. Default false: a top-down camera would dive through treetops. */
+ 	avoidTerrain?: boolean
+ }
+ type PathCameraSettings = CameraSettingsBase & {
+ 	mode: "path"
+ 	keyframes: CameraPathKeyframe[]
+ ... (7 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7210` → after: `L2485-L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2485-L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2485-L2487) · [Before (L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7210)

```diff
- 	 * Called when a player's thrown projectile hits the terrain
+ 	 * The entities and positions to keep in view. Entities the player is too far from to see, or that have left, are
+ 	 * left out. With none to frame, an empty list too, the camera holds where and how far it last framed, at this
+ 	 * camera's own angle, or frames the player if it has framed nothing yet.
```

#### 64. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7212-L7213` → after: `L2489-L2499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2489-L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2489-L2499) · [Before (L7212-L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7212-L7213)

```diff
- 	var onPlayerThrowableHitTerrain: (playerId: PlayerId, throwableName: ThrowableItem, thrownEntityId: EntityId) => void
- 
+ 	targets: CameraTarget[]
+ 	/** Compass direction the camera looks in, in degrees: 0 looks along +z, 90 along +x. Default 0. */
+ 	viewHeading?: number
+ 	/** Degrees the camera looks down, from 0 (level) to 90 (straight down). Default 45. */
+ 	viewElevation?: number
+ 	/** Blocks of space to keep around the targets. Default 2. */
+ 	padding?: number
+ 	/** Closest the camera comes to the middle of the targets, in blocks. Default 6, or furthestDistance if that is closer. */
+ 	closestDistance?: number
+ 	/** Furthest the camera goes from the middle of the targets, in blocks, even if some targets leave the view. Default 64, or closestDistance if that is further. */
+ 	furthestDistance?: number
```

#### 65. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7215-L7219` → after: `L2501-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2501-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2501-L2502) · [Before (L7215-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7215-L7219)

```diff
- 	 * Set client option \`touchscreenActionButton\` to take effect
- 	 * Called when a player presses the touchscreen action button
- 	 * Called for both touchDown and touchUp
- 	 * @param playerId - The id of the player pressing the touchscreen action button
- 	 * @param touchDown - Whether the touchscreen action button was pressed or released
+ 	 * Ease towards a new framing over about this many ms as the targets move, and round to a new angle from the frame
+ 	 * camera this one replaces. 0 sticks to them. Default 400.
```

#### 66. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7221-L7222` → after: `L2504-L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2504-L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2504-L2514) · [Before (L7221-L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7221-L7222)

```diff
- 	var onTouchscreenActionButton: (playerId: PlayerId, touchDown: boolean) => void
- 
+ 	smoothMs?: number
+ }
+ type CameraSettingsBase = {
+ 	/** Blend from the current view into this camera over this many ms. 0 cuts straight to it. */
+ 	blendInMs?: number
+ 	/** How the blend eases. Default "easeInOut". */
+ 	blendEasing?: CameraEasing
+ 	/** Fade into this camera through a colour instead, cutting to it under the colour: blendInMs is ignored. */
+ 	transition?: CameraTransition
+ 	/** Cinematic bars across the top and bottom of the screen while this camera is on. Presses on the bars do nothing in the world, and dragging on them doesn't turn the camera. */
+ 	letterbox?: boolean
```

#### 67. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7224-L7228` → after: `L2516-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2516-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2516-L2517) · [Before (L7224-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7224-L7228)

```diff
- 	 * Called when a player claims a task
- 	 * @param playerId - The id of the player claiming the task
- 	 * @param taskId - The id of the task being claimed
- 	 * @param isPromoTask - Whether the task is a promo task
- 	 * @param claimedRewards - The rewards claimed by the player
+ 	 * Hide the HUD while this camera is on. Nametags, dialogue, the chat being typed in, the respawn and sleeping screens,
+ 	 * QTEs, UI requests, touch controls and the settings button on touch screens stay.
```

#### 68. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7230-L7231` → after: `L2519-L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2519-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2519-L2521) · [Before (L7230-L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7230-L7231)

```diff
- 	var onTaskClaimed: (playerId: string, taskId: any, isPromoTask: any, claimedRewards: any) => any
- 
+ 	hideHud?: boolean
+ 	/** Field of view in degrees. Omit to keep the player's own. */
+ 	fov?: number
```

#### 69. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7233-L7241` → after: `L2523-L2526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2523-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2523-L2526) · [Before (L7233-L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7233-L7241)

```diff
- 	 * Called when a chunk is first loaded
- 	 * API Methods that modify the chunk like setBlock cannot be used here to make
- 	 * persisted changes, and will introduce client-server desync most cases,
- 	 * but might have some creative uses if you know what you're doing.
- 	 * For most use cases, consider using another callback e.g. tick.
- 	 * @param chunkId - The id of the chunk being loaded
- 	 * @param chunk - The chunk being loaded, which can be modified by this callback
- 	 * For world code callbacks this value will always be null.
- 	 * @param wasPersistedChunk - Whether the chunk was persisted
+ 	 * Which way the player's body faces while this camera is on. Movement is always relative to the camera.
+ 	 * "movement" (default): turns to face where they walk. "camera": faces where the camera looks.
+ 	 * "cursor": shows the mouse cursor and faces what is under it, or what was last tapped on touch screens, aiming
+ 	 * blocks, hits and shots there; the mouse no longer turns the camera. For top-down and isometric games.
```

#### 70. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7243-L7244` → after: `L2528-L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2528-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2528-L2625) · [Before (L7243-L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7243-L7244)

```diff
- 	var onChunkLoaded: (chunkId: string, chunk: LoadedChunk, wasPersistedChunk: boolean) => void
- 
+ 	playerFacing?: CameraPlayerFacing
+ 	playerLook?: CameraPlayerLook
+ }
+ type CameraEasing = (_TypeOf["CAMERA_EASING_NAMES"])[number] | [number, number, number, number]
+ type CameraTransition = {
+ 	/** "#rrggbb". Default "#000000". A fade already showing keeps its colour until the screen clears. */
+ 	colour?: string
+ 	/** At least 200. */
+ 	outMs: number
+ 	/** Default 0. */
+ 	holdMs?: number
+ 	/** At least 200. */
+ 	inMs: number
+ }
+ type CameraPlayerFacing = (_TypeOf["CAMERA_PLAYER_FACINGS"])[number]
+ type CameraPlayerLook = {
+ ... (82 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7246` → after: `L2627-L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2627-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2627-L2628) · [Before (L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7246)

```diff
- 	 * Called when a player requests a chunk
+ 	 * The search box. \`item\` is the player's searched item; \`extra\` and \`excluded\` adjust the creative items it finds;
+ 	 * \`names\` holds the names this player sees for items a game renamed
```

#### 72. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7248-L7249` → after: `L2630-L2898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2630-L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2630-L2898) · [Before (L7248-L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7248-L7249)

```diff
- 	var onPlayerRequestChunk: (playerId: PlayerId, chunkX: number, chunkY: number, chunkZ: number, chunkId: string) => void
- 
+ 	| { kind: "search"; item: string | null; extra?: readonly string[]; excluded?: readonly string[]; names?: Readonly<Record<string, string>> }
+ 	/** A plain listing or order box for the searched item. \`owned\` is how many the player has */
+ 	| { kind: "creator"; item: string | null; step: "quantity" | "price"; owned: number; quantity?: number; fee?: SmpListingFeeRule }
+ 	/** A listing box for one enchanted copy, listed whole */
+ 	| { kind: "enchantedCreator"; item: string; quantity: number }
+ 	/** A market listing. \`seller\` is null for the player's own */
+ 	| { kind: "listing"; item: string; quantity: number; pricePerItem: number; seller: string | null; expiresAt: number }
+ 	/** An Instant Sell stack */
+ 	| { kind: "sell"; item: string; quantity: number; pricePerItem: number }
+ 	/** Gold from a sale, or items back from an expired listing */
+ 	| { kind: "collect"; type: "sold" | "expired"; item: string; quantity: number; pricePerItem: number }
+ 	/** One of the player's active listings */
+ 	| { kind: "myListing"; item: string; quantity: number; pricePerItem: number; expiresAt: number }
+ 	/** A buy order. \`creator\` is null for the player's own; \`owned\` is how many the player could deliver; \`processing\` while a delivery to it is on its way */
+ 	| { kind: "order"; item: string; wanted: number; delivered: number; pricePerItem: number; creator: string | null; owned: number; processing?: boolean }
+ 	/** One of the player's orders, or delivered items left over from one */
+ ... (253 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7251` → after: `L2900-L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2900-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2900-L2901) · [Before (L7251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7251)

```diff
- 	 * Called when an item drop is created
+ 	 * Whether each frame fades into the next (Minecraft's \`interpolate\`), rather than cutting to it: one in-between frame
+ 	 * per pair, at half the interval, for intervals of 200 ms or more. Default true.
```

#### 74. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7253-L7254` → after: `L2903-L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2903-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2903-L2941) · [Before (L7253-L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7253-L7254)

```diff
- 	var onItemDropCreated: (itemEId: EntityId, itemName: string, itemAmount: number, x: number, y: number, z: number) => void
- 
+ 	interpolateFrames?: boolean
+ }
+ type HarvestType = "granule" | "wood" | "rock" | "cuttable"
+ type BlockMetadataModelType =
+ 	| "CentreCross"
+ 	| "SquareSided"
+ 	| "CustomPlanes"
+ 	| "CustomModel"
+ 	| "Slab"
+ 	| "Stairs"
+ 	| "door"
+ 	| "trapdoor"
+ 	| "rotatableOffset"
+ 	| "rotatable"
+ 	| "fence"
+ 	| "fenceGate"
+ ... (23 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7256-L7258` → after: `L2943-L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2943-L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2943-L2944) · [Before (L7256-L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7256-L7258)

```diff
- 	 * Called when a player starts charging an item
- 	 * @param playerId - The id of the player charging the item
- 	 * @param itemName - The name of the item being charged
+ 	 * ms from equipping to the first shot. A game overriding fireRate, fireRateWithHeldTouch or cadenceMs without its own
+ 	 * equipDelay waits the fire interval less 0.9 of cadenceMs instead
```

#### 76. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7260-L7261` → after: `L2946-L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L2946-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L2946-L3305) · [Before (L7260-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7260-L7261)

```diff
- 	var onPlayerStartChargingItem: (playerId: PlayerId, itemName: string) => void | "preventCharge"
- 
+ 	equipDelay?: number
+ 	burstCount?: number
+ 	burstDelay?: number
+ 	damage: number
+ 	shotPelletCount?: number
+ 	reloadTime?: number
+ 	clipSize: number
+ 	reloadBulletsIndividually?: boolean
+ 	bulletReloadTime?: number
+ 	cockTime?: number
+ 	tagSpeedMult: number
+ 	subsequentTagSpeedReductionScalar: number
+ 	inaccuracyStanding: number
+ 	inaccuracyFromShot: number
+ 	inaccuracyMovement: number
+ 	yVelocityInaccuracy: number
+ ... (344 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7263` → after: `L3307-L3309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3307-L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3307-L3309) · [Before (L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7263)

```diff
- 	 * Called when a player finishes charging an item
+ 	 * Keep the mob in this state until you set another one: it never times out, ignores nearby players and doesn't
+ 	 * fight back when hit. It still leaves the state when the state ends itself, such as when its target leaves the
+ 	 * game or turns invisible, or when it is tamed. A charge can't be held: it lasts one leg as usual.
```

#### 78. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7265-L7266` → after: `L3311-L3538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3311-L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3311-L3538) · [Before (L7265-L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7265-L7266)

```diff
- 	var onPlayerFinishChargingItem: (playerId: PlayerId, used: boolean, itemName: string, duration: number) => void
- 
+ 	hold?: boolean
+ }
+ type MeshEntityType = keyof MeshEntityOpts
+ type MeshEntityOpts = {
+ 	Box: CommonMeshEntityOpts & {
+ 		width: number
+ 		height: number
+ 		depth: number
+ 		diffuseColor?: number[]
+ 		emissiveColor?: number[]
+ 		backFaceCulling?: boolean // Default true
+ 		texture?: string // Can be a blockname. Wraps every one block
+ 		faceUV?: number[][]
+ 		animateTexture?: boolean // If true, \`texture\` must be an animated block name (e.g. "Lava", "Red Portal") and the Box cycles through its frames.
+ 	}
+ 	BloxdBlock: CommonMeshEntityOpts & {
+ ... (212 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7268-L7271` → after: `L3540-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3540-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3540-L3542) · [Before (L7268-L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7268-L7271)

```diff
- 	 * Called once when a fishing hook first enters water. Coordinates are the bob's position at water entry.
- 	 * Return "preventFish" to cancel, or { caughtItemName?, biteDelayMs?, qte? } to select the fish and override the rod's bite delay
- 	 * and nine-second timed-click QTE. Default delays are Rusty 7–9 seconds, Sturdy 5–7, and Carbon/other rods 2–4.
- 	 * The selected fish is fixed for the attempt; omitting caughtItemName uses the engine's default fish selection.
+ 	 * How hard the rider pushes off the ground when jumping, compared to a normal jump. \`0\` = cannot jump.
+ 	 * Multiplies the \`jumpAmount\` client option rather than replacing it, and heavier types need a bigger
+ 	 * value to reach the same height.
```

#### 80. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7273-L7274` → after: `L3544-L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3544-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3544-L3550) · [Before (L7273-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7273-L7274)

```diff
- 	var onPlayerAttemptFish: (playerId: PlayerId, rodName: string, x: number, y: number, z: number) => void | FishingAttemptOptions | "preventFish"
- 
+ 	jumpMultiplier: number
+ 	/** An upward shove the moment the rider uses the vehicle, like a balloon lifting off. \`0\` = none. */
+ 	upwardImpulseOnUse: number
+ 	/** Whether it climbs one-block steps by itself, rather than the rider jumping them. */
+ 	canAutoStep: boolean
+ 	/** Overrides \`canAutoStep\` for particular blocks, by block name. Unlisted blocks use \`canAutoStep\`. */
+ 	canAutoStepByBlock: Readonly<Record<BlockName, boolean>>
```

#### 81. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7276-L7280` → after: `L3552-L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3552-L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3552-L3553) · [Before (L7276-L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7276-L7280)

```diff
- 	 * Called after the fishing QTE succeeds and the bob/session have been removed.
- 	 * Coordinates are the fishing position captured at water entry. caughtItemName is the item selected for the attempt.
- 	 * Returning nothing gives one of that item, or drops it if the inventory is full.
- 	 * Return "preventDrop" to suppress the default reward and award custom catches here instead.
- 	 * Return "preventItemGrant" to deliver the item yourself while keeping the default catch effects.
+ 	 * Where the rider sits, as \`[x, y, z]\` blocks from the middle of the vehicle. A rideable mob defaults
+ 	 * to its own ride height rather than to this type's value.
```

#### 82. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7282-L7283` → after: `L3555-L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3555-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3555-L3557) · [Before (L7282-L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7282-L7283)

```diff
- 	var onPlayerSucceededFishCatch: (playerId: PlayerId, rodName: string, x: number, y: number, z: number, caughtItemName: ItemName) => void | "preventDrop" | "preventItemGrant"
- 
+ 	riderOffset: Pos
+ 	/** How the rider's body is posed while riding. */
+ 	pose: PlayerPose
```

#### 83. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7285-L7287` → after: `L3559-L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3559-L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3559-L3561) · [Before (L7285-L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7285-L7287)

```diff
- 	 * Called after the fishing QTE fails or its time window expires, after removing the bob/session.
- 	 * Coordinates are the fishing position captured at water entry. Retracting, switching rods, dying, and leaving cancel silently.
- 	 * caughtItemName is the item selected for the failed attempt; no reward is given.
+ 	 * A badge shown to the rider for as long as they ride. \`null\` = none. \`icon\` is an ingame icon or an
+ 	 * item name. \`name\` must be one that a physics type already uses, such as \`"Driving"\` or \`"Boating"\`,
+ 	 * because only those are cleared again when the rider gets off.
```

#### 84. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7289-L7293` → after: `L3563-L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3563-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3563-L3573) · [Before (L7289-L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7289-L7293)

```diff
- 	var onPlayerFailedFishCatch: (playerId: PlayerId, rodName: string, x: number, y: number, z: number, caughtItemName: ItemName) => void
- 
- 	
- 	var onPlayerFinishQTE: (playerId: PlayerId, qteId: QTERequestId, result: boolean) => void
- 
+ 	effect: { name: string; icon: string; duration?: number } | null
+ 	/** How quickly it slows to a stop once the rider stops steering. Bigger = stops sooner. */
+ 	standingFriction: number
+ 	/** Its top speed, as a multiplier on normal walking speed. \`0\` = it cannot move. */
+ 	speedMultiplier: number
+ 	/** An extra speed multiplier used while on solid ground. */
+ 	landSpeedMultiplier: number
+ 	/** An extra speed multiplier used while in water or lava. */
+ 	fluidSpeedMultiplier: number
+ 	/** An extra speed multiplier used while in the air. */
+ 	airSpeedMultiplier: number
```

#### 85. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7295-L7297` → after: `L3575-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3575-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3575-L3577) · [Before (L7295-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7295-L7297)

```diff
- 	 * Called when a player opens or closes the shop menu
- 	 * @param playerId - The id of the player whose shop menu changed
- 	 * @param isOpen - Whether the shop menu is now open
+ 	 * Extra speed multipliers for the block underfoot, by block name. Solid ground only, and stacks with
+ 	 * \`speedMultiplier\` and the land/fluid/air multiplier. When several listed blocks are underfoot, the
+ 	 * value furthest from \`1\` wins.
```

#### 86. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7299-L7303` → after: `L3579-L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3579-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3579-L3587) · [Before (L7299-L7303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7299-L7303)

```diff
- 	var onPlayerToggledShopMenu: (playerId: PlayerId, isOpen: boolean) => void
- 
- 	/** Called after a player plays an emote from the emote wheel. */
- 	var onPlayerPlayedEmote: (playerId: PlayerId, emoteId: string) => void
- 
+ 	speedMultiplierByBlock: Readonly<Record<BlockName, number>>
+ 	/** Caps how hard it is pushed while far below the speed it is aiming for, so it takes longer to get going. \`0\` = no cap. */
+ 	maxPushDistance: number
+ 	/** How hard steering pushes it. Bigger = it speeds up and changes direction more sharply. */
+ 	movementForceMultiplier: number
+ 	/** Turns off the usual steering-driven movement, as for a sleeping player. */
+ 	disableBaseMovement: boolean
+ 	/** Whether footstep sounds are silenced. */
+ 	disableFootstepSounds: boolean
```

#### 87. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7305-L7308` → after: `L3589-L3590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3589-L3590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3589-L3590) · [Before (L7305-L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7305-L7308)

```diff
- 	 * Called when a player enters a vehicle
- 	 * @param playerId - The id of the player that entered the vehicle
- 	 * @param vehicleType - The type of the vehicle
- 	 * @param vehicleEId - The id of the vehicle
+ 	 * How bouncy walls are: \`0\` stops dead, \`1\` keeps all its speed. Stacks with the \`bounciness\` client
+ 	 * option. Rebounds have a floor speed, so slow bumps come back faster than they arrived.
```

#### 88. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7310-L7311` → after: `L3592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3592) · [Before (L7310-L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7310-L7311)

```diff
- 	var onPlayerEnteredVehicle: (playerId: PlayerId, vehicleType: MeshEntityVehicleType, vehicleEId: EntityId) => void
- 
+ 	horizontalBounciness: number
```

#### 89. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7313-L7316` → after: `L3594-L3595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3594-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3594-L3595) · [Before (L7313-L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7313-L7316)

```diff
- 	 * Called when a player exits a vehicle
- 	 * @param playerId - The id of the player that exited the vehicle
- 	 * @param vehicleType - The type of the vehicle
- 	 * @param vehicleEId - The id of the vehicle
+ 	 * How bouncy the floor is: \`0\` lands flat, \`1\` bounces back as fast as it fell. Stacks with the
+ 	 * \`bounciness\` client option, and has the same rebound floor as \`horizontalBounciness\`.
```

#### 90. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7318-L7319` → after: `L3597-L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3597-L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3597-L3599) · [Before (L7318-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7318-L7319)

```diff
- 	var onPlayerExitedVehicle: (playerId: PlayerId, vehicleType: MeshEntityVehicleType, vehicleEId: EntityId) => void
- 
+ 	verticalBounciness: number
+ 	/** How fast it must hit a wall, in blocks per second, before \`horizontalBounciness\` applies. \`0\` = any contact. */
+ 	minHorizontalSpeedToBounce: number
```

#### 91. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7321-L7326` → after: `L3601-L3602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3601-L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3601-L3602) · [Before (L7321-L7326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7321-L7326)

```diff
- 	 * Called after a player successfully buys a shop item
- 	 * @param playerId - The id of the player that bought the item
- 	 * @param categoryKey - The shop category key
- 	 * @param itemKey - The shop item key
- 	 * @param item - The resolved shop item (with per-player overrides applied, internal properties stripped)
- 	 * @param userInput - The user input provided, if the item has a userInput config
+ 	 * How fast it must be falling, in blocks per second, before \`verticalBounciness\` applies. \`0\` bounces
+ 	 * off any contact, leaving a bouncy vehicle jiggling in place.
```

#### 92. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7328-L7329` → after: `L3604-L3608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3604-L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3604-L3608) · [Before (L7328-L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7328-L7329)

```diff
- 	var onPlayerBoughtShopItem: (playerId: PlayerId, categoryKey: ShopCategoryKey, itemKey: ShopItemKey, item: BoughtShopItem, userInput?: string) => void
- 
+ 	minVerticalSpeedToBounce: number
+ 	/** Shakes the camera when it hits a wall hard enough; it need not bounce. \`null\` = no shake. See \`ImpactCameraShakeOpts\`. */
+ 	horizontalImpactCameraShake: ImpactCameraShakeOpts | null
+ 	/** Shakes the camera when it hits a floor or ceiling hard enough; it need not bounce. \`null\` = no shake. See \`ImpactCameraShakeOpts\`. */
+ 	verticalImpactCameraShake: ImpactCameraShakeOpts | null
```

#### 93. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7331-L7333` → after: `L3610-L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3610-L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3610-L3611) · [Before (L7331-L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7331-L7333)

```diff
- 	 * Called when a player presses a custom button
- 	 * @param playerId - The id of the player pressing the button
- 	 * @param buttonId - The id of the button pressed
+ 	 * Makes it steer like a car: left and right turn it rather than sliding it sideways. \`null\` moves
+ 	 * freely in any direction, like a walking player. See \`SteeringOpts\`.
```

#### 94. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7335-L7336` → after: `L3613-L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3613-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3613-L3617) · [Before (L7335-L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7335-L7336)

```diff
- 	var onPlayerPressedButton: (playerId: PlayerId, buttonId: string) => void
- 
+ 	steering: SteeringOpts | null
+ 	/** Locks the direction it faces, in radians, ignoring the camera. \`null\` = it faces wherever the camera or steering points. */
+ 	fixedHeading: number | null
+ 	/** Makes it skip across water like a stone once it is fast enough. \`null\` = it floats normally. See \`FluidSkipOpts\`. */
+ 	fluidSkip: FluidSkipOpts | null
```

#### 95. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7338-L7340` → after: `L3619-L3620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3619-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3619-L3620) · [Before (L7338-L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7338-L7340)

```diff
- 	 * Called when a player releases a custom button
- 	 * @param playerId - The id of the player releasing the button
- 	 * @param buttonId - The id of the button released
+ 	 * Lets it fly once mid-air and descending. Supported movement types: \`GLIDING\` and \`FLOATING\`.
+ 	 * \`null\` = it cannot fly. See \`AirborneModeOpts\`.
```

#### 96. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7342-L7343` → after: `L3622-L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3622-L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3622-L3624) · [Before (L7342-L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7342-L7343)

```diff
- 	var onPlayerReleasedButton: (playerId: PlayerId, buttonId: string) => void
- 
+ 	airborneMode: AirborneModeOpts | null
+ 	/** How it moves while flying. \`null\` = it steers the same way it does on the ground. See \`AirborneMovementOpts\`. */
+ 	airborneMovement: AirborneMovementOpts | null
```

#### 97. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7345-L7349` → after: `L3626-L3627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3626-L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3626-L3627) · [Before (L7345-L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7345-L7349)

```diff
- 	 * Called when a player responds to a UI request.
- 	 *
- 	 * @param playerId - The id of the player responding to the UI request.
- 	 * @param id - The id of the UI request.
- 	 * @param response - The response to the UI request.
+ 	 * Caps how fast it falls while flying. Only used when \`airborneMovement\` is \`"heading"\`.
+ 	 * \`null\` = it falls at full speed. See \`FallSpeedLimitOpts\`.
```

#### 98. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7351-L7352` → after: `L3629-L3655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3629-L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3629-L3655) · [Before (L7351-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7351-L7352)

```diff
- 	var onUiRequestResponded: (playerId: PlayerId, id: UiRequestId, response: boolean) => void
- 
+ 	airborneFallSpeedLimit: FallSpeedLimitOpts | null
+ }>
+ type AllPhysicsSettings = {
+ 	[0]: {}
+ 	[1]: {}
+ 	[2]: {}
+ 	[3]: {}
+ 	[4]: {}
+ 	[5]: {}
+ 	[6]: {}
+ 	[7]: {}
+ }
+ type ImpactCameraShakeOpts = Readonly<{
+ 	/** The crash speed, in blocks per second, needed to shake at all, so small bumps are ignored. */
+ 	minSpeed: number
+ 	/** How much shake each extra block per second adds. Shake runs from \`0\` (still) to \`1\` (violent). */
+ ... (11 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L7354-L7364` → after: `L3657-L3658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L3657-L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/630.js#L3657-L3658) · [Before (L7354-L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/630.js#L7354-L7364)

```diff
- 	 * Called every so often.
- 	 * You should save custom db values/s3 objects here.
- 	 * Persisted items ARE saved on graceful shutdown (e.g. uncaught error, update, etc),
- 	 * but this helps prevent large data-loss on non-graceful shutdowns.
- 	 */
- 	var doPeriodicSave: () => void
- 
- 	/** Load another world-code file by relative path (./ or ../).
- 	 * Does not work at runtime - Code is bundled before being run.
- 	 * index.js/index.ts cannot be required: they hold the callbacks the engine runs.
- 	 * No typing is available for the required file — use \`import\` and \`export\` syntax for full typing support.
+ 	 * How much it grips the ground. \`0\` slides sideways like a hovercraft on ice; bigger values make it
+ 	 * follow its nose round corners. Solid ground only, unless \`gripInFluid\` is on.
```
