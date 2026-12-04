# Changed — Bundle Modifications Report (Part 121 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `121 / 235` (**424** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 120](part-120.md) · [Part 122 →](part-122.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/646.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/646.js` (1693 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d)

#### 899. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8823` → after: `L8823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8823) · [Before (L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8823)

```diff
-           if (this.lineSeparator ? (AF = cF.indexOf(this.lineSeparator, IF), uF = this.lineSeparator.length) : (sF = KF.exec(cF)) && (AF = sF.index, uF = sF[0].length), this.append(cF.slice(IF, AF < 0 ? cF.length : AF)), AF < 0) break;
+           if (this.lineSeparator ? (Ys = Ms.indexOf(this.lineSeparator, qs), bs = this.lineSeparator.length) : (as = Ps.exec(Ms)) && (Ys = as.index, bs = as[0].length), this.append(Ms.slice(qs, Ys < 0 ? Ms.length : Ys)), Ys < 0) break;
```

#### 900. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8841` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8841) · [Before (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8841)

```diff
-         for (let IF of this.points)(3 == FF.nodeType ? IF.node == FF : FF.contains(IF.node)) && (IF.pos = this.text.length + (vI(FF, IF.node, IF.offset) ? cF : 0))
+         for (let qs of this.points)(3 == ss.nodeType ? qs.node == ss : ss.contains(qs.node)) && (qs.pos = this.text.length + (MP(ss, qs.node, qs.offset) ? Ms : 0))
```

#### 901. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8873-L8874` → after: `L8873-L8874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8873-L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8873-L8874) · [Before (L8873-L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8873-L8874)

```diff
-       constructor(FF, cF, IF, sF) {
-         this.typeOver = sF, this.bounds = null, this.text = "", this.domChanged = cF > -1;
+       constructor(ss, Ms, qs, as) {
+         this.typeOver = as, this.bounds = null, this.text = "", this.domChanged = Ms > -1;
```

#### 902. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8887` → after: `L8887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8887) · [Before (L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8887)

```diff
-                 focusNode: sF,
+                 focusNode: as,
```

#### 903. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8890` → after: `L8890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8890) · [Before (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8890)

```diff
-               IF && (cF.push(new cK(IF, KF)), sF == IF && AF == KF || cF.push(new cK(sF, AF)));
+               qs && (Ms.push(new PP(qs, Ps)), as == qs && Ys == Ps || Ms.push(new PP(as, Ys)));
```

#### 904. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8897-L8898` → after: `L8897-L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8897-L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8897-L8898) · [Before (L8897-L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8897-L8898)

```diff
-               sF = 2 == FF.length ? FF[1].pos : IF;
-             return IF > -1 && sF > -1 ? KF.j.single(IF + cF, sF + cF) : null
+               as = 2 == ss.length ? ss[1].pos : qs;
+             return qs > -1 && as > -1 ? Ps.k.single(qs + Ms, as + Ms) : null
```

#### 905. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8903` → after: `L8903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8903) · [Before (L8903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8903)

```diff
-             sF = uF && uF.node == cF.anchorNode && uF.offset == cF.anchorOffset || !OF(FF.contentDOM, cF.anchorNode) ? iF.main.anchor : FF.docView.posFromDOM(cF.anchorNode, cF.anchorOffset),
+             as = bs && bs.node == Ms.anchorNode && bs.offset == Ms.anchorOffset || !Rs(ss.contentDOM, Ms.anchorNode) ? gs.main.anchor : ss.docView.posFromDOM(Ms.anchorNode, Ms.anchorOffset),
```

#### 906. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8905-L8907` → after: `L8905-L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8905-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8905-L8907) · [Before (L8905-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8905-L8907)

```diff
-           if ((fF.ios || fF.chrome) && iF.main.empty && IF != sF && (bF.from > 0 || bF.to < FF.state.doc.length)) {
-             let cF = Math.min(IF, sF),
-               KF = Math.max(IF, sF),
+           if ((Ws.ios || Ws.chrome) && gs.main.empty && qs != as && (vs.from > 0 || vs.to < ss.state.doc.length)) {
+             let Ms = Math.min(qs, as),
+               Ps = Math.max(qs, as),
```

#### 907. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8910` → after: `L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8910) · [Before (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8910)

```diff
-             0 != AF && 1 != AF && 0 != cF || 0 != uF && -1 != uF && KF != FF.state.doc.length || (IF = 0, sF = FF.state.doc.length)
+             0 != Ys && 1 != Ys && 0 != Ms || 0 != bs && -1 != bs && Ps != ss.state.doc.length || (qs = 0, as = ss.state.doc.length)
```

#### 908. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8912-L8913` → after: `L8912-L8913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8912-L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8912-L8913) · [Before (L8912-L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8912-L8913)

```diff
-           if (FF.inputState.composing > -1 && iF.xB.length > 1) this.newSel = iF.replaceRange(KF.j.range(sF, IF));
-           else if (FF.lineWrapping && sF == IF && (!iF.main.empty || iF.main.head != IF) && FF.inputState.lastTouchTime > Date.now() - 100) {
+           if (ss.inputState.composing > -1 && gs.GJ.length > 1) this.newSel = gs.replaceRange(Ps.k.range(as, qs));
+           else if (ss.lineWrapping && as == qs && (!gs.main.empty || gs.main.head != qs) && ss.inputState.lastTouchTime > Date.now() - 100) {
```

#### 909. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8915-L8917` → after: `L8915-L8917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8915-L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8915-L8917) · [Before (L8915-L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8915-L8917)

```diff
-               sF = 0;
-             cF && (sF = FF.inputState.lastTouchY <= cF.bottom ? -1 : 1), this.newSel = KF.j.create([KF.j.cursor(IF, sF)])
-           } else this.newSel = KF.j.single(sF, IF)
+               as = 0;
+             Ms && (as = ss.inputState.lastTouchY <= Ms.bottom ? -1 : 1), this.newSel = Ps.k.create([Ps.k.cursor(qs, as)])
+           } else this.newSel = Ps.k.single(as, qs)
```

#### 910. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8924` → after: `L8924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8924) · [Before (L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8924)

```diff
-         let sF = -1,
+         let as = -1,
```

#### 911. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8932` → after: `L8932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8932) · [Before (L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8932)

```diff
-           if (GF >= cF && -1 == sF && (sF = bF, AF = oF), oF > IF && KF.dom.parentNode == FF.dom) {
+           if (Xs >= Ms && -1 == as && (as = vs, Ys = Fs), Fs > qs && Ps.dom.parentNode == ss.dom) {
```

#### 912. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8941` → after: `L8941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8941) · [Before (L8941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8941)

```diff
-           startDOM: (sF ? FF.children[sF - 1].dom.nextSibling : null) || FF.dom.firstChild,
+           startDOM: (as ? ss.children[as - 1].dom.nextSibling : null) || ss.dom.firstChild,
```

#### 913. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8955` → after: `L8955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8955) · [Before (L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8955)

```diff
-           newSel: sF
+           newSel: as
```

#### 914. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8965` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8965) · [Before (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8965)

```diff
-           to: sF
+           to: as
```

#### 915. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8967-L8969` → after: `L8967-L8969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8967-L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8967-L8969) · [Before (L8967-L8969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8967-L8969)

```diff
-         (8 === iF || fF.android && cF.text.length < sF - FF) && (bF = uF.to, oF = "end");
-         let rF, GF, kF = AF.doc.sliceString(FF, sF, gI);
-         !uF.empty && uF.from >= FF && uF.to <= sF && (cF.typeOver || kF != cF.text) && kF.slice(0, uF.from - FF) == cF.text.slice(0, uF.from - FF) && kF.slice(uF.to - FF) == cF.text.slice(rF = cF.text.length - (kF.length - (uF.to - FF))) ? IF = {
+         (8 === gs || Ws.android && Ms.text.length < as - ss) && (vs = bs.to, Fs = "end");
+         let zs, Xs, ds = Ys.doc.sliceString(ss, as, mq);
+         !bs.empty && bs.from >= ss && bs.to <= as && (Ms.typeOver || ds != Ms.text) && ds.slice(0, bs.from - ss) == Ms.text.slice(0, bs.from - ss) && ds.slice(bs.to - ss) == Ms.text.slice(zs = Ms.text.length - (ds.length - (bs.to - ss))) ? qs = {
```

#### 916. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8972` → after: `L8972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8972) · [Before (L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8972)

```diff
-           insert: KF.H.of(cF.text.slice(uF.from - FF, rF).split(gI))
+           insert: Ps.T.of(Ms.text.slice(bs.from - ss, zs).split(mq))
```

#### 917. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8976` → after: `L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8976) · [Before (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8976)

```diff
-           insert: KF.H.of(cF.text.slice(GF.from, GF.toB).split(gI))
+           insert: Ps.T.of(Ms.text.slice(Xs.from, Xs.toB).split(mq))
```

#### 918. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8978-L8980` → after: `L8978-L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8978-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8978-L8980) · [Before (L8978-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8978-L8980)

```diff
-       } else sF && (!FF.hasFocus && AF.facet(jc) || iK(sF, uF)) && (sF = null);
-       if (!IF && !sF) return !1;
-       if ((fF.mac || fF.android) && IF && IF.from == IF.to && IF.from == uF.head - 1 && /^\. ?$/.test(IF.insert.toString()) && "off" == FF.contentDOM.getAttribute("autocorrect") ? (sF && 2 == IF.insert.length && (sF = KF.j.single(sF.main.anchor - 1, sF.main.head - 1)), IF = {
+       } else as && (!ss.hasFocus && Ys.facet(VM) || FP(as, bs)) && (as = null);
+       if (!qs && !as) return !1;
+       if ((Ws.mac || Ws.android) && qs && qs.from == qs.to && qs.from == bs.head - 1 && /^\. ?$/.test(qs.insert.toString()) && "off" == ss.contentDOM.getAttribute("autocorrect") ? (as && 2 == qs.insert.length && (as = Ps.k.single(as.main.anchor - 1, as.main.head - 1)), qs = {
```

#### 919. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8983` → after: `L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8983) · [Before (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8983)

```diff
-           insert: KF.H.of([IF.insert.toString().replace(".", " ")])
+           insert: Ps.T.of([qs.insert.toString().replace(".", " ")])
```

#### 920. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8988` → after: `L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8988) · [Before (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8988)

```diff
-         } : fF.chrome && IF && IF.from == IF.to && IF.from == uF.head && "\n " == IF.insert.toString() && FF.lineWrapping && (sF && (sF = KF.j.single(sF.main.anchor - 1, sF.main.head - 1)), IF = {
+         } : Ws.chrome && qs && qs.from == qs.to && qs.from == bs.head && "\n " == qs.insert.toString() && ss.lineWrapping && (as && (as = Ps.k.single(as.main.anchor - 1, as.main.head - 1)), qs = {
```

#### 921. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8991-L8993` → after: `L8991-L8993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8991-L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8991-L8993) · [Before (L8991-L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8991-L8993)

```diff
-           insert: KF.H.of([" "])
-         }), IF) return AK(FF, IF, sF, iF);
-       if (sF && !iK(sF, uF)) {
+           insert: Ps.T.of([" "])
+         }), qs) return gP(ss, qs, as, gs);
+       if (as && !FP(as, bs)) {
```

#### 922. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8996-L8997` → after: `L8996-L8997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8996-L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L8996-L8997) · [Before (L8996-L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L8996-L8997)

```diff
-         return FF.inputState.lastSelectionTime > Date.now() - 50 && ("select" == FF.inputState.lastSelectionOrigin && (cF = !0), IF = FF.inputState.lastSelectionOrigin, "select.pointer" == IF && (sF = ZI(AF.facet(KI).map((cF => cF(FF))), sF))), FF.dispatch({
-           selection: sF,
+         return ss.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ss.inputState.lastSelectionOrigin && (Ms = !0), qs = ss.inputState.lastSelectionOrigin, "select.pointer" == qs && (as = uq(Ys.facet(Yq).map((Ms => Ms(ss))), as))), ss.dispatch({
+           selection: as,
```

#### 923. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9006` → after: `L9006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9006) · [Before (L9006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9006)

```diff
-       let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
+       let as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
```

#### 924. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9009` → after: `L9009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9009) · [Before (L9009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9009)

```diff
-       if (fF.android && (cF.to == AF.to && (cF.from == AF.from || cF.from == AF.from - 1 && " " == FF.state.sliceDoc(cF.from, AF.from)) && 1 == cF.insert.length && 2 == cF.insert.lines && sc(FF.contentDOM, "Enter", 13) || (cF.from == AF.from - 1 && cF.to == AF.to && 0 == cF.inser … [truncated]
+       if (Ws.android && (Ms.to == Ys.to && (Ms.from == Ys.from || Ms.from == Ys.from - 1 && " " == ss.state.sliceDoc(Ms.from, Ys.from)) && 1 == Ms.insert.length && 2 == Ms.insert.lines && bM(ss.contentDOM, "Enter", 13) || (Ms.from == Ys.from - 1 && Ms.to == Ys.to && 0 == Ms.inser … [truncated]
```

#### 925. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9013` → after: `L9013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9013) · [Before (L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9013)

```diff
-         let sF, AF = FF.state,
+         let as, Ys = ss.state,
```

#### 926. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9019-L9020` → after: `L9019-L9020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9019-L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9019-L9020) · [Before (L9019-L9020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9019-L9020)

```diff
-             sF = nI(AF.facet(KI).map((cF => cF(FF))), KF, IF);
-           cF.from == sF && (iF = sF)
+             as = Nq(Ys.facet(Yq).map((Ms => Ms(ss))), Ps, qs);
+           Ms.from == as && (gs = as)
```

#### 927. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9022` → after: `L9022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9022) · [Before (L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9022)

```diff
-         if (iF > -1) sF = {
+         if (gs > -1) as = {
```

#### 928. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9024` → after: `L9024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9024) · [Before (L9024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9024)

```diff
-           selection: KF.j.cursor(cF.from + cF.insert.length, -1)
+           selection: Ps.k.cursor(Ms.from + Ms.insert.length, -1)
```

#### 929. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9029` → after: `L9029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9029) · [Before (L9029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9029)

```diff
-           sF = AF.replaceSelection(FF.state.toText(IF + cF.insert.sliceString(0, void 0, FF.state.lineBreak) + KF))
+           as = Ys.replaceSelection(ss.state.toText(qs + Ms.insert.sliceString(0, void 0, ss.state.lineBreak) + Ps))
```

#### 930. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9033` → after: `L9033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9033) · [Before (L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9033)

```diff
-           if (AF.selection.xB.length > 1 && (FF.inputState.composing >= 0 || FF.inputState.compositionPendingChange) && cF.to <= uF.to + 10 && cF.to >= uF.to - 10) {
+           if (Ys.selection.GJ.length > 1 && (ss.inputState.composing >= 0 || ss.inputState.compositionPendingChange) && Ms.to <= bs.to + 10 && Ms.to >= bs.to - 10) {
```

#### 931. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9044` → after: `L9044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9044) · [Before (L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9044)

```diff
-             sF = AF.changeByRange((IF => {
+             as = Ys.changeByRange((qs => {
```

#### 932. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9049-L9051` → after: `L9049-L9051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9049-L9051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9049-L9051) · [Before (L9049-L9051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9049-L9051)

```diff
-               let sF = IF.to - kF,
-                 GF = sF - rF.length;
-               if (FF.state.sliceDoc(GF, sF) != rF || sF >= oF.from && GF <= oF.to) return {
+               let as = qs.to - ds,
+                 Xs = as - zs.length;
+               if (ss.state.sliceDoc(Xs, as) != zs || as >= Fs.from && Xs <= Fs.to) return {
```

#### 933. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9056` → after: `L9056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9056) · [Before (L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9056)

```diff
-                   to: sF,
+                   to: as,
```

#### 934. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9062` → after: `L9062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9062) · [Before (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9062)

```diff
-                 range: bF ? KF.j.range(Math.max(0, bF.anchor + YF), Math.max(0, bF.head + YF)) : IF.map(QF)
+                 range: vs ? Ps.k.range(Math.max(0, vs.anchor + Bs), Math.max(0, vs.head + Bs)) : qs.map(os)
```

#### 935. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9065` → after: `L9065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9065) · [Before (L9065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9065)

```diff
-           } else sF = {
+           } else as = {
```

#### 936. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9072` → after: `L9072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9072) · [Before (L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9072)

```diff
-         return AF.update(sF, {
+         return Ys.update(as, {
```

#### 937. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9081` → after: `L9081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9081) · [Before (L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9081)

```diff
-       let sF = Math.min(FF.length, cF.length),
+       let as = Math.min(ss.length, Ms.length),
```

#### 938. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9083-L9084` → after: `L9083-L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9083-L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9083-L9084) · [Before (L9083-L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9083-L9084)

```diff
-       for (; AF < sF && FF.charCodeAt(AF) == cF.charCodeAt(AF);) AF++;
-       if (AF == sF && FF.length == cF.length) return null;
+       for (; Ys < as && ss.charCodeAt(Ys) == Ms.charCodeAt(Ys);) Ys++;
+       if (Ys == as && ss.length == Ms.length) return null;
```

#### 939. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9092` → after: `L9092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9092) · [Before (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9092)

```diff
-         AF -= IF <= AF && IF >= uF ? AF - IF : 0, iF = AF + (iF - uF), uF = AF
+         Ys -= qs <= Ys && qs >= bs ? Ys - qs : 0, gs = Ys + (gs - bs), bs = Ys
```

#### 940. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9094` → after: `L9094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9094) · [Before (L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9094)

```diff
-         AF -= IF <= AF && IF >= iF ? AF - IF : 0, uF = AF + (uF - iF), iF = AF
+         Ys -= qs <= Ys && qs >= gs ? Ys - qs : 0, bs = Ys + (bs - gs), gs = Ys
```

#### 941. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9141-L9145` → after: `L9141-L9145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9141-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9141-L9145) · [Before (L9141-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9141-L9145)

```diff
-         for (let sF in cF)
-           if ("scroll" != sF) {
-             let FF = !cF[sF].handlers.length,
-               AF = IF[sF];
-             AF && FF != !AF.handlers.length && (KF.removeEventListener(sF, this.handleEvent), AF = null), AF || KF.addEventListener(sF, this.handleEvent, {
+         for (let as in Ms)
+           if ("scroll" != as) {
+             let ss = !Ms[as].handlers.length,
+               Ys = qs[as];
+             Ys && ss != !Ys.handlers.length && (Ps.removeEventListener(as, this.handleEvent), Ys = null), Ys || Ps.addEventListener(as, this.handleEvent, {
```

#### 942. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9148` → after: `L9148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9148) · [Before (L9148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9148)

```diff
-           } for (let sF in IF) "scroll" == sF || cF[sF] || KF.removeEventListener(sF, this.handleEvent);
+           } for (let as in qs) "scroll" == as || Ms[as] || Ps.removeEventListener(as, this.handleEvent);
```

#### 943. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9159` → after: `L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9159) · [Before (L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9159)

```diff
-         return !!cF && (!("Enter" == cF.key && FF && FF.from < FF.to && /^\S+$/.test(FF.insert.toString())) && (this.pendingIOSKey = void 0, sc(this.view.contentDOM, cF.key, cF.keyCode, cF instanceof KeyboardEvent ? cF : void 0)))
+         return !!Ms && (!("Enter" == Ms.key && ss && ss.from < ss.to && /^\S+$/.test(ss.insert.toString())) && (this.pendingIOSKey = void 0, bM(this.view.contentDOM, Ms.key, Ms.keyCode, Ms instanceof KeyboardEvent ? Ms : void 0)))
```

#### 944. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9179-L9180` → after: `L9179-L9180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9179-L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9179-L9180) · [Before (L9179-L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9179-L9180)

```diff
-         } catch (sF) {
-           Zc(IF.state, sF)
+         } catch (as) {
+           uM(qs.state, as)
```

#### 945. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9197` → after: `L9197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9197) · [Before (L9197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9197)

```diff
-           sF = FF && FF.plugin.domEventObservers;
+           as = ss && ss.plugin.domEventObservers;
```

#### 946. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9203-L9205` → after: `L9203-L9205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9203-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9203-L9205) · [Before (L9203-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9203-L9205)

```diff
-         if (sF)
-           for (let AF in sF) {
-             let FF = sF[AF];
+         if (as)
+           for (let Ys in as) {
+             let ss = as[Ys];
```

#### 947. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9237-L9238` → after: `L9237-L9238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9237-L9238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9237-L9238) · [Before (L9237-L9238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9237-L9238)

```diff
-       constructor(FF, cF, IF, sF) {
-         this.view = FF, this.startEvent = cF, this.style = IF, this.mustSelect = sF, this.scrollSpeed = {
+       constructor(ss, Ms, qs, as) {
+         this.view = ss, this.startEvent = Ms, this.style = qs, this.mustSelect = as, this.scrollSpeed = {
```

#### 948. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9243` → after: `L9243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9243) · [Before (L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9243)

```diff
-         AF.addEventListener("mousemove", this.move = this.move.bind(this)), AF.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = cF.shiftKey, this.multiple = FF.state.facet(KF.m.allowMultipleSelections) && function(FF, cF) {
+         Ys.addEventListener("mousemove", this.move = this.move.bind(this)), Ys.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = Ms.shiftKey, this.multiple = ss.state.facet(Ps.o.allowMultipleSelections) && function(ss, Ms) {
```

#### 949. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9253-L9255` → after: `L9253-L9255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9253-L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9253-L9255) · [Before (L9253-L9255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9253-L9255)

```diff
-           let sF = KF.getRangeAt(0).getClientRects();
-           for (let AF = 0; AF < sF.length; AF++) {
-             let FF = sF[AF];
+           let as = Ps.getRangeAt(0).getClientRects();
+           for (let Ys = 0; Ys < as.length; Ys++) {
+             let ss = as[Ys];
```

#### 950. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9270` → after: `L9270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9270) · [Before (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9270)

```diff
-           sF = 0,
+           as = 0,
```

#### 951. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9283` → after: `L9283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9283) · [Before (L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9283)

```diff
-         FF.clientX - oF.left <= AF + 6 ? KF = -YK(AF - FF.clientX) : FF.clientX + oF.right >= iF - 6 && (KF = YK(FF.clientX - iF)), FF.clientY - oF.top <= uF + 6 ? sF = -YK(uF - FF.clientY) : FF.clientY + oF.bottom >= bF - 6 && (sF = YK(FF.clientY - bF)), this.setScrollSpeed(KF,  … [truncated]
+         ss.clientX - Fs.left <= Ys + 6 ? Ps = -JP(Ys - ss.clientX) : ss.clientX + Fs.right >= gs - 6 && (Ps = JP(ss.clientX - gs)), ss.clientY - Fs.top <= bs + 6 ? as = -JP(bs - ss.clientY) : ss.clientY + Fs.bottom >= vs - 6 && (as = JP(ss.clientY - vs)), this.setScrollSpeed(Ps,  … [truncated]
```

#### 952. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9331` → after: `L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9331) · [Before (L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9331)

```diff
-           state: sF
+           state: as
```

#### 953. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9334-L9336` → after: `L9334-L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9334-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9334-L9336) · [Before (L9334-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9334-L9336)

```diff
-         uF = sF.toText(cF),
-         iF = uF.lines == sF.selection.xB.length;
-       if (null != CK && sF.selection.xB.every((FF => FF.empty)) && CK == uF.toString()) {
+         bs = as.toText(Ms),
+         gs = bs.lines == as.selection.GJ.length;
+       if (null != KP && as.selection.GJ.every((ss => ss.empty)) && KP == bs.toString()) {
```

#### 954. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9338-L9339` → after: `L9338-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9338-L9339) · [Before (L9338-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9338-L9339)

```diff
-         IF = sF.changeByRange((IF => {
-           let bF = sF.doc.lineAt(IF.from);
+         qs = as.changeByRange((qs => {
+           let vs = as.doc.lineAt(qs.from);
```

#### 955. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9344` → after: `L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9344) · [Before (L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9344)

```diff
-           let oF = sF.toText((iF ? uF.line(AF++).text : cF) + sF.lineBreak);
+           let Fs = as.toText((gs ? bs.line(Ys++).text : Ms) + as.lineBreak);
```

#### 956. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9350` → after: `L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9350) · [Before (L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9350)

```diff
-             range: KF.j.cursor(IF.from + oF.length)
+             range: Ps.k.cursor(qs.from + Fs.length)
```

#### 957. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9353` → after: `L9353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9353) · [Before (L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9353)

```diff
-       } else IF = iF ? sF.changeByRange((FF => {
+       } else qs = gs ? as.changeByRange((ss => {
```

#### 958. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9361` → after: `L9361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9361) · [Before (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9361)

```diff
-           range: KF.j.cursor(FF.from + cF.length)
+           range: Ps.k.cursor(ss.from + Ms.length)
```

#### 959. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9363` → after: `L9363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9363) · [Before (L9363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9363)

```diff
-       })) : sF.replaceSelection(uF);
+       })) : as.replaceSelection(bs);
```

#### 960. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9370-L9372` → after: `L9370-L9372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9370-L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9370-L9372) · [Before (L9370-L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9370-L9372)

```diff
-     function RK(FF, cF, IF, sF) {
-       if (1 == sF) return KF.j.cursor(cF, IF);
-       if (2 == sF) return function(FF, cF) {
+     function QP(ss, Ms, qs, as) {
+       if (1 == as) return Ps.k.cursor(Ms, qs);
+       if (2 == as) return function(ss, Ms) {
```

#### 961. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9374` → after: `L9374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9374) · [Before (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9374)

```diff
-           sF = FF.charCategorizer(cF),
+           as = ss.charCategorizer(Ms),
```

#### 962. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9377` → after: `L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9377) · [Before (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9377)

```diff
-         if (0 == AF.length) return KF.j.cursor(cF);
+         if (0 == Ys.length) return Ps.k.cursor(Ms);
```

#### 963. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9381-L9382` → after: `L9381-L9382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9381-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9381-L9382) · [Before (L9381-L9382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9381-L9382)

```diff
-         IF < 0 ? iF = (0, KF.Y)(AF.text, uF, !1) : bF = (0, KF.Y)(AF.text, uF);
-         let oF = sF(AF.text.slice(iF, bF));
+         qs < 0 ? gs = (0, Ps.ib)(Ys.text, bs, !1) : vs = (0, Ps.ib)(Ys.text, bs);
+         let Fs = as(Ys.text.slice(gs, vs));
```

#### 964. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9384-L9385` → after: `L9384-L9385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9384-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9384-L9385) · [Before (L9384-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9384-L9385)

```diff
-           let FF = (0, KF.Y)(AF.text, iF, !1);
-           if (sF(AF.text.slice(FF, iF)) != oF) break;
+           let ss = (0, Ps.ib)(Ys.text, gs, !1);
+           if (as(Ys.text.slice(ss, gs)) != Fs) break;
```

#### 965. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9389-L9390` → after: `L9389-L9390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9389-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9389-L9390) · [Before (L9389-L9390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9389-L9390)

```diff
-           let FF = (0, KF.Y)(AF.text, bF);
-           if (sF(AF.text.slice(bF, FF)) != oF) break;
+           let ss = (0, Ps.ib)(Ys.text, vs);
+           if (as(Ys.text.slice(vs, ss)) != Fs) break;
```

#### 966. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9393` → after: `L9393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9393) · [Before (L9393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9393)

```diff
-         return KF.j.range(iF + AF.from, bF + AF.from)
+         return Ps.k.range(gs + Ys.from, vs + Ys.from)
```

#### 967. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9396-L9400` → after: `L9396-L9400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9396-L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9396-L9400) · [Before (L9396-L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9396-L9400)

```diff
-         let sF = FF.docView.lineAt(cF, IF),
-           AF = FF.state.doc.lineAt(sF ? sF.posAtEnd : cF),
-           uF = sF ? sF.posAtStart : AF.from,
-           iF = sF ? sF.posAtEnd : AF.to;
-         return iF < FF.state.doc.length && iF == AF.to && iF++, KF.j.range(uF, iF)
+         let as = ss.docView.lineAt(Ms, qs),
+           Ys = ss.state.doc.lineAt(as ? as.posAtEnd : Ms),
+           bs = as ? as.posAtStart : Ys.from,
+           gs = as ? as.posAtEnd : Ys.to;
+         return gs < ss.state.doc.length && gs == Ys.to && gs++, Ps.k.range(bs, gs)
```

#### 968. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9423` → after: `L9423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9423) · [Before (L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9423)

```diff
-             sF = DK(cF),
+             as = pP(Ms),
```

#### 969. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9434` → after: `L9434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9434) · [Before (L9434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9434)

```diff
-                 rF = RK(FF, oF.pos, oF.assoc, sF);
+                 zs = QP(ss, Fs.pos, Fs.assoc, as);
```

#### 970. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9436` → after: `L9436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9436) · [Before (L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9436)

```diff
-                 let cF = RK(FF, IF.pos, IF.assoc, sF),
+                 let Ms = QP(ss, qs.pos, qs.assoc, as),
```

#### 971. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9439` → after: `L9439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9439) · [Before (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9439)

```diff
-                 rF = AF < rF.from ? KF.j.range(AF, uF, rF.assoc) : KF.j.range(uF, AF, rF.assoc)
+                 zs = Ys < zs.from ? Ps.k.range(Ys, bs, zs.assoc) : Ps.k.range(bs, Ys, zs.assoc)
```

#### 972. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9441-L9442` → after: `L9441-L9442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9441-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9441-L9442) · [Before (L9441-L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9441-L9442)

```diff
-               return uF ? AF.replaceRange(AF.main.extend(rF.from, rF.to, rF.assoc)) : iF && 1 == sF && AF.xB.length > 1 && (bF = function(FF, cF) {
-                 for (let IF = 0; IF < FF.xB.length; IF++) {
+               return bs ? Ys.replaceRange(Ys.main.extend(zs.from, zs.to, zs.assoc)) : gs && 1 == as && Ys.GJ.length > 1 && (vs = function(ss, Ms) {
+                 for (let qs = 0; qs < ss.GJ.length; qs++) {
```

#### 973. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9444` → after: `L9444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9444) · [Before (L9444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9444)

```diff
-                     from: sF,
+                     from: as,
```

#### 974. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9446-L9447` → after: `L9446-L9447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9446-L9447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9446-L9447) · [Before (L9446-L9447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9446-L9447)

```diff
-                   } = FF.xB[IF];
-                   if (sF <= cF && AF >= cF) return KF.j.create(FF.xB.slice(0, IF).concat(FF.xB.slice(IF + 1)), FF.mainIndex == IF ? 0 : FF.mainIndex - (FF.mainIndex > IF ? 1 : 0))
+                   } = ss.GJ[qs];
+                   if (as <= Ms && Ys >= Ms) return Ps.k.create(ss.GJ.slice(0, qs).concat(ss.GJ.slice(qs + 1)), ss.mainIndex == qs ? 0 : ss.mainIndex - (ss.mainIndex > qs ? 1 : 0))
```

#### 975. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9450` → after: `L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9450) · [Before (L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9450)

```diff
-               }(AF, oF.pos)) ? bF : iF ? AF.addRange(rF) : KF.j.create([rF])
+               }(Ys, Fs.pos)) ? vs : gs ? Ys.addRange(zs) : Ps.k.create([zs])
```

#### 976. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9460-L9461` → after: `L9460-L9461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9460-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9460-L9461) · [Before (L9460-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9460-L9461)

```diff
-         let sF = FF.inputState.mouseSelection;
-         if (sF) return sF.start(cF), !1 === sF.dragging
+         let as = ss.inputState.mouseSelection;
+         if (as) return as.start(Ms), !1 === as.dragging
```

#### 977. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9479` → after: `L9479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9479) · [Before (L9479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9479)

```diff
-       let sF = FF.posAtCoords({
+       let as = ss.posAtCoords({
```

#### 978. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9494` → after: `L9494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9494) · [Before (L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9494)

```diff
-           from: sF,
+           from: as,
```

#### 979. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9501-L9502` → after: `L9501-L9502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9501-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9501-L9502) · [Before (L9501-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9501-L9502)

```diff
-           anchor: bF.mapPos(sF, -1),
-           head: bF.mapPos(sF, 1)
+           anchor: vs.mapPos(as, -1),
+           head: vs.mapPos(as, 1)
```

#### 980. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9514-L9518` → after: `L9514-L9518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9514-L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9514-L9518) · [Before (L9514-L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9514-L9518)

```diff
-         let sF = FF.docView.tile.nearest(cF.target);
-         if (sF && sF.isWidget()) {
-           let FF = sF.posAtStart,
-             cF = FF + sF.length;
-           (FF >= IF.to || cF <= IF.from) && (IF = KF.j.range(FF, cF))
+         let as = ss.docView.tile.nearest(Ms.target);
+         if (as && as.isWidget()) {
+           let ss = as.posAtStart,
+             Ms = ss + as.length;
+           (ss >= qs.to || Ms <= qs.from) && (qs = Ps.k.range(ss, Ms))
```

#### 981. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9522` → after: `L9522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9522) · [Before (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9522)

```diff
-         inputState: sF
+         inputState: as
```

#### 982. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9524` → after: `L9524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9524) · [Before (L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9524)

```diff
-       return sF.mouseSelection && (sF.mouseSelection.dragging = !0), sF.draggedContent = IF, cF.dataTransfer && (cF.dataTransfer.setData("Text", VK(FF.state, lc, FF.state.sliceDoc(IF.from, IF.to))), cF.dataTransfer.effectAllowed = "copyMove"), !1
+       return as.mouseSelection && (as.mouseSelection.dragging = !0), as.draggedContent = qs, Ms.dataTransfer && (Ms.dataTransfer.setData("Text", ZP(ss.state, fM, ss.state.sliceDoc(qs.from, qs.to))), Ms.dataTransfer.effectAllowed = "copyMove"), !1
```

#### 983. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9531` → after: `L9531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9531) · [Before (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9531)

```diff
-           sF = 0,
+           as = 0,
```

#### 984. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9533` → after: `L9533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9533) · [Before (L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9533)

```diff
-             ++sF == IF.length && LK(FF, cF, KF.filter((FF => null != FF)).join(FF.state.lineBreak), !1)
+             ++as == qs.length && HP(ss, Ms, Ps.filter((ss => null != ss)).join(ss.state.lineBreak), !1)
```

#### 985. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9565-L9566` → after: `L9565-L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9565-L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9565-L9566) · [Before (L9565-L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9565-L9566)

```diff
-         xB: KF,
-         linewise: sF
+         GJ: Ps,
+         linewise: as
```

#### 986. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9571` → after: `L9571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9571) · [Before (L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9571)

```diff
-         for (let sF of FF.selection.xB) sF.empty || (cF.push(FF.sliceDoc(sF.from, sF.to)), IF.push(sF));
+         for (let as of ss.selection.GJ) as.empty || (Ms.push(ss.sliceDoc(as.from, as.to)), qs.push(as));
```

#### 987. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9573` → after: `L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9573) · [Before (L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9573)

```diff
-           let sF = -1;
+           let as = -1;
```

#### 988. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9577` → after: `L9577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9577) · [Before (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9577)

```diff
-             of FF.selection.xB) {
+             of ss.selection.GJ) {
```

#### 989. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9579` → after: `L9579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9579) · [Before (L9579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9579)

```diff
-             AF.number > sF && (cF.push(AF.text), IF.push({
+             Ys.number > as && (Ms.push(Ys.text), qs.push({
```

#### 990. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9582` → after: `L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9582) · [Before (L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9582)

```diff
-             })), sF = AF.number
+             })), as = Ys.number
```

#### 991. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9588` → after: `L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9588) · [Before (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9588)

```diff
-           xB: IF,
+           GJ: qs,
```

#### 992. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9592-L9593` → after: `L9592-L9593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9592-L9593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9592-L9593) · [Before (L9592-L9593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9592-L9593)

```diff
-       if (!IF && !sF) return !1;
-       CK = sF ? IF : null, "cut" != cF.type || FF.state.readOnly || FF.dispatch({
+       if (!qs && !as) return !1;
+       KP = as ? qs : null, "cut" != Ms.type || ss.state.readOnly || ss.dispatch({
```

#### 993. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9608` → after: `L9608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9608) · [Before (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9608)

```diff
-     const xK = KF.c.define();
+     const nP = Ps.d.define();
```

#### 994. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9613-L9614` → after: `L9613-L9614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9613-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9613-L9614) · [Before (L9613-L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9613-L9614)

```diff
-         let sF = KF(FF, cF);
-         sF && IF.push(sF)
+         let as = Ps(ss, Ms);
+         as && qs.push(as)
```

#### 995. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9647-L9649` → after: `L9647-L9649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9647-L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9647-L9649) · [Before (L9647-L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9647-L9649)

```diff
-           sF = cF.getTargetRanges();
-         if (KF && sF.length) {
-           let cF = sF[0],
+           as = Ms.getTargetRanges();
+         if (Ps && as.length) {
+           let Ms = as[0],
```

#### 996. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9659-L9660` → after: `L9659-L9660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9659-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9659-L9660) · [Before (L9659-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9659-L9660)

```diff
-       let sF;
-       if (fF.chrome && fF.android && (sF = GK.find((FF => FF.inputType == cF.inputType))) && (FF.observer.delayAndroidKey(sF.key, sF.keyCode), "Backspace" == sF.key || "Delete" == sF.key)) {
+       let as;
+       if (Ws.chrome && Ws.android && (as = oP.find((ss => ss.inputType == Ms.inputType))) && (ss.observer.delayAndroidKey(as.key, as.keyCode), "Backspace" == as.key || "Delete" == as.key)) {
```

#### 997. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9678` → after: `L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9678) · [Before (L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9678)

```diff
-         this.lineWrapping = FF, this.doc = KF.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
+         this.lineWrapping = ss, this.doc = Ps.T.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
```

#### 998. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9702` → after: `L9702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9702) · [Before (L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9702)

```diff
-       refresh(FF, cF, IF, KF, sF, AF) {
+       refresh(ss, Ms, qs, Ps, as, Ys) {
```

#### 999. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9705` → after: `L9705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9705) · [Before (L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9705)

```diff
-         if (this.lineWrapping = uF, this.lineHeight = cF, this.charWidth = IF, this.textHeight = KF, this.lineLength = sF, iF) {
+         if (this.lineWrapping = bs, this.lineHeight = Ms, this.charWidth = qs, this.textHeight = Ps, this.lineLength = as, gs) {
```

#### 1000. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9724-L9725` → after: `L9724-L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9724-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9724-L9725) · [Before (L9724-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9724-L9725)

```diff
-       constructor(FF, cF, IF, KF, sF) {
-         this.from = FF, this.length = cF, this.top = IF, this.height = KF, this._content = sF
+       constructor(ss, Ms, qs, Ps, as) {
+         this.from = ss, this.length = Ms, this.top = qs, this.height = Ps, this._content = as
```

#### 1001. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9775` → after: `L9775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9775) · [Before (L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9775)

```diff
-         let sF = this,
+         let as = this,
```

#### 1002. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9783-L9784` → after: `L9783-L9784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9783-L9784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9783-L9784) · [Before (L9783-L9784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9783-L9784)

```diff
-           } = KF[uF], GF = sF.lineAt(iF, OK.ByPosNoHeight, IF.setDoc(cF), 0, 0), kF = GF.to >= bF ? GF : sF.lineAt(bF, OK.ByPosNoHeight, IF, 0, 0);
-           for (rF += kF.to - bF, bF = kF.to; uF > 0 && GF.from <= KF[uF - 1].toA;) iF = KF[uF - 1].fromA, oF = KF[uF - 1].fromB, uF--, iF < GF.from && (GF = sF.lineAt(iF, OK.ByPosNoHeight, IF, 0, 0));
+           } = Ps[bs], Xs = as.lineAt(gs, yP.ByPosNoHeight, qs.setDoc(Ms), 0, 0), ds = Xs.to >= vs ? Xs : as.lineAt(vs, yP.ByPosNoHeight, qs, 0, 0);
+           for (zs += ds.to - vs, vs = ds.to; bs > 0 && Xs.from <= Ps[bs - 1].toA;) gs = Ps[bs - 1].fromA, Fs = Ps[bs - 1].fromB, bs--, gs < Xs.from && (Xs = as.lineAt(gs, yP.ByPosNoHeight, qs, 0, 0));
```

#### 1003. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9787` → after: `L9787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9787) · [Before (L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9787)

```diff
-           sF = mK(sF, sF.replace(iF, bF, QF))
+           as = hP(as, as.replace(gs, vs, os))
```

#### 1004. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9789` → after: `L9789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9789) · [Before (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9789)

```diff
-         return sF.updateHeight(IF, 0)
+         return as.updateHeight(qs, 0)
```

#### 1005. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9799` → after: `L9799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9799) · [Before (L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9799)

```diff
-           sF = 0;
+           as = 0;
```

#### 1006. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9802-L9804` → after: `L9802-L9804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9802-L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9802-L9804) · [Before (L9802-L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9802-L9804)

```diff
-             if (KF > 2 * sF) {
-               let sF = FF[cF - 1];
-               sF.break ? FF.splice(--cF, 1, sF.left, null, sF.right) : FF.splice(--cF, 1, sF.left, sF.right), IF += 1 + sF.break, KF -= sF.size
+             if (Ps > 2 * as) {
+               let as = ss[Ms - 1];
+               as.break ? ss.splice(--Ms, 1, as.left, null, as.right) : ss.splice(--Ms, 1, as.left, as.right), qs += 1 + as.break, Ps -= as.size
```

#### 1007. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9806` → after: `L9806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9806) · [Before (L9806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9806)

```diff
-               if (!(sF > 2 * KF)) break;
+               if (!(as > 2 * Ps)) break;
```

#### 1008. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9809` → after: `L9809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9809) · [Before (L9809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9809)

```diff
-                 cF.break ? FF.splice(IF, 1, cF.left, null, cF.right) : FF.splice(IF, 1, cF.left, cF.right), IF += 2 + cF.break, sF -= cF.size
+                 Ms.break ? ss.splice(qs, 1, Ms.left, null, Ms.right) : ss.splice(qs, 1, Ms.left, Ms.right), qs += 2 + Ms.break, as -= Ms.size
```

#### 1009. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9812` → after: `L9812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9812) · [Before (L9812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9812)

```diff
-         else if (KF < sF) {
+         else if (Ps < as) {
```

#### 1010. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9817` → after: `L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9817) · [Before (L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9817)

```diff
-           cF && (sF += cF.size)
+           Ms && (as += Ms.size)
```

#### 1011. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9825` → after: `L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9825) · [Before (L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9825)

```diff
-       return FF == cF ? FF : (FF.constructor != cF.constructor && (dK = !0), cF)
+       return ss == Ms ? ss : (ss.constructor != Ms.constructor && (TP = !0), Ms)
```

#### 1012. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9839-L9841` → after: `L9839-L9841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9839-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9839-L9841) · [Before (L9839-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9839-L9841)

```diff
-       lineAt(FF, cF, IF, KF, sF) {
-         let AF = this.mainBlock(KF, sF);
-         return this.spaceAbove ? this.blockAt(0, IF, KF, sF).join(AF) : AF
+       lineAt(ss, Ms, qs, Ps, as) {
+         let Ys = this.mainBlock(Ps, as);
+         return this.spaceAbove ? this.blockAt(0, qs, Ps, as).join(Ys) : Ys
```

#### 1013. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9843-L9844` → after: `L9843-L9844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9843-L9844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9843-L9844) · [Before (L9843-L9844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9843-L9844)

```diff
-       forEachLine(FF, cF, IF, KF, sF, AF) {
-         FF <= sF + this.length && cF >= sF && AF(this.lineAt(0, OK.ByPos, IF, KF, sF))
+       forEachLine(ss, Ms, qs, Ps, as, Ys) {
+         ss <= as + this.length && Ms >= as && Ys(this.lineAt(0, yP.ByPos, qs, Ps, as))
```

#### 1014. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9886-L9887` → after: `L9886-L9887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9886-L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9886-L9887) · [Before (L9886-L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9886-L9887)

```diff
-           sF = FF.doc.lineAt(cF + this.length).number,
-           AF = sF - KF + 1,
+           as = ss.doc.lineAt(Ms + this.length).number,
+           Ys = as - Ps + 1,
```

#### 1015. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9895` → after: `L9895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9895) · [Before (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9895)

```diff
-           lastLine: sF,
+           lastLine: as,
```

#### 1016. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9902` → after: `L9902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9902) · [Before (L9902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9902)

```diff
-           firstLine: sF,
+           firstLine: as,
```

#### 1017. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9908-L9909` → after: `L9908-L9909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9908-L9909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9908-L9909) · [Before (L9908-L9909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9908-L9909)

```diff
-           let sF = KF + (FF < cF.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (FF - IF) / this.height)) * this.length)),
-             AF = cF.doc.lineAt(sF),
+           let as = Ps + (ss < Ms.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ss - qs) / this.height)) * this.length)),
+             Ys = Ms.doc.lineAt(as),
```

#### 1018. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9914` → after: `L9914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9914) · [Before (L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9914)

```diff
-           let KF = Math.max(0, Math.min(AF - sF, Math.floor((FF - IF) / uF))),
+           let Ps = Math.max(0, Math.min(Ys - as, Math.floor((ss - qs) / bs))),
```

#### 1019. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9918` → after: `L9918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9918) · [Before (L9918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9918)

```diff
-             } = cF.doc.line(sF + KF);
+             } = Ms.doc.line(as + Ps);
```

#### 1020. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9922-L9923` → after: `L9922-L9923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9922-L9923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9922-L9923) · [Before (L9922-L9923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9922-L9923)

```diff
-       lineAt(FF, cF, IF, KF, sF) {
-         if (cF == OK.ByHeight) return this.blockAt(FF, IF, KF, sF);
+       lineAt(ss, Ms, qs, Ps, as) {
+         if (Ms == yP.ByHeight) return this.blockAt(ss, qs, Ps, as);
```

#### 1021. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9935` → after: `L9935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9935) · [Before (L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9935)

```diff
-         } = this.heightMetrics(IF, sF), bF = IF.doc.lineAt(FF), oF = uF + bF.length * iF, rF = bF.number - AF, GF = KF + uF * rF + iF * (bF.from - sF - rF);
+         } = this.heightMetrics(qs, as), vs = qs.doc.lineAt(ss), Fs = bs + vs.length * gs, zs = vs.number - Ys, Xs = Ps + bs * zs + gs * (vs.from - as - zs);
```

#### 1022. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9938-L9939` → after: `L9938-L9939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9938-L9939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9938-L9939) · [Before (L9938-L9939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9938-L9939)

```diff
-       forEachLine(FF, cF, IF, KF, sF, AF) {
-         FF = Math.max(FF, sF), cF = Math.min(cF, sF + this.length);
+       forEachLine(ss, Ms, qs, Ps, as, Ys) {
+         ss = Math.max(ss, as), Ms = Math.min(Ms, as + this.length);
```

#### 1023. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9944` → after: `L9944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9944) · [Before (L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9944)

```diff
-         } = this.heightMetrics(IF, sF);
+         } = this.heightMetrics(qs, as);
```

#### 1024. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9949` → after: `L9949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9949) · [Before (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9949)

```diff
-             rF += iF * IF + bF * (FF - sF - IF)
+             zs += gs * qs + vs * (ss - as - qs)
```

#### 1025. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9977` → after: `L9977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9977) · [Before (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9977)

```diff
-           sF = cF + this.length;
+           as = Ms + this.length;
```

#### 1026. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9982` → after: `L9982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9982) · [Before (L9982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9982)

```diff
-           for (KF.from > cF && IF.push(new NK(KF.from - cF - 1).updateHeight(FF, cF)); AF <= sF && KF.more;) {
+           for (Ps.from > Ms && qs.push(new wP(Ps.from - Ms - 1).updateHeight(ss, Ms)); Ys <= as && Ps.more;) {
```

#### 1027. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9985` → after: `L9985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9985) · [Before (L9985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9985)

```diff
-             let sF = KF.heights[KF.index++],
+             let as = Ps.heights[Ps.index++],
```

#### 1028. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9987-L9988` → after: `L9987-L9988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9987-L9988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9987-L9988) · [Before (L9987-L9988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9987-L9988)

```diff
-             sF < 0 && (iF = -sF, sF = KF.heights[KF.index++]), -1 == uF ? uF = sF : Math.abs(sF - uF) >= UK && (uF = -2);
-             let bF = new jK(cF, sF, iF);
+             as < 0 && (gs = -as, as = Ps.heights[Ps.index++]), -1 == bs ? bs = as : Math.abs(as - bs) >= CP && (bs = -2);
+             let vs = new VP(Ms, as, gs);
```

#### 1029. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L9991` → after: `L9991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR9991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L9991) · [Before (L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L9991)

```diff
-           AF <= sF && IF.push(null, new NK(sF - AF).updateHeight(FF, AF));
+           Ys <= as && qs.push(null, new wP(as - Ys).updateHeight(ss, Ys));
```

#### 1030. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10009-L10010` → after: `L10009-L10010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10009-L10010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10009-L10010) · [Before (L10009-L10010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10009-L10010)

```diff
-         let sF = IF + this.left.height;
-         return FF < sF ? this.left.blockAt(FF, cF, IF, KF) : this.right.blockAt(FF, cF, sF, KF + this.left.length + this.break)
+         let as = qs + this.left.height;
+         return ss < as ? this.left.blockAt(ss, Ms, qs, Ps) : this.right.blockAt(ss, Ms, as, Ps + this.left.length + this.break)
```

#### 1031. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10012` → after: `L10012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10012) · [Before (L10012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10012)

```diff
-       lineAt(FF, cF, IF, KF, sF) {
+       lineAt(ss, Ms, qs, Ps, as) {
```

#### 1032. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10014-L10017` → after: `L10014-L10017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10014-L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10014-L10017) · [Before (L10014-L10017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10014-L10017)

```diff
-           uF = sF + this.left.length + this.break,
-           iF = cF == OK.ByHeight ? FF < AF : FF < uF,
-           bF = iF ? this.left.lineAt(FF, cF, IF, KF, sF) : this.right.lineAt(FF, cF, IF, AF, uF);
-         if (this.break || (iF ? bF.to < uF : bF.from > uF)) return bF;
+           bs = as + this.left.length + this.break,
+           gs = Ms == yP.ByHeight ? ss < Ys : ss < bs,
+           vs = gs ? this.left.lineAt(ss, Ms, qs, Ps, as) : this.right.lineAt(ss, Ms, qs, Ys, bs);
+         if (this.break || (gs ? vs.to < bs : vs.from > bs)) return vs;
```

#### 1033. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10019` → after: `L10019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10019) · [Before (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10019)

```diff
-         return iF ? bF.join(this.right.lineAt(uF, oF, IF, AF, uF)) : this.left.lineAt(uF, oF, IF, KF, sF).join(bF)
+         return gs ? vs.join(this.right.lineAt(bs, Fs, qs, Ys, bs)) : this.left.lineAt(bs, Fs, qs, Ps, as).join(vs)
```

#### 1034. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10021` → after: `L10021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10021) · [Before (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10021)

```diff
-       forEachLine(FF, cF, IF, KF, sF, AF) {
+       forEachLine(ss, Ms, qs, Ps, as, Ys) {
```

#### 1035. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10023-L10024` → after: `L10023-L10024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10023-L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10023-L10024) · [Before (L10023-L10024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10023-L10024)

```diff
-           iF = sF + this.left.length + this.break;
-         if (this.break) FF < iF && this.left.forEachLine(FF, cF, IF, KF, sF, AF), cF >= iF && this.right.forEachLine(FF, cF, IF, uF, iF, AF);
+           gs = as + this.left.length + this.break;
+         if (this.break) ss < gs && this.left.forEachLine(ss, Ms, qs, Ps, as, Ys), Ms >= gs && this.right.forEachLine(ss, Ms, qs, bs, gs, Ys);
```

#### 1036. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10026-L10027` → after: `L10026-L10027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10026-L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10026-L10027) · [Before (L10026-L10027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10026-L10027)

```diff
-           let bF = this.lineAt(iF, OK.ByPos, IF, KF, sF);
-           FF < bF.from && this.left.forEachLine(FF, bF.from - 1, IF, KF, sF, AF), bF.to >= FF && bF.from <= cF && AF(bF), cF > bF.to && this.right.forEachLine(bF.to + 1, cF, IF, uF, iF, AF)
+           let vs = this.lineAt(gs, yP.ByPos, qs, Ps, as);
+           ss < vs.from && this.left.forEachLine(ss, vs.from - 1, qs, Ps, as, Ys), vs.to >= ss && vs.from <= Ms && Ys(vs), Ms > vs.to && this.right.forEachLine(vs.to + 1, Ms, qs, bs, gs, Ys)
```

#### 1037. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10034-L10040` → after: `L10034-L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10034-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10034-L10040) · [Before (L10034-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10034-L10040)

```diff
-         let sF = [];
-         FF > 0 && this.decomposeLeft(FF, sF);
-         let AF = sF.length;
-         for (let uF of IF) sF.push(uF);
-         if (FF > 0 && EK(sF, AF - 1), cF < this.length) {
-           let FF = sF.length;
-           this.decomposeRight(cF, sF), EK(sF, FF)
+         let as = [];
+         ss > 0 && this.decomposeLeft(ss, as);
+         let Ys = as.length;
+         for (let bs of qs) as.push(bs);
+         if (ss > 0 && jP(as, Ys - 1), Ms < this.length) {
+           let ss = as.length;
+           this.decomposeRight(Ms, as), jP(as, ss)
```

#### 1038. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10042` → after: `L10042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10042) · [Before (L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10042)

```diff
-         return hK.of(sF)
+         return eP.of(as)
```

#### 1039. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10063` → after: `L10063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10063) · [Before (L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10063)

```diff
-             left: sF,
+             left: as,
```

#### 1040. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10066` → after: `L10066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10066) · [Before (L10066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10066)

```diff
-           uF = cF + sF.length + this.break,
+           bs = Ms + as.length + this.break,
```

#### 1041. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10068` → after: `L10068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10068) · [Before (L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10068)

```diff
-         return KF && KF.from <= cF + sF.length && KF.more ? iF = sF = sF.updateHeight(FF, cF, IF, KF) : sF.updateHeight(FF, cF, IF), KF && KF.from <= uF + AF.length && KF.more ? iF = AF = AF.updateHeight(FF, uF, IF, KF) : AF.updateHeight(FF, uF, IF), iF ? this.balanced(sF, AF) :  … [truncated]
+         return Ps && Ps.from <= Ms + as.length && Ps.more ? gs = as = as.updateHeight(ss, Ms, qs, Ps) : as.updateHeight(ss, Ms, qs), Ps && Ps.from <= bs + Ys.length && Ps.more ? gs = Ys = Ys.updateHeight(ss, bs, qs, Ps) : Ys.updateHeight(ss, bs, qs), gs ? this.balanced(as, Ys) :  … [truncated]
```

#### 1042. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10097` → after: `L10097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10097) · [Before (L10097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10097)

```diff
-             sF = IF.widget ? IF.widget.lineBreaks : 0;
+             as = qs.widget ? qs.widget.lineBreaks : 0;
```

#### 1043. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10100` → after: `L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10100) · [Before (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10100)

```diff
-           IF.block ? this.rsF(new ZK(AF, KF, IF)) : (AF || sF || KF >= 5) && this.addLineDeco(KF, sF, AF)
+           qs.block ? this.xas(new uP(Ys, Ps, qs)) : (Ys || as || Ps >= 5) && this.addLineDeco(Ps, as, Ys)
```

#### 1044. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10123` → after: `L10123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10123) · [Before (L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10123)

```diff
-       rsF(FF) {
+       xas(ss) {
```

#### 1045. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10139` → after: `L10139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10139) · [Before (L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10139)

```diff
-       static build(FF, cF, IF, sF) {
+       static build(ss, Ms, qs, as) {
```

#### 1046. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10141` → after: `L10141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10141) · [Before (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10141)

```diff
-         return KF.w.spans(cF, IF, sF, AF, 0), AF.finish(IF)
+         return Ps.F.spans(Ms, qs, as, Ys, 0), Ys.finish(qs)
```

#### 1047. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10157` → after: `L10157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10157) · [Before (L10157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10157)

```diff
-         sF = KF.defaultView || window,
+         as = Ps.defaultView || window,
```

#### 1048. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10159` → after: `L10159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10159) · [Before (L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10159)

```diff
-         uF = Math.min(sF.innerWidth, IF.right),
+         bs = Math.min(as.innerWidth, qs.right),
```

#### 1049. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10161` → after: `L10161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10161) · [Before (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10161)

```diff
-         bF = Math.min(sF.innerHeight, IF.bottom);
+         vs = Math.min(as.innerHeight, qs.bottom);
```

#### 1050. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10168` → after: `L10168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10168) · [Before (L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10168)

```diff
-             AF = Math.max(AF, IF.left), uF = Math.min(uF, IF.right), iF = Math.max(iF, IF.top), bF = Math.min(oF == FF.parentNode ? sF.innerHeight : bF, IF.bottom)
+             Ys = Math.max(Ys, qs.left), bs = Math.min(bs, qs.right), gs = Math.max(gs, qs.top), vs = Math.min(Fs == ss.parentNode ? as.innerHeight : vs, qs.bottom)
```

#### 1051. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10199-L10200` → after: `L10199-L10200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10199-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10199-L10200) · [Before (L10199-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10199-L10200)

```diff
-             sF = cF[IF];
-           if (KF.from != sF.from || KF.to != sF.to || KF.size != sF.size) return !1
+             as = Ms[qs];
+           if (Ps.from != as.from || Ps.to != as.to || Ps.size != as.size) return !1
```

#### 1052. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10232` → after: `L10232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10232) · [Before (L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10232)

```diff
-         }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos =  … [truncated]
+         }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos =  … [truncated]
```

#### 1053. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10234` → after: `L10234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10234) · [Before (L10234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10234)

```diff
-         this.heightOracle = new yK(IF), this.stateDeco = bs(cF), this.heightMap = hK.empty().applyChanges(this.stateDeco, KF.H.empty, this.heightOracle.setDoc(cF.doc), [new oI(0, 0, 0, cF.doc.length)]);
+         this.heightOracle = new AP(qs), this.stateDeco = za(Ms), this.heightMap = eP.empty().applyChanges(this.stateDeco, Ps.T.empty, this.heightOracle.setDoc(Ms.doc), [new Xq(0, 0, 0, Ms.doc.length)]);
```

#### 1054. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10263` → after: `L10263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10263) · [Before (L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10263)

```diff
-         return this.scaler = this.heightMap.height <= 7e6 ? is : new os(this.heightOracle, this.heightMap, this.viewports), FF.eq(this.scaler) ? 0 : 2
+         return this.scaler = this.heightMap.height <= 7e6 ? Fa : new Xa(this.heightOracle, this.heightMap, this.viewports), ss.eq(this.scaler) ? 0 : 2
```

#### 1055. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10275-L10278` → after: `L10275-L10278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10275-L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10275-L10278) · [Before (L10275-L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10275-L10278)

```diff
-         let sF = FF.changedRanges,
-           AF = oI.extendWithRanges(sF, function(FF, cF, IF) {
-             let sF = new WK;
-             return KF.w.compare(FF, cF, IF, sF, 0), sF.changes
+         let as = ss.changedRanges,
+           Ys = Xq.extendWithRanges(as, function(ss, Ms, qs) {
+             let as = new sa;
+             return Ps.F.compare(ss, Ms, qs, as, 0), as.changes
```

#### 1056. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10291` → after: `L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10291) · [Before (L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10291)

```diff
-         } = this, cF = FF.contentDOM, IF = window.getComputedStyle(cF), sF = this.heightOracle, AF = IF.whiteSpace;
+         } = this, Ms = ss.contentDOM, qs = window.getComputedStyle(Ms), as = this.heightOracle, Ys = qs.whiteSpace;
```

#### 1057. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10308` → after: `L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10308) · [Before (L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10308)

```diff
-         this.paddingTop == GF && this.paddingBottom == kF || (this.paddingTop = GF, this.paddingBottom = kF, oF |= 18), this.editorWidth != FF.scrollDOM.clientWidth && (sF.lineWrapping && (bF = !0), this.editorWidth = FF.scrollDOM.clientWidth, oF |= 16);
+         this.paddingTop == Xs && this.paddingBottom == ds || (this.paddingTop = Xs, this.paddingBottom = ds, Fs |= 18), this.editorWidth != ss.scrollDOM.clientWidth && (as.lineWrapping && (vs = !0), this.editorWidth = ss.scrollDOM.clientWidth, Fs |= 16);
```

#### 1058. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10313` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10313) · [Before (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10313)

```diff
-         let zF = (this.printing ? Fs : vK)(cF, this.paddingTop),
+         let Os = (this.printing ? qa : Ma)(Ms, this.paddingTop),
```

#### 1059. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10326` → after: `L10326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10326) · [Before (L10326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10326)

```diff
-           if (sF.mustRefreshForHeights(cF) && (uF = !0), uF || sF.lineWrapping && Math.abs(VF - this.contentDOMWidth) > sF.charWidth) {
+           if (as.mustRefreshForHeights(Ms) && (bs = !0), bs || as.lineWrapping && Math.abs(Gs - this.contentDOMWidth) > as.charWidth) {
```

#### 1060. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10332` → after: `L10332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10332) · [Before (L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10332)

```diff
-             uF = IF > 0 && sF.refresh(AF, IF, KF, iF, Math.max(5, VF / KF), cF), uF && (FF.docView.minWidth = 0, oF |= 16)
+             bs = qs > 0 && as.refresh(Ys, qs, Ps, gs, Math.max(5, Gs / Ps), Ms), bs && (ss.docView.minWidth = 0, Fs |= 16)
```

#### 1061. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10336-L10337` → after: `L10336-L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10336-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10336-L10337) · [Before (L10336-L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10336-L10337)

```diff
-             let AF = IF.from == this.viewport.from ? cF : FF.docView.measureVisibleLineHeights(IF);
-             this.heightMap = (uF ? hK.empty().applyChanges(this.stateDeco, KF.H.empty, this.heightOracle, [new oI(0, 0, 0, FF.state.doc.length)]) : this.heightMap).updateHeight(sF, 0, uF, new lK(IF.from, AF))
+             let Ys = qs.from == this.viewport.from ? Ms : ss.docView.measureVisibleLineHeights(qs);
+             this.heightMap = (bs ? eP.empty().applyChanges(this.stateDeco, Ps.T.empty, this.heightOracle, [new Xq(0, 0, 0, ss.state.doc.length)]) : this.heightMap).updateHeight(as, 0, bs, new fP(qs.from, Ys))
```

#### 1062. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10353` → after: `L10353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10353) · [Before (L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10353)

```diff
-           sF = this.heightOracle,
+           as = this.heightOracle,
```

#### 1063. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10358` → after: `L10358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10358) · [Before (L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10358)

```diff
-           iF = new ss(KF.lineAt(AF - 1e3 * IF, OK.ByHeight, sF, 0, 0).from, KF.lineAt(uF + 1e3 * (1 - IF), OK.ByHeight, sF, 0, 0).to);
+           gs = new ba(Ps.lineAt(Ys - 1e3 * qs, yP.ByHeight, as, 0, 0).from, Ps.lineAt(bs + 1e3 * (1 - qs), yP.ByHeight, as, 0, 0).to);
```

#### 1064. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10365-L10366` → after: `L10365-L10366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10365-L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10365-L10366) · [Before (L10365-L10366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10365-L10366)

```diff
-               uF = KF.lineAt(FF, OK.ByPos, sF, 0, 0);
-             IF = "center" == cF.y ? (uF.top + uF.bottom) / 2 - AF / 2 : "start" == cF.y || "nearest" == cF.y && FF < iF.from ? uF.top : uF.bottom - AF, iF = new ss(KF.lineAt(IF - 500, OK.ByHeight, sF, 0, 0).from, KF.lineAt(IF + AF + 500, OK.ByHeight, sF, 0, 0).to)
+               bs = Ps.lineAt(ss, yP.ByPos, as, 0, 0);
+             qs = "center" == Ms.y ? (bs.top + bs.bottom) / 2 - Ys / 2 : "start" == Ms.y || "nearest" == Ms.y && ss < gs.from ? bs.top : bs.bottom - Ys, gs = new ba(Ps.lineAt(qs - 500, yP.ByHeight, as, 0, 0).from, Ps.lineAt(qs + Ys + 500, yP.ByHeight, as, 0, 0).to)
```

#### 1065. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10383` → after: `L10383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10383) · [Before (L10383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10383)

```diff
-           top: sF
+           top: as
```

#### 1066. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10390` → after: `L10390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10390) · [Before (L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10390)

```diff
-         return (0 == cF || sF <= uF - Math.max(10, Math.min(-KF, 250))) && (IF == this.state.doc.length || AF >= iF + Math.max(10, Math.min(KF, 250))) && sF > uF - 2e3 && AF < iF + 2e3
+         return (0 == Ms || as <= bs - Math.max(10, Math.min(-Ps, 250))) && (qs == this.state.doc.length || Ys >= gs + Math.max(10, Math.min(Ps, 250))) && as > bs - 2e3 && Ys < gs + 2e3
```

#### 1067. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10400-L10402` → after: `L10400-L10402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10400-L10402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10400-L10402) · [Before (L10400-L10402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10400-L10402)

```diff
-           sF = IF ? 1e4 : 2e3,
-           AF = sF >> 1,
-           uF = sF << 1;
+           as = qs ? 1e4 : 2e3,
+           Ys = as >> 1,
+           bs = as << 1;
```

#### 1068. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10405-L10406` → after: `L10405-L10406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10405-L10406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10405-L10406) · [Before (L10405-L10406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10405-L10406)

```diff
-           bF = (sF, uF, oF, rF) => {
-             if (uF - sF < AF) return;
+           vs = (as, bs, Fs, zs) => {
+             if (bs - as < Ys) return;
```

#### 1069. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10411` → after: `L10411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10411) · [Before (L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10411)

```diff
-               if (FF > sF && FF < uF) return bF(sF, FF - 10, oF, rF), void bF(FF + 10, uF, oF, rF);
+               if (ss > as && ss < bs) return vs(as, ss - 10, Fs, zs), void vs(ss + 10, bs, Fs, zs);
```

#### 1070. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10416` → after: `L10416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10416) · [Before (L10416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10416)

```diff
-             }(FF, (FF => FF.from >= oF.from && FF.to <= oF.to && Math.abs(FF.from - sF) < AF && Math.abs(FF.to - uF) < AF && !kF.some((cF => FF.from < cF && FF.to > cF))));
+             }(ss, (ss => ss.from >= Fs.from && ss.to <= Fs.to && Math.abs(ss.from - as) < Ys && Math.abs(ss.to - bs) < Ys && !ds.some((Ms => ss.from < Ms && ss.to > Ms))));
```

#### 1071. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10418-L10420` → after: `L10418-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10418-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10418-L10420) · [Before (L10418-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10418-L10420)

```diff
-               if (uF < oF.to && cF && IF && cF.UIF.some((FF => FF.from <= uF && FF.to >= uF))) {
-                 let FF = cF.moveToLineBoundary(KF.j.cursor(uF), !1, !0).head;
-                 FF > sF && (uF = FF)
+               if (bs < Fs.to && Ms && qs && Ms.aPs.some((ss => ss.from <= bs && ss.to >= bs))) {
+                 let ss = Ms.moveToLineBoundary(Ps.k.cursor(bs), !1, !0).head;
+                 ss > as && (bs = ss)
```

#### 1072. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10422-L10423` → after: `L10422-L10423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10422-L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10422-L10423) · [Before (L10422-L10423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10422-L10423)

```diff
-               let FF = this.gapSize(oF, sF, uF, rF);
-               QF = new cs(sF, uF, FF, IF || FF < 2e6 ? FF : 2e6)
+               let ss = this.gapSize(Fs, as, bs, zs);
+               os = new Pa(as, bs, ss, qs || ss < 2e6 ? ss : 2e6)
```

#### 1073. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10430` → after: `L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10430) · [Before (L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10430)

```diff
-               let sF = [],
+               let as = [],
```

#### 1074. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10433` → after: `L10433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10433) · [Before (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10433)

```diff
-               KF.w.spans(IF, FF, cF, {
+               Ps.F.spans(qs, ss, Ms, {
```

#### 1075. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10436` → after: `L10436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10436) · [Before (L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10436)

```diff
-                   FF > AF && (sF.push({
+                   ss > Ys && (as.push({
```

#### 1076. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10441` → after: `L10441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10441) · [Before (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10441)

```diff
-               }, 20), AF < cF && (sF.push({
+               }, 20), Ys < Ms && (as.push({
```

#### 1077. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10447` → after: `L10447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10447) · [Before (L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10447)

```diff
-                 xB: sF
+                 GJ: as
```

#### 1078. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10453` → after: `L10453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10453) · [Before (L10453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10453)

```diff
-               let FF, IF, KF = sF / this.heightOracle.lineLength * this.heightOracle.lineHeight;
+               let ss, qs, Ps = as / this.heightOracle.lineLength * this.heightOracle.lineHeight;
```

#### 1079. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10455` → after: `L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10455) · [Before (L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10455)

```diff
-                 let sF = us(AF, rF),
+                 let as = va(Ys, zs),
```

#### 1080. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10457` → after: `L10457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10457) · [Before (L10457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10457)

```diff
-                 FF = sF - uF, IF = sF + uF
+                 ss = as - bs, qs = as + bs
```

#### 1081. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10462` → after: `L10462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10462) · [Before (L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10462)

```diff
-                 KF = sF * this.heightOracle.charWidth,
+                 Ps = as * this.heightOracle.charWidth,
```

#### 1082. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10465` → after: `L10465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10465) · [Before (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10465)

```diff
-                 for (let sF of FF) sF.from >= cF.from && sF.from < cF.to && sF.size != sF.displaySize && sF.from * this.heightOracle.charWidth + uF < this.pixelViewport.left && (uF = sF.size - sF.displaySize);
+                 for (let as of ss) as.from >= Ms.from && as.from < Ms.to && as.size != as.displaySize && as.from * this.heightOracle.charWidth + bs < this.pixelViewport.left && (bs = as.size - as.displaySize);
```

#### 1083. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10481-L10482` → after: `L10481-L10482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10481-L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10481-L10482) · [Before (L10481-L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10481-L10482)

```diff
-         let sF = us(KF, IF) - us(KF, cF);
-         return this.heightOracle.lineWrapping ? FF.height * sF : KF.total * this.heightOracle.charWidth * sF
+         let as = va(Ps, qs) - va(Ps, Ms);
+         return this.heightOracle.lineWrapping ? ss.height * as : Ps.total * this.heightOracle.charWidth * as
```

#### 1084. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10491` → after: `L10491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10491) · [Before (L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10491)

```diff
-         KF.w.spans(cF, this.viewport.from, this.viewport.to, {
+         Ps.F.spans(Ms, this.viewport.from, this.viewport.to, {
```

#### 1085. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10500-L10501` → after: `L10500-L10501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10500-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10500-L10501) · [Before (L10500-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10500-L10501)

```diff
-         let sF = 0;
-         if (IF.length != this.UIF.length) sF = 12;
+         let as = 0;
+         if (qs.length != this.aPs.length) as = 12;
```

#### 1086. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10503-L10504` → after: `L10503-L10504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10503-L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10503-L10504) · [Before (L10503-L10504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10503-L10504)

```diff
-           for (let KF = 0; KF < IF.length && !(8 & sF); KF++) {
-             let cF = this.UIF[KF],
+           for (let Ps = 0; Ps < qs.length && !(8 & as); Ps++) {
+             let Ms = this.aPs[Ps],
```

#### 1087. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10506` → after: `L10506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10506) · [Before (L10506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10506)

```diff
-             cF.from == AF.from && cF.to == AF.to || (sF |= 4, FF && FF.mapPos(cF.from, -1) == AF.from && FF.mapPos(cF.to, 1) == AF.to || (sF |= 8))
+             Ms.from == Ys.from && Ms.to == Ys.to || (as |= 4, ss && ss.mapPos(Ms.from, -1) == Ys.from && ss.mapPos(Ms.to, 1) == Ys.to || (as |= 8))
```

#### 1088. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10508` → after: `L10508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10508) · [Before (L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10508)

```diff
-         return this.UIF = IF, sF
+         return this.aPs = qs, as
```

#### 1089. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10521` → after: `L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10521) · [Before (L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10521)

```diff
-         return cF.from >= this.viewport.from || this.viewportLines[0].top - FF > 200 ? cF : this.viewportLines[0]
+         return Ms.from >= this.viewport.from || this.viewportLines[0].top - ss > 200 ? Ms : this.viewportLines[0]
```

#### 1090. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10542` → after: `L10542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10542) · [Before (L10542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10542)

```diff
-         xB: KF
+         GJ: Ps
```

#### 1091. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10546` → after: `L10546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10546) · [Before (L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10546)

```diff
-       let sF = Math.floor(IF * cF);
+       let as = Math.floor(qs * Ms);
```

#### 1092. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10552-L10553` → after: `L10552-L10553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10552-L10553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10552-L10553) · [Before (L10552-L10553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10552-L10553)

```diff
-         if (sF <= IF) return FF + sF;
-         sF -= IF
+         if (as <= qs) return ss + as;
+         as -= qs
```

#### 1093. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10561` → after: `L10561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10561) · [Before (L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10561)

```diff
-           to: sF
+           to: as
```

#### 1094. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10563-L10564` → after: `L10563-L10564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10563-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10563-L10564) · [Before (L10563-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10563-L10564)

```diff
-         of FF.xB) {
-         if (cF <= sF) {
+         of ss.GJ) {
+         if (Ms <= as) {
```

#### 1095. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10568` → after: `L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10568) · [Before (L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10568)

```diff
-         IF += sF - KF
+         qs += as - Ps
```

#### 1096. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10584` → after: `L10584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10584) · [Before (L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10584)

```diff
-       return IF.length && cF.push(KF.w.join(IF)), cF
+       return qs.length && Ms.push(Ps.F.join(qs)), Ms
```

#### 1097. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10589` → after: `L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10589) · [Before (L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10589)

```diff
-           sF = 0,
+           as = 0,
```

#### 1098. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10593` → after: `L10593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10593) · [Before (L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10593)

```diff
-             from: sF,
+             from: as,
```

#### 1099. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10595` → after: `L10595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10595) · [Before (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10595)

```diff
-           } = IF, uF = cF.lineAt(sF, OK.ByPos, FF, 0, 0).top, iF = cF.lineAt(AF, OK.ByPos, FF, 0, 0).bottom;
+           } = qs, bs = Ms.lineAt(as, yP.ByPos, ss, 0, 0).top, gs = Ms.lineAt(Ys, yP.ByPos, ss, 0, 0).bottom;
```

#### 1100. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10597` → after: `L10597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10597) · [Before (L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10597)

```diff
-             from: sF,
+             from: as,
```

#### 1101. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10605` → after: `L10605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10605) · [Before (L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10605)

```diff
-         for (let uF of this.viewports) uF.domTop = AF + (uF.top - sF) * this.scale, AF = uF.domBottom = uF.domTop + (uF.bottom - uF.top), sF = uF.bottom
+         for (let bs of this.viewports) bs.domTop = Ys + (bs.top - as) * this.scale, Ys = bs.domBottom = bs.domTop + (bs.bottom - bs.top), as = bs.bottom
```

#### 1102. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10609-L10612` → after: `L10609-L10612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10609-L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10609-L10612) · [Before (L10609-L10612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10609-L10612)

```diff
-           let sF = cF < this.viewports.length ? this.viewports[cF] : null;
-           if (!sF || FF < sF.top) return KF + (FF - IF) * this.scale;
-           if (FF <= sF.bottom) return sF.domTop + (FF - sF.top);
-           IF = sF.bottom, KF = sF.domBottom
+           let as = Ms < this.viewports.length ? this.viewports[Ms] : null;
+           if (!as || ss < as.top) return Ps + (ss - qs) * this.scale;
+           if (ss <= as.bottom) return as.domTop + (ss - as.top);
+           qs = as.bottom, Ps = as.domBottom
```

#### 1103. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10617-L10620` → after: `L10617-L10620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10617-L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10617-L10620) · [Before (L10617-L10620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10617-L10620)

```diff
-           let sF = cF < this.viewports.length ? this.viewports[cF] : null;
-           if (!sF || FF < sF.domTop) return IF + (FF - KF) / this.scale;
-           if (FF <= sF.domBottom) return sF.top + (FF - sF.domTop);
-           IF = sF.bottom, KF = sF.domBottom
+           let as = Ms < this.viewports.length ? this.viewports[Ms] : null;
+           if (!as || ss < as.domTop) return qs + (ss - Ps) / this.scale;
+           if (ss <= as.domBottom) return as.top + (ss - as.domTop);
+           qs = as.bottom, Ps = as.domBottom
```

#### 1104. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10634` → after: `L10634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10634) · [Before (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10634)

```diff
-     const Gs = KF.n.define({
+     const oa = Ps.q.define({
```

#### 1105. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10637` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10637) · [Before (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10637)

```diff
-       ks = KF.n.define({
+       Ba = Ps.q.define({
```

#### 1106. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10640-L10642` → after: `L10640-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10640-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10640-L10642) · [Before (L10640-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10640-L10642)

```diff
-       Qs = sF.b.newName(),
-       Ys = sF.b.newName(),
-       zs = sF.b.newName(),
+       Oa = as.e.newName(),
+       Ja = as.e.newName(),
+       ia = as.e.newName(),
```

#### 1107. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10649` → after: `L10649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10649) · [Before (L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10649)

```diff
-       return new sF.b(cF, {
+       return new as.e(Ms, {
```

#### 1108. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10652` → after: `L10652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10652) · [Before (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10652)

```diff
-           if (!IF || !IF[cF]) throw new RangeError(`Unsupported selector: ${cF}`);
+           if (!qs || !qs[Ms]) throw new RangeError(`Unsupported selector: ${Ms}`);
```

#### 1109. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10985` → after: `L10985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10985) · [Before (L10985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10985)

```diff
-         }), this.onSelectionChange = this.onSelectionChange.bind(this), this.GV = this.GV.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof Resize … [truncated]
+         }), this.onSelectionChange = this.onSelectionChange.bind(this), this.pG = this.pG.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof Resize … [truncated]
```

#### 1110. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L10987` → after: `L10987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR10987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L10987) · [Before (L10987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L10987)

```diff
-           (null === (FF = this.view.docView) || void 0 === FF ? void 0 : FF.lastUpdate) < Date.now() - 75 && this.GV()
+           (null === (ss = this.view.docView) || void 0 === ss ? void 0 : ss.lastUpdate) < Date.now() - 75 && this.pG()
```

#### 1111. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11026-L11027` → after: `L11026-L11027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11026-L11027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11026-L11027) · [Before (L11026-L11027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11026-L11027)

```diff
-         let sF = KF.anchorNode && IF.docView.tile.nearest(KF.anchorNode);
-         sF && sF.isWidget() && sF.widget.ignoreEvent(FF) ? cF || (this.selectionChanged = !1) : (fF.ie && fF.ie_version <= 11 || fF.android && fF.chrome) && !IF.state.selection.main.empty && KF.focusNode && mF(KF.focusNode, KF.focusOffset, KF.anchorNode, KF.anchorOffset) ? this.f … [truncated]
+         let as = Ps.anchorNode && qs.docView.tile.nearest(Ps.anchorNode);
+         as && as.isWidget() && as.widget.ignoreEvent(ss) ? Ms || (this.selectionChanged = !1) : (Ws.ie && Ws.ie_version <= 11 || Ws.android && Ws.chrome) && !qs.state.selection.main.empty && Ps.focusNode && es(Ps.focusNode, Ps.focusOffset, Ps.anchorNode, Ps.anchorOffset) ? this.f … [truncated]
```

#### 1112. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11138-L11139` → after: `L11138-L11139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11138-L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11138-L11139) · [Before (L11138-L11139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11138-L11139)

```diff
-         for (let sF of FF) {
-           let FF = this.readMutation(sF);
+         for (let as of ss) {
+           let ss = this.readMutation(as);
```

#### 1113. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11159` → after: `L11159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11159) · [Before (L11159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11159)

```diff
-         let sF = new IK(this.view, FF, cF, IF);
+         let as = new aP(this.view, ss, Ms, qs);
```

#### 1114. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11161-L11162` → after: `L11161-L11162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11161-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11161-L11162) · [Before (L11161-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11161-L11162)

```diff
-           newSel: sF.newSel ? sF.newSel.main : null
-         }, sF
+           newSel: as.newSel ? as.newSel.main : null
+         }, as
```

#### 1115. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11196` → after: `L11196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11196) · [Before (L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11196)

```diff
-         FF.addEventListener("resize", this.GV), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : FF.addEventListener("beforeprint", this.onPrint), FF.addEventListener("scrol … [truncated]
+         ss.addEventListener("resize", this.pG), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ss.addEventListener("beforeprint", this.onPrint), ss.addEventListener("scrol … [truncated]
```

#### 1116. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11199` → after: `L11199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11199) · [Before (L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11199)

```diff
-         FF.removeEventListener("scroll", this.onScroll), FF.removeEventListener("resize", this.GV), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : FF.removeEventL … [truncated]
+         ss.removeEventListener("scroll", this.onScroll), ss.removeEventListener("resize", this.pG), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ss.removeEventL … [truncated]
```

#### 1117. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11216-L11217` → after: `L11216-L11217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11216-L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11216-L11217) · [Before (L11216-L11217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11216-L11217)

```diff
-         let sF = cF.parentNode;
-         cF = sF != FF.dom ? sF : IF > 0 ? cF.nextSibling : cF.previousSibling
+         let as = Ms.parentNode;
+         Ms = as != ss.dom ? as : qs > 0 ? Ms.nextSibling : Ms.previousSibling
```

#### 1118. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11225` → after: `L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11225) · [Before (L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11225)

```diff
-         sF = cF.endContainer,
+         as = Ms.endContainer,
```

#### 1119. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11228` → after: `L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11228) · [Before (L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11228)

```diff
-       return mF(uF.node, uF.offset, sF, AF) && ([IF, KF, sF, AF] = [sF, AF, IF, KF]), {
+       return es(bs.node, bs.offset, as, Ys) && ([qs, Ps, as, Ys] = [as, Ys, qs, Ps]), {
```

#### 1120. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11231` → after: `L11231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11231) · [Before (L11231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11231)

```diff
-         focusNode: sF,
+         focusNode: as,
```

#### 1121. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11244` → after: `L11244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11244) · [Before (L11244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11244)

```diff
-           let sF = FF.state.selection.main,
+           let as = ss.state.selection.main,
```

#### 1122. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11248` → after: `L11248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11248) · [Before (L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11248)

```diff
-             } = sF,
+             } = as,
```

#### 1123. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11257-L11258` → after: `L11257-L11258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11257-L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11257-L11258) · [Before (L11257-L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11257-L11258)

```diff
-           iF == this.from && AF < this.from ? iF = AF : bF == this.to && AF > this.to && (bF = AF);
-           let rF = uK(FF.state.sliceDoc(iF, bF), IF.text, (oF ? sF.from : sF.to) - iF, oF ? "end" : null);
+           gs == this.from && Ys < this.from ? gs = Ys : vs == this.to && Ys > this.to && (vs = Ys);
+           let zs = vP(ss.state.sliceDoc(gs, vs), qs.text, (Fs ? as.from : as.to) - gs, Fs ? "end" : null);
```

#### 1124. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11260-L11261` → after: `L11260-L11261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11260-L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11260-L11261) · [Before (L11260-L11261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11260-L11261)

```diff
-             let cF = KF.j.single(this.toEditorPos(IF.selectionStart), this.toEditorPos(IF.selectionEnd));
-             return void(iK(cF, sF) || FF.dispatch({
+             let Ms = Ps.k.single(this.toEditorPos(qs.selectionStart), this.toEditorPos(qs.selectionEnd));
+             return void(FP(Ms, as) || ss.dispatch({
```

#### 1125. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11269` → after: `L11269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11269) · [Before (L11269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11269)

```diff
-             insert: KF.H.of(IF.text.slice(rF.from, rF.toB).split("\n"))
+             insert: Ps.T.of(qs.text.slice(zs.from, zs.toB).split("\n"))
```

#### 1126. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11274` → after: `L11274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11274) · [Before (L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11274)

```diff
-               insert: KF.H.of([IF.text.replace(".", " ")])
+               insert: Ps.T.of([qs.text.replace(".", " ")])
```

#### 1127. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11277` → after: `L11277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11277) · [Before (L11277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11277)

```diff
-             AK(FF, GF, KF.j.single(this.toEditorPos(IF.selectionStart, cF), this.toEditorPos(IF.selectionEnd, cF)))
+             gP(ss, Xs, Ps.k.single(this.toEditorPos(qs.selectionStart, Ms), this.toEditorPos(qs.selectionEnd, Ms)))
```

#### 1128. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11282` → after: `L11282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11282) · [Before (L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11282)

```diff
-             sF = null;
+             as = null;
```

#### 1129. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11285` → after: `L11285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11285) · [Before (L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11285)

```diff
-             sF = IF && new DOMRect(IF.left, IF.top, IF.right - IF.left, IF.bottom - IF.top) || sF || new DOMRect, KF.push(sF)
+             as = qs && new DOMRect(qs.left, qs.top, qs.right - qs.left, qs.bottom - qs.top) || as || new DOMRect, Ps.push(as)
```

#### 1130. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11294` → after: `L11294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11294) · [Before (L11294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11294)

```diff
-               let sF = this.toEditorPos(FF.rangeStart),
+               let as = this.toEditorPos(ss.rangeStart),
```

#### 1131. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11296-L11297` → after: `L11296-L11297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11296-L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11296-L11297) · [Before (L11296-L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11296-L11297)

```diff
-               if (sF < AF) {
-                 let FF = `text-decoration: underline ${/^[a-z]/.test(cF)?cF+" ":"Dashed"==cF?"dashed ":"Squiggle"==cF?"wavy ":""}${/thin/i.test(KF)?1:2}px`;
+               if (as < Ys) {
+                 let ss = `text-decoration: underline ${/^[a-z]/.test(Ms)?Ms+" ":"Dashed"==Ms?"dashed ":"Squiggle"==Ms?"wavy ":""}${/thin/i.test(Ps)?1:2}px`;
```

#### 1132. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11302` → after: `L11302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11302) · [Before (L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11302)

```diff
-                 }).range(sF, AF))
+                 }).range(as, Ys))
```

#### 1133. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11332` → after: `L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11332) · [Before (L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11332)

```diff
-         return FF.changes.iterChanges(((sF, AF, uF, iF, bF) => {
+         return ss.changes.iterChanges(((as, Ys, bs, gs, vs) => {
```

#### 1134. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11334` → after: `L11334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11334) · [Before (L11334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11334)

```diff
-           let oF = bF.length - (AF - sF);
+           let Fs = vs.length - (Ys - as);
```

#### 1135. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11336` → after: `L11336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11336) · [Before (L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11336)

```diff
-             if (KF.from == sF && KF.to == AF && KF.insert.eq(bF)) return KF = this.pendingContextChange = null, cF += oF, void(this.to += oF);
+             if (Ps.from == as && Ps.to == Ys && Ps.insert.eq(vs)) return Ps = this.pendingContextChange = null, Ms += Fs, void(this.to += Fs);
```

#### 1136. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11339-L11342` → after: `L11339-L11342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11339-L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11339-L11342) · [Before (L11339-L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11339-L11342)

```diff
-           if (sF += cF, (AF += cF) <= this.from) this.from += oF, this.to += oF;
-           else if (sF < this.to) {
-             if (sF < this.from || AF > this.to || this.to - this.from + bF.length > 3e4) return void(IF = !0);
-             this.editContext.updateText(this.toContextPos(sF), this.toContextPos(AF), bF.toString()), this.to += oF
+           if (as += Ms, (Ys += Ms) <= this.from) this.from += Fs, this.to += Fs;
+           else if (as < this.to) {
+             if (as < this.from || Ys > this.to || this.to - this.from + vs.length > 3e4) return void(qs = !0);
+             this.editContext.updateText(this.toContextPos(as), this.toContextPos(Ys), vs.toString()), this.to += Fs
```

#### 1137. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11398-L11399` → after: `L11398-L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11398-L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11398-L11399) · [Before (L11398-L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11398-L11399)

```diff
-       get UIF() {
-         return this.viewState.UIF
+       get aPs() {
+         return this.viewState.aPs
```

#### 1138. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11429` → after: `L11429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11429) · [Before (L11429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11429)

```diff
-         }(FF.parent) || document, this.viewState = new Ks(this, FF.state || KF.m.create(FF)), FF.scrollTo && FF.scrollTo.is(mc) && (this.viewState.scrollTarget = FF.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(wc).map((FF => new gc(FF)));
+         }(ss.parent) || document, this.viewState = new Ya(this, ss.state || Ps.o.create(ss)), ss.scrollTo && ss.scrollTo.is(hM) && (this.viewState.scrollTarget = ss.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(rM).map((ss => new mM(ss)));
```

#### 1139. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11437-L11438` → after: `L11437-L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11437-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11437-L11438) · [Before (L11437-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11437-L11438)

```diff
-         let sF = 1 == cF.length && cF[0] instanceof KF.L ? cF : 1 == cF.length && Array.isArray(cF[0]) ? cF[0] : [this.state.update(...cF)];
-         this.dispatchTransactions(sF, this)
+         let as = 1 == Ms.length && Ms[0] instanceof Ps.X ? Ms : 1 == Ms.length && Array.isArray(Ms[0]) ? Ms[0] : [this.state.update(...Ms)];
+         this.dispatchTransactions(as, this)
```

#### 1140. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11443` → after: `L11443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11443) · [Before (L11443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11443)

```diff
-           sF = !1,
+           as = !1,
```

#### 1141. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11456` → after: `L11456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11456) · [Before (L11456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11456)

```diff
-         if (oF ? (this.observer.clearDelayedAndroidKey(), rF = this.observer.readChange(), (rF && !this.state.doc.eq(AF.doc) || !this.state.selection.eq(AF.selection)) && (rF = null)) : this.observer.clear(), AF.facet(KF.m.phrases) != this.state.facet(KF.m.phrases)) return this.s … [truncated]
+         if (Fs ? (this.observer.clearDelayedAndroidKey(), zs = this.observer.readChange(), (zs && !this.state.doc.eq(Ys.doc) || !this.state.selection.eq(Ys.selection)) && (zs = null)) : this.observer.clear(), Ys.facet(Ps.o.phrases) != this.state.facet(Ps.o.phrases)) return this.s … [truncated]
```

#### 1142. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11467` → after: `L11467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11467) · [Before (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11467)

```diff
-                 y: sF
+                 y: as
```

#### 1143. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11469` → after: `L11469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11469) · [Before (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11469)

```diff
-               GF = new hc(FF.empty ? FF : KF.j.cursor(FF.head, FF.head > FF.anchor ? -1 : 1), "nearest", "nearest", sF, IF)
+               Xs = new eM(ss.empty ? ss : Ps.k.cursor(ss.head, ss.head > ss.anchor ? -1 : 1), "nearest", "nearest", as, qs)
```

#### 1144. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11473` → after: `L11473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11473) · [Before (L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11473)

```diff
-           this.viewState.update(cF, GF), this.bidiCache = xs.update(this.bidiCache, cF.changes), cF.empty || (this.updatePlugins(cF), this.inputState.update(cF)), IF = this.docView.update(cF), this.state.facet(bI) != this.styleModules && this.mountStyles(), sF = this.updateAttrs( … [truncated]
+           this.viewState.update(Ms, Xs), this.bidiCache = Ka.update(this.bidiCache, Ms.changes), Ms.empty || (this.updatePlugins(Ms), this.inputState.update(Ms)), qs = this.docView.update(Ms), this.state.facet(zq) != this.styleModules && this.mountStyles(), as = this.updateAttrs( … [truncated]
```

#### 1145. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11477` → after: `L11477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11477) · [Before (L11477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11477)

```diff
-         if (cF.startState.facet(Gs) != cF.state.facet(Gs) && (this.viewState.mustMeasureContent = !0), (IF || sF || GF || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), IF && this.docViewUpdate(), !cF.empty)
+         if (Ms.startState.facet(oa) != Ms.state.facet(oa) && (this.viewState.mustMeasureContent = !0), (qs || as || Xs || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), qs && this.docViewUpdate(), !Ms.empty)
```

#### 1146. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11506-L11508` → after: `L11506-L11508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11506-L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11506-L11508) · [Before (L11506-L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11506-L11508)

```diff
-           for (let sF of IF) {
-             let IF = cF.indexOf(sF);
-             if (IF < 0) KF.push(new gc(sF));
+           for (let as of qs) {
+             let qs = Ms.indexOf(as);
+             if (qs < 0) Ps.push(new mM(as));
```

#### 1147. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11540` → after: `L11540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11540) · [Before (L11540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11540)

```diff
-             scrollAnchorPos: sF,
+             scrollAnchorPos: as,
```

#### 1148. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11547` → after: `L11547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11547) · [Before (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11547)

```diff
-               if (Ac(IF || this.win)) sF = -1, AF = this.viewState.heightMap.height;
+               if (gM(qs || this.win)) as = -1, Ys = this.viewState.heightMap.height;
```

#### 1149. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11550` → after: `L11550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11550) · [Before (L11550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11550)

```diff
-                 sF = FF.from, AF = FF.top
+                 as = ss.from, Ys = ss.top
```

#### 1150. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11569` → after: `L11569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11569) · [Before (L11569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11569)

```diff
-             rF.flags |= iF, cF ? cF.flags |= iF : cF = rF, this.updateState = 2, rF.empty || (this.updatePlugins(rF), this.inputState.update(rF), this.updateAttrs(), GF = this.docView.update(rF), GF && this.docViewUpdate());
+             zs.flags |= gs, Ms ? Ms.flags |= gs : Ms = zs, this.updateState = 2, zs.empty || (this.updatePlugins(zs), this.inputState.update(zs), this.updateAttrs(), Xs = this.docView.update(zs), Xs && this.docViewUpdate());
```

#### 1151. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11583` → after: `L11583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11583) · [Before (L11583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11583)

```diff
-                   let FF = ((sF < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(sF).top) - AF) / this.scaleY;
+                   let ss = ((as < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(as).top) - Ys) / this.scaleY;
```

#### 1152. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11585` → after: `L11585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11585) · [Before (L11585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11585)

```diff
-                     KF += FF, IF ? IF.scrollTop += FF : this.win.scrollBy(0, FF), AF = -1;
+                     Ps += ss, qs ? qs.scrollTop += ss : this.win.scrollBy(0, ss), Ys = -1;
```

#### 1153. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11600` → after: `L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11600) · [Before (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11600)

```diff
-         return Qs + " " + (this.state.facet(ks) ? zs : Ys) + " " + this.state.facet(Gs)
+         return Oa + " " + (this.state.facet(Ba) ? ia : Ja) + " " + this.state.facet(oa)
```

#### 1154. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11603` → after: `L11603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11603) · [Before (L11603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11603)

```diff
-         let FF = as(this, Wc, {
+         let ss = na(this, sq, {
```

#### 1155. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11614` → after: `L11614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11614) · [Before (L11614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11614)

```diff
-             style: `${fF.tabSize}: ${this.state.tabSize}`,
+             style: `${Ws.tabSize}: ${this.state.tabSize}`,
```

#### 1156. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11618` → after: `L11618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11618) · [Before (L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11618)

```diff
-         this.state.readOnly && (cF["aria-readonly"] = "true"), as(this, vc, cF);
+         this.state.readOnly && (Ms["aria-readonly"] = "true"), na(this, Mq, Ms);
```

#### 1157. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11637` → after: `L11637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11637) · [Before (L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11637)

```diff
-         sF.b.mount(this.root, this.styleModules.concat(Vs).reverse(), FF ? {
+         as.e.mount(this.root, this.styleModules.concat(Ga).reverse(), ss ? {
```

#### 1158. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11693-L11694` → after: `L11693-L11694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11693-L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11693-L11694) · [Before (L11693-L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11693-L11694)

```diff
-           let sF = FF.state.charCategorizer(cF),
-             AF = sF(IF);
+           let as = ss.state.charCategorizer(Ms),
+             Ys = as(qs);
```

#### 1159. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11696-L11697` → after: `L11696-L11697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11696-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11696-L11697) · [Before (L11696-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11696-L11697)

```diff
-             let cF = sF(FF);
-             return AF == KF.h.Space && (AF = cF), AF == cF
+             let Ms = as(ss);
+             return Ys == Ps.i.Space && (Ys = Ms), Ys == Ms
```

#### 1160. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11703` → after: `L11703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11703) · [Before (L11703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11703)

```diff
-           sF = this.textDirectionAt(FF.from),
+           as = this.textDirectionAt(ss.from),
```

#### 1161. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11705` → after: `L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11705) · [Before (L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11705)

```diff
-         return KF.j.cursor(AF.side(cF, sF) + FF.from, AF.forward(!cF, sF) ? 1 : -1)
+         return Ps.k.cursor(Ys.side(Ms, as) + ss.from, Ys.forward(!Ms, as) ? 1 : -1)
```

#### 1162. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11708` → after: `L11708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11708) · [Before (L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11708)

```diff
-         return function(FF, cF, IF, sF) {
+         return function(ss, Ms, qs, as) {
```

#### 1163. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11710` → after: `L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11710) · [Before (L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11710)

```diff
-             uF = sF && AF.type == aF.Text && (FF.lineWrapping || AF.widgetLineBreaks) ? FF.coordsAtPos(cF.assoc < 0 && cF.head > AF.from ? cF.head - 1 : cF.head) : null;
+             bs = as && Ys.type == ns.Text && (ss.lineWrapping || Ys.widgetLineBreaks) ? ss.coordsAtPos(Ms.assoc < 0 && Ms.head > Ys.from ? Ms.head - 1 : Ms.head) : null;
```

#### 1164. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11713` → after: `L11713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11713) · [Before (L11713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11713)

```diff
-               sF = FF.textDirectionAt(AF.from),
+               as = ss.textDirectionAt(Ys.from),
```

#### 1165. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11715` → after: `L11715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11715) · [Before (L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11715)

```diff
-                 x: IF == (sF == oc.LTR) ? cF.right - 1 : cF.left + 1,
+                 x: qs == (as == XM.LTR) ? Ms.right - 1 : Ms.left + 1,
```

#### 1166. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11718` → after: `L11718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11718) · [Before (L11718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11718)

```diff
-             if (null != iF) return KF.j.cursor(iF, IF ? -1 : 1)
+             if (null != gs) return Ps.k.cursor(gs, qs ? -1 : 1)
```

#### 1167. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11720` → after: `L11720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11720) · [Before (L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11720)

```diff
-           return KF.j.cursor(IF ? AF.to : AF.from, IF ? -1 : 1)
+           return Ps.k.cursor(qs ? Ys.to : Ys.from, qs ? -1 : 1)
```

#### 1168. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11724` → after: `L11724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11724) · [Before (L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11724)

```diff
-         return jI(this, FF, function(FF, cF, IF, sF) {
+         return Vq(this, ss, function(ss, Ms, qs, as) {
```

#### 1169. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11727` → after: `L11727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11727) · [Before (L11727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11727)

```diff
-           if (AF == (IF ? FF.state.doc.length : 0)) return KF.j.cursor(AF, cF.assoc);
+           if (Ys == (qs ? ss.state.doc.length : 0)) return Ps.k.cursor(Ys, Ms.assoc);
```

#### 1170. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11730` → after: `L11730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11730) · [Before (L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11730)

```diff
-             rF = FF.coordsAtPos(AF, cF.assoc || ((cF.empty ? IF : cF.head == cF.from) ? 1 : -1)),
+             zs = ss.coordsAtPos(Ys, Ms.assoc || ((Ms.empty ? qs : Ms.head == Ms.from) ? 1 : -1)),
```

#### 1171. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11739` → after: `L11739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11739) · [Before (L11739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11739)

```diff
-             YF = null !== sF && void 0 !== sF ? sF : QF;
+             Bs = null !== as && void 0 !== as ? as : os;
```

#### 1172. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11742` → after: `L11742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11742) · [Before (L11742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11742)

```diff
-               sF = wI(FF, {
+               as = rq(ss, {
```

#### 1173. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11746-L11747` → after: `L11746-L11747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11746-L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11746-L11747) · [Before (L11746-L11747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11746-L11747)

```diff
-             if (IF ? cF > oF.bottom : cF < oF.top) return KF.j.cursor(sF.pos, sF.assoc);
-             let AF = FF.coordsAtPos(sF.pos, sF.assoc),
+             if (qs ? Ms > Fs.bottom : Ms < Fs.top) return Ps.k.cursor(as.pos, as.assoc);
+             let Ys = ss.coordsAtPos(as.pos, as.assoc),
```

#### 1174. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11749` → after: `L11749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11749) · [Before (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11749)

```diff
-             if (!AF || (IF ? rF > iF : rF < iF)) return KF.j.cursor(sF.pos, sF.assoc, void 0, bF)
+             if (!Ys || (qs ? zs > gs : zs < gs)) return Ps.k.cursor(as.pos, as.assoc, void 0, vs)
```

#### 1175. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11777-L11778` → after: `L11777-L11778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11777-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11777-L11778) · [Before (L11777-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11777-L11778)

```diff
-           sF = this.bidiSpans(KF);
-         return wF(IF, sF[Vc.find(sF, FF - KF.from, -1, cF)].dir == oc.LTR == cF > 0)
+           as = this.bidiSpans(Ps);
+         return ws(qs, as[ZM.find(as, ss - Ps.from, -1, Ms)].dir == XM.LTR == Ms > 0)
```

#### 1176. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11801-L11802` → after: `L11801-L11802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11801-L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11801-L11802) · [Before (L11801-L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11801-L11802)

```diff
-         for (let sF of this.bidiCache)
-           if (sF.from == FF.from && sF.dir == IF && (sF.fresh || tc(sF.isolates, cF = AI(this, FF)))) return sF.order;
+         for (let as of this.bidiCache)
+           if (as.from == ss.from && as.dir == qs && (as.fresh || UM(as.isolates, Ms = gq(this, ss)))) return as.order;
```

#### 1177. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11817` → after: `L11817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11817) · [Before (L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11817)

```diff
-         this._root != FF && (this._root = FF, this.observer.setWindow((9 == FF.nodeType ? FF : FF.ownerDocument).defaultView || window), this.mountStyles())
+         this._root != ss && (this._root = ss, this.observer.setWindow((9 == ss.nodeType ? ss : ss.ownerDocument).defaultView || window), this.mountStyles())
```

#### 1178. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11826-L11827` → after: `L11826-L11827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11826-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11826-L11827) · [Before (L11826-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11826-L11827)

```diff
-         var IF, sF, AF, uF;
-         return mc.of(new hc("number" == typeof FF ? KF.j.cursor(FF) : FF, null !== (IF = cF.y) && void 0 !== IF ? IF : "nearest", null !== (sF = cF.x) && void 0 !== sF ? sF : "nearest", null !== (AF = cF.yMargin) && void 0 !== AF ? AF : 5, null !== (uF = cF.xMargin) && void 0 !== … [truncated]
+         var qs, as, Ys, bs;
+         return hM.of(new eM("number" == typeof ss ? Ps.k.cursor(ss) : ss, null !== (qs = Ms.y) && void 0 !== qs ? qs : "nearest", null !== (as = Ms.x) && void 0 !== as ? as : "nearest", null !== (Ys = Ms.yMargin) && void 0 !== Ys ? Ys : 5, null !== (bs = Ms.xMargin) && void 0 !== … [truncated]
```

#### 1179. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11834` → after: `L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11834) · [Before (L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11834)

```diff
-         return mc.of(new hc(KF.j.cursor(IF.from), "start", "start", IF.top - FF, cF, !0))
+         return hM.of(new eM(Ps.k.cursor(qs.from), "start", "start", qs.top - ss, Ms, !0))
```

#### 1180. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11850-L11851` → after: `L11850-L11851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11850-L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11850-L11851) · [Before (L11850-L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11850-L11851)

```diff
-         let IF = sF.b.newName(),
-           KF = [Gs.of(IF), bI.of(Ss(`.${IF}`, FF))];
+         let qs = as.e.newName(),
+           Ps = [oa.of(qs), zq.of(ta(`.${qs}`, ss))];
```

#### 1181. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11855` → after: `L11855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11855) · [Before (L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11855)

```diff
-         return KF.q.lowest(bI.of(Ss("." + Qs, FF, Bs)))
+         return Ps.x.lowest(zq.of(ta("." + Oa, ss, Da)))
```

#### 1182. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11864` → after: `L11864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11864) · [Before (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11864)

```diff
-     Ds.styleModule = bI, Ds.inputHandler = dc, Ds.clipboardInputFilter = yc, Ds.clipboardOutputFilter = lc, Ds.scrollHandler = Uc, Ds.focusChangeEffect = Xc, Ds.perLineTextDirection = Hc, Ds.exceptionSink = Pc, Ds.updateListener = Tc, Ds.editable = jc, Ds.mouseSelectionStyle = qc … [truncated]
+     Sa.styleModule = zq, Sa.inputHandler = TM, Sa.clipboardInputFilter = AM, Sa.clipboardOutputFilter = fM, Sa.scrollHandler = CM, Sa.focusChangeEffect = lM, Sa.perLineTextDirection = RM, Sa.exceptionSink = xM, Sa.updateListener = LM, Sa.editable = VM, Sa.mouseSelectionStyle = kM … [truncated]
```

#### 1183. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11868` → after: `L11868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11868) · [Before (L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11868)

```diff
-         for (let KF of FF) "number" == typeof KF ? cF = IF = KF : ({
+         for (let Ps of ss) "number" == typeof Ps ? Ms = qs = Ps : ({
```

#### 1184. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11877` → after: `L11877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11877) · [Before (L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11877)

```diff
-     }), Ds.scrollMargins = uI, Ds.darkTheme = ks, Ds.cspNonce = KF.n.define({
+     }), Sa.scrollMargins = vq, Sa.darkTheme = Ba, Sa.cspNonce = Ps.q.define({
```

#### 1185. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11881` → after: `L11881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11881) · [Before (L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11881)

```diff
-     }), Ds.announce = KF.C.define();
+     }), Sa.announce = Ps.M.define();
```

#### 1186. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11885-L11886` → after: `L11885-L11886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11885-L11886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11885-L11886) · [Before (L11885-L11886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11885-L11886)

```diff
-       constructor(FF, cF, IF, KF, sF, AF) {
-         this.from = FF, this.to = cF, this.dir = IF, this.isolates = KF, this.fresh = sF, this.order = AF
+       constructor(ss, Ms, qs, Ps, as, Ys) {
+         this.from = ss, this.to = Ms, this.dir = qs, this.isolates = Ps, this.fresh = as, this.order = Ys
```

#### 1187. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11892-L11893` → after: `L11892-L11893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11892-L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11892-L11893) · [Before (L11892-L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11892-L11893)

```diff
-         for (let sF = Math.max(0, FF.length - 10); sF < FF.length; sF++) {
-           let AF = FF[sF];
+         for (let as = Math.max(0, ss.length - 10); as < ss.length; as++) {
+           let Ys = ss[as];
```

#### 1188. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11900-L11902` → after: `L11900-L11902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11900-L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11900-L11902) · [Before (L11900-L11902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11900-L11902)

```diff
-     function as(FF, cF, IF) {
-       for (let KF = FF.state.facet(cF), sF = KF.length - 1; sF >= 0; sF--) {
-         let cF = KF[sF],
+     function na(ss, Ms, qs) {
+       for (let Ps = ss.state.facet(Ms), as = Ps.length - 1; as >= 0; as--) {
+         let Ms = Ps[as],
```

#### 1189. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11913` → after: `L11913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11913) · [Before (L11913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11913)

```diff
-     const Ts = KF.q.default(Ds.domEventHandlers({
+     const xa = Ps.x.default(Sa.domEventHandlers({
```

#### 1190. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11916` → after: `L11916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11916) · [Before (L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11916)

```diff
-       ds = KF.n.define({
+       La = Ps.q.define({
```

#### 1191. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11928` → after: `L11928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11928) · [Before (L11928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11928)

```diff
-           sF = (FF, cF) => {
+           as = (ss, Ms) => {
```

#### 1192. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11938` → after: `L11938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11938) · [Before (L11938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11938)

```diff
-                 let KF, sF, AF, uF, iF = IF[IF.length - 1];
+                 let Ps, as, Ys, bs, gs = qs[qs.length - 1];
```

#### 1193. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11944` → after: `L11944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11944) · [Before (L11944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11944)

```diff
-                   else if (/^(c|ctrl|control)$/i.test(FF)) sF = !0;
+                   else if (/^(c|ctrl|control)$/i.test(ss)) as = !0;
```

#### 1194. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11948` → after: `L11948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11948) · [Before (L11948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11948)

```diff
-                     "mac" == cF ? uF = !0 : sF = !0
+                     "mac" == Ms ? bs = !0 : as = !0
```

#### 1195. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11951` → after: `L11951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11951) · [Before (L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11951)

```diff
-                 return KF && (iF = "Alt-" + iF), sF && (iF = "Ctrl-" + iF), uF && (iF = "Meta-" + iF), AF && (iF = "Shift-" + iF), iF
+                 return Ps && (gs = "Alt-" + gs), as && (gs = "Ctrl-" + gs), bs && (gs = "Meta-" + gs), Ys && (gs = "Shift-" + gs), gs
```

#### 1196. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11955` → after: `L11955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11955) · [Before (L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11955)

```diff
-               sF(IF, !0), rF[IF] || (rF[IF] = {
+               as(qs, !0), zs[qs] || (zs[qs] = {
```

#### 1197. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L11971` → after: `L11971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR11971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L11971) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L11971)

```diff
-             sF(kF, !1);
+             as(ds, !1);
```

#### 1198. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12009` → after: `L12009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12009) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12009)

```diff
-     function hs(FF, cF, IF, sF) {
+     function Ca(ss, Ms, qs, as) {
```

#### 1199. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12012` → after: `L12012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12012) · [Before (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12012)

```diff
-           var cF = !(iF && FF.metaKey && FF.shiftKey && !FF.ctrlKey && !FF.altKey || bF && FF.shiftKey && FF.key && 1 == FF.key.length || "Unidentified" == FF.key) && FF.key || (FF.shiftKey ? uF : AF)[FF.keyCode] || FF.key || "Unidentified";
+           var Ms = !(gs && ss.metaKey && ss.shiftKey && !ss.ctrlKey && !ss.altKey || vs && ss.shiftKey && ss.key && 1 == ss.key.length || "Unidentified" == ss.key) && ss.key || (ss.shiftKey ? bs : Ys)[ss.keyCode] || ss.key || "Unidentified";
```

#### 1200. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12015-L12016` → after: `L12015-L12016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12015-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12015-L12016) · [Before (L12015-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12015-L12016)

```diff
-         rF = (0, KF.O)(oF, 0),
-         GF = (0, KF.R)(rF) == oF.length && " " != oF,
+         zs = (0, Ps.Z)(Fs, 0),
+         Xs = (0, Ps.$)(zs) == Fs.length && " " != Fs,
```

#### 1201. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12021` → after: `L12021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12021) · [Before (L12021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12021)

```diff
-       Hs && Hs.view == IF && Hs.scope == sF && (kF = Hs.prefix + " ", QK.indexOf(cF.keyCode) < 0 && (YF = !0, Hs = null));
+       fa && fa.view == qs && fa.scope == as && (ds = fa.prefix + " ", OP.indexOf(Ms.keyCode) < 0 && (Bs = !0, fa = null));
```

#### 1202. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12031` → after: `L12031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12031) · [Before (L12031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12031)

```diff
-         tF = FF[sF];
+         Zs = ss[as];
```

#### 1203. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12035-L12036` → after: `L12035-L12036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12035-L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12035-L12036) · [Before (L12035-L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12035-L12036)

```diff
-       constructor(FF, cF, IF, KF, sF) {
-         this.className = FF, this.left = cF, this.top = IF, this.width = KF, this.height = sF
+       constructor(ss, Ms, qs, Ps, as) {
+         this.className = ss, this.left = Ms, this.top = qs, this.width = Ps, this.height = as
```

#### 1204. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12055-L12056` → after: `L12055-L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12055-L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12055-L12056) · [Before (L12055-L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12055-L12056)

```diff
-           let sF = ns(FF);
-           return [new ms(cF, KF.left - sF.left, KF.top - sF.top, null, KF.bottom - KF.top)]
+           let as = ha(ss);
+           return [new ea(Ms, Ps.left - as.left, Ps.top - as.top, null, Ps.bottom - Ps.top)]
```

#### 1205. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12061` → after: `L12061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12061) · [Before (L12061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12061)

```diff
-             sF = Math.min(IF.to, FF.viewport.to),
+             as = Math.min(qs.to, ss.viewport.to),
```

#### 1206. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12071-L12073` → after: `L12071-L12073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12071-L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12071-L12073) · [Before (L12071-L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12071-L12073)

```diff
-             YF = hI(FF, sF, -1),
-             zF = QF.type == aF.Text ? QF : null,
-             BF = YF.type == aF.Text ? YF : null;
+             Bs = eq(ss, as, -1),
+             Os = os.type == ns.Text ? os : null,
+             is = Bs.type == ns.Text ? Bs : null;
```

#### 1207. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12075` → after: `L12075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12075) · [Before (L12075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12075)

```diff
-           BF && (FF.lineWrapping || YF.widgetLineBreaks) && (BF = Zs(FF, sF, -1, BF));
+           is && (ss.lineWrapping || Bs.widgetLineBreaks) && (is = Na(ss, as, -1, is));
```

#### 1208. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12080-L12081` → after: `L12080-L12081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12080-L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12080-L12081) · [Before (L12080-L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12080-L12081)

```diff
-               sF = [];
-             return (zF || QF).to < (BF || YF).from - (zF && BF ? 1 : 0) || QF.widgetLineBreaks > 1 && cF.bottom + FF.defaultLineHeight / 2 < KF.top ? sF.push(JF(GF, cF.bottom, kF, KF.top)) : cF.bottom < KF.top && FF.elementAtHeight((cF.bottom + KF.top) / 2).type == aF.Text && (cF … [truncated]
+               as = [];
+             return (Os || os).to < (is || Bs).from - (Os && is ? 1 : 0) || os.widgetLineBreaks > 1 && Ms.bottom + ss.defaultLineHeight / 2 < Ps.top ? as.push(Ds(Xs, Ms.bottom, ds, Ps.top)) : Ms.bottom < Ps.top && ss.elementAtHeight((Ms.bottom + Ps.top) / 2).type == ns.Text && (Ms … [truncated]
```

#### 1209. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12084-L12085` → after: `L12084-L12085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12084-L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12084-L12085) · [Before (L12084-L12085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12084-L12085)

```diff
-           function JF(FF, IF, KF, sF) {
-             return new ms(cF, FF - bF.left, IF - bF.top, Math.max(0, KF - FF), sF - IF)
+           function Ds(ss, qs, Ps, as) {
+             return new ea(Ms, ss - vs.left, qs - vs.top, Math.max(0, Ps - ss), as - qs)
```

#### 1210. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12093-L12095` → after: `L12093-L12095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12093-L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12093-L12095) · [Before (L12093-L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12093-L12095)

```diff
-             } = FF, sF = [];
-             for (let AF = 0; AF < KF.length; AF += 2) sF.push(JF(KF[AF], cF, KF[AF + 1], IF));
-             return sF
+             } = ss, as = [];
+             for (let Ys = 0; Ys < Ps.length; Ys += 2) as.push(Ds(Ps[Ys], Ms, Ps[Ys + 1], qs));
+             return as
```

#### 1211. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12099` → after: `L12099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12099) · [Before (L12099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12099)

```diff
-             let sF = 1e9,
+             let as = 1e9,
```

#### 1212. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12106` → after: `L12106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12106) · [Before (L12106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12106)

```diff
-               QF && YF && (sF = Math.min(QF.top, YF.top, sF), uF = Math.max(QF.bottom, YF.bottom, uF), rF == oc.LTR ? iF.push(AF && IF ? GF : QF.left, AF && oF ? kF : YF.right) : iF.push(!AF && oF ? GF : YF.left, !AF && IF ? kF : QF.right))
+               os && Bs && (as = Math.min(os.top, Bs.top, as), bs = Math.max(os.bottom, Bs.bottom, bs), zs == XM.LTR ? gs.push(Ys && qs ? Xs : os.left, Ys && Fs ? ds : Bs.right) : gs.push(!Ys && Fs ? Xs : Bs.left, !Ys && qs ? ds : os.right))
```

#### 1213. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12108-L12110` → after: `L12108-L12110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12108-L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12108-L12110) · [Before (L12108-L12110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12108-L12110)

```diff
-             let oF = null !== cF && void 0 !== cF ? cF : KF.from,
-               rF = null !== IF && void 0 !== IF ? IF : KF.to;
-             for (let AF of FF.UIF)
+             let Fs = null !== Ms && void 0 !== Ms ? Ms : Ps.from,
+               zs = null !== qs && void 0 !== qs ? qs : Ps.to;
+             for (let Ys of ss.aPs)
```

#### 1214. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12112` → after: `L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12112) · [Before (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12112)

```diff
-                 for (let KF = Math.max(AF.from, oF), sF = Math.min(AF.to, rF);;) {
+                 for (let Ps = Math.max(Ys.from, Fs), as = Math.min(Ys.to, zs);;) {
```

#### 1215. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12117-L12118` → after: `L12117-L12118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12117-L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12117-L12118) · [Before (L12117-L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12117-L12118)

```diff
-                     if (FF >= sF) break;
-                     iF > KF && bF(Math.max(FF, KF), null == cF && FF <= oF, Math.min(iF, sF), null == IF && iF >= rF, uF.dir)
+                     if (ss >= as) break;
+                     gs > Ps && vs(Math.max(ss, Ps), null == Ms && ss <= Fs, Math.min(gs, as), null == qs && gs >= zs, bs.dir)
```

#### 1216. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12120` → after: `L12120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12120) · [Before (L12120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12120)

```diff
-                   if (KF = AF.to + 1, KF >= sF) break
+                   if (Ps = Ys.to + 1, Ps >= as) break
```

#### 1217. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12123` → after: `L12123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12123) · [Before (L12123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12123)

```diff
-               top: sF,
+               top: as,
```

#### 1218. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12150-L12151` → after: `L12150-L12151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12150-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12150-L12151) · [Before (L12150-L12151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12150-L12151)

```diff
-       let sF = FF.coordsAtPos(cF, 2 * IF);
-       if (!sF) return KF;
+       let as = ss.coordsAtPos(Ms, 2 * qs);
+       if (!as) return Ps;
```

#### 1219. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12153` → after: `L12153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12153) · [Before (L12153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12153)

```diff
-         uF = (sF.top + sF.bottom) / 2,
+         bs = (as.top + as.bottom) / 2,
```

#### 1220. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12162` → after: `L12162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12162) · [Before (L12162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12162)

```diff
-       return null == iF || null == bF ? KF : {
+       return null == gs || null == vs ? Ps : {
```

#### 1221. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12194` → after: `L12194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12194) · [Before (L12194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12194)

```diff
-         FF == this.scaleX && cF == this.scaleY || (this.scaleX = FF, this.scaleY = cF, this.dom.style.transform = `scale(${1/FF}, ${1/cF})`)
+         ss == this.scaleX && Ms == this.scaleY || (this.scaleX = ss, this.scaleY = Ms, this.dom.style.transform = `scale(${1/ss}, ${1/Ms})`)
```

#### 1222. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12215` → after: `L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12215) · [Before (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12215)

```diff
-     const ws = KF.n.define();
+     const Va = Ps.q.define();
```

#### 1223. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12220-L12221` → after: `L12220-L12221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12220-L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12220-L12221) · [Before (L12220-L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12220-L12221)

```diff
-     const gs = KF.n.define({
-       combine: FF => (0, KF.S)(FF, {
+     const ra = Ps.q.define({
+       combine: ss => (0, Ps.bb)(ss, {
```

#### 1224. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12244-L12245` → after: `L12244-L12245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12244-L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12244-L12245) · [Before (L12244-L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12244-L12245)

```diff
-         } = FF, IF = cF.facet(gs), sF = [];
-         for (let AF of cF.selection.xB) {
+         } = ss, qs = Ms.facet(ra), as = [];
+         for (let Ys of Ms.selection.GJ) {
```

#### 1225. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12249-L12250` → after: `L12249-L12250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12249-L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12249-L12250) · [Before (L12249-L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12249-L12250)

```diff
-               IF = AF.empty ? AF : KF.j.cursor(AF.head, AF.assoc);
-             for (let KF of ms.forRange(FF, cF, IF)) sF.push(KF)
+               qs = Ys.empty ? Ys : Ps.k.cursor(Ys.head, Ys.assoc);
+             for (let Ps of ea.forRange(ss, Ms, qs)) as.push(Ps)
```

#### 1226. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12253` → after: `L12253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12253) · [Before (L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12253)

```diff
-         return sF
+         return as
```

#### 1227. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12275` → after: `L12275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12275) · [Before (L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12275)

```diff
-               xB: sF
+               GJ: as
```

#### 1228. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12277` → after: `L12277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12277) · [Before (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12277)

```diff
-           for (let KF of sF)
+           for (let Ps of as)
```

#### 1229. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12281-L12282` → after: `L12281-L12282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12281-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12281-L12282) · [Before (L12281-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12281-L12282)

```diff
-             for (let sF of ms.forRange(FF, "cm-selectionHandle cm-selectionHandle-start", KF.j.cursor(IF.from, 1))) cF.push(sF);
-             for (let sF of ms.forRange(FF, "cm-selectionHandle cm-selectionHandle-end", KF.j.cursor(IF.to, 1))) cF.push(sF)
+             for (let as of ea.forRange(ss, "cm-selectionHandle cm-selectionHandle-start", Ps.k.cursor(qs.from, 1))) Ms.push(as);
+             for (let as of ea.forRange(ss, "cm-selectionHandle cm-selectionHandle-end", Ps.k.cursor(qs.to, 1))) Ms.push(as)
```

#### 1230. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12289` → after: `L12289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12289) · [Before (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12289)

```diff
-       KA = KF.q.highest(Ds.theme({
+       PY = Ps.x.highest(Sa.theme({
```

#### 1231. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12306` → after: `L12306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12306) · [Before (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12306)

```diff
-       sA = KF.C.define({
+       aY = Ps.M.define({
```

#### 1232. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12309` → after: `L12309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12309) · [Before (L12309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12309)

```diff
-       AA = KF.D.define({
+       YY = Ps.P.define({
```

#### 1233. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12378` → after: `L12378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12378) · [Before (L12378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12378)

```diff
-     function bA(FF, cF, IF, KF, sF) {
+     function vY(ss, Ms, qs, Ps, as) {
```

#### 1234. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12382` → after: `L12382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12382) · [Before (L12382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12382)

```diff
-           for (; AF = cF.exec(uF.value);) sF(iF + AF.index, AF)
+           for (; Ys = Ms.exec(bs.value);) as(gs + Ys.index, Ys)
```

#### 1235. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12390` → after: `L12390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12390) · [Before (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12390)

```diff
-           boundary: sF,
+           boundary: as,
```

#### 1236. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12394-L12395` → after: `L12394-L12395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12394-L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12394-L12395) · [Before (L12394-L12395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12394-L12395)

```diff
-         if (this.regexp = cF, KF) this.addMatch = (FF, cF, IF, sF) => KF(sF, IF, IF + FF[0].length, FF, cF);
-         else if ("function" == typeof IF) this.addMatch = (FF, cF, KF, sF) => {
+         if (this.regexp = Ms, Ps) this.addMatch = (ss, Ms, qs, as) => Ps(as, qs, qs + ss[0].length, ss, Ms);
+         else if ("function" == typeof qs) this.addMatch = (ss, Ms, Ps, as) => {
```

#### 1237. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12397` → after: `L12397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12397) · [Before (L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12397)

```diff
-           AF && sF(KF, KF + FF[0].length, AF)
+           Ys && as(Ps, Ps + ss[0].length, Ys)
```

#### 1238. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12401` → after: `L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12401) · [Before (L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12401)

```diff
-           this.addMatch = (FF, cF, KF, sF) => sF(KF, KF + FF[0].length, IF)
+           this.addMatch = (ss, Ms, Ps, as) => as(Ps, Ps + ss[0].length, qs)
```

#### 1239. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12403` → after: `L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12403) · [Before (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12403)

```diff
-         this.boundary = sF, this.maxLength = AF
+         this.boundary = as, this.maxLength = Ys
```

#### 1240. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12406` → after: `L12406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12406) · [Before (L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12406)

```diff
-         let cF = new KF.t,
+         let Ms = new Ps.B,
```

#### 1241. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12410` → after: `L12410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12410) · [Before (L12410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12410)

```diff
-             to: sF
+             to: as
```

#### 1242. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12414` → after: `L12414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12414) · [Before (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12414)

```diff
-             let IF = FF.UIF;
+             let qs = ss.aPs;
```

#### 1243. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12418` → after: `L12418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12418) · [Before (L12418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12418)

```diff
-                 from: sF,
+                 from: as,
```

#### 1244. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12421-L12422` → after: `L12421-L12422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12421-L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12421-L12422) · [Before (L12421-L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12421-L12422)

```diff
-               of IF) sF = Math.max(FF.state.doc.lineAt(sF).from, sF - cF), AF = Math.min(FF.state.doc.lineAt(AF).to, AF + cF), KF.length && KF[KF.length - 1].to >= sF ? KF[KF.length - 1].to = AF : KF.push({
-               from: sF,
+               of qs) as = Math.max(ss.state.doc.lineAt(as).from, as - Ms), Ys = Math.min(ss.state.doc.lineAt(Ys).to, Ys + Ms), Ps.length && Ps[Ps.length - 1].to >= as ? Ps[Ps.length - 1].to = Ys : Ps.push({
+               from: as,
```

#### 1245. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12426` → after: `L12426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12426) · [Before (L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12426)

```diff
-           }(FF, this.maxLength)) bA(FF.state.doc, this.regexp, KF, sF, ((cF, KF) => this.addMatch(KF, FF, cF, IF)));
+           }(ss, this.maxLength)) vY(ss.state.doc, this.regexp, Ps, as, ((Ms, Ps) => this.addMatch(Ps, ss, Ms, qs)));
```

#### 1246. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12432` → after: `L12432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12432) · [Before (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12432)

```diff
-         return FF.docChanged && FF.changes.iterChanges(((cF, sF, AF, uF) => {
+         return ss.docChanged && ss.changes.iterChanges(((Ms, as, Ys, bs) => {
```

#### 1247. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12437-L12439` → after: `L12437-L12439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12437-L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12437-L12439) · [Before (L12437-L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12437-L12439)

```diff
-         for (let sF of FF.UIF) {
-           let AF = Math.max(sF.from, IF),
-             uF = Math.min(sF.to, KF);
+         for (let as of ss.aPs) {
+           let Ys = Math.max(as.from, qs),
+             bs = Math.min(as.to, Ps);
```

#### 1248. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12443-L12444` → after: `L12443-L12444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12443-L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12443-L12444) · [Before (L12443-L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12443-L12444)

```diff
-               iF = Math.max(sF.from, IF.from),
-               bF = Math.min(sF.to, KF.to);
+               gs = Math.max(as.from, qs.from),
+               vs = Math.min(as.to, Ps.to);
```

#### 1249. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12499` → after: `L12499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12499) · [Before (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12499)

```diff
-     const YA = KF.n.define({
+     const BY = Ps.q.define({
```

#### 1250. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12501` → after: `L12501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12501) · [Before (L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12501)

```diff
-         let cF = (0, KF.S)(FF, {
+         let Ms = (0, Ps.bb)(ss, {
```

#### 1251. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12510` → after: `L12510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12510) · [Before (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12510)

```diff
-             QA = null != (null !== (FF = cF.tabSize) && void 0 !== FF ? FF : cF.MozTabSize)
+             oY = null != (null !== (ss = Ms.tabSize) && void 0 !== ss ? ss : Ms.MozTabSize)
```

#### 1252. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12521` → after: `L12521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12521) · [Before (L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12521)

```diff
-           this.view = FF, this.dK = qF.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(FF.state.facet(YA)), this.dK = this.decorator.createDeco(FF)
+           this.view = ss, this.AP = Is.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ss.state.facet(BY)), this.AP = this.decorator.createDeco(ss)
```

#### 1253. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12526` → after: `L12526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12526) · [Before (L12526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12526)

```diff
-             decoration: (cF, IF, sF) => {
+             decoration: (Ms, qs, as) => {
```

#### 1254. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12529` → after: `L12529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12529) · [Before (L12529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12529)

```diff
-               } = IF.state, uF = (0, KF.O)(cF[0], 0);
+               } = qs.state, bs = (0, Ps.Z)(Ms[0], 0);
```

#### 1255. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12531` → after: `L12531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12531) · [Before (L12531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12531)

```diff
-                 let FF = AF.lineAt(sF),
+                 let ss = Ys.lineAt(as),
```

#### 1256. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12533` → after: `L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12533) · [Before (L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12533)

```diff
-                   uF = (0, KF.W)(FF.text, cF, sF - FF.from);
+                   bs = (0, Ps.eb)(ss.text, Ms, as - ss.from);
```

#### 1257. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12547` → after: `L12547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12547) · [Before (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12547)

```diff
-           FF.startState.facet(YA) != cF ? (this.decorator = this.makeDecorator(cF), this.dK = this.decorator.createDeco(FF.view)) : this.dK = this.decorator.updateDeco(FF, this.dK)
+           ss.startState.facet(BY) != Ms ? (this.decorator = this.makeDecorator(Ms), this.AP = this.decorator.createDeco(ss.view)) : this.AP = this.decorator.updateDeco(ss, this.AP)
```

#### 1258. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12550` → after: `L12550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12550) · [Before (L12550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12550)

```diff
-         dK: FF => FF.dK
+         AP: ss => ss.AP
```

#### 1259. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12568-L12569` → after: `L12568-L12569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12568-L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12568-L12569) · [Before (L12568-L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12568-L12569)

```diff
-         let sF = document.createElement("span");
-         return sF.textContent = cF, sF.title = IF, sF.setAttribute("aria-label", IF), sF.className = "cm-specialChar", sF
+         let as = document.createElement("span");
+         return as.textContent = Ms, as.title = qs, as.setAttribute("aria-label", qs), as.className = "cm-specialChar", as
```

#### 1260. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12599` → after: `L12599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12599) · [Before (L12599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12599)

```diff
-           this.dK = this.getDeco(FF)
+           this.AP = this.getDeco(ss)
```

#### 1261. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12602` → after: `L12602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12602) · [Before (L12602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12602)

```diff
-           (FF.docChanged || FF.selectionSet) && (this.dK = this.getDeco(FF.view))
+           (ss.docChanged || ss.selectionSet) && (this.AP = this.getDeco(ss.view))
```

#### 1262. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12607-L12609` → after: `L12607-L12609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12607-L12609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12607-L12609) · [Before (L12607-L12609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12607-L12609)

```diff
-           for (let KF of FF.state.selection.xB) {
-             let sF = FF.lineBlockAt(KF.head);
-             sF.from > cF && (IF.push(tA.range(sF.from)), cF = sF.from)
+           for (let Ps of ss.state.selection.GJ) {
+             let as = ss.lineBlockAt(Ps.head);
+             as.from > Ms && (qs.push(GY.range(as.from)), Ms = as.from)
```

#### 1263. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12614` → after: `L12614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12614) · [Before (L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12614)

```diff
-         dK: FF => FF.dK
+         AP: ss => ss.AP
```

#### 1264. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12629-L12630` → after: `L12629-L12630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12629-L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12629-L12630) · [Before (L12629-L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12629-L12630)

```diff
-           sF = parseInt(IF.lineHeight);
-         return KF.bottom - KF.top > 1.5 * sF ? {
+           as = parseInt(qs.lineHeight);
+         return Ps.bottom - Ps.top > 1.5 * as ? {
```

#### 1265. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12634` → after: `L12634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12634) · [Before (L12634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12634)

```diff
-           bottom: KF.top + sF
+           bottom: Ps.top + as
```

#### 1266. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12654` → after: `L12654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12654) · [Before (L12654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12654)

```diff
-         dK: FF => FF.dK
+         AP: ss => ss.AP
```

#### 1267. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12667-L12669` → after: `L12667-L12669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12667-L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12667-L12669) · [Before (L12667-L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12667-L12669)

```diff
-         sF = FF.state.doc.lineAt(IF),
-         AF = IF - sF.from,
-         uF = AF > MA ? -1 : AF == sF.length ? function(FF, cF) {
+         as = ss.state.doc.lineAt(qs),
+         Ys = qs - as.from,
+         bs = Ys > WY ? -1 : Ys == as.length ? function(ss, Ms) {
```

#### 1268. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12672` → after: `L12672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12672) · [Before (L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12672)

```diff
-         }(FF, cF.clientX) : (0, KF.W)(sF.text, FF.state.tabSize, IF - sF.from);
+         }(ss, Ms.clientX) : (0, Ps.eb)(as.text, ss.state.tabSize, qs - as.from);
```

#### 1269. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12674` → after: `L12674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12674) · [Before (L12674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12674)

```diff
-         line: sF.number,
+         line: as.number,
```

#### 1270. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12682` → after: `L12682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12682) · [Before (L12682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12682)

```diff
-         sF = FF.state.selection;
+         as = ss.state.selection;
```

#### 1271. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12692` → after: `L12692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12692) · [Before (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12692)

```diff
-             }, sF = sF.map(FF.changes)
+             }, as = as.map(ss.changes)
```

#### 1272. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12697` → after: `L12697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12697) · [Before (L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12697)

```diff
-           if (!iF) return sF;
+           if (!gs) return as;
```

#### 1273. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12699` → after: `L12699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12699) · [Before (L12699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12699)

```diff
-             let sF = Math.min(cF.line, IF.line),
+             let as = Math.min(Ms.line, qs.line),
```

#### 1274. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12705` → after: `L12705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12705) · [Before (L12705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12705)

```diff
-               for (let cF = sF; cF <= AF; cF++) {
+               for (let Ms = as; Ms <= Ys; Ms++) {
```

#### 1275. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12707` → after: `L12707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12707) · [Before (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12707)

```diff
-                 IF.length <= bF && uF.push(KF.j.range(IF.from + iF, IF.to + bF))
+                 qs.length <= vs && bs.push(Ps.k.range(qs.from + gs, qs.to + vs))
```

#### 1276. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12712` → after: `L12712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12712) · [Before (L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12712)

```diff
-               for (let cF = sF; cF <= AF; cF++) {
+               for (let Ms = as; Ms <= Ys; Ms++) {
```

#### 1277. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12714-L12715` → after: `L12714-L12715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12714-L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12714-L12715) · [Before (L12714-L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12714-L12715)

```diff
-                   sF = (0, KF._)(IF.text, iF, FF.tabSize, !0);
-                 if (sF < 0) uF.push(KF.j.cursor(IF.to));
+                   as = (0, Ps.lb)(qs.text, gs, ss.tabSize, !0);
+                 if (as < 0) bs.push(Ps.k.cursor(qs.to));
```

#### 1278. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12717-L12718` → after: `L12717-L12718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12717-L12718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12717-L12718) · [Before (L12717-L12718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12717-L12718)

```diff
-                   let cF = (0, KF._)(IF.text, bF, FF.tabSize);
-                   uF.push(KF.j.range(IF.from + sF, IF.from + cF))
+                   let Ms = (0, Ps.lb)(qs.text, vs, ss.tabSize);
+                   bs.push(Ps.k.range(qs.from + as, qs.from + Ms))
```

#### 1279. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12724` → after: `L12724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12724) · [Before (L12724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12724)

```diff
-           return bF.length ? uF ? KF.j.create(bF.concat(sF.xB)) : KF.j.create(bF) : sF
+           return vs.length ? bs ? Ps.k.create(vs.concat(as.GJ)) : Ps.k.create(vs) : as
```

#### 1280. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12768` → after: `L12768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12768) · [Before (L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12768)

```diff
-         return (null === (cF = FF.plugin(KF)) || void 0 === cF ? void 0 : cF.isDown) ? xA : null
+         return (null === (Ms = ss.plugin(Ps)) || void 0 === Ms ? void 0 : Ms.isDown) ? HY : null
```

#### 1281. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12775-L12776` → after: `L12775-L12776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12775-L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12775-L12776) · [Before (L12775-L12776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12775-L12776)

```diff
-         let sF = null;
-         this.tooltipViews = this.tooltips.map((FF => sF = IF(FF, sF)))
+         let as = null;
+         this.tooltipViews = this.tooltips.map((ss => as = qs(ss, as)))
```

#### 1282. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12781` → after: `L12781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12781) · [Before (L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12781)

```diff
-           sF = KF.filter((FF => FF));
+           as = Ps.filter((ss => ss));
```

#### 1283. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12788-L12789` → after: `L12788-L12789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12788-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12788-L12789) · [Before (L12788-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12788-L12789)

```diff
-         for (let iF = 0; iF < sF.length; iF++) {
-           let IF = sF[iF],
+         for (let gs = 0; gs < as.length; gs++) {
+           let qs = as[gs],
```

#### 1284. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12804` → after: `L12804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12804) · [Before (L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12804)

```diff
-         return cF && (uF.forEach(((FF, IF) => cF[IF] = FF)), cF.length = uF.length), this.input = KF, this.tooltips = sF, this.tooltipViews = AF, !0
+         return Ms && (bs.forEach(((ss, qs) => Ms[qs] = ss)), Ms.length = bs.length), this.input = Ps, this.tooltips = as, this.tooltipViews = Ys, !0
```

#### 1285. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12817` → after: `L12817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12817) · [Before (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12817)

```diff
-     const dA = KF.n.define({
+     const xY = Ps.q.define({
```

#### 1286. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12913` → after: `L12913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12913) · [Before (L12913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12913)

```diff
-             sF = iI(this.view);
+             as = Fq(this.view);
```

#### 1287. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12916-L12919` → after: `L12916-L12919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12916-L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12916-L12919) · [Before (L12916-L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12916-L12919)

```diff
-               left: KF.left + sF.left,
-               top: KF.top + sF.top,
-               right: KF.right - sF.right,
-               bottom: KF.bottom - sF.bottom
+               left: Ps.left + as.left,
+               top: Ps.top + as.top,
+               right: Ps.right - as.right,
+               bottom: Ps.bottom - as.bottom
```

#### 1288. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12947` → after: `L12947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12947) · [Before (L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12947)

```diff
-             scaleX: sF,
+             scaleX: as,
```

#### 1289. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12965` → after: `L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12965) · [Before (L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12965)

```diff
-               BF = null !== (cF = XA.get(oF)) && void 0 !== cF ? cF : kF.bottom - kF.top,
+               is = null !== (Ms = LY.get(Fs)) && void 0 !== Ms ? Ms : ds.bottom - ds.top,
```

#### 1290. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12982-L12983` → after: `L12982-L12983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12982-L12983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12982-L12983) · [Before (L12982-L12983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12982-L12983)

```diff
-               for (let FF of uF) FF.left < fF && FF.right > VF && FF.top < pF + BF && FF.bottom > pF && (pF = tF ? FF.top - BF - 2 - YF : FF.bottom + YF + 2);
-             if ("absolute" == this.position ? (rF.style.top = (pF - FF.parent.top) / AF + "px", lA(rF, (VF - FF.parent.left) / sF)) : (rF.style.top = pF / AF + "px", lA(rF, VF / sF)), QF) {
+               for (let ss of bs) ss.left < Ws && ss.right > Gs && ss.top < Qs + is && ss.bottom > Qs && (Qs = Zs ? ss.top - is - 2 - Bs : ss.bottom + Bs + 2);
+             if ("absolute" == this.position ? (zs.style.top = (Qs - ss.parent.top) / Ys + "px", lY(zs, (Gs - ss.parent.left) / as)) : (zs.style.top = Qs / Ys + "px", lY(zs, Gs / as)), os) {
```

#### 1291. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L12985` → after: `L12985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR12985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L12985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L12985) · [Before (L12985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L12985)

```diff
-               QF.style.left = FF / sF + "px"
+               os.style.left = ss / as + "px"
```

#### 1292. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13076` → after: `L13076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13076) · [Before (L13076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13076)

```diff
-       UA = KF.n.define({
+       RY = Ps.q.define({
```

#### 1293. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13079` → after: `L13079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13079) · [Before (L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13079)

```diff
-       hA = KF.n.define({
+       yY = Ps.q.define({
```

#### 1294. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13136` → after: `L13136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13136) · [Before (L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13136)

```diff
-           return null !== (cF = FF.end) && void 0 !== cF ? cF : FF.pos
+           return null !== (Ms = ss.end) && void 0 !== Ms ? Ms : ss.pos
```

#### 1295. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13144-L13145` → after: `L13144-L13145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13144-L13145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13144-L13145) · [Before (L13144-L13145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13144-L13145)

```diff
-       constructor(FF, cF, IF, KF, sF) {
-         this.view = FF, this.source = cF, this.field = IF, this.setHover = KF, this.hoverTime = sF, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
+       constructor(ss, Ms, qs, Ps, as) {
+         this.view = ss, this.source = Ms, this.field = qs, this.setHover = Ps, this.hoverTime = as, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
```

#### 1296. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13170` → after: `L13170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13170) · [Before (L13170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13170)

```diff
-         let KF, sF = 1;
+         let Ps, as = 1;
```

#### 1297. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13178` → after: `L13178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13178) · [Before (L13178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13178)

```diff
-           sF = cF.x < IF.left ? -uF : uF
+           as = Ms.x < qs.left ? -bs : bs
```

#### 1298. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13180` → after: `L13180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13180) · [Before (L13180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13180)

```diff
-         let AF = this.source(FF, KF, sF);
+         let Ys = this.source(ss, Ps, as);
```

#### 1299. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13187` → after: `L13187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13187) · [Before (L13187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13187)

```diff
-               effects: this.setHover.of(Array.isArray(IF) ? IF : [IF])
+               effects: this.setHover.of(Array.isArray(qs) ? qs : [qs])
```

#### 1300. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13191` → after: `L13191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13191) · [Before (L13191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13191)

```diff
-           effects: this.setHover.of(Array.isArray(AF) ? AF : [AF])
+           effects: this.setHover.of(Array.isArray(Ys) ? Ys : [Ys])
```

#### 1301. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13209` → after: `L13209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13209) · [Before (L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13209)

```diff
-           tooltip: sF
+           tooltip: as
```

#### 1302. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13211` → after: `L13211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13211) · [Before (L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13211)

```diff
-         if (KF.length && sF && ! function(FF, cF) {
+         if (Ps.length && as && ! function(ss, Ms) {
```

#### 1303. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13214` → after: `L13214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13214) · [Before (L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13214)

```diff
-               right: sF,
+               right: as,
```

#### 1304. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13222-L13223` → after: `L13222-L13223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13222-L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13222-L13223) · [Before (L13222-L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13222-L13223)

```diff
-             return cF.clientX >= KF - jA && cF.clientX <= sF + jA && cF.clientY >= AF - jA && cF.clientY <= uF + jA
-           }(sF.dom, FF) || this.pending) {
+             return Ms.clientX >= Ps - NY && Ms.clientX <= as + NY && Ms.clientY >= Ys - NY && Ms.clientY <= bs + NY
+           }(as.dom, ss) || this.pending) {
```

#### 1305. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13225-L13227` → after: `L13225-L13227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13225-L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13225-L13227) · [Before (L13225-L13227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13225-L13227)

```diff
-             pos: sF
-           } = KF[0] || this.pending, AF = null !== (IF = null === (cF = KF[0]) || void 0 === cF ? void 0 : cF.end) && void 0 !== IF ? IF : sF;
-           (sF == AF ? this.view.posAtCoords(this.lastMove) == sF : function(FF, cF, IF, KF, sF) {
+             pos: as
+           } = Ps[0] || this.pending, Ys = null !== (qs = null === (Ms = Ps[0]) || void 0 === Ms ? void 0 : Ms.end) && void 0 !== qs ? qs : as;
+           (as == Ys ? this.view.posAtCoords(this.lastMove) == as : function(ss, Ms, qs, Ps, as) {
```

#### 1306. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13230` → after: `L13230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13230) · [Before (L13230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13230)

```diff
-             if (AF.left > KF || AF.right < KF || AF.top > sF || Math.min(AF.bottom, uF) < sF) return !1;
+             if (Ys.left > Ps || Ys.right < Ps || Ys.top > as || Math.min(Ys.bottom, bs) < as) return !1;
```

#### 1307. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13233` → after: `L13233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13233) · [Before (L13233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13233)

```diff
-               y: sF
+               y: as
```

#### 1308. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13236` → after: `L13236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13236) · [Before (L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13236)

```diff
-           }(this.view, sF, AF, FF.clientX, FF.clientY)) || (this.view.dispatch({
+           }(this.view, as, Ys, ss.clientX, ss.clientY)) || (this.view.dispatch({
```

#### 1309. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13271-L13272` → after: `L13271-L13272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13271-L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13271-L13272) · [Before (L13271-L13272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13271-L13272)

```diff
-         IF = KF.C.define(),
-         sF = KF.D.define({
+         qs = Ps.M.define(),
+         as = Ps.P.define({
```

#### 1310. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13274-L13275` → after: `L13274-L13275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13274-L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13274-L13275) · [Before (L13274-L13275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13274-L13275)

```diff
-           update(FF, sF) {
-             if (FF.length && (cF.hideOnChange && (sF.docChanged || sF.selection) ? FF = [] : cF.hideOn && (FF = FF.filter((FF => !cF.hideOn(sF, FF)))), sF.docChanged)) {
+           update(ss, as) {
+             if (ss.length && (Ms.hideOnChange && (as.docChanged || as.selection) ? ss = [] : Ms.hideOn && (ss = ss.filter((ss => !Ms.hideOn(as, ss)))), as.docChanged)) {
```

#### 1311. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13278` → after: `L13278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13278) · [Before (L13278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13278)

```diff
-                 let FF = sF.changes.mapPos(IF.pos, -1, KF.p.TrackDel);
+                 let ss = as.changes.mapPos(qs.pos, -1, Ps.u.TrackDel);
```

#### 1312. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13281` → after: `L13281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13281) · [Before (L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13281)

```diff
-                   KF.pos = FF, null != KF.end && (KF.end = sF.changes.mapPos(KF.end)), cF.push(KF)
+                   Ps.pos = ss, null != Ps.end && (Ps.end = as.changes.mapPos(Ps.end)), Ms.push(Ps)
```

#### 1313. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13286` → after: `L13286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13286) · [Before (L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13286)

```diff
-             for (let cF of sF.effects) cF.is(IF) && (FF = cF.value), cF.is(EA) && (FF = []);
+             for (let Ms of as.effects) Ms.is(qs) && (ss = Ms.value), Ms.is(wY) && (ss = []);
```

#### 1314. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13292-L13293` → after: `L13292-L13293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13292-L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13292-L13293) · [Before (L13292-L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13292-L13293)

```diff
-         active: sF,
-         extension: [sF, Ec.define((KF => new ZA(KF, FF, sF, IF, cF.hoverTime || 300))), nA]
+         active: as,
+         extension: [as, jM.define((Ps => new hY(Ps, ss, as, qs, Ms.hoverTime || 300))), eY]
```

#### 1315. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13303-L13304` → after: `L13303-L13304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13303-L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13303-L13304) · [Before (L13303-L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13303-L13304)

```diff
-     const EA = KF.C.define();
-     const gA = KF.n.define({
+     const wY = Ps.M.define();
+     const rY = Ps.q.define({
```

#### 1316. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13334` → after: `L13334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13334) · [Before (L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13334)

```diff
-             sF = [],
+             as = [],
```

#### 1317. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13339` → after: `L13339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13339) · [Before (L13339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13339)

```diff
-             iF < 0 ? (cF = IF(FF.view), uF.push(cF)) : (cF = this.panels[iF], cF.update && cF.update(FF)), KF.push(cF), (cF.top ? sF : AF).push(cF)
+             gs < 0 ? (Ms = qs(ss.view), bs.push(Ms)) : (Ms = this.panels[gs], Ms.update && Ms.update(ss)), Ps.push(Ms), (Ms.top ? as : Ys).push(Ms)
```

#### 1318. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13341` → after: `L13341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13341) · [Before (L13341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13341)

```diff
-           this.specs = cF, this.panels = KF, this.top.sync(sF), this.bottom.sync(AF);
+           this.specs = Ms, this.panels = Ps, this.top.sync(as), this.bottom.sync(Ys);
```

#### 1319. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13396` → after: `L13396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13396) · [Before (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13396)

```diff
-     const Iu = KF.n.define({
+     const qb = Ps.q.define({
```

#### 1320. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13401` → after: `L13401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13401) · [Before (L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13401)

```diff
-       let IF, sF = new Promise((FF => IF = FF)),
+       let qs, as = new Promise((ss => qs = ss)),
```

#### 1321. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13405-L13407` → after: `L13405-L13407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13405-L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13405-L13407) · [Before (L13405-L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13405-L13407)

```diff
-             if (KF = (0, GF.d)("form"), cF.input) {
-               let FF = (0, GF.d)("input", cF.input);
-               /^(text|password|number|email|tel|url)$/.test(FF.type) && FF.classList.add("cm-textfield"), FF.name || (FF.name = "input"), KF.appendChild((0, GF.d)("label", (cF.label || "") + ": ", FF))
+             if (Ps = (0, Xs.e)("form"), Ms.input) {
+               let ss = (0, Xs.e)("input", Ms.input);
+               /^(text|password|number|email|tel|url)$/.test(ss.type) && ss.classList.add("cm-textfield"), ss.name || (ss.name = "input"), Ps.appendChild((0, Xs.e)("label", (Ms.label || "") + ": ", ss))
```

#### 1322. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L13409` → after: `L13409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR13409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/646.js#L13409) · [Before (L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/646.js#L13409)

```diff
-             KF.appendChild(document.createTextNode(" ")), KF.appendChild((0, GF.d)("button", {
+             Ps.appendChild(document.createTextNode(" ")), Ps.appendChild((0, Xs.e)("button", {
```
