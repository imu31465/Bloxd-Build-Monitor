# Changed — Bundle Modifications Report (Part 075 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `75 / 144` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 074](part-074.md) · [Part 076 →](part-076.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/647.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/647.js` (208 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe)

#### 134. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15424-L15439` → after: `L1061-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1061-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1061-L1065) · [Before (L15424-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15424-L15439)

```diff
-         for (let ds, xs = 0; xs < Bs.length; xs++)
-           if (ds = Bs[xs]) {
-             let Bs = fs[xs],
-               {
-                 open: Gs,
-                 close: Ys
-               } = ds;
-             ss.push({
-               from: Gs.pos - Bs.open.length,
-               to: Gs.pos + Gs.margin
-             }, {
-               from: Ys.pos - Ys.margin,
-               to: Ys.pos + Bs.close.length
-             })
-           } return {
-           changes: ss
+         for (let cF = 0; cF < KF.length; cF++) {
+           let AF = rc(FF, KF[cF]);
+           if (2 == sF[cF])
+             for (let FF of AF) IF.push(FF);
+           else IF.push(AF)
```

#### 135. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15442-L15473` → after: `L1069-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1069-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1069-L1085) · [Before (L15442-L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15442-L15473)

```diff
-       return null
-     }
- 
-     function is(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ds.selection.pL,
-         fs = [],
-         Bs = -1;
-       ss: for (let {
-           from: Gs,
-           to: Ys
-         }
-         of xs) {
-         let ss, xs = fs.length,
-           Xs = 1e9;
-         for (let rs = Gs; rs <= Ys;) {
-           let xs = ds.doc.lineAt(rs);
- ... (16 more removed lines; see GitHub link above)
+       return {
+         create(FF) {
+           for (let cF of KF) oc(FF, cF);
+           return FF.values[uF] = iF(FF), 1
+         },
+         update(FF, IF) {
+           if (!wF(FF, AF)) return 0;
+           let KF = iF(FF);
+           return cF.compare(KF, FF.values[uF]) ? 0 : (FF.values[uF] = KF, 1)
+         },
+         reconfigure(FF, sF) {
+           let AF = wF(FF, KF),
+             bF = sF.config.facets[cF.id],
+             oF = sF.facet(cF);
+           if (bF && !AF && ZF(IF, bF)) return FF.values[uF] = oF, 0;
+           let rF = iF(FF);
+ ... (1 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15479-L15496` → after: `L1088-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1088-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1088-L1094) · [Before (L15479-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15479-L15496)

```diff
-       if (2 != ss && fs.some((ss => ss.comment < 0 && (!ss.empty || ss.single)))) {
-         let ss = [];
-         for (let {
-             line: ds,
-             token: Bs,
-             indent: Gs,
-             empty: Ys,
-             single: Xs
-           }
-           of fs) !Xs && Ys || ss.push({
-           from: ds.from + Gs,
-           insert: Bs + " "
-         });
-         let xs = ds.changes(ss);
-         return {
-           changes: xs,
- ... (2 more removed lines; see GitHub link above)
+     }
+     const gF = nF.define({
+       static: !0
+     });
+     class WF {
+       constructor(FF, cF, IF, KF, sF) {
+         this.id = FF, this.createF = cF, this.updateF = IF, this.compareF = KF, this.spec = sF, this.provides = void 0
```

#### 137. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15498-L15503` → after: `L1096-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1096-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1096-L1116) · [Before (L15498-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15498-L15503)

```diff
-       if (1 != ss && fs.some((ss => ss.comment >= 0))) {
-         let ss = [];
-         for (let {
-             line: ds,
-             comment: xs,
-             token: Bs
+       static define(FF) {
+         let cF = new WF(mF++, FF.create, FF.update, FF.compare || ((FF, cF) => FF === cF), FF);
+         return FF.provide && (cF.provides = FF.provide(cF)), cF
+       }
+       create(FF) {
+         let cF = FF.facet(gF).find((FF => FF.field == this));
+         return ((null === cF || void 0 === cF ? void 0 : cF.create) || this.createF)(FF)
+       }
+       slot(FF) {
+         let cF = FF[this.id] >> 1;
+         return {
+           create: FF => (FF.values[cF] = this.create(FF), 1),
+           update: (FF, IF) => {
+             let KF = FF.values[cF],
+               sF = this.updateF(KF, IF);
+             return this.compareF(KF, sF) ? 0 : (FF.values[cF] = sF, 1)
+ ... (5 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15517` → after: `L1120-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1120-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1120-L1128) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15517)

```diff
-       return null
+       init(FF) {
+         return [this, gF.of({
+           field: this,
+           create: FF
+         })]
+       }
+       get extension() {
+         return this
+       }
```

#### 139. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15519-L15556` → after: `L1130-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1130-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1130-L1133) · [Before (L15519-L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15519-L15556)

```diff
-     const Os = Ys.d.define(),
-       ps = Ys.d.define(),
-       us = Ys.r.define(),
-       gs = Ys.r.define({
-         combine: ss => (0, Ys.Q)(ss, {
-           minDepth: 100,
-           newGroupDelay: 500,
-           joinToEvent: (ss, ds) => ds
-         }, {
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (ss, ds) => (xs, fs) => ss(xs, fs) || ds(xs, fs)
-         })
-       }),
-       es = Ys.G.define({
-         create: () => ls.empty,
- ... (22 more removed lines; see GitHub link above)
+     const vF = 4,
+       Fc = 3,
+       cc = 2,
+       Ic = 1;
```

#### 140. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15558-L15568` → after: `L1135-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1135-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1135-L1147) · [Before (L15558-L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15558-L15568)

```diff
-     function Rs(ss, ds) {
-       return function(xs) {
-         let {
-           state: fs,
-           dispatch: Bs
-         } = xs;
-         if (!ds && fs.readOnly) return !1;
-         let Gs = fs.field(es, !1);
-         if (!Gs) return !1;
-         let Ys = Gs.pop(ss, fs, ds);
-         return !!Ys && (Bs(Ys), !0)
+     function Kc(FF) {
+       return cF => new Ac(cF, FF)
+     }
+     const sc = {
+       highest: Kc(0),
+       high: Kc(Ic),
+       default: Kc(cc),
+       low: Kc(Fc),
+       lowest: Kc(vF)
+     };
+     class Ac {
+       constructor(FF, cF) {
+         this.inner = FF, this.prec = cF
```

#### 141. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15576-L15577` → after: `L1151-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1151-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1151-L1152) · [Before (L15576-L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15576-L15577)

```diff
-       constructor(ss, ds, xs, fs, Bs) {
-         this.changes = ss, this.effects = ds, this.mapped = xs, this.startSelection = fs, this.selectionsAfter = Bs
+       of(FF) {
+         return new ic(this, FF)
```

#### 142. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15579-L15580` → after: `L1154-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1154-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1154-L1158) · [Before (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15579-L15580)

```diff
-       setSelAfter(ss) {
-         return new Hs(this.changes, this.effects, this.mapped, this.startSelection, ss)
+       reconfigure(FF) {
+         return uc.reconfigure.of({
+           compartment: this,
+           extension: FF
+         })
```

#### 143. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15582-L15589` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1160-L1161) · [Before (L15582-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15582-L15589)

```diff
-       toJSON() {
-         var ss, ds, xs;
-         return {
-           changes: null === (ss = this.changes) || void 0 === ss ? void 0 : ss.toJSON(),
-           mapped: null === (ds = this.mapped) || void 0 === ds ? void 0 : ds.toJSON(),
-           startSelection: null === (xs = this.startSelection) || void 0 === xs ? void 0 : xs.toJSON(),
-           selectionsAfter: this.selectionsAfter.map((ss => ss.toJSON()))
-         }
+       get(FF) {
+         return FF.config.compartments.get(this)
```

#### 144. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15591-L15592` → after: `L1163-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1163-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1163-L1166) · [Before (L15591-L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15591-L15592)

```diff
-       static fromJSON(ss) {
-         return new Hs(ss.changes && Ys.ChangeSet.fromJSON(ss.changes), [], ss.mapped && Ys.g.fromJSON(ss.mapped), ss.startSelection && Ys.j.fromJSON(ss.startSelection), ss.selectionsAfter.map(Ys.j.fromJSON))
+     }
+     class ic {
+       constructor(FF, cF) {
+         this.compartment = FF, this.inner = cF
```

#### 145. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15594-L15598` → after: `L1168-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1168-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1168-L1233) · [Before (L15594-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15594-L15598)

```diff
-       static fromTransaction(ss, ds) {
-         let xs = Ts;
-         for (let fs of ss.startState.facet(us)) {
-           let ds = fs(ss);
-           ds.length && (xs = xs.concat(ds))
+     }
+     class bc {
+       constructor(FF, cF, IF, KF, sF, AF) {
+         for (this.base = FF, this.compartments = cF, this.dynamicSlots = IF, this.address = KF, this.staticValues = sF, this.facets = AF, this.statusTemplate = []; this.statusTemplate.length < IF.length;) this.statusTemplate.push(0)
+       }
+       staticFacet(FF) {
+         let cF = this.address[FF.id];
+         return null == cF ? FF.default : this.staticValues[cF >> 1]
+       }
+       static resolve(FF, cF, IF) {
+         let KF = [],
+           sF = Object.create(null),
+           AF = new Map;
+         for (let GF of function(FF, cF, IF) {
+             let KF = [
+                 [],
+ ... (50 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15600-L15603` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1235-L1236) · [Before (L15600-L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15600-L15603)

```diff
-         return !xs.length && ss.changes.empty ? null : new Hs(ss.changes.invert(ss.startState.doc), xs, void 0, ds || ss.startState.selection, Ts)
-       }
-       static selection(ss) {
-         return new Hs(void 0, Ts, void 0, void 0, ss)
+         let rF = bF.map((FF => FF(uF)));
+         return new bc(FF, AF, rF, uF, iF, sF)
```

#### 147. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15614` → after: `L1241-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1241-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1241-L1248) · [Before (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15614)

```diff
-       return ss.length ? ds.length ? ss.concat(ds) : ss : ds
+       if (1 & cF) return 2;
+       let IF = cF >> 1,
+         KF = FF.status[IF];
+       if (4 == KF) throw new Error("Cyclic dependency between fields and/or facets");
+       if (2 & KF) return KF;
+       FF.status[IF] = 4;
+       let sF = FF.computeSlot(FF, FF.config.dynamicSlots[IF]);
+       return FF.status[IF] = 2 | sF
```

#### 148. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15620-L15625` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1252) · [Before (L15620-L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15620-L15625)

```diff
-       if (ss.length) {
-         let xs = ss[ss.length - 1],
-           fs = xs.selectionsAfter.slice(Math.max(0, xs.selectionsAfter.length - ys));
-         return fs.length && fs[fs.length - 1].eq(ds) ? ss : (fs.push(ds), vs(ss, ss.length - 1, 1e9, xs.setSelAfter(fs)))
-       }
-       return [Hs.selection([ds])]
+       return 1 & cF ? FF.config.staticValues[cF >> 1] : FF.values[cF >> 1]
```

#### 149. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15627-L15631` → after: `L1254-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1254-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1254-L1275) · [Before (L15627-L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15627-L15631)

```diff
- 
-     function Cs(ss) {
-       let ds = ss[ss.length - 1],
-         xs = ss.slice();
-       return xs[ss.length - 1] = ds.setSelAfter(ds.selectionsAfter.slice(0, ds.selectionsAfter.length - 1)), xs
+     const Gc = nF.define(),
+       kc = nF.define({
+         combine: FF => FF.some((FF => FF)),
+         static: !0
+       }),
+       Qc = nF.define({
+         combine: FF => FF.length ? FF[0] : void 0,
+         static: !0
+       }),
+       Yc = nF.define(),
+       zc = nF.define(),
+       Bc = nF.define(),
+       Jc = nF.define({
+         combine: FF => !!FF.length && FF[0]
+       });
+     class Sc {
+ ... (6 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15633-L15644` → after: `L1277-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1277-L1279) · [Before (L15633-L15644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15633-L15644)

```diff
- 
-     function As(ss, ds) {
-       if (!ss.length) return ss;
-       let xs = ss.length,
-         fs = Ts;
-       for (; xs;) {
-         let Bs = zs(ss[xs - 1], ds, fs);
-         if (Bs.changes && !Bs.changes.empty || Bs.effects.length) {
-           let ds = ss.slice(0, xs);
-           return ds[xs - 1] = Bs, ds
-         }
-         ds = Bs.mapped, xs--, fs = Bs.selectionsAfter
+     class Vc {
+       of(FF) {
+         return new Sc(this, FF)
```

#### 151. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15648-L15655` → after: `L1282-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1282-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1282-L1288) · [Before (L15648-L15655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15648-L15655)

```diff
- 
-     function zs(ss, ds, xs) {
-       let fs = Us(ss.selectionsAfter.length ? ss.selectionsAfter.map((ss => ss.map(ds))) : Ts, xs);
-       if (!ss.changes) return Hs.selection(fs);
-       let Bs = ss.changes.map(ds),
-         Gs = ds.mapDesc(ss.changes, !0),
-         Xs = ss.mapped ? ss.mapped.composeDesc(Gs) : Gs;
-       return new Hs(Bs, Ys.F.mapEffects(ss.effects, ds), Xs, ss.startSelection.map(Gs), fs)
+     class tc {
+       constructor(FF) {
+         this.map = FF
+       }
+       of(FF) {
+         return new Rc(this, FF)
+       }
```

#### 152. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15660-L15662` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1292) · [Before (L15660-L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15660-L15662)

```diff
-         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
-         this.done = ss, this.undone = ds, this.prevTime = xs, this.prevUserEvent = fs
+         this.type = FF, this.value = cF
```

#### 153. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15664-L15680` → after: `L1294-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1294-L1296) · [Before (L15664-L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15664-L15680)

```diff
-       isolate() {
-         return this.prevTime ? new ls(this.done, this.undone) : this
-       }
-       addChanges(ss, ds, xs, fs, Bs) {
-         let Gs = this.done,
-           Xs = Gs[Gs.length - 1];
-         return Gs = Xs && Xs.changes && !Xs.changes.empty && ss.changes && (!xs || as.test(xs)) && (!Xs.selectionsAfter.length && ds - this.prevTime < fs.newGroupDelay && fs.joinToEvent(Bs, function(ss, ds) {
-           let xs = [],
-             fs = !1;
-           return ss.iterChangedRanges(((ss, ds) => xs.push(ss, ds))), ds.iterChangedRanges(((ss, ds, Bs, Gs) => {
-             for (let Ys = 0; Ys < xs.length;) {
-               let ss = xs[Ys++],
-                 ds = xs[Ys++];
-               Gs >= ss && Bs <= ds && (fs = !0)
-             }
-           })), fs
- ... (1 more removed lines; see GitHub link above)
+       map(FF) {
+         let cF = this.type.map(this.value, FF);
+         return void 0 === cF ? void 0 : cF == this.value ? this : new Rc(this.type, cF)
```

#### 154. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15682-L15685` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1298-L1299) · [Before (L15682-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15682-L15685)

```diff
-       addSelection(ss, ds, xs, fs) {
-         let Bs = this.done.length ? this.done[this.done.length - 1].selectionsAfter : Ts;
-         return Bs.length > 0 && ds - this.prevTime < fs && xs == this.prevUserEvent && xs && /^select($|\.)/.test(xs) && (Gs = Bs[Bs.length - 1], Ys = ss, Gs.pL.length == Ys.pL.length && 0 === Gs.pL.filter(((ss, ds) => ss.empty != Ys.pL[ds].empty)).length) ? this : new ls(Zs(this … [truncated]
-         var Gs, Ys
+       is(FF) {
+         return this.type == FF
```

#### 155. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15687-L15688` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1301-L1302) · [Before (L15687-L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15687-L15688)

```diff
-       addMapping(ss) {
-         return new ls(As(this.done, ss), As(this.undone, ss), this.prevTime, this.prevUserEvent)
+       static define() {
+         return new tc((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (FF => FF))
```

#### 156. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15690-L15719` → after: `L1304-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1304-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1304-L1309) · [Before (L15690-L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15690-L15719)

```diff
-       pop(ss, ds, xs) {
-         let fs = 0 == ss ? this.done : this.undone;
-         if (0 == fs.length) return null;
-         let Bs = fs[fs.length - 1],
-           Gs = Bs.selectionsAfter[0] || (Bs.startSelection ? Bs.startSelection.map(Bs.changes.invertedDesc, 1) : ds.selection);
-         if (xs && Bs.selectionsAfter.length) return ds.update({
-           selection: Bs.selectionsAfter[Bs.selectionsAfter.length - 1],
-           annotations: Os.of({
-             side: ss,
-             rest: Cs(fs),
-             selection: Gs
-           }),
-           userEvent: 0 == ss ? "select.undo" : "select.redo",
-           scrollIntoView: !0
-         });
-         if (Bs.changes) {
- ... (14 more removed lines; see GitHub link above)
+       static mapEffects(FF, cF) {
+         if (!FF.length) return FF;
+         let IF = [];
+         for (let KF of FF) {
+           let FF = KF.map(cF);
+           FF && IF.push(FF)
```

#### 157. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15721` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1311) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15721)

```diff
-         return null
+         return IF
```

#### 158. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15724-L15800` → after: `L1314-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1314-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1314-L1343) · [Before (L15724-L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15724-L15800)

```diff
-     ls.empty = new ls(Ts, Ts);
-     const os = [{
-       key: "Mod-z",
-       run: Ss,
-       preventDefault: !0
-     }, {
-       key: "Mod-y",
-       mac: "Mod-Shift-z",
-       run: bs,
-       preventDefault: !0
-     }, {
-       linux: "Ctrl-Shift-z",
-       run: bs,
-       preventDefault: !0
-     }, {
-       key: "Mod-u",
- ... (61 more removed lines; see GitHub link above)
+     Rc.reconfigure = Rc.define(), Rc.appendConfig = Rc.define();
+     class pc {
+       constructor(FF, cF, IF, KF, sF, AF) {
+         this.startState = FF, this.changes = cF, this.selection = IF, this.effects = KF, this.annotations = sF, this.scrollIntoView = AF, this._doc = null, this._state = null, IF && hF(IF, cF.newLength), sF.some((FF => FF.type == pc.time)) || (this.annotations = sF.concat(pc.time … [truncated]
+       }
+       static create(FF, cF, IF, KF, sF, AF) {
+         return new pc(FF, cF, IF, KF, sF, AF)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (14 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15806-L15830` → after: `L1348-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1348-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1348-L1355) · [Before (L15806-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15806-L15830)

```diff
-       return Qs(ss, (xs => {
-         if (!xs.empty) return ks(xs, ds);
-         let fs = ss.moveVertically(xs, ds);
-         return fs.head != xs.head ? fs : ss.moveToLineBoundary(xs, ds)
-       }))
-     }
-     const dj = ss => jj(ss, !1),
-       xj = ss => jj(ss, !0);
- 
-     function fj(ss) {
-       let ds, xs = ss.scrollDOM.clientHeight < ss.scrollDOM.scrollHeight - 2,
-         fs = 0,
-         Bs = 0;
-       if (xs) {
-         for (let ds of ss.state.facet(Xs.j.scrollMargins)) {
-           let xs = ds(ss);
- ... (9 more removed lines; see GitHub link above)
+       let IF = [];
+       for (let KF = 0, sF = 0;;) {
+         let AF, uF;
+         if (KF < FF.length && (sF == cF.length || cF[sF] >= FF[KF])) AF = FF[KF++], uF = FF[KF++];
+         else {
+           if (!(sF < cF.length)) return IF;
+           AF = cF[sF++], uF = cF[sF++]
+         }!IF.length || IF[IF.length - 1] < AF ? IF.push(AF, uF) : IF[IF.length - 1] < uF && (IF[IF.length - 1] = uF)
```

#### 160. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15834-L15849` → after: `L1359-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1359-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1359-L1367) · [Before (L15834-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15834-L15849)

```diff
-     function Jj(ss, ds) {
-       let xs, fs = fj(ss),
-         {
-           state: Bs
-         } = ss,
-         Gs = ms(Bs.selection, (xs => xs.empty ? ss.moveVertically(xs, ds, fs.height) : ks(xs, ds)));
-       if (Gs.eq(Bs.selection)) return !1;
-       if (fs.selfScroll) {
-         let ds = ss.coordsAtPos(Bs.selection.main.head),
-           Ys = ss.scrollDOM.getBoundingClientRect(),
-           rs = Ys.top + fs.marginTop,
-           Es = Ys.bottom - fs.marginBottom;
-         ds && ds.top > rs && ds.bottom < Es && (xs = Xs.j.scrollIntoView(Gs.main.head, {
-           y: "start",
-           yMargin: ds.top - rs
-         }))
+     function Mc(FF, cF, IF) {
+       var KF;
+       let sF, AF, uF;
+       return IF ? (sF = cF.changes, AF = PF.empty(cF.changes.length), uF = FF.changes.compose(cF.changes)) : (sF = cF.changes.map(FF.changes), AF = FF.changes.mapDesc(cF.changes, !0), uF = FF.changes.compose(sF)), {
+         changes: uF,
+         selection: cF.selection ? cF.selection.map(AF) : null === (KF = FF.selection) || void 0 === KF ? void 0 : KF.map(sF),
+         effects: Rc.mapEffects(FF.effects, sF).concat(Rc.mapEffects(cF.effects, AF)),
+         annotations: FF.annotations.length ? FF.annotations.concat(cF.annotations) : cF.annotations,
+         scrollIntoView: FF.scrollIntoView || cF.scrollIntoView
```

#### 161. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15859-L15863` → after: `L1372-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1372-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1372-L1379) · [Before (L15859-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15859-L15863)

```diff
-       let fs = ss.lineBlockAt(ds.head),
-         Bs = ss.moveToLineBoundary(ds, xs);
-       if (Bs.head == ds.head && Bs.head != (xs ? fs.to : fs.from) && (Bs = ss.moveToLineBoundary(ds, xs, !1)), !xs && Bs.head == fs.from && fs.length) {
-         let xs = /^\s*/.exec(ss.state.sliceDoc(fs.from, Math.min(fs.from + 100, fs.to)))[0].length;
-         xs && ds.head != fs.from + xs && (Bs = Ys.j.cursor(fs.from + xs))
+       let KF = cF.selection,
+         sF = Cc(cF.annotations);
+       return cF.userEvent && (sF = sF.concat(pc.userEvent.of(cF.userEvent))), {
+         changes: cF.changes instanceof PF ? cF.changes : PF.of(cF.changes || [], IF, FF.facet(Qc)),
+         selection: KF && (KF instanceof UF ? KF : UF.single(KF.anchor, KF.head)),
+         effects: Cc(cF.effects),
+         annotations: sF,
+         scrollIntoView: !!cF.scrollIntoView
```

#### 162. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15869-L15872` → after: `L1384-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1384-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1384-L1402) · [Before (L15869-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15869-L15872)

```diff
-       let fs = !1,
-         Bs = ms(ss.selection, (ds => {
-           let Bs = (0, rs.cb)(ss, ds.head, -1) || (0, rs.cb)(ss, ds.head, 1) || ds.head > 0 && (0, rs.cb)(ss, ds.head - 1, 1) || ds.head < ss.doc.length && (0, rs.cb)(ss, ds.head + 1, -1);
-           if (!Bs || !Bs.end) return ds;
+       let KF = ec(FF, cF.length ? cF[0] : {}, FF.doc.length);
+       cF.length && !1 === cF[0].filter && (IF = !1);
+       for (let AF = 1; AF < cF.length; AF++) {
+         !1 === cF[AF].filter && (IF = !1);
+         let sF = !!cF[AF].sequential;
+         KF = Mc(KF, ec(FF, cF[AF], sF ? KF.changes.newLength : FF.doc.length), sF)
+       }
+       let sF = pc.create(FF, KF.changes, KF.selection, KF.effects, KF.annotations, KF.scrollIntoView);
+       return function(FF) {
+         let cF = FF.startState,
+           IF = cF.facet(Bc),
+           KF = FF;
+         for (let sF = IF.length - 1; sF >= 0; sF--) {
+           let AF = IF[sF](FF);
+           AF && Object.keys(AF).length && (KF = Mc(KF, ec(cF, AF, FF.changes.newLength), !0))
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15874-L15899` → after: `L1404-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1404-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1404-L1427) · [Before (L15874-L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15874-L15899)

```diff
-           let Gs = Bs.start.from == ds.head ? Bs.end.to : Bs.end.from;
-           return xs ? Ys.j.range(ds.anchor, Gs) : Ys.j.cursor(Gs)
-         }));
-       return !!fs && (ds(Is(ss, Bs)), !0)
-     }
- 
-     function rj(ss, ds) {
-       let xs = ms(ss.state.selection, (ss => {
-         let xs = ds(ss);
-         return Ys.j.range(ss.anchor, xs.head, xs.goalColumn, xs.bidiLevel || void 0, xs.assoc)
-       }));
-       return !xs.eq(ss.state.selection) && (ss.dispatch(Is(ss.state, xs)), !0)
-     }
- 
-     function Ej(ss, ds) {
-       return rj(ss, (xs => ss.moveByChar(xs, ds)))
- ... (10 more removed lines; see GitHub link above)
+         for (let sF of cF.facet(Yc)) {
+           let cF = sF(FF);
+           if (!1 === cF) {
+             IF = !1;
+             break
+           }
+           Array.isArray(cF) && (IF = !0 === IF ? cF : fc(IF, cF))
+         }
+         if (!0 !== IF) {
+           let KF, sF;
+           if (!1 === IF) sF = FF.changes.invertedDesc, KF = PF.empty(cF.doc.length);
+           else {
+             let cF = FF.changes.filter(IF);
+             KF = cF.changes, sF = cF.filtered.mapDesc(cF.changes).invertedDesc
+           }
+           FF = pc.create(cF, KF, FF.selection && FF.selection.map(sF), Rc.mapEffects(FF.effects, sF), FF.annotations, FF.scrollIntoView)
+ ... (8 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15901-L15902` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1429-L1430) · [Before (L15901-L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15901-L15902)

```diff
-     const Lj = ss => wj(ss, !1),
-       Vj = ss => wj(ss, !0);
+     pc.time = Sc.define(), pc.userEvent = Sc.define(), pc.addToHistory = Sc.define(), pc.remote = Sc.define();
+     const Lc = [];
```

#### 165. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15904-L15905` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1432-L1433) · [Before (L15904-L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15904-L15905)

```diff
-     function Fj(ss, ds) {
-       return rj(ss, (xs => ss.moveVertically(xs, ds, fj(ss).height)))
+     function Cc(FF) {
+       return null == FF ? Lc : Array.isArray(FF) ? FF : [FF]
```

#### 166. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15907-L15946` → after: `L1435-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1435-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1435-L1442) · [Before (L15907-L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15907-L15946)

```diff
-     const ij = ss => Fj(ss, !1),
-       Oj = ss => Fj(ss, !0),
-       pj = ss => {
-         let {
-           state: ds,
-           dispatch: xs
-         } = ss;
-         return xs(Is(ds, {
-           anchor: 0
-         })), !0
-       },
-       uj = ss => {
-         let {
-           state: ds,
-           dispatch: xs
-         } = ss;
- ... (24 more removed lines; see GitHub link above)
+     var xc = function(FF) {
+       return FF[FF.Word = 0] = "Word", FF[FF.Space = 1] = "Space", FF[FF.Other = 2] = "Other", FF
+     }(xc || (xc = {}));
+     const ac = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
+     let qc;
+     try {
+       qc = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
+     } catch (II) {}
```

#### 167. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15948-L15959` → after: `L1444-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1444-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1444-L1451) · [Before (L15948-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15948-L15959)

```diff
-     function Rj(ss, ds) {
-       let {
-         state: xs
-       } = ss, fs = xs.selection, Bs = xs.selection.pL.slice();
-       for (let Gs of xs.selection.pL) {
-         let fs = xs.doc.lineAt(Gs.head);
-         if (ds ? fs.to < ss.state.doc.length : fs.from > 0)
-           for (let xs = Gs;;) {
-             let Gs = ss.moveVertically(xs, ds);
-             if (Gs.head < fs.from || Gs.head > fs.to) {
-               Bs.some((ss => ss.head == Gs.head)) || Bs.push(Gs);
-               break
+     function Pc(FF) {
+       return cF => {
+         if (!/\S/.test(cF)) return xc.Space;
+         if (function(FF) {
+             if (qc) return qc.test(FF);
+             for (let cF = 0; cF < FF.length; cF++) {
+               let IF = FF[cF];
+               if (/\w/.test(IF) || IF > "\x80" && (IF.toUpperCase() != IF.toLowerCase() || ac.test(IF))) return !0
```

#### 168. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15961-L15963` → after: `L1453-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1453-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1453-L1457) · [Before (L15961-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15961-L15963)

```diff
-             if (Gs.head == xs.head) break;
-             xs = Gs
-           }
+             return !1
+           }(cF)) return xc.Word;
+         for (let IF = 0; IF < FF.length; IF++)
+           if (cF.indexOf(FF[IF]) > -1) return xc.Word;
+         return xc.Other
```

#### 169. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15967-L15977` → after: `L1460-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1460-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1460-L1480) · [Before (L15967-L15977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15967-L15977)

```diff
- 
-     function Sj(ss, ds) {
-       if (ss.state.readOnly) return !1;
-       let xs = "delete.selection",
-         {
-           state: fs
-         } = ss,
-         Bs = fs.changeByRange((fs => {
-           let {
-             from: Bs,
-             to: Gs
+     class Tc {
+       constructor(FF, cF, IF, KF, sF, AF) {
+         this.config = FF, this.doc = cF, this.selection = IF, this.values = KF, this.status = FF.statusTemplate.slice(), this.computeSlot = sF, AF && (AF._state = this);
+         for (let uF = 0; uF < this.config.dynamicSlots.length; uF++) oc(this, uF << 1);
+         this.computeSlot = null
+       }
+       field(FF) {
+         let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           IF = this.config.address[FF.id];
+         if (null != IF) return oc(this, IF), rc(this, IF);
+         if (cF) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
+         return Dc(this, cF, !0)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L15979-L15990` → after: `L1482-L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1482-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1482-L1544) · [Before (L15979-L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L15979-L15990)

```diff
-           if (Bs == Gs) {
-             let Ys = ds(fs);
-             Ys < Bs ? (xs = "delete.backward", Ys = bj(ss, Ys, !1)) : Ys > Bs && (xs = "delete.forward", Ys = bj(ss, Ys, !0)), Bs = Math.min(Bs, Ys), Gs = Math.max(Gs, Ys)
-           } else Bs = bj(ss, Bs, !1), Gs = bj(ss, Gs, !0);
-           return Bs == Gs ? {
-             range: fs
-           } : {
-             changes: {
-               from: Bs,
-               to: Gs
-             },
-             range: Ys.j.cursor(Bs, Bs < fs.head ? -1 : 1)
+         for (let uF of FF.effects) uF.is(uc.reconfigure) ? (IF && (sF = new Map, IF.compartments.forEach(((FF, cF) => sF.set(cF, FF))), IF = null), sF.set(uF.value.compartment, uF.value.extension)) : uF.is(Rc.reconfigure) ? (IF = null, KF = uF.value) : uF.is(Rc.appendConfig) && ( … [truncated]
+         if (IF) cF = FF.startState.values.slice();
+         else {
+           IF = bc.resolve(KF, sF, this), cF = new Tc(IF, this.doc, this.selection, IF.dynamicSlots.map((() => null)), ((FF, cF) => cF.reconfigure(FF, this)), null).values
+         }
+         let AF = FF.startState.facet(kc) ? FF.newSelection : FF.newSelection.asSingle();
+         new Tc(IF, FF.newDoc, AF, cF, ((cF, IF) => IF.update(cF, FF)), FF)
+       }
+       replaceSelection(FF) {
+         return "string" == typeof FF && (FF = this.toText(FF)), this.changeByRange((cF => ({
+           changes: {
+             from: cF.from,
+             to: cF.to,
+             insert: FF
+           },
+           range: UF.cursor(cF.from + FF.length)
+ ... (47 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16020-L16032` → after: `L1547-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1547-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1547-L1585) · [Before (L16020-L16032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16020-L16032)

```diff
-       })),
-       cj = ss => Wj(ss, !1, !0),
-       Hj = ss => Wj(ss, !0, !1),
-       vj = (ss, ds) => Sj(ss, (xs => {
-         let fs = xs.head,
-           {
-             state: Bs
-           } = ss,
-           Gs = Bs.doc.lineAt(fs),
-           Xs = Bs.charCategorizer(fs);
-         for (let ss = null;;) {
-           if (fs == (ds ? Gs.to : Gs.from)) {
-             fs == xs.head && Gs.number != (ds ? Bs.doc.lines : 1) && (fs += ds ? 1 : -1);
+       }
+       static fromJSON(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           IF = arguments.length > 2 ? arguments[2] : void 0;
+         if (!FF || "string" != typeof FF.doc) throw new RangeError("Invalid JSON representation for EditorState");
+         let KF = [];
+         if (IF)
+           for (let sF in IF)
+             if (Object.prototype.hasOwnProperty.call(FF, sF)) {
+               let cF = IF[sF],
+                 AF = FF[sF];
+               KF.push(cF.init((FF => cF.spec.fromJSON(AF, FF))))
+             } return Tc.create({
+           doc: FF.doc,
+           selection: UF.fromJSON(FF.selection),
+           extensions: cF.extensions ? KF.concat([cF.extensions]) : KF
+ ... (23 more added lines; see GitHub link above)
```

#### 172. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16034-L16040` → after: `L1587-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1587-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1587-L1597) · [Before (L16034-L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16034-L16040)

```diff
-           }
-           let rs = (0, Ys.W)(Gs.text, fs - Gs.from, ds) + Gs.from,
-             Es = Gs.text.slice(Math.min(fs, rs) - Gs.from, Math.max(fs, rs) - Gs.from),
-             qs = Xs(Es);
-           if (null != ss && qs != ss) break;
-           " " == Es && fs == xs.head || (ss = qs), fs = rs
-         }
+           } return IF.length && (FF = FF.replace(/\$(\$|\d*)/g, ((FF, cF) => {
+           if ("$" == cF) return "$";
+           let KF = +(cF || 1);
+           return !KF || KF > IF.length ? FF : IF[KF - 1]
+         }))), FF
+       }
+       languageDataAt(FF, cF) {
+         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           KF = [];
+         for (let sF of this.facet(Gc))
+           for (let AF of sF(this, cF, IF)) Object.prototype.hasOwnProperty.call(AF, FF) && KF.push(AF[FF]);
```

#### 173. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16061-L16089` → after: `L1600-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1600-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1600-L1618) · [Before (L16061-L16089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16061-L16089)

```diff
-       return ds
-     }
- 
-     function yj(ss, ds, xs) {
-       if (ss.readOnly) return !1;
-       let fs = [],
-         Bs = [];
-       for (let Gs of Tj(ss)) {
-         if (xs ? Gs.to == ss.doc.length : 0 == Gs.from) continue;
-         let ds = ss.doc.lineAt(xs ? Gs.to + 1 : Gs.from - 1),
-           Xs = ds.length + 1;
-         if (xs) {
-           fs.push({
-             from: Gs.to,
-             to: ds.to
-           }, {
- ... (13 more removed lines; see GitHub link above)
+       charCategorizer(FF) {
+         let cF = this.languageDataAt("wordChars", FF);
+         return Pc(cF.length ? cF[0] : "")
+       }
+       wordAt(FF) {
+         let {
+           text: cF,
+           from: IF,
+           length: KF
+         } = this.doc.lineAt(FF), sF = this.charCategorizer(FF), AF = FF - IF, uF = FF - IF;
+         for (; AF > 0;) {
+           let FF = eF(cF, AF, !1);
+           if (sF(cF.slice(FF, AF)) != xc.Word) break;
+           AF = FF
+         }
+         for (; uF < KF;) {
+ ... (3 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16120-L16162` → after: `L1624-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1624-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1624-L1635) · [Before (L16120-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16120-L16162)

```diff
-     function Aj(ss) {
-       return ds => {
-         let {
-           state: xs,
-           dispatch: fs
-         } = ds;
-         if (xs.readOnly) return !1;
-         let Bs = xs.changeByRange((ds => {
-           let {
-             from: fs,
-             to: Bs
-           } = ds, Gs = xs.doc.lineAt(fs), Xs = !ss && fs == Bs && function(ss, ds) {
-             if (/\(\)|\[\]|\{\}/.test(ss.sliceDoc(ds - 1, ds + 1))) return {
-               from: ds,
-               to: ds
-             };
- ... (27 more removed lines; see GitHub link above)
+     function dc(FF, cF) {
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         KF = {};
+       for (let sF of FF)
+         for (let FF of Object.keys(sF)) {
+           let cF = sF[FF],
+             AF = KF[FF];
+           if (void 0 === AF) KF[FF] = cF;
+           else if (AF === cF || void 0 === cF);
+           else {
+             if (!Object.hasOwnProperty.call(IF, FF)) throw new Error("Config merge conflict for field " + FF);
+             KF[FF] = IF[FF](AF, cF)
```

#### 175. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16164-L16168` → after: `L1637-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1637-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1637-L1669) · [Before (L16164-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16164-L16168)

```diff
-         }));
-         return fs(xs.update(Bs, {
-           scrollIntoView: !0,
-           userEvent: "input"
-         })), !0
+         }
+       for (let sF in cF) void 0 === KF[sF] && (KF[sF] = cF[sF]);
+       return KF
+     }
+     Tc.allowMultipleSelections = kc, Tc.tabSize = nF.define({
+       combine: FF => FF.length ? FF[0] : 4
+     }), Tc.lineSeparator = Qc, Tc.readOnly = Jc, Tc.phrases = nF.define({
+       compare(FF, cF) {
+         let IF = Object.keys(FF),
+           KF = Object.keys(cF);
+         return IF.length == KF.length && IF.every((IF => FF[IF] == cF[IF]))
+       }
+     }), Tc.languageData = Gc, Tc.changeFilter = Yc, Tc.transactionFilter = zc, Tc.transactionExtender = Bc, uc.reconfigure = Rc.define();
+     class Xc {
+       eq(FF) {
+         return this == FF
+ ... (17 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16173-L16178` → after: `L1674-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1674-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1674-L1713) · [Before (L16173-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16173-L16178)

```diff
-       let xs = -1;
-       return ss.changeByRange((fs => {
-         let Bs = [];
-         for (let Ys = fs.from; Ys <= fs.to;) {
-           let Gs = ss.doc.lineAt(Ys);
-           Gs.number > xs && (fs.empty || fs.to > Gs.from) && (ds(Gs, Bs, fs), xs = Gs.number), Ys = Gs.to + 1
+       return FF.from - cF.from || FF.value.startSide - cF.value.startSide
+     }
+     class Oc {
+       constructor(FF, cF, IF, KF) {
+         this.from = FF, this.to = cF, this.value = IF, this.uoF = KF
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           sF = IF ? this.to : this.from;
+         for (let AF = KF, uF = sF.length;;) {
+           if (AF == uF) return AF;
+           let KF = AF + uF >> 1,
+             iF = sF[KF] - FF || (IF ? this.value[KF].endSide : this.value[KF].startSide) - cF;
+ ... (24 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16182-L16183` → after: `L1716-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1716-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1716-L1717) · [Before (L16182-L16183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16182-L16183)

```diff
-           changes: Bs,
-           range: Ys.j.range(Gs.mapPos(fs.anchor, 1), Gs.mapPos(fs.head, 1))
+           mapped: IF.length ? new Oc(KF, sF, IF, uF) : null,
+           pos: AF
```

#### 178. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16185` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1719) · [Before (L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16185)

```diff
-       }))
+       }
```

#### 179. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16187-L16201` → after: `L1721-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1721-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1721-L1741) · [Before (L16187-L16201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16187-L16201)

```diff
-     const aj = ss => {
-         let {
-           state: ds,
-           dispatch: xs
-         } = ss;
-         return !ds.readOnly && (xs(ds.update(zj(ds, ((ss, xs) => {
-           xs.push({
-             from: ss.from,
-             insert: ds.facet(rs.ab)
-           })
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       lj = ss => {
+     class Uc {
+       constructor(FF, cF, IF, KF) {
+         this.chunkPos = FF, this.chunk = cF, this.nextLayer = IF, this.uoF = KF
+       }
+       static create(FF, cF, IF, KF) {
+         return new Uc(FF, cF, IF, KF)
+       }
+       get length() {
+         let FF = this.chunk.length - 1;
+         return FF < 0 ? 0 : Math.max(this.chunkEnd(FF), this.nextLayer.length)
+       }
+       get size() {
+         if (this.dG) return 0;
+         let FF = this.nextLayer.size;
+         for (let cF of this.chunk) FF += cF.value.length;
+         return FF
+ ... (5 more added lines; see GitHub link above)
```

#### 180. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16203-L16592` → after: `L1743-L1763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1743-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1743-L1763) · [Before (L16203-L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16203-L16592)

```diff
-           state: ds,
-           dispatch: xs
-         } = ss;
-         return !ds.readOnly && (xs(ds.update(zj(ds, ((ss, xs) => {
-           let fs = /^\s*/.exec(ss.text)[0];
-           if (!fs) return;
-           let Bs = (0, Ys.U)(fs, ds.tabSize),
-             Gs = 0,
-             Xs = (0, rs._)(ds, Math.max(0, Bs - (0, rs.Q)(ds)));
-           for (; Gs < fs.length && Gs < Xs.length && fs.charCodeAt(Gs) == Xs.charCodeAt(Gs);) Gs++;
-           xs.push({
-             from: ss.from + Gs,
-             to: ss.from + fs.length,
-             insert: Xs.slice(Gs)
-           })
-         })), {
- ... (374 more removed lines; see GitHub link above)
+           add: cF = [],
+           sort: IF = !1,
+           filterFrom: KF = 0,
+           filterTo: sF = this.length
+         } = FF, AF = FF.filter;
+         if (0 == cF.length && !AF) return this;
+         if (IF && (cF = cF.slice().sort(Hc)), this.dG) return cF.length ? Uc.of(cF) : this;
+         let uF = new nc(this, null, -1).goto(0),
+           iF = 0,
+           bF = [],
+           oF = new hc;
+         for (; uF.value || iF < cF.length;)
+           if (iF < cF.length && (uF.from - cF[iF].from || uF.startSide - cF[iF].value.startSide) >= 0) {
+             let FF = cF[iF++];
+             oF.addInner(FF.from, FF.to, FF.value) || bF.push(FF)
+           } else 1 == uF.rangeIndex && uF.chunkIndex < this.chunk.length && (iF == cF.length || this.chunkEnd(uF.chunkIndex) < cF[iF].from) && (!AF || KF > this.chunkEnd(uF.chunkIndex) || sF < this.chunkPos[uF.chunkIndex]) && oF.addChunk(this.chunkPos[uF.chunkIndex], this.chunk[u … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 181. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16594-L16646` → after: `L1765-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1765-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1765-L1782) · [Before (L16594-L16646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16594-L16646)

```diff
-       }, {
-         key: "Ctrl-Alt-h",
-         run: Uj
-       }, {
-         key: "Ctrl-o",
-         run: ss => {
-           let {
-             state: ds,
-             dispatch: xs
-           } = ss;
-           if (ds.readOnly) return !1;
-           let fs = ds.changeByRange((ss => ({
-             changes: {
-               from: ss.from,
-               to: ss.to,
-               insert: Ys.H.of(["", ""])
- ... (37 more removed lines; see GitHub link above)
+       }
+       map(FF) {
+         if (FF.empty || this.dG) return this;
+         let cF = [],
+           IF = [],
+           KF = -1;
+         for (let AF = 0; AF < this.chunk.length; AF++) {
+           let sF = this.chunkPos[AF],
+             uF = this.chunk[AF],
+             iF = FF.touchesRange(sF, sF + uF.length);
+           if (!1 === iF) KF = Math.max(KF, uF.uoF), cF.push(uF), IF.push(FF.mapPos(sF));
+           else if (!0 === iF) {
+             let {
+               mapped: AF,
+               pos: iF
+             } = uF.map(sF, FF);
+ ... (2 more added lines; see GitHub link above)
```

#### 182. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16648-L16768` → after: `L1784-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1784-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1784-L1792) · [Before (L16648-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16648-L16768)

```diff
-       }, {
-         key: "Ctrl-v",
-         run: Gj
-       }].map((ss => ({
-         mac: ss.key,
-         run: ss.run,
-         shift: ss.shift
-       }))))),
-       mj = {
-         key: "Tab",
-         run: aj,
-         shift: lj
-       };
-     var Ij = xs(56110),
-       Qj = xs(56058),
-       kj = xs(56118),
- ... (105 more removed lines; see GitHub link above)
+         let sF = this.nextLayer.map(FF);
+         return 0 == cF.length ? sF : new Uc(IF, cF, sF || Uc.empty, KF)
+       }
+       between(FF, cF, IF) {
+         if (!this.dG) {
+           for (let KF = 0; KF < this.chunk.length; KF++) {
+             let sF = this.chunkPos[KF],
+               AF = this.chunk[KF];
+             if (cF >= sF && FF <= sF + AF.length && !1 === AF.between(sF, FF - sF, cF - sF, IF)) return
```

#### 183. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16830-L16835` → after: `L1797-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1797-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1797-L1799) · [Before (L16830-L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16830-L16835)

```diff
-     }, {
-       dark: !1
-     });
-     class Ld {
-       constructor(ss, ds) {
-         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = ds, this.timeoutMS = ds, this.callbacks.push(ss)
+       iter() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return Zc.from([this]).goto(FF)
```

#### 184. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16837-L16847` → after: `L1801-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1801-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1801-L1831) · [Before (L16837-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16837-L16847)

```diff
-       zE() {
-         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
-           this.isTimeExhausted = !0;
-           var ss = this.callbacks.slice();
-           this.callbacks.length = 0, ss.forEach((ss => {
-             try {
-               ss()
-             } catch (ds) {
-               console.error("TimeoutLatch callback error:", ds)
-             }
-           }))
+       get dG() {
+         return this.nextLayer == this
+       }
+       static iter(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return Zc.from(FF).goto(cF)
+       }
+       static compare(FF, cF, IF, KF) {
+         let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+           AF = FF.filter((FF => FF.uoF > 0 || !FF.dG && FF.uoF >= sF)),
+           uF = cF.filter((FF => FF.uoF > 0 || !FF.dG && FF.uoF >= sF)),
+           iF = mc(AF, uF, IF),
+           bF = new Nc(AF, iF, sF),
+           oF = new Nc(uF, iF, sF);
+         IF.iterGaps(((FF, cF, IF) => wc(bF, FF, oF, cF, IF, KF))), IF.empty && 0 == IF.length && wc(bF, 0, oF, 0, 0, KF)
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16850-L16851` → after: `L1834-L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1834-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1834-L1847) · [Before (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16850-L16851)

```diff
-       cancel() {
-         this.isCancelled = !0, this.callbacks.length = 0
+       static spans(FF, cF, IF, KF) {
+         let sF = new Nc(FF, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(cF),
+           AF = cF,
+           uF = sF.openStart;
+         for (;;) {
+           let FF = Math.min(sF.to, IF);
+           if (sF.point) {
+             let IF = sF.activeForPoint(sF.to),
+               iF = sF.pointFrom < cF ? IF.length + 1 : sF.point.startSide < 0 ? IF.length : Math.min(IF.length, uF);
+             KF.point(AF, FF, sF.point, IF, iF, sF.pointRank), uF = Math.min(sF.openEnd(FF), IF.length)
+           } else FF > AF && (KF.span(AF, FF, sF.active, uF), uF = sF.openEnd(FF));
+           if (sF.to > IF) return uF + (sF.point && sF.to > IF ? 1 : 0);
+           AF = sF.to, sF.next()
+         }
```

#### 186. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16853-L16854` → after: `L1849-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1849-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1849-L1861) · [Before (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16853-L16854)

```diff
-       reset() {
-         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
+       static of (FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           IF = new hc;
+         for (let KF of FF instanceof lc ? [FF] : cF ? function(FF) {
+             if (FF.length > 1)
+               for (let cF = FF[0], IF = 1; IF < FF.length; IF++) {
+                 let KF = FF[IF];
+                 if (Hc(cF, KF) > 0) return FF.slice().sort(Hc);
+                 cF = KF
+               }
+             return FF
+           }(FF) : FF) IF.add(KF.from, KF.to, KF.value);
+         return IF.finish()
```

#### 187. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16856-L16857` → after: `L1863-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1863-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1863-L1868) · [Before (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16856-L16857)

```diff
-       get isDone() {
-         return this.isCancelled || this.isTimeExhausted
+       static join(FF) {
+         if (!FF.length) return Uc.empty;
+         let cF = FF[FF.length - 1];
+         for (let IF = FF.length - 2; IF >= 0; IF--)
+           for (let KF = FF[IF]; KF != Uc.empty; KF = KF.nextLayer) cF = new Uc(KF.chunkPos, KF.chunk, cF, Math.max(KF.uoF, cF.uoF));
+         return cF
```

#### 188. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16862` → after: `L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1877) · [Before (L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16862)

```diff
-         this.interval = null, this.latches = new Set
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.uoF = -1, this.setMaxPoint = -1, this.nextLayer = null
```

#### 189. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16864-L16865` → after: `L1879-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1879-L1880) · [Before (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16864-L16865)

```diff
-       add(ss) {
-         this.latches.add(ss), this.start()
+       add(FF, cF, IF) {
+         this.addInner(FF, cF, IF) || (this.nextLayer || (this.nextLayer = new hc)).add(FF, cF, IF)
```

#### 190. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16867-L16868` → after: `L1882-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1882-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1882-L1885) · [Before (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16867-L16868)

```diff
-       remove(ss) {
-         this.latches.delete(ss), 0 === this.latches.size && this.stop()
+       addInner(FF, cF, IF) {
+         let KF = FF - this.lastTo || IF.startSide - this.last.endSide;
+         if (KF <= 0 && (FF - this.lastFrom || IF.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+         return !(KF < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = FF), this.from.push(FF - this.chunkStart), this.to.push(cF - this.chunkStart), this.last = IF, this.lastFrom = FF, this.lastTo = cF, this.value.push(IF), IF.poi … [truncated]
```

#### 191. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16870-L16875` → after: `L1887-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1887-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1887-L1894) · [Before (L16870-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16870-L16875)

```diff
-       start() {
-         null === this.interval && (this.interval = setInterval((() => {
-           this.latches.forEach((ss => {
-             ss.zE(), ss.isDone && this.remove(ss)
-           }))
-         }), 1))
+       addChunk(FF, cF) {
+         if ((FF - this.lastTo || cF.value[0].startSide - this.last.endSide) < 0) return !1;
+         this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, cF.uoF), this.chunks.push(cF), this.chunkPos.push(FF);
+         let IF = cF.value.length - 1;
+         return this.last = cF.value[IF], this.lastFrom = cF.from[IF] + FF, this.lastTo = cF.to[IF] + FF, !0
+       }
+       finish() {
+         return this.finishInner(Uc.empty)
```

#### 192. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16877-L16878` → after: `L1896-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1896-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1896-L1899) · [Before (L16877-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16877-L16878)

```diff
-       stop() {
-         null !== this.interval && (clearInterval(this.interval), this.interval = null)
+       finishInner(FF) {
+         if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return FF;
+         let cF = Uc.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(FF) : FF, this.setMaxPoint);
+         return this.from = null, cF
```

#### 193. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16885-L16971` → after: `L1903-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1903-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1903-L1911) · [Before (L16885-L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16885-L16971)

```diff
-     function ud(ss) {
-       var {
-         value: ds,
-         selection: xs,
-         onChange: fs,
-         onStatistics: Bs,
-         onCreateEditor: rs,
-         onUpdate: Es,
-         extensions: qs = pd,
-         autoFocus: Ns,
-         theme: Ks = "light",
-         height: ws = null,
-         minHeight: Ls = null,
-         maxHeight: Vs = null,
-         width: Fs = null,
-         minWidth: is = null,
- ... (71 more removed lines; see GitHub link above)
+     function mc(FF, cF, IF) {
+       let KF = new Map;
+       for (let AF of FF)
+         for (let FF = 0; FF < AF.chunk.length; FF++) AF.chunk[FF].uoF <= 0 && KF.set(AF.chunk[FF], AF.chunkPos[FF]);
+       let sF = new Set;
+       for (let AF of cF)
+         for (let FF = 0; FF < AF.chunk.length; FF++) {
+           let cF = KF.get(AF.chunk[FF]);
+           null == cF || (IF ? IF.mapPos(cF) : cF) != AF.chunkPos[FF] || (null === IF || void 0 === IF ? void 0 : IF.touchesRange(cF, cF + AF.chunk[FF].length)) || sF.add(AF.chunk[FF])
```

#### 194. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16973-L16997` → after: `L1913-L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1913-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1913-L1934) · [Before (L16973-L16997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16973-L16997)

```diff
-         return !1 === xs && Es.push(Xs.j.editable.of(!1)), fs && Es.push(Ys.n.readOnly.of(!0)), [...Es]
-       }({
-         theme: Ks,
-         editable: us,
-         readOnly: gs,
-         placeholder: ps,
-         indentWithTab: es,
-         basicSetup: Rs
-       }), as = [As, Cs, ...zs];
-       return Es && "function" === typeof Es && as.push(Xs.j.updateListener.of(Es)), as = as.concat(qs), (0, Gs.useLayoutEffect)((() => {
-         if (Ws && !Us) {
-           var ss = {
-               doc: ds,
-               selection: xs,
-               extensions: as
-             },
- ... (9 more removed lines; see GitHub link above)
+       return sF
+     }
+     class nc {
+       constructor(FF, cF, IF) {
+         let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = FF, this.skip = cF, this.ioF = IF, this.rank = KF
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       get endSide() {
+         return this.value ? this.value.endSide : 0
+       }
+       goto(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(FF, cF, !1), this
+ ... (6 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L16999-L17000` → after: `L1936-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1936-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1936-L1938) · [Before (L16999-L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L16999-L17000)

```diff
-         return () => {
-           Hs && (Ts(void 0), vs(void 0))
+         if (this.chunkIndex < this.layer.chunk.length) {
+           let KF = this.layer.chunk[this.chunkIndex].findIndex(FF - this.layer.chunkPos[this.chunkIndex], cF, !0);
+           (!IF || this.rangeIndex < KF) && this.setRangeIndex(KF)
```

#### 196. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17002-L17026` → after: `L1940-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1940-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1940-L1954) · [Before (L17002-L17026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17002-L17026)

```diff
-       }), [Ws, Us]), (0, Gs.useEffect)((() => {
-         ss.container && cs(ss.container)
-       }), [ss.container]), (0, Gs.useEffect)((() => () => {
-         Hs && (Hs.destroy(), vs(void 0)), ys.current && (ys.current.cancel(), ys.current = null)
-       }), [Hs]), (0, Gs.useEffect)((() => {
-         Ns && Hs && Hs.focus()
-       }), [Ns, Hs]), (0, Gs.useEffect)((() => {
-         Hs && Hs.dispatch({
-           effects: Ys.F.reconfigure.of(as)
-         })
-       }), [Ks, qs, ws, Ls, Vs, Fs, is, Os, ps, us, gs, es, Rs, fs, Es]), (0, Gs.useEffect)((() => {
-         if (void 0 !== ds) {
-           var ss = Hs ? Hs.state.doc.toString() : "";
-           if (Hs && ds !== ss) {
-             var xs = () => {
-               Hs && ds !== Hs.state.doc.toString() && Hs.dispatch({
- ... (9 more removed lines; see GitHub link above)
+         this.next()
+       }
+       forward(FF, cF) {
+         (this.to - FF || this.endSide - cF) < 0 && this.gotoInner(FF, cF, !0)
+       }
+       next() {
+         for (;;) {
+           if (this.chunkIndex == this.layer.chunk.length) {
+             this.from = this.to = 1e9, this.value = null;
+             break
+           } {
+             let FF = this.layer.chunkPos[this.chunkIndex],
+               cF = this.layer.chunk[this.chunkIndex],
+               IF = FF + cF.from[this.rangeIndex];
+             if (this.from = IF, this.to = FF + cF.to[this.rangeIndex], this.value = cF.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.ioF < 0 || this.value.point && this.to - this.from >= this.ioF) break
```

#### 197. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17029-L17035` → after: `L1957-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1957-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1957-L1969) · [Before (L17029-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17029-L17035)

```diff
-       }), [ds, Hs]), {
-         state: Us,
-         setState: Ts,
-         view: Hs,
-         setView: vs,
-         container: Ws,
-         setContainer: cs
+       }
+       setRangeIndex(FF) {
+         if (FF == this.layer.chunk[this.chunkIndex].value.length) {
+           if (this.chunkIndex++, this.skip)
+             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
+           this.rangeIndex = 0
+         } else this.rangeIndex = FF
+       }
+       nextChunk() {
+         this.chunkIndex++, this.rangeIndex = 0, this.next()
+       }
+       compare(FF) {
+         return this.from - FF.from || this.startSide - FF.startSide || this.rank - FF.rank || this.to - FF.to || this.endSide - FF.endSide
```

#### 198. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17038-L17123` → after: `L1972-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L1972-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L1972-L2003) · [Before (L17038-L17123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17038-L17123)

```diff
-     var gd = xs(1518),
-       ed = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly",  … [truncated]
-       Rd = (0, Gs.forwardRef)(((ss, ds) => {
-         var {
-           className: xs,
-           value: Ys = "",
-           selection: Xs,
-           extensions: rs = [],
-           onChange: Es,
-           onStatistics: qs,
-           onCreateEditor: Ns,
-           onUpdate: Ks,
-           autoFocus: ws,
-           theme: Ls = "light",
-           height: Vs,
-           minHeight: Fs,
- ... (70 more removed lines; see GitHub link above)
+     class Zc {
+       constructor(FF) {
+         this.heap = FF
+       }
+       static from(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           KF = [];
+         for (let sF = 0; sF < FF.length; sF++)
+           for (let AF = FF[sF]; !AF.dG; AF = AF.nextLayer) AF.uoF >= IF && KF.push(new nc(AF, cF, IF, sF));
+         return 1 == KF.length ? KF[0] : new Zc(KF)
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       goto(FF) {
+ ... (16 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17130-L17135` → after: `L2008-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2008-L2013) · [Before (L17130-L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17130-L17135)

```diff
-       if ("string" == typeof ds) ss.appendChild(document.createTextNode(ds));
-       else if (null == ds);
-       else if (null != ds.nodeType) ss.appendChild(ds);
-       else {
-         if (!Array.isArray(ds)) throw new RangeError("Unsupported child node: " + ds);
-         for (var xs = 0; xs < ds.length; xs++) Bs(ss, ds[xs])
+       for (let IF = FF[cF];;) {
+         let KF = 1 + (cF << 1);
+         if (KF >= FF.length) break;
+         let sF = FF[KF];
+         if (KF + 1 < FF.length && sF.compare(FF[KF + 1]) >= 0 && (sF = FF[KF + 1], KF++), IF.compare(sF) < 0) break;
+         FF[KF] = IF, FF[cF] = sF, cF = KF
```

#### 200. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17150-L17174` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2017-L2018) · [Before (L17150-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17150-L17174)

```diff
-       constructor(ss, ds) {
-         this.rules = [];
-         let {
-           finish: xs
-         } = ds || {};
- 
-         function fs(ss) {
-           return /^@/.test(ss) ? [ss] : ss.split(/,\s*/)
-         }
- 
-         function Bs(ss, ds, Gs, Ys) {
-           let Xs = [],
-             rs = /^@(\w+)\b/.exec(ss[0]),
-             Es = rs && "keyframes" == rs[1];
-           if (rs && null == ds) return Gs.push(ss[0] + ";");
-           for (let xs in ds) {
- ... (9 more removed lines; see GitHub link above)
+       constructor(FF, cF, IF) {
+         this.ioF = IF, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Zc.from(FF, cF, IF)
```

#### 201. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17176-L17177` → after: `L2020-L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2020-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2020-L2022) · [Before (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17176-L17177)

```diff
-       getRules() {
-         return this.rules.join("\n")
+       goto(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(FF, cF), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = FF, this.endSide = cF, this.openStart = -1, this.next(), this
```

#### 202. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17179-L17181` → after: `L2024-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2024-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2024-L2026) · [Before (L17179-L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17179-L17181)

```diff
-       static newName() {
-         let ss = Gs[fs] || 1;
-         return Gs[fs] = ss + 1, "\u037c" + ss.toString(36)
+       forward(FF, cF) {
+         for (; this.minActive > -1 && (this.activeTo[this.minActive] - FF || this.active[this.minActive].endSide - cF) < 0;) this.removeActive(this.minActive);
+         this.cursor.forward(FF, cF)
```

#### 203. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17183-L17186` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2028-L2029) · [Before (L17183-L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17183-L17186)

```diff
-       static mount(ss, ds, xs) {
-         let fs = ss[Bs],
-           Gs = xs && xs.nonce;
-         fs ? Gs && fs.setNonce(Gs) : fs = new rs(ss, Gs), fs.mount(Array.isArray(ds) ? ds : [ds], ss)
+       removeActive(FF) {
+         gc(this.active, FF), gc(this.activeTo, FF), gc(this.activeRank, FF), this.minActive = vc(this.active, this.activeTo)
```

#### 204. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17188-L17199` → after: `L2031-L2039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2031-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2031-L2039) · [Before (L17188-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17188-L17199)

```diff
-     }
-     let Xs = new Map;
-     class rs {
-       constructor(ss, ds) {
-         let xs = ss.ownerDocument || ss,
-           fs = xs.defaultView;
-         if (!ss.head && ss.adoptedStyleSheets && fs.CSSStyleSheet) {
-           let ds = Xs.get(xs);
-           if (ds) return ss[Bs] = ds;
-           this.sheet = new fs.CSSStyleSheet, Xs.set(xs, this)
-         } else this.styleTag = xs.createElement("style"), ds && this.styleTag.setAttribute("nonce", ds);
-         this.modules = [], ss[Bs] = this
+       addActive(FF) {
+         let cF = 0,
+           {
+             value: IF,
+             to: KF,
+             rank: sF
+           } = this.cursor;
+         for (; cF < this.activeRank.length && (sF - this.activeRank[cF] || KF - this.activeTo[cF]) > 0;) cF++;
+         Wc(this.active, cF, IF), Wc(this.activeTo, cF, KF), Wc(this.activeRank, cF, sF), FF && Wc(FF, cF, this.cursor.from), this.minActive = vc(this.active, this.activeTo)
```

#### 205. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17201-L17210` → after: `L2041-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2041-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2041-L2053) · [Before (L17201-L17210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17201-L17210)

```diff
-       mount(ss, ds) {
-         let xs = this.sheet,
-           fs = 0,
-           Bs = 0;
-         for (let Gs = 0; Gs < ss.length; Gs++) {
-           let ds = ss[Gs],
-             Ys = this.modules.indexOf(ds);
-           if (Ys < Bs && Ys > -1 && (this.modules.splice(Ys, 1), Bs--, Ys = -1), -1 == Ys) {
-             if (this.modules.splice(Bs++, 0, ds), xs)
-               for (let ss = 0; ss < ds.rules.length; ss++) xs.insertRule(ds.rules[ss], fs++)
+       next() {
+         let FF = this.to,
+           cF = this.point;
+         this.point = null;
+         let IF = this.openStart < 0 ? [] : null;
+         for (;;) {
+           let KF = this.minActive;
+           if (KF > -1 && (this.activeTo[KF] - this.cursor.from || this.active[KF].endSide - this.cursor.startSide) < 0) {
+             if (this.activeTo[KF] > FF) {
+               this.to = this.activeTo[KF], this.endSide = this.active[KF].endSide;
+               break
+             }
+             this.removeActive(KF), IF && gc(IF, KF)
```

#### 206. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17212-L17213` → after: `L2055-L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2055-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2055-L2071) · [Before (L17212-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17212-L17213)

```diff
-             for (; Bs < Ys;) fs += this.modules[Bs++].rules.length;
-             fs += ds.rules.length, Bs++
+             if (!this.cursor.value) {
+               this.to = this.endSide = 1e9;
+               break
+             }
+             if (this.cursor.from > FF) {
+               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
+               break
+             } {
+               let FF = this.cursor.value;
+               if (FF.point) {
+                 if (!(cF && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
+                   this.point = FF, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = FF.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
+                   break
+                 }
+                 this.cursor.next()
+               } else this.addActive(IF), this.cursor.next()
+ ... (1 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17216-L17222` → after: `L2074-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2074-L2076) · [Before (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17216-L17222)

```diff
-         if (xs) ds.adoptedStyleSheets.indexOf(this.sheet) < 0 && (ds.adoptedStyleSheets = [this.sheet, ...ds.adoptedStyleSheets]);
-         else {
-           let ss = "";
-           for (let ds = 0; ds < this.modules.length; ds++) ss += this.modules[ds].getRules() + "\n";
-           this.styleTag.textContent = ss;
-           let xs = ds.head || ds;
-           this.styleTag.parentNode != xs && xs.insertBefore(this.styleTag, xs.firstChild)
+         if (IF) {
+           this.openStart = 0;
+           for (let cF = IF.length - 1; cF >= 0 && IF[cF] < FF; cF--) this.openStart++
```

#### 208. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L17225-L17226` → after: `L2079-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L2079-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/647.js#L2079-L2143) · [Before (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/647.js#L17225-L17226)

```diff
-       setNonce(ss) {
-         this.styleTag && this.styleTag.getAttribute("nonce") != ss && this.styleTag.setAttribute("nonce", ss)
+       activeForPoint(FF) {
+         if (!this.active.length) return this.active;
+         let cF = [];
+         for (let IF = this.active.length - 1; IF >= 0 && !(this.activeRank[IF] < this.pointRank); IF--)(this.activeTo[IF] > FF || this.activeTo[IF] == FF && this.active[IF].endSide >= this.point.endSide) && cF.push(this.active[IF]);
+         return cF.reverse()
+       }
+       openEnd(FF) {
+         let cF = 0;
+         for (let IF = this.activeTo.length - 1; IF >= 0 && this.activeTo[IF] > FF; IF--) cF++;
+         return cF
+       }
+     }
+ 
+     function wc(FF, cF, IF, KF, sF, AF) {
+       FF.goto(cF), IF.goto(KF);
+       let uF = KF + sF,
+ ... (49 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/648.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/648.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd)

#### 1. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L4-L102` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L4) · [Before (L4-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L4-L102)

```diff
-   56060: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Oj,
-       g: () => Ts,
-       ChangeSet: () => ys,
-       i: () => vj,
-       j: () => ms,
-       n: () => Zj,
-       r: () => ks,
-       s: () => Us,
-       w: () => Bj,
-       A: () => mj,
-       x: () => Ij,
-       B: () => Aj,
-       F: () => gj,
-       G: () => sj,
- ... (83 more removed lines; see GitHub link above)
+   56045: FF => {
```

#### 2. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L104` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L6-L7) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L104)

```diff
-       return ss < 65536 ? 1 : 2
+       var cF = new Error("Cannot find module '" + FF + "'");
+       throw cF.code = "MODULE_NOT_FOUND", cF
```

#### 3. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L106-L430` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L9-L14) · [Before (L106-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L106-L430)

```diff
-     class Vs {
-       lineAt(ss) {
-         if (ss < 0 || ss > this.length) throw new RangeError(`Invalid position ${ss} in document of length ${this.length}`);
-         return this.lineInner(ss, !1, 1, 0)
-       }
-       line(ss) {
-         if (ss < 1 || ss > this.lines) throw new RangeError(`Invalid line number ${ss} in ${this.lines}-line document`);
-         return this.lineInner(ss, !0, 1, 0)
-       }
-       replace(ss, ds, xs) {
-         [ss, ds] = Ss(this, ss, ds);
-         let fs = [];
-         return this.decompose(0, ss, fs, 2), xs.length && xs.decompose(0, xs.length, fs, 3), this.decompose(ds, this.length, fs, 1), is.from(fs, this.length - (ds - ss) + xs.length)
-       }
-       append(ss) {
-         return this.replace(this.length, this.length, ss)
- ... (309 more removed lines; see GitHub link above)
+     cF.keys = () => [], cF.resolve = cF, cF.id = 56045, FF.exports = cF
+   },
+   56112: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => KF,
+       e: () => sF
```

#### 4. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L432-L983` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L16-L19) · [Before (L432-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L432-L983)

```diff
-     class Rs {
-       constructor(ss, ds, xs, fs) {
-         this.from = ss, this.to = ds, this.number = xs, this.text = fs
-       }
-       get length() {
-         return this.to - this.from
-       }
-     }
- 
-     function Ss(ss, ds, xs) {
-       return [ds = Math.max(0, Math.min(ss.length, ds)), Math.max(ds, Math.min(ss.length, xs))]
-     }
- 
-     function bs(ss, ds) {
-       return rs(ss, ds, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
- ... (536 more removed lines; see GitHub link above)
+     const KF = "Sends one question to the AI",
+       sF = {
+         title: KF,
+         "data-asks-ai": !0
```

#### 5. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L985-L1090` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L21-L24) · [Before (L985-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L985-L1090)

```diff
-       of(ss) {
-         return new ns([], this, 0, ss)
-       }
-       compute(ss, ds) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new ns(ss, this, 1, ds)
-       }
-       computeN(ss, ds) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new ns(ss, this, 2, ds)
-       }
-       from(ss, ds) {
-         return ds || (ds = ss => ss), this.compute([ss], (xs => ds(xs.field(ss))))
-       }
-     }
- 
- ... (90 more removed lines; see GitHub link above)
+   },
+   56013: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => KF
```

#### 6. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1092-L1133` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L26-L35) · [Before (L1092-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1092-L1133)

```diff
-     class sj {
-       constructor(ss, ds, xs, fs, Bs) {
-         this.id = ss, this.createF = ds, this.updateF = xs, this.compareF = fs, this.spec = Bs, this.provides = void 0
-       }
-       static define(ss) {
-         let ds = new sj(Qs++, ss.create, ss.update, ss.compare || ((ss, ds) => ss === ds), ss);
-         return ss.provide && (ds.provides = ss.provide(ds)), ds
-       }
-       create(ss) {
-         let ds = ss.facet(Ds).find((ss => ss.field == this));
-         return ((null === ds || void 0 === ds ? void 0 : ds.create) || this.createF)(ss)
-       }
-       slot(ss) {
-         let ds = ss[this.id] >> 1;
-         return {
-           create: ss => (ss.values[ds] = this.create(ss), 1),
- ... (26 more removed lines; see GitHub link above)
+     const KF = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 7. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1135-L1189` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L37-L41) · [Before (L1135-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1135-L1189)

```diff
-     function Jj(ss) {
-       return ds => new Gj(ds, ss)
-     }
-     const Bj = {
-       highest: Jj(0),
-       high: Jj(fj),
-       default: Jj(xj),
-       low: Jj(dj),
-       lowest: Jj(jj)
-     };
-     class Gj {
-       constructor(ss, ds) {
-         this.inner = ss, this.prec = ds
-       }
-     }
-     class Yj {
- ... (39 more removed lines; see GitHub link above)
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 8. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1191-L1238` → after: `L43-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L43-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L43-L1862) · [Before (L1191-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1191-L1238)

```diff
-             function Gs(ss, Ys) {
-               let Xs = Bs.get(ss);
-               if (null != Xs) {
-                 if (Xs <= Ys) return;
-                 let ds = fs[Xs].indexOf(ss);
-                 ds > -1 && fs[Xs].splice(ds, 1), ss instanceof Xj && xs.delete(ss.compartment)
-               }
-               if (Bs.set(ss, Ys), Array.isArray(ss))
-                 for (let ds of ss) Gs(ds, Ys);
-               else if (ss instanceof Xj) {
-                 if (xs.has(ss.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
-                 let fs = ds.get(ss.compartment) || ss.inner;
-                 xs.set(ss.compartment, fs), Gs(fs, Ys)
-               } else if (ss instanceof Gj) Gs(ss.inner, ss.prec);
-               else if (ss instanceof sj) fs[Ys].push(ss), ss.provides && Gs(ss.provides, Ys);
-               else if (ss instanceof ns) fs[Ys].push(ss), ss.facet.extensions && Gs(ss.facet.extensions, xj);
- ... (32 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (1804 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1240-L1249` → after: `L1864-L2229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L1864-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L1864-L2229) · [Before (L1240-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1240-L1249)

```diff
-     function Ej(ss, ds) {
-       if (1 & ds) return 2;
-       let xs = ds >> 1,
-         fs = ss.status[xs];
-       if (4 == fs) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & fs) return fs;
-       ss.status[xs] = 4;
-       let Bs = ss.computeSlot(ss, ss.config.dynamicSlots[xs]);
-       return ss.status[xs] = 2 | Bs
-     }
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (350 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1251-L1345` → after: `L2231-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2231-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2231-L2273) · [Before (L1251-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1251-L1345)

```diff
-     function qj(ss, ds) {
-       return 1 & ds ? ss.config.staticValues[ds >> 1] : ss.values[ds >> 1]
-     }
-     const Nj = ks.define(),
-       Kj = ks.define({
-         combine: ss => ss.some((ss => ss)),
-         static: !0
-       }),
-       wj = ks.define({
-         combine: ss => ss.length ? ss[0] : void 0,
-         static: !0
-       }),
-       Lj = ks.define(),
-       Vj = ks.define(),
-       Fj = ks.define(),
-       ij = ks.define({
- ... (79 more removed lines; see GitHub link above)
+ 	}
+ 	/** Game API */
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
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1347-L1357` → after: `L2275-L2278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2275-L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2275-L2278) · [Before (L1347-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1347-L1357)

```diff
-     function Rj(ss, ds) {
-       let xs = [];
-       for (let fs = 0, Bs = 0;;) {
-         let Gs, Ys;
-         if (fs < ss.length && (Bs == ds.length || ds[Bs] >= ss[fs])) Gs = ss[fs++], Ys = ss[fs++];
-         else {
-           if (!(Bs < ds.length)) return xs;
-           Gs = ds[Bs++], Ys = ds[Bs++]
-         }!xs.length || xs[xs.length - 1] < Gs ? xs.push(Gs, Ys) : xs[xs.length - 1] < Ys && (xs[xs.length - 1] = Ys)
-       }
-     }
+ 	// Armour
+ 	| "Protection"
+ 	| "Health"
+ 	| "Health Regen"
```

#### 12. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1359-L1369` → after: `L2280-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2280-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2280-L2282) · [Before (L1359-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1359-L1369)

```diff
-     function Sj(ss, ds, xs) {
-       var fs;
-       let Bs, Gs, Ys;
-       return xs ? (Bs = ds.changes, Gs = ys.empty(ds.changes.length), Ys = ss.changes.compose(ds.changes)) : (Bs = ds.changes.map(ss.changes), Gs = ss.changes.mapDesc(ds.changes, !0), Ys = ss.changes.compose(Bs)), {
-         changes: Ys,
-         selection: ds.selection ? ds.selection.map(Gs) : null === (fs = ss.selection) || void 0 === fs ? void 0 : fs.map(Bs),
-         effects: gj.mapEffects(ss.effects, Bs).concat(gj.mapEffects(ds.effects, Gs)),
-         annotations: ss.annotations.length ? ss.annotations.concat(ds.annotations) : ds.annotations,
-         scrollIntoView: ss.scrollIntoView || ds.scrollIntoView
-       }
-     }
+ 	// Special Armour
+ 	| "Stomp Damage"
+ 	| "Knockback Resist"
```

#### 13. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1371-L1381` → after: `L2284-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2284-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2284-L2287) · [Before (L1371-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1371-L1381)

```diff
-     function bj(ss, ds, xs) {
-       let fs = ds.selection,
-         Bs = Hj(ds.annotations);
-       return ds.userEvent && (Bs = Bs.concat(ej.userEvent.of(ds.userEvent))), {
-         changes: ds.changes instanceof ys ? ds.changes : ys.of(ds.changes || [], xs, ss.facet(wj)),
-         selection: fs && (fs instanceof ms ? fs : ms.single(fs.anchor, fs.head)),
-         effects: Hj(ds.effects),
-         annotations: Bs,
-         scrollIntoView: !!ds.scrollIntoView
-       }
-     }
+ 	// Bows & Crossbows
+ 	| "Arrow Speed"
+ 	| "Arrow Damage"
+ 	| "Quick Charge"
```

#### 14. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1383-L1430` → after: `L2289-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2289-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2289-L2297) · [Before (L1383-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1383-L1430)

```diff
-     function Wj(ss, ds, xs) {
-       let fs = bj(ss, ds.length ? ds[0] : {}, ss.doc.length);
-       ds.length && !1 === ds[0].filter && (xs = !1);
-       for (let Gs = 1; Gs < ds.length; Gs++) {
-         !1 === ds[Gs].filter && (xs = !1);
-         let Bs = !!ds[Gs].sequential;
-         fs = Sj(fs, bj(ss, ds[Gs], Bs ? fs.changes.newLength : ss.doc.length), Bs)
-       }
-       let Bs = ej.create(ss, fs.changes, fs.selection, fs.effects, fs.annotations, fs.scrollIntoView);
-       return function(ss) {
-         let ds = ss.startState,
-           xs = ds.facet(Fj),
-           fs = ss;
-         for (let Bs = xs.length - 1; Bs >= 0; Bs--) {
-           let Gs = xs[Bs](ss);
-           Gs && Object.keys(Gs).length && (fs = Sj(fs, bj(ds, Gs, ss.changes.newLength), !0))
- ... (32 more removed lines; see GitHub link above)
+ 	// Tools
+ 	| "Break Speed"
+ 	| "Momentum"
+ 	| "Mining Yield"
+ 	| "Farming Yield"
+ 	| "Mining Aura"
+ 	| "Digging Aura"
+ 	| "Lumber Aura"
+ 	| "Farming Aura"
```

#### 15. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1432-L1622` → after: `L2299-L2301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2299-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2299-L2301) · [Before (L1432-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1432-L1622)

```diff
-     function Hj(ss) {
-       return null == ss ? cj : Array.isArray(ss) ? ss : [ss]
-     }
-     var vj = function(ss) {
-       return ss[ss.Word = 0] = "Word", ss[ss.Space = 1] = "Space", ss[ss.Other = 2] = "Other", ss
-     }(vj || (vj = {}));
-     const Uj = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
-     let Tj;
-     try {
-       Tj = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
-     } catch (fd) {}
- 
-     function yj(ss) {
-       return ds => {
-         if (!/\S/.test(ds)) return vj.Space;
-         if (function(ss) {
- ... (175 more removed lines; see GitHub link above)
+ 	// Sticks
+ 	| "Horizontal Knockback"
+ 	| "Vertical Knockback"
```

#### 16. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1624-L1658` → after: `L2303-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2303-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2303-L2596) · [Before (L1624-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1624-L1658)

```diff
-     function Cj(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         fs = {};
-       for (let Bs of ss)
-         for (let ss of Object.keys(Bs)) {
-           let ds = Bs[ss],
-             Gs = fs[ss];
-           if (void 0 === Gs) fs[ss] = ds;
-           else if (Gs === ds || void 0 === ds);
-           else {
-             if (!Object.hasOwnProperty.call(xs, ss)) throw new Error("Config merge conflict for field " + ss);
-             fs[ss] = xs[ss](Gs, ds)
-           }
-         }
-       for (let Bs in ds) void 0 === fs[Bs] && (fs[Bs] = ds[Bs]);
-       return fs
- ... (19 more removed lines; see GitHub link above)
+ 	// Hang Gliders
+ 	| "Firecracker Cooldown"
+ 	| "Firecracker Boost"
+ 	| "Gliding Speed"
+ type EnchantmentTier = (_TypeOf["enchantmentTiers"])[number]
+ type CustomTextStyling = (string | EntityName | TranslatedText | StyledIcon | StyledText | ProgressBar | StyledKeyBinding)[]
+ type TranslatedText = {
+ 	translationKey: string
+ 	params?: Record<string, string | number | boolean | EntityName>
+ }
+ type EntityName = {
+ 	entityName: string
+ 	ranks?: Readonly<Rank[]>
+ 	style?: {
+ 		color?: string
+ 		colour?: string
+ ... (278 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1660-L1671` → after: `L2598-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2598-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2598-L2981) · [Before (L1660-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1660-L1671)

```diff
-     function zj(ss, ds) {
-       return ss == ds || ss.constructor == ds.constructor && ss.eq(ds)
-     }
-     Aj.prototype.startSide = Aj.prototype.endSide = 0, Aj.prototype.point = !1, Aj.prototype.mapMode = Us.TrackDel;
-     class aj {
-       constructor(ss, ds, xs) {
-         this.from = ss, this.to = ds, this.value = xs
-       }
-       static create(ss, ds, xs) {
-         return new aj(ss, ds, xs)
-       }
-     }
+ 	// Not defined on client, must be defined on server
+ 	boughtCallback?: (
+ 		playerId: PlayerId,
+ 		cost: number,
+ 		currency: string,
+ 		categoryKey: ShopCategoryKey,
+ 		itemKey: ShopItemKey,
+ 		userInput: string,
+ 		amount: number | undefined,
+ 	) => void
+ 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
+ 	sortPriority?: number // Descending, bigger number means closer to the top
+ 	hidden?: boolean
+ 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
+ 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
+ 	bedwars?: BedwarsShopItemMeta // Set by classic Bedwars only, for its shop skin
+ ... (368 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1673-L1901` → after: `L2983-L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2983-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2983-L2984) · [Before (L1673-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1673-L1901)

```diff
-     function lj(ss, ds) {
-       return ss.from - ds.from || ss.value.startSide - ds.value.startSide
-     }
-     class oj {
-       constructor(ss, ds, xs, fs) {
-         this.from = ss, this.to = ds, this.value = xs, this.wrs = fs
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(ss, ds, xs) {
-         let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Bs = xs ? this.to : this.from;
-         for (let Gs = fs, Ys = Bs.length;;) {
-           if (Gs == Ys) return Gs;
-           let fs = Gs + Ys >> 1,
- ... (213 more removed lines; see GitHub link above)
+ 	msPerRound?: number // computed from fireRate
+ 	msPerRoundTouchScreen?: number // computed from fireRateWithHeldTouch
```

#### 19. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L1903-L2005` → after: `L2986-L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2986-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2986-L2987) · [Before (L1903-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L1903-L2005)

```diff
-     function Qj(ss, ds, xs) {
-       let fs = new Map;
-       for (let Gs of ss)
-         for (let ss = 0; ss < Gs.chunk.length; ss++) Gs.chunk[ss].wrs <= 0 && fs.set(Gs.chunk[ss], Gs.chunkPos[ss]);
-       let Bs = new Set;
-       for (let Gs of ds)
-         for (let ss = 0; ss < Gs.chunk.length; ss++) {
-           let ds = fs.get(Gs.chunk[ss]);
-           null == ds || (xs ? xs.mapPos(ds) : ds) != Gs.chunkPos[ss] || (null === xs || void 0 === xs ? void 0 : xs.touchesRange(ds, ds + Gs.chunk[ss].length)) || Bs.add(Gs.chunk[ss])
-         }
-       return Bs
-     }
-     class kj {
-       constructor(ss, ds, xs) {
-         let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.layer = ss, this.skip = ds, this.Lrs = xs, this.rank = fs
- ... (87 more removed lines; see GitHub link above)
+ 	altYVelocityInaccuracy?: number
+ 	altInaccuracyFromJump?: number
```

#### 20. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L2007-L2090` → after: `L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2989) · [Before (L2007-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L2007-L2090)

```diff
-     function nj(ss, ds) {
-       for (let xs = ss[ds];;) {
-         let fs = 1 + (ds << 1);
-         if (fs >= ss.length) break;
-         let Bs = ss[fs];
-         if (fs + 1 < ss.length && Bs.compare(ss[fs + 1]) >= 0 && (Bs = ss[fs + 1], fs++), xs.compare(Bs) < 0) break;
-         ss[fs] = xs, ss[ds] = Bs, ds = fs
-       }
-     }
-     class Mj {
-       constructor(ss, ds, xs) {
-         this.Lrs = xs, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = Pj.from(ss, ds, xs)
-       }
-       goto(ss) {
-         let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(ss, ds), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = ss, this.endSide = ds, this.openStart = -1, this.next(), this
- ... (68 more removed lines; see GitHub link above)
+ 	hasVerticalInaccuracy?: boolean
```

#### 21. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L2092-L2106` → after: `L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2991) · [Before (L2092-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L2092-L2106)

```diff
-     function tj(ss, ds, xs, fs, Bs, Gs) {
-       ss.goto(ds), xs.goto(fs);
-       let Ys = fs + Bs,
-         Xs = fs,
-         rs = fs - ds,
-         Es = !!Gs.boundChange;
-       for (let qs = !1;;) {
-         let ds = ss.to + rs - xs.to,
-           fs = ds || ss.endSide - xs.endSide,
-           Bs = fs < 0 ? ss.to + rs : xs.to,
-           Ns = Math.min(Bs, Ys);
-         if (ss.point || xs.point ? (ss.point && xs.point && zj(ss.point, xs.point) && hj(ss.activeForPoint(ss.to), xs.activeForPoint(xs.to)) || Gs.comparePoint(Xs, Ns, ss.point, xs.point), qs = !1) : (qs && Gs.boundChange(Xs), Ns > Xs && !hj(ss.active, xs.active) && Gs.compareRan … [truncated]
-         Xs = Bs, fs <= 0 && ss.next(), fs >= 0 && xs.next()
-       }
-     }
+ 	keepScopeOnShot?: boolean
```

#### 22. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L2108-L2113` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2993) · [Before (L2108-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L2108-L2113)

```diff
-     function hj(ss, ds) {
-       if (ss.length != ds.length) return !1;
-       for (let xs = 0; xs < ss.length; xs++)
-         if (ss[xs] != ds[xs] && !zj(ss[xs], ds[xs])) return !1;
-       return !0
-     }
+ 	aimZoomFactor?: number
```

#### 23. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L2115-L2118` → after: `L2995-L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L2995-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L2995-L3004) · [Before (L2115-L2118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L2115-L2118)

```diff
-     function Dj(ss, ds) {
-       for (let xs = ds, fs = ss.length - 1; xs < fs; xs++) ss[xs] = ss[xs + 1];
-       ss.pop()
-     }
+ 	// Kickback
+ 	kickbackDecreaseRate: number
+ 	minKickback?: number
+ 	maxKickback?: number
+ 	kickbackRate?: number
+ }
+ type NonOverridableStats =
+ 	// Precomputed values
+ 	| "msPerRound"
+ 	| "msPerRoundTouchScreen"
```

#### 24. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L2120-L2123` → after: `L3006-L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR3006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L3006-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L3006-L3128) · [Before (L2120-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L2120-L2123)

```diff
-     function sd(ss, ds, xs) {
-       for (let fs = ss.length - 1; fs >= ds; fs--) ss[fs + 1] = ss[fs];
-       ss[ds] = xs
-     }
+ 	// These two don't even work lol
+ 	// TODO: Fix them
+ 	| "tagSpeedMult"
+ 	| "subsequentTagSpeedReductionScalar"
+ type GunCategory = (_TypeOf["gunCategories"])[number]
+ type WeaponComboInfo = Readonly<{
+ 	comboWindowMs: number
+ 	comboMultipliers: readonly number[]
+ 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
+ }>
+ type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
+ type CustomItemStat = (_TypeOf["customItemStats"])[number]
+ type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
+ type RecipesForItem = RecursiveReadonly<
+ 	{
+ 		requires: { items: ItemName[]; amt: number }[]
+ ... (107 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L2125-L2130` → after: `L3130-L3132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR3130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L3130-L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L3130-L3132) · [Before (L2125-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L2125-L2130)

```diff
-     function jd(ss, ds) {
-       let xs = -1,
-         fs = 1e9;
-       for (let Bs = 0; Bs < ds.length; Bs++)(ds[Bs] - fs || ss[Bs].endSide - ss[xs].endSide) < 0 && (xs = Bs, fs = ds[Bs]);
-       return xs
-     }
+ 	// If a mob drops an item, then we choose a random amount within these bounds.
+ 	dropMinAmount?: number
+ 	dropMaxAmount?: number
```

#### 26. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L2132-L2137` → after: `L3134-L4072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L3134-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L3134-L4072) · [Before (L2132-L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L2132-L2137)

```diff
-     function dd(ss, ds) {
-       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.length,
-         fs = 0;
-       for (let Bs = 0; Bs < xs && Bs < ss.length;) 9 == ss.charCodeAt(Bs) ? (fs += ds - fs % ds, Bs++) : (fs++, Bs = bs(ss, Bs));
-       return fs
-     }
+ 	// If true, the item will "burst" out of the mob rather than just dropping.
+ 	applyBurstImpulseToDrop?: boolean
+ }>
+ type MobBurstAttackInfo = Readonly<{
+ 	burstAttackIntervals: readonly number[]
+ }>
+ type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
+ type MobWarpTargetSpecialAttackInfo = Readonly<{
+ 	cooldown: number
+ 	range: number
+ 	sound: string | null
+ 	delay: number
+ 	minDestinationRadius: number
+ 	maxDestinationRadius: number
+ 	swingArm: boolean
+ 	particleOpts: TempMobParticleOpts | null
+ ... (923 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L2139-L2145` → after: `L4074-L4326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR4074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L4074-L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L4074-L4326) · [Before (L2139-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L2139-L2145)

```diff
-     function xd(ss, ds, xs, fs) {
-       for (let Bs = 0, Gs = 0;;) {
-         if (Gs >= ds) return Bs;
-         if (Bs == ss.length) break;
-         Gs += 9 == ss.charCodeAt(Bs) ? xs - Gs % xs : 1, Bs = bs(ss, Bs)
-       }
-       return !0 === fs ? -1 : ss.length
+ type ClientOptions = {
+ 		canChange: boolean
+ 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
+ 		blockReach: number
+ 		ezBridging: boolean
+ 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
+ 		ezBridgingGrowMs: number
+ 		ezTowering: boolean
+ 		/** How long an ez towering block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
+ 		ezToweringGrowMs: number
+ 		speedMultiplier: number
+ 		crouchingSpeed: number
+ 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
+ 		walkingSpeed: number
+ 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
+ 		runningSpeed: number
+ ... (237 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L2147` → after: `L4328-L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L4328-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/648.js#L4328-L4337) · [Before (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/648.js#L2147)

```diff
-   }
+     cF.keys = () => [], cF.resolve = cF, cF.id = 56092, FF.exports = cF
+   },
+   56040: () => {},
+   56086: () => {},
+   56067: () => {},
+   56099: () => {},
+   56084: () => {},
+   56076: () => {},
+   56062: () => {},
+   56088: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/649.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/649.js` (102 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007)

#### 1. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L4-L22` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L4) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L4-L22)

```diff
-   56152: ss => {
-     function ds(ss) {
-       var ds = new Error("Cannot find module '" + ss + "'");
-       throw ds.code = "MODULE_NOT_FOUND", ds
-     }
-     ds.keys = () => [], ds.resolve = ds, ds.id = 56152, ss.exports = ds
-   },
-   56219: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => fs,
-       h: () => Bs
-     });
-     const fs = "Sends one question to the AI",
-       Bs = {
-         title: fs,
-         "data-asks-ai": !0
- ... (3 more removed lines; see GitHub link above)
+   56027: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L26-L65` → after: `L8-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L8-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L8-L736) · [Before (L26-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L26-L65)

```diff
-     const fs = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (24 more removed lines; see GitHub link above)
+     const KF = String.raw`interface Map<K, V> {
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
+ ... (713 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L67-L68` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L738) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L67-L68)

```diff
-  * Get the scale of a lifeform.
-  * @param lifeformId
+  * Describes a user-defined {@link Iterator} that is also iterable.
```

#### 4. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L70` → after: `L740-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L740-L743) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L70)

```diff
- getLifeformScale(lifeformId: LifeformId): number
+ interface IterableIterator<T, TReturn = any, TNext = any> extends Iterator<T, TReturn, TNext> {
+     [Symbol.iterator](): IterableIterator<T, TReturn, TNext>;
+ }
+ 
```

#### 5. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L72-L77` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L745) · [Before (L72-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L72-L77)

```diff
-  * Set the visual + physical scale of a lifeform. A scale of 1 is the default size.
-  * Bodies stop growing at 25 blocks wide and 90 tall (a player's at scale 50); past that only the model grows.
-  * getLifeformScale returns the scale rounded to 32-bit precision (0.7 reads back as 0.699999988079071).
-  *
-  * @param lifeformId
-  * @param scale Must be a positive number, from about 1.4e-45 to 3.4e38.
+  * Describes an {@link Iterator} produced by the runtime that inherits from the intrinsic \`Iterator.prototype\`.
```

#### 6. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L79` → after: `L747-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L747-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L747-L1178) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L79)

```diff
- setLifeformScale(lifeformId: LifeformId, scale: number): void
+ interface IteratorObject<T, TReturn = unknown, TNext = unknown> extends Iterator<T, TReturn, TNext> {
+     [Symbol.iterator](): IteratorObject<T, TReturn, TNext>;
+ }
+ 
+ interface ArrayIterator<T> extends IteratorObject<T, BuiltinIteratorReturn, unknown> {
+     [Symbol.iterator](): ArrayIterator<T>;
+ }
+ 
+ interface Array<T> {
+     /** Iterator */
+     [Symbol.iterator](): ArrayIterator<T>;
+ 
+     /**
+      * Returns an iterable of key, value pairs for every entry in the array
+      */
+     entries(): ArrayIterator<[number, T]>;
+ ... (416 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L81` → after: `L1180-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L1180-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L1180-L1181) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L81)

```diff
-  * Get all the player ids.
+  * Defines the \`TReturn\` type used for built-in iterators produced by \`Array\`, \`Map\`, \`Set\`, and others.
+  * This is \`undefined\` when \`strictBuiltInIteratorReturn\` is \`true\`; otherwise, this is \`any\`.
```

#### 8. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L83-L1862` → after: `L1183-L3028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L1183-L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L1183-L3028) · [Before (L83-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L83-L1862)

```diff
- getPlayerIds(): PlayerId[]
- /**
-  * Whether a player is currently in the game
-  *
-  * @param playerId
-  */
- playerIsInGame(playerId: PlayerId): boolean
- /**
-  * Whether a player is signed in to a Bloxd account: false for guests, who are still in the game.
-  * To check that a player is still in the game, use playerIsInGame.
-  * @param playerId
-  * @returns
-  */
- playerIsLoggedIn(playerId: PlayerId): boolean
- /**
-  * Returns the party that the player was in when they joined the game. The returned object contains the playerDbIds, as well
- ... (1764 more removed lines; see GitHub link above)
+ type BuiltinIteratorReturn = intrinsic;
+ 
+ interface ProxyHandler<T extends object> {
+     /**
+      * A trap method for a function call.
+      * @param target The original callable object which is being proxied.
+      */
+     apply?(target: T, thisArg: any, argArray: any[]): any;
+ 
+     /**
+      * A trap for the \`new\` operator.
+      * @param target The original object which is being proxied.
+      * @param newTarget The constructor that was originally called.
+      */
+     construct?(target: T, argArray: any[], newTarget: Function): object;
+ 
+ ... (1830 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L1985` → after: `L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L3031) · [Before (L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L1985)

```diff
-  * Deletes all database values that are saved per lobby.
+  * Creates a new function.
```

#### 10. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L1987` → after: `L3033-L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L3033-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L3033-L3952) · [Before (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L1987)

```diff
- deleteAllLobbyDbValues(): void
+ interface Function {
+     /**
+      * Calls the function, substituting the specified object for the this value of the function, and the specified array for the arguments of the function.
+      * @param thisArg The object to be used as the this object.
+      * @param argArray A set of arguments to be passed to the function.
+      */
+     apply(this: Function, thisArg: any, argArray?: any): any;
+ 
+     /**
+      * Calls a method of an object, substituting another object for the current object.
+      * @param thisArg The object to be used as the current object.
+      * @param argArray A list of arguments to be passed to the method.
+      */
+     call(this: Function, thisArg: any, ...argArray: any[]): any;
+ 
+     /**
+ ... (904 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L1989-L1991` → after: `L3954-L3957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L3954-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L3954-L3957) · [Before (L1989-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L1989-L1991)

```diff
-  * Gets a database value that is saved per player.
-  * @param playerId
-  * @param key
+  * Represents a raw buffer of binary data, which is used to store data for the
+  * different typed arrays. ArrayBuffers cannot be read from or written to directly,
+  * but can be passed to a typed array or DataView Object to interpret the raw
+  * buffer as needed.
```

#### 12. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L1993` → after: `L3959-L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R3959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L3959-L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L3959-L3970) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L1993)

```diff
- getPlayerDbValue(playerId: PlayerId, key: string): string | number | null
+ interface ArrayBuffer {
+     /**
+      * Read-only. The length of the ArrayBuffer (in bytes).
+      */
+     readonly byteLength: number;
+ 
+     /**
+      * Returns a section of an ArrayBuffer.
+      */
+     slice(begin?: number, end?: number): ArrayBuffer;
+ }
+ 
```

#### 13. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L1995-L1999` → after: `L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R3972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L3972) · [Before (L1995-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L1995-L1999)

```diff
-  * Sets a database value that is saved per player. For custom games this persists between sessions and
-  * between lobbies, and is shared across all of the game's variations (e.g. a hub and its sub-modes).
-  * @param playerId
-  * @param key
-  * @param value
+  * Allowed ArrayBuffer types for the buffer of an ArrayBufferView and related Typed Arrays.
```

#### 14. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2001` → after: `L3974-L4000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L3974-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L3974-L4000) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2001)

```diff
- setPlayerDbValue(playerId: PlayerId, key: string, value: string | number): void
+ interface ArrayBufferTypes {
+     ArrayBuffer: ArrayBuffer;
+ }
+ 
+ interface ArrayBufferConstructor {
+     readonly prototype: ArrayBuffer;
+     new (byteLength: number): ArrayBuffer;
+     isView(arg: any): arg is ArrayBufferView;
+ }
+ 
+ interface ArrayBufferView<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2003-L2005` → after: `L4002-L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4002-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L4002-L4003) · [Before (L2003-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2003-L2005)

```diff
-  * Deletes a database value that is saved per player.
-  * @param playerId
-  * @param key
+  * A typed array of 8-bit integer values. The contents are initialized to 0. If the requested
+  * number of bytes could not be allocated an exception is raised.
```

#### 16. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2007` → after: `L4005-L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4005-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L4005-L4282) · [Before (L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2007)

```diff
- deletePlayerDbValue(playerId: PlayerId, key: string): void
+ interface Int8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2009-L2010` → after: `L4284-L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4284-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L4284-L4285) · [Before (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2009-L2010)

```diff
-  * Deletes all database values that are saved per player, including persisted currencies.
-  * @param playerId
+  * A typed array of 8-bit unsigned integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 18. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2012` → after: `L4287-L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4287-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L4287-L4564) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2012)

```diff
- deleteAllPlayerDbValues(playerId: PlayerId): void
+ interface Uint8Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2014-L2025` → after: `L4566-L4567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4566-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L4566-L4567) · [Before (L2014-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2014-L2025)

```diff
-  * Dynamically define a currency for a player and show it on the HUD.
-  * Amounts will persist between sessions if \`persistent\` is set to true.
-  * Persistent currencies count towards db length limits.
-  *
-  * Example usage:
-  * \`\`\`js
-  * api.setCurrency(myId, "myCurrency", { amount: 100, icon: "coins", iconColour: "blue", persistent: true })
-  * \`\`\`
-  *
-  * @param playerId
-  * @param currencyId
-  * @param info - { amount, icon } are required (icon is an icon name such as "coins"); iconColour, persistent, hidden and subtext are optional
+  * A typed array of 16-bit signed integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 20. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2027` → after: `L4569-L4845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4569-L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L4569-L4845) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2027)

```diff
- setCurrency(playerId: PlayerId, currencyId: string, info: UgcCurrencyInfo): void
+ interface Int16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (261 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2029-L2031` → after: `L4847-L4848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4847-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L4847-L4848) · [Before (L2029-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2029-L2031)

```diff
-  * Delete a currency from a player. This will make the currency unknown to the player.
-  * @param playerId
-  * @param currencyId
+  * A typed array of 16-bit unsigned integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 22. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2033` → after: `L4850-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4850-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L4850-L5127) · [Before (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2033)

```diff
- deleteCurrency(playerId: PlayerId, currencyId: string): void
+ interface Uint16Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2035-L2039` → after: `L5129-L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L5129-L5130) · [Before (L2035-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2035-L2039)

```diff
-  * Set the amount of a currency a player has. For persistent currencies, amount/subtext count towards db length limits.
-  * @param playerId
-  * @param currencyId
-  * @param amount
-  * @param subtext
+  * A typed array of 32-bit signed integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 24. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2041` → after: `L5132-L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L5132-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L5132-L5409) · [Before (L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2041)

```diff
- setCurrencyAmount(playerId: PlayerId, currencyId: string, amount: number, subtext?: string | CustomTextStyling): void
+ interface Int32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2043-L2047` → after: `L5411-L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L5411-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L5411-L5412) · [Before (L2043-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2043-L2047)

```diff
-  * Give a player an amount of currency. Can be negative to remove money.
-  * The currency must exist for the player first, or this throws: make it with setCurrency (with an icon), e.g. in onPlayerJoin.
-  * @param playerId
-  * @param currencyId
-  * @param amount
+  * A typed array of 32-bit unsigned integer values. The contents are initialized to 0. If the
+  * requested number of bytes could not be allocated an exception is raised.
```

#### 26. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2049` → after: `L5414-L5690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R5414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L5414-L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L5414-L5690) · [Before (L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2049)

```diff
- giveCurrencyAmount(playerId: PlayerId, currencyId: string, amount: number): void
+ interface Uint32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (261 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2051-L2056` → after: `L5692-L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L5692-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L5692-L5693) · [Before (L2051-L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2051-L2056)

```diff
-  * Replace a world chunk with a chunk from a project schematic, including air and block data.
-  * Both positions are block coordinates selecting their containing 32-block chunk.
-  * Add schematics in the Code Editor. Missing paths or source chunks throw an error.
-  * @param schematicPath Project-relative path, including .bloxdschem.
-  * @param srcCoords Block coordinates in the schematic's chunk grid (including selection padding).
-  * @param destCoords Block coordinates in the world. Existing blocks are replaced without break drops.
+  * A typed array of 32-bit float values. The contents are initialized to 0. If the requested number
+  * of bytes could not be allocated an exception is raised.
```

#### 28. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2058` → after: `L5695-L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L5695-L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L5695-L5972) · [Before (L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2058)

```diff
- setChunkAsSchematic(schematicPath: string, srcCoords: Pos, destCoords: Pos): void
+ interface Float32Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (262 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2060-L2062` → after: `L5974-L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L5974-L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L5974-L5975) · [Before (L2060-L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2060-L2062)

```diff
-  * Get a project schematic's stored dimensions as [x, y, z], including selection padding.
-  * Uses the active project snapshot. Missing schematic paths throw an error.
-  * @param schematicPath Project-relative path, including .bloxdschem.
+  * A typed array of 64-bit float values. The contents are initialized to 0. If the requested
+  * number of bytes could not be allocated an exception is raised.
```

#### 30. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2064` → after: `L5977-L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L5977-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L5977-L6275) · [Before (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2064)

```diff
- getSchematicDimensions(schematicPath: string): Pos
+ interface Float64Array<TArrayBuffer extends ArrayBufferLike = ArrayBufferLike> {
+     /**
+      * The size in bytes of each element in the array.
+      */
+     readonly BYTES_PER_ELEMENT: number;
+ 
+     /**
+      * The ArrayBuffer instance referenced by the array.
+      */
+     readonly buffer: TArrayBuffer;
+ 
+     /**
+      * The length in bytes of the array.
+      */
+     readonly byteLength: number;
+ 
+ ... (283 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2066-L2069` → after: `L6277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6277) · [Before (L2066-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2066-L2069)

```diff
-  * Set a default value to be returned by your callback code if it throws an error.
-  *
-  * @param cbName The name of the callback to set the default value for.
-  * @param value The default value to return.
+  * Extracts the type of the 'this' parameter of a function type, or 'unknown' if the function type has no 'this' parameter.
```

#### 32. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2071` → after: `L6279-L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6279-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6279-L6280) · [Before (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2071)

```diff
- setCallbackValueFallback(cbName: UserCallbacks, value: any): void
+ type ThisParameterType<T> = T extends (this: infer U, ...args: never) => any ? U : unknown;
+ 
```

#### 33. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2073-L2076` → after: `L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6282) · [Before (L2073-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2073-L2076)

```diff
-  * Set the gamemode of a player. This is persistent across lobbies for custom games.
-  *
-  * @param playerId The ID of the player to set the gamemode of.
-  * @param gamemode The gamemode to set the player to.
+  * Removes the 'this' parameter from a function type.
```

#### 34. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2078` → after: `L6284-L6285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6284-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6284-L6285) · [Before (L2078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2078)

```diff
- setPlayerGamemode(playerId: PlayerId, gamemode: WorldGamemode): void
+ type OmitThisParameter<T> = unknown extends ThisParameterType<T> ? T : T extends (...args: infer A) => infer R ? (...args: A) => R : T;
+ 
```

#### 35. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2080-L2083` → after: `L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6287) · [Before (L2080-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2080-L2083)

```diff
-  * Get the gamemode of a player.
-  *
-  * @param playerId The ID of the player to get the gamemode of.
-  * @returns The gamemode of the player.
+  * Make all properties in T optional
```

#### 36. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2085` → after: `L6289-L6292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6289-L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6289-L6292) · [Before (L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2085)

```diff
- getPlayerGamemode(playerId: PlayerId): WorldGamemode
+ type Partial<T> = {
+     [P in keyof T]?: T[P];
+ };
+ 
```

#### 37. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2087-L2107` → after: `L6294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6294) · [Before (L2087-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2087-L2107)

```diff
-  * Returns true if your code is about to be interrupted for exceeding its time budget.
-  * Use this to break up long-running code into smaller chunks.
-  *
-  *
-  * ### Example:
-  * \`\`\`js
-  * // Resume from where we stopped last time (or 0 on the first run)
-  * let savedLoopCounter = 0
-  *
-  * // ...
-  *
-  * for (let i = savedLoopCounter; i < 1000; i++) {
-  * 	if (api.isNearInterrupt()) {
-  * 		// Out of time - remember our progress and stop before getting killed
-  * 		savedLoopCounter = i
-  * 		break
- ... (5 more removed lines; see GitHub link above)
+  * Make all properties in T required
```

#### 38. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2109` → after: `L6296-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6296-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6296-L6299) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2109)

```diff
- isNearInterrupt(): boolean
+ type Required<T> = {
+     [P in keyof T]-?: T[P];
+ };
+ 
```

#### 39. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2111-L2119` → after: `L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6301) · [Before (L2111-L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2111-L2119)

```diff
-  * Schedule small text to be displayed in the middle of the screen (middleTextLower).
-  * This text will be removed after the duration.
-  * Stacking queued texts will schedule them to be displayed one after the other.
-  * NOTE: Overriding the middleTextLower client option may cause queued texts to be displayed incorrectly.
-  *
-  * @param playerId The ID of the player to display the text to.
-  * @param text The text to display.
-  * @param duration The duration of the text in milliseconds.
-  * @returns The ID of the queued command.
+  * Make all properties in T readonly
```

#### 40. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2121` → after: `L6303-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6303-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6303-L6306) · [Before (L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2121)

```diff
- queueMiddleTextLower(playerId: PlayerId, text: string | CustomTextStyling, duration: number): QueuedCommandId
+ type Readonly<T> = {
+     readonly [P in keyof T]: T[P];
+ };
+ 
```

#### 41. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2123-L2131` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6308) · [Before (L2123-L2131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2123-L2131)

```diff
-  * Schedule large text to be displayed in the middle of the screen (middleTextUpper).
-  * This text will be removed after the duration.
-  * Stacking queued texts will schedule them to be displayed one after the other.
-  * NOTE: Overriding the middleTextUpper client option may cause queued texts to be displayed incorrectly.
-  *
-  * @param playerId The ID of the player to display the text to.
-  * @param text The text to display.
-  * @param duration The duration of the text in milliseconds.
-  * @returns The ID of the queued command.
+  * From T, pick a set of properties whose keys are in the union K
```

#### 42. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2133` → after: `L6310-L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6310-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6310-L6313) · [Before (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2133)

```diff
- queueMiddleTextUpper(playerId: PlayerId, text: string | CustomTextStyling, duration: number): QueuedCommandId
+ type Pick<T, K extends keyof T> = {
+     [P in K]: T[P];
+ };
+ 
```

#### 43. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2135-L2143` → after: `L6315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6315) · [Before (L2135-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2135-L2143)

```diff
-  * Schedule text to be displayed in the crosshair.
-  * This text will be removed after the duration.
-  * Stacking queued texts will schedule them to be displayed one after the other.
-  * NOTE: Overriding the crosshairText client option may cause queued texts to be displayed incorrectly.
-  *
-  * @param playerId The ID of the player to display the text to.
-  * @param text The text to display.
-  * @param duration The duration of the text in milliseconds.
-  * @returns The ID of the queued command.
+  * Construct a type with a set of properties K of type T
```

#### 44. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2145` → after: `L6317-L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6317-L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6317-L6320) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2145)

```diff
- queueCrosshairText(playerId: PlayerId, text: string | CustomTextStyling, duration: number): QueuedCommandId
+ type Record<K extends keyof any, T> = {
+     [P in K]: T;
+ };
+ 
```

#### 45. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2147-L2150` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6322) · [Before (L2147-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2147-L2150)

```diff
-  * Get the status of a queued command.
-  *
-  * @param id The ID of the queued command to get the status of.
-  * @returns NOT_IN_QUEUE, WAITING_TO_RUN, or CURRENTLY_RUNNING.
+  * Exclude from T those types that are assignable to U
```

#### 46. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2152` → after: `L6324-L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6324-L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6324-L6325) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2152)

```diff
- getQueuedStatus(id: QueuedCommandId): QueuedStatusString
+ type Exclude<T, U> = T extends U ? never : T;
+ 
```

#### 47. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2154-L2156` → after: `L6327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6327) · [Before (L2154-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2154-L2156)

```diff
-  * Remove a queued command from the queue.
-  *
-  * @param id The ID of the queued command to remove.
+  * Extract from T those types that are assignable to U
```

#### 48. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2158` → after: `L6329-L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6329-L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6329-L6330) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2158)

```diff
- removeFromQueue(id: QueuedCommandId): void
+ type Extract<T, U> = T extends U ? T : never;
+ 
```

#### 49. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2160-L2182` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6332) · [Before (L2160-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2160-L2182)

```diff
-  * Add a request for the player to answer in the top right corner. E.g. accepting or denying a tprequest.
-  *
-  * Use onUiRequestResponded to handle the response.
-  *
-  * Example Usage:
-  * \`\`\`js
-  * const myRequestId = api.addUiRequest(playerId, {
-  *   type: "standard",
-  *   title: "Do you want to join the game?",
-  * }, 5000)
-  *
-  * onUiRequestResponded = (playerId, uiRequestId, response) => {
-  *   if (uiRequestId === myRequestId) {
-  *     api.log(response)
-  *   }
-  * }
- ... (7 more removed lines; see GitHub link above)
+  * Construct a type with the properties of T except for those in type K.
```

#### 50. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2184` → after: `L6334-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6334-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6334-L6341) · [Before (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2184)

```diff
- addUiRequest(playerId: PlayerId, parameters: UiRequestClientParameters, timeoutAfterMs?: number): UiRequestId
+ type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
+ 
+ type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
+ 
+ declare var NaN: number;
+ 
+ declare var Infinity: number;
+ 
```

#### 51. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2186-L2203` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6343) · [Before (L2186-L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2186-L2203)

```diff
-  * Add a request for the player to answer in the form of a popup. This blocks the player from doing anything else until they respond.
-  *
-  * Use onUiRequestResponded to handle the response.
-  *
-  * Example Usage:
-  * \`\`\`js
-  * const myRequestId = api.addUiRequestPopup(playerId, "Do you want to join the game?")
-  *
-  * onUiRequestResponded = (playerId, uiRequestId, response) => {
-  *   if (uiRequestId === myRequestId) {
-  *     api.log(response)
-  *   }
-  * }
-  * \`\`\`
-  *
-  * @param playerId The ID of the player to add the request to.
- ... (2 more removed lines; see GitHub link above)
+  * Provides functionality common to all JavaScript objects.
```

#### 52. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2205` → after: `L6345-L6348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6345-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6345-L6348) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2205)

```diff
- addUiRequestPopup(playerId: PlayerId, requestText: string): UiRequestId | null
+ declare var Object: ObjectConstructor;
+ 
+ declare var Function: FunctionConstructor;
+ 
```

#### 53. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2207-L2211` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6350) · [Before (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2207-L2211)

```diff
-  * Matchmake a player into a sub-variation of the current custom game.
-  * Pass \`"default"\` for the default variation.
-  *
-  * @param playerId The player to matchmake
-  * @param varname Sub-variation name (\`[A-Za-z0-9_-]\`, 1-32 chars), or \`"default"\`
+  * Allows manipulation and formatting of text strings and determination and location of substrings within strings.
```

#### 54. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2213` → after: `L6352-L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6352-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6352-L6365) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2213)

```diff
- matchmakeToVariation(playerId: PlayerId, varname: string): void
+ declare var String: StringConstructor;
+ 
+ declare var Boolean: BooleanConstructor;
+ 
+ /** An object that represents a number of any kind. All JavaScript numbers are 64-bit floating-point numbers. */
+ declare var Number: NumberConstructor;
+ 
+ /** An intrinsic object that provides basic mathematics functionality and constants. */
+ declare var Math: Math;
+ 
+ declare var RegExp: RegExpConstructor;
+ 
+ declare var Error: ErrorConstructor;
+ 
```

#### 55. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2215-L2216` → after: `L6367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6367) · [Before (L2215-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2215-L2216)

```diff
-  * Get the current sub-variation name.
-  * Returns \`"default"\` when there is no named sub-variation.
+  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
```

#### 56. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2218` → after: `L6369-L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6369-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6369-L6390) · [Before (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2218)

```diff
- getVariation(): string
+ declare var JSON: JSON;
+ 
+ declare var Array: ArrayConstructor;
+ 
+ declare var ArrayBuffer: ArrayBufferConstructor;
+ 
+ declare var Int8Array: Int8ArrayConstructor;
+ 
+ declare var Uint8Array: Uint8ArrayConstructor;
+ 
+ declare var Int16Array: Int16ArrayConstructor;
+ 
+ declare var Uint16Array: Uint16ArrayConstructor;
+ 
+ declare var Int32Array: Int32ArrayConstructor;
+ 
+ ... (6 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2220-L2223` → after: `L6392-L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6392-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6392-L6393) · [Before (L2220-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2220-L2223)

```diff
-  * Whether the player joined with this custom game's texture pack applied. False if they skipped applying it
-  * (kicking them shows the prompt again when they rejoin).
-  * Only published custom games prompt for their pack, so anywhere else this says so and returns true.
-  * @param playerId
+  * Evaluates JavaScript code and executes it.
+  * @param x A String value that contains valid JavaScript code.
```

#### 58. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2225-L2229` → after: `L6395-L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6395-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6395-L6692) · [Before (L2225-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2225-L2229)

```diff
- isUsingCustomGameTexturePack(playerId: PlayerId): boolean
- /**
-  * Log a message to chat.
- */
- log(message: any): void
+ declare function eval(x: string): any;
+ 
+ interface ErrorConstructor {
+     /**
+      * Indicates whether the argument provided is a built-in Error instance or not.
+      */
+     isError(error: unknown): error is Error;
+ }
+ 
+ interface Math {
+     /**
+      * Returns the nearest half precision float representation of a number.
+      * @param x A numeric expression.
+      */
+     f16round(x: number): number;
+ }`
+ ... (282 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2231` → after: `L6694-L6704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6694-L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6694-L6704) · [Before (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2231)

```diff
- 	}
+ declare global {
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	const lobbyOwnerId: string | null
+ 	const console: Console
```

#### 60. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2233-L2460` → after: `L6706-L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6706-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6706-L6707) · [Before (L2233-L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2233-L2460)

```diff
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
- 	showCritParticles?: boolean
- 	reduceVerticalKbVelocity?: boolean
- ... (212 more removed lines; see GitHub link above)
+ 	const api: GameApi
+ 
```

#### 61. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2462-L2465` → after: `L6709-L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6709-L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6709-L6710) · [Before (L2462-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2462-L2465)

```diff
- 	 * What the offset is from. "feet" (default): the target's feet. "eye": a player's or mob's eye (anything else's
- 	 * position), looking where the target looks, their heading and pitch, unless lookAt or lookDirection is set: watch
- 	 * another player through their eyes. A player's body is hidden while the camera is inside it. The player's own eye
- 	 * looks level.
+ 	 * Called every tick, 20 times per second
+ 	 * @param ms - The fixed timestep, can be used as "milliseconds since last tick"
```

#### 62. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2467-L2489` → after: `L6712-L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6712-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6712-L6713) · [Before (L2467-L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2467-L2489)

```diff
- 	anchor?: CameraFollowAnchor
- 	/** Where the camera sits relative to the anchor, in blocks. Default [0, 0, 0]. */
- 	offset?: Pos
- 	/** "world" (default) keeps the offset on world axes; "target" turns it with the target's heading, +z ahead of the target. */
- 	offsetSpace?: CameraOffsetSpace
- 	/** What to look at. Defaults to the target. */
- 	lookAt?: CameraTarget
- 	lookDirection?: Pos
- 	/** Trail behind the target by about this many ms. 0 sticks to it. */
- 	smoothMs?: number
- 	/** Move in towards the target rather than go through terrain between them, for side-on and chase cameras. Default false: a top-down camera would dive through treetops. */
- 	avoidTerrain?: boolean
- }
- type PathCameraSettings = CameraSettingsBase & {
- 	mode: "path"
- 	keyframes: CameraPathKeyframe[]
- ... (7 more removed lines; see GitHub link above)
+ 	var tick: (ms: number) => void
+ 
```

#### 63. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2491-L2493` → after: `L6715-L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6715-L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6715-L6716) · [Before (L2491-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2491-L2493)

```diff
- 	 * The entities and positions to keep in view. Entities the player is too far from to see, or that have left, are
- 	 * left out. With none to frame, an empty list too, the camera holds where and how far it last framed, at this
- 	 * camera's own angle, or frames the player if it has framed nothing yet.
+ 	 * Called when the lobby is shutting down
+ 	 * @param serverIsShuttingDown - Whether the server is shutting down
```

#### 64. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2495-L2505` → after: `L6718-L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6718-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6718-L6719) · [Before (L2495-L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2495-L2505)

```diff
- 	targets: CameraTarget[]
- 	/** Compass direction the camera looks in, in degrees: 0 looks along +z, 90 along +x. Default 0. */
- 	viewHeading?: number
- 	/** Degrees the camera looks down, from 0 (level) to 90 (straight down). Default 45. */
- 	viewElevation?: number
- 	/** Blocks of space to keep around the targets. Default 2. */
- 	padding?: number
- 	/** Closest the camera comes to the middle of the targets, in blocks. Default 6, or furthestDistance if that is closer. */
- 	closestDistance?: number
- 	/** Furthest the camera goes from the middle of the targets, in blocks, even if some targets leave the view. Default 64, or closestDistance if that is further. */
- 	furthestDistance?: number
+ 	var onClose: (serverIsShuttingDown: boolean) => void
+ 
```

#### 65. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2507-L2508` → after: `L6721-L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6721-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6721-L6723) · [Before (L2507-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2507-L2508)

```diff
- 	 * Ease towards a new framing over about this many ms as the targets move, and round to a new angle from the frame
- 	 * camera this one replaces. 0 sticks to them. Default 400.
+ 	 * Called when a player joins the lobby. A player shown an ad as they join holds their place in the lobby during it, but only joins, and is only in getPlayerIds, once it ends, unless the game turns that off (api.setJoinsWaitForAds)
+ 	 * @param playerId - The id of the player that joined
+ 	 * @param fromGameReset - Whether this call is from a game reset (used by SessionBasedGame)
```

#### 66. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2510-L2520` → after: `L6725-L6726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6725-L6726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6725-L6726) · [Before (L2510-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2510-L2520)

```diff
- 	smoothMs?: number
- }
- type CameraSettingsBase = {
- 	/** Blend from the current view into this camera over this many ms. 0 cuts straight to it. */
- 	blendInMs?: number
- 	/** How the blend eases. Default "easeInOut". */
- 	blendEasing?: CameraEasing
- 	/** Fade into this camera through a colour instead, cutting to it under the colour: blendInMs is ignored. */
- 	transition?: CameraTransition
- 	/** Cinematic bars across the top and bottom of the screen while this camera is on. Presses on the bars do nothing in the world, and dragging on them doesn't turn the camera. */
- 	letterbox?: boolean
+ 	var onPlayerJoin: (playerId: string, fromGameReset: boolean) => void
+ 
```

#### 67. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2522-L2523` → after: `L6728-L6730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6728-L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6728-L6730) · [Before (L2522-L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2522-L2523)

```diff
- 	 * Hide the HUD while this camera is on. Nametags, dialogue, the chat being typed in, the respawn and sleeping screens,
- 	 * QTEs, UI requests, touch controls and the settings button on touch screens stay.
+ 	 * Called when a player leaves the lobby
+ 	 * @param playerId - The id of the player that left
+ 	 * @param serverIsShuttingDown - Whether the server is shutting down
```

#### 68. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2525-L2527` → after: `L6732-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6732-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6732-L6733) · [Before (L2525-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2525-L2527)

```diff
- 	hideHud?: boolean
- 	/** Field of view in degrees. Omit to keep the player's own. */
- 	fov?: number
+ 	var onPlayerLeave: (playerId: string, serverIsShuttingDown: boolean) => void
+ 
```

#### 69. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2529-L2532` → after: `L6735-L6736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6735-L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6735-L6736) · [Before (L2529-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2529-L2532)

```diff
- 	 * Which way the player's body faces while this camera is on. Movement is always relative to the camera.
- 	 * "movement" (default): turns to face where they walk. "camera": faces where the camera looks.
- 	 * "cursor": shows the mouse cursor and faces what is under it, or what was last tapped on touch screens, aiming
- 	 * blocks, hits and shots there; the mouse no longer turns the camera. For top-down and isometric games.
+ 	 * Called when a player jumps
+ 	 * @param playerId - The id of the player that jumped
```

#### 70. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2534-L2631` → after: `L6738-L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6738-L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6738-L6739) · [Before (L2534-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2534-L2631)

```diff
- 	playerFacing?: CameraPlayerFacing
- 	playerLook?: CameraPlayerLook
- }
- type CameraEasing = (_TypeOf["CAMERA_EASING_NAMES"])[number] | [number, number, number, number]
- type CameraTransition = {
- 	/** "#rrggbb". Default "#000000". A fade already showing keeps its colour until the screen clears. */
- 	colour?: string
- 	/** At least 200. */
- 	outMs: number
- 	/** Default 0. */
- 	holdMs?: number
- 	/** At least 200. */
- 	inMs: number
- }
- type CameraPlayerFacing = (_TypeOf["CAMERA_PLAYER_FACINGS"])[number]
- type CameraPlayerLook = {
- ... (82 more removed lines; see GitHub link above)
+ 	var onPlayerJump: (playerId: string) => void
+ 
```

#### 71. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2633-L2634` → after: `L6741-L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6741-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6741-L6746) · [Before (L2633-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2633-L2634)

```diff
- 	 * The search box. \`item\` is the player's searched item; \`extra\` and \`excluded\` adjust the creative items it finds;
- 	 * \`names\` holds the names this player sees for items a game renamed
+ 	 * Called when a player requests to respawn.
+ 	 * Optionally return the respawn location. Defaults to [0, 0, 0].
+ 	 * Return true to handle yourself (good for async,
+ 	 * but be careful that the player isn't at the place they died,
+ 	 * as they could pick up their old items or hit the player they were fighting).
+ 	 * @param playerId - The id of the player that requested to respawn
```

#### 72. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2636-L2691` → after: `L6748-L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6748-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6748-L6749) · [Before (L2636-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2636-L2691)

```diff
- 	| { kind: "search"; item: string | null; extra?: readonly string[]; excluded?: readonly string[]; names?: Readonly<Record<string, string>> }
- 	/** A plain listing or order box for the searched item. \`owned\` is how many the player has */
- 	| { kind: "creator"; item: string | null; step: "quantity" | "price"; owned: number; quantity?: number; fee?: SmpListingFeeRule }
- 	/** A listing box for one enchanted copy, listed whole */
- 	| { kind: "enchantedCreator"; item: string; quantity: number }
- 	/** A market listing. \`seller\` is null for the player's own */
- 	| { kind: "listing"; item: string; quantity: number; pricePerItem: number; seller: string | null; expiresAt: number }
- 	/** An Instant Sell stack */
- 	| { kind: "sell"; item: string; quantity: number; pricePerItem: number }
- 	/** Gold from a sale, or items back from an expired listing */
- 	| { kind: "collect"; type: "sold" | "expired"; item: string; quantity: number; pricePerItem: number }
- 	/** One of the player's active listings */
- 	| { kind: "myListing"; item: string; quantity: number; pricePerItem: number; expiresAt: number }
- 	/** A buy order. \`creator\` is null for the player's own; \`owned\` is how many the player could deliver; \`processing\` while a delivery to it is on its way */
- 	| { kind: "order"; item: string; wanted: number; delivered: number; pricePerItem: number; creator: string | null; owned: number; processing?: boolean }
- 	/** One of the player's orders, or delivered items left over from one */
- ... (40 more removed lines; see GitHub link above)
+ 	var onRespawnRequest: (playerId: string) => true | void | number[]
+ 
```

#### 73. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2693-L2694` → after: `L6751-L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6751-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6751-L6755) · [Before (L2693-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2693-L2694)

```diff
- 	 * Quick Buy's, for a player who may edit it: the \`pin\` of each item they pinned, in their order, Reset's list and how
- 	 * many they may pin
+ 	 * Called when a player sends a command, except staff in admin mode, whose commands world code never sees
+ 	 * Return true when the command was handled. Return nothing for any other: any value, false too, stops the game's own commands (e.g. /spawn) running.
+ 	 * A message world code sends while handling the command that ends with the player's name and then the command, its arguments or what follows its first argument, e.g. "[Whisper] Bob: hi" for "msg Alice hi", counts as their chat, as for onPlayerChat. So does one holding their nam … [truncated]
+ 	 * @param playerId - The id of the player that sent the command
+ 	 * @param command - The command that the player sent
```

#### 74. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2696-L2913` → after: `L6757-L6758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6757-L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6757-L6758) · [Before (L2696-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2696-L2913)

```diff
- 	quickBuy?: { pins: string[]; defaults: string[]; maxPins: number }
- }
- type BedwarsShopTab = "quickBuy" | "blocks" | "combat" | "utility" | "upgrades" | "lucky" | "luckyUpgrades"
- type OtherEntitySetting = keyof OtherEntitySettings
- type EntityMeshScalingMap = {
- 	[key in EntityNamedNode]?: number[]
- }
- type EntityNamedNode = PlayerMeshNamedNode
- type PlayerMeshNamedNode = (_TypeOf["playerMeshNamedNodes"])[number]
- type LobbyLeaderboardValues = Record<string, string | number | CustomTextStyling>
- type ChatTags = CustomTextStyling[]
- type NameTagInfo = {
- 	backgroundColor?: string
- 	content?: (CustomTextStyling[number] | RankInfo)[]
- 	subtitle?: (CustomTextStyling[number] | RankInfo)[]
- 	subtitleBackgroundColor?: string
- ... (202 more removed lines; see GitHub link above)
+ 	var playerCommand: (playerId: string, command: string) => boolean
+ 
```

#### 75. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2915-L2916` → after: `L6760-L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6760-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6760-L6772) · [Before (L2915-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2915-L2916)

```diff
- 	 * Whether each frame fades into the next (Minecraft's \`interpolate\`), rather than cutting to it: one in-between frame
- 	 * per pair, at half the interval, for intervals of 200 ms or more. Default true.
+ 	 * Called when a player sends a chat message
+ 	 * Return false or null to prevent the broadcast of the message.
+ 	 * Return a string or CustomTextStyling to add a prefix to message.
+ 	 * Return for most flexibility: an object where keys are playerIds -
+ 	 * the value for a playerId being false means that player won't receive the message. Every player needs a key: one left out doesn't receive it either, so give the players who should see it {} (or a prefixContent).
+ 	 * Otherwise playerId values should be an object with (optional) keys
+ 	 * prefixContent and chatContent to modify the prefix and the chat.
+ 	 * CustomTextStyling[] prefixContent is expected, e.g. [["prefix"]] or [[{ str: "prefix" }]]. A colour goes inside style: [[{ str: "[Red]", style: { color: "red" } }]]; any other key makes the whole return value invalid, and the message goes to everyone.
+ 	 * World code is not permitted to specify chatContent, it will be ignored.
+ 	 * A message world code sends while handling the chat that shows the player's name and their message, e.g. "Bob: hi" or "hi there - Bob", counts as their chat: players who ignore them don't get it, and others can report it as their chat or as the game's message. Text of two or m … [truncated]
+ 	 * @param playerId - The id of the player that sent the message
+ 	 * @param chatMessage - The message that the player sent
+ 	 * @param channelName - The name of the channel that the message was sent in
```

#### 76. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2918-L2956` → after: `L6774-L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6774-L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6774-L6775) · [Before (L2918-L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2918-L2956)

```diff
- 	interpolateFrames?: boolean
- }
- type HarvestType = "granule" | "wood" | "rock" | "cuttable"
- type BlockMetadataModelType =
- 	| "CentreCross"
- 	| "SquareSided"
- 	| "CustomPlanes"
- 	| "CustomModel"
- 	| "Slab"
- 	| "Stairs"
- 	| "door"
- 	| "trapdoor"
- 	| "rotatableOffset"
- 	| "rotatable"
- 	| "fence"
- 	| "fenceGate"
- ... (23 more removed lines; see GitHub link above)
+ 	var onPlayerChat: (playerId: PlayerId, chatMessage: string, channelName?: string) => boolean | void | ChatTags | OnPlayerChatObjectResponse
+ 
```

#### 77. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2958-L2959` → after: `L6777-L6780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6777-L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6777-L6780) · [Before (L2958-L2959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2958-L2959)

```diff
- 	 * ms from equipping to the first shot. A game overriding fireRate, fireRateWithHeldTouch or cadenceMs without its own
- 	 * equipDelay waits the fire interval less 0.9 of cadenceMs instead
+ 	 * Called before a player changes a block.
+ 	 * Return "preventChange" to stop it. Then onPlayerChangeBlock will not run.
+ 	 * Growing EZ placements validate at request time and again at completion; keep validation free of rewards or charges.
+ 	 * When placing, fromBlock is Air, or the slab a matching slab completes. When breaking, toBlock is Air.
```

#### 78. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L2961-L3320` → after: `L6782-L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6782-L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6782-L6783) · [Before (L2961-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L2961-L3320)

```diff
- 	equipDelay?: number
- 	burstCount?: number
- 	burstDelay?: number
- 	damage: number
- 	shotPelletCount?: number
- 	reloadTime?: number
- 	clipSize: number
- 	reloadBulletsIndividually?: boolean
- 	bulletReloadTime?: number
- 	cockTime?: number
- 	tagSpeedMult: number
- 	subsequentTagSpeedReductionScalar: number
- 	inaccuracyStanding: number
- 	inaccuracyFromShot: number
- 	inaccuracyMovement: number
- 	yVelocityInaccuracy: number
- ... (344 more removed lines; see GitHub link above)
+ 	var onPlayerAttemptChangeBlock: (playerId: PlayerId, x: number, y: number, z: number, fromBlock: BlockName, toBlock: BlockName, droppedItem: BlockName | null, fromBlockInfo: MultiBlockInfo, toBlockInfo: MultiBlockInfo) => void | "preventChange"
+ 
```

#### 79. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3322-L3324` → after: `L6785-L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6785-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6785-L6794) · [Before (L3322-L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3322-L3324)

```diff
- 	 * Keep the mob in this state until you set another one: it never times out, ignores nearby players and doesn't
- 	 * fight back when hit. It still leaves the state when the state ends itself, such as when its target leaves the
- 	 * game or turns invisible, or when it is tamed. A charge can't be held: it lasts one leg as usual.
+ 	 * In World Code, called once after all attempt callbacks allow a player block change, before the block is set.
+ 	 * The current block and its data are still available. Return "preventChange" to cancel the request.
+ 	 * Return "preventDrop" to stop the engine item drop, or [x, y, z] to set its position.
+ 	 * Drop returns do not skip built-in validation or change notifications; any "preventDrop" takes precedence over a position.
+ 	 * A block written here with api.setBlock is preserved, with normal drops/inventory charges unless the request is cancelled.
+ 	 * Cancellation does not undo your own script effects. Built-in change effects run after this callback.
+ 	 * For growing EZ placements this runs at request time only; completion validates again without repeating this callback.
+ 	 * Writing the target yourself completes that EZ request immediately, without delayed growth or a growth refund.
+ 	 * Native games/plugins receive uninterrupted before-commit notifications and must veto in onPlayerAttemptChangeBlock.
+ 	 * When placing, fromBlock is Air, or the slab a matching slab completes. When breaking, toBlock is Air.
```

#### 80. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3326-L3556` → after: `L6796-L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6796-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6796-L6797) · [Before (L3326-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3326-L3556)

```diff
- 	hold?: boolean
- }
- type MeshEntityType = keyof MeshEntityOpts
- type MeshEntityOpts = {
- 	Box: CommonMeshEntityOpts & {
- 		width: number
- 		height: number
- 		depth: number
- 		diffuseColor?: number[]
- 		emissiveColor?: number[]
- 		backFaceCulling?: boolean // Default true
- 		texture?: string // Can be a blockname. Wraps every one block
- 		faceUV?: number[][]
- 		animateTexture?: boolean // If true, \`texture\` must be an animated block name (e.g. "Lava", "Red Portal") and the Box cycles through its frames.
- 	}
- 	BloxdBlock: CommonMeshEntityOpts & {
- ... (215 more removed lines; see GitHub link above)
+ 	var onPlayerChangeBlock: (playerId: PlayerId, x: number, y: number, z: number, fromBlock: BlockName, toBlock: BlockName, droppedItem: BlockName | null, fromBlockInfo: MultiBlockInfo, toBlockInfo: MultiBlockInfo, dropsPrevented: boolean) => void | "preventChange" | "preventDrop"  … [truncated]
+ 
```

#### 81. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3558-L3560` → after: `L6799-L6804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6799-L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6799-L6804) · [Before (L3558-L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3558-L3560)

```diff
- 	 * How hard the rider pushes off the ground when jumping, compared to a normal jump. \`0\` = cannot jump.
- 	 * Multiplies the \`jumpAmount\` client option rather than replacing it, and heavier types need a bigger
- 	 * value to reach the same height.
+ 	 * Called when a player drops an item
+ 	 * Return "preventDrop" to prevent the player from dropping the item at all.
+ 	 * Return "allowButNoDroppedItemCreated" to allow discarding items without dropping them.
+ 	 * If api.setItemSlot, here or in onItemDropCreated for this drop, leaves the dropping player's slot at fromIdx holding something other than it held when the drop began, the slot stays as you set it and the dropped item is not removed from it.
+ 	 * If that slot ends up holding what it held when the drop began, or you only set another slot or another player's slot, the dropped item is still removed from it.
+ 	 * With "allowButNoDroppedItemCreated", any api.setItemSlot on that slot leaves it as you set it.
```

#### 82. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3562-L3568` → after: `L6806-L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6806-L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6806-L6807) · [Before (L3562-L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3562-L3568)

```diff
- 	jumpMultiplier: number
- 	/** An upward shove the moment the rider uses the vehicle, like a balloon lifting off. \`0\` = none. */
- 	upwardImpulseOnUse: number
- 	/** Whether it climbs one-block steps by itself, rather than the rider jumping them. */
- 	canAutoStep: boolean
- 	/** Overrides \`canAutoStep\` for particular blocks, by block name. Unlisted blocks use \`canAutoStep\`. */
- 	canAutoStepByBlock: Readonly<Record<BlockName, boolean>>
+ 	var onPlayerDropItem: (playerId: PlayerId, x: number, y: number, z: number, itemName: ItemName, itemAmount: number, fromIdx: number) => void | "preventDrop" | "allowButNoDroppedItemCreated"
+ 
```

#### 83. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3570-L3571` → after: `L6809-L6813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6809-L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6809-L6813) · [Before (L3570-L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3570-L3571)

```diff
- 	 * Where the rider sits, as \`[x, y, z]\` blocks from the middle of the vehicle. A rideable mob defaults
- 	 * to its own ride height rather than to this type's value.
+ 	 * Called when a player picks up an item
+ 	 * @param playerId - The id of the player that picked up the item
+ 	 * @param itemName - The name of the item that was picked up
+ 	 * @param itemAmount - The amount of the item that was picked up
+ 	 * @param itemEntityId - The entityId of the item that was picked up
```

#### 84. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3573-L3575` → after: `L6815-L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6815-L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6815-L6816) · [Before (L3573-L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3573-L3575)

```diff
- 	riderOffset: Pos
- 	/** How the rider's body is posed while riding. */
- 	pose: PlayerPose
+ 	var onPlayerPickedUpItem: (playerId: PlayerId, itemName: string, itemAmount: number, itemEntityId: EntityId) => void
+ 
```

#### 85. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3577-L3579` → after: `L6818-L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6818-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6818-L6822) · [Before (L3577-L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3577-L3579)

```diff
- 	 * A badge shown to the rider for as long as they ride. \`null\` = none. \`icon\` is an ingame icon or an
- 	 * item name. \`name\` must be one that a physics type already uses, such as \`"Driving"\` or \`"Boating"\`,
- 	 * because only those are cleared again when the rider gets off.
+ 	 * Called when a player selects a different inventory slot.
+ 	 * This will be called eventually when you have already set the slot using
+ 	 * api.setSelectedInventorySlotI so be careful not to cause an infinite loop doing this.
+ 	 * @param playerId - The id of the player that selected the inventory slot
+ 	 * @param slotIndex - The index of the inventory slot that was selected
```

#### 86. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3581-L3591` → after: `L6824-L6825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6824-L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6824-L6825) · [Before (L3581-L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3581-L3591)

```diff
- 	effect: { name: string; icon: string; duration?: number } | null
- 	/** How quickly it slows to a stop once the rider stops steering. Bigger = stops sooner. */
- 	standingFriction: number
- 	/** Its top speed, as a multiplier on normal walking speed. \`0\` = it cannot move. */
- 	speedMultiplier: number
- 	/** An extra speed multiplier used while on solid ground. */
- 	landSpeedMultiplier: number
- 	/** An extra speed multiplier used while in water or lava. */
- 	fluidSpeedMultiplier: number
- 	/** An extra speed multiplier used while in the air. */
- 	airSpeedMultiplier: number
+ 	var onPlayerSelectInventorySlot: (playerId: PlayerId, slotIndex: number) => void
+ 
```

#### 87. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3593-L3595` → after: `L6827-L6832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6827-L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6827-L6832) · [Before (L3593-L3595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3593-L3595)

```diff
- 	 * Extra speed multipliers for the block underfoot, by block name. Solid ground only, and stacks with
- 	 * \`speedMultiplier\` and the land/fluid/air multiplier. When several listed blocks are underfoot, the
- 	 * value furthest from \`1\` wins.
+ 	 * Called when a player stands on a block
+ 	 * @param playerId - The id of the player that stood on the block
+ 	 * @param x - The x coordinate of the block that was stood on
+ 	 * @param y - The y coordinate of the block that was stood on
+ 	 * @param z - The z coordinate of the block that was stood on
+ 	 * @param blockName - The name of the block that was stood on
```

#### 88. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3597-L3605` → after: `L6834-L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6834-L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6834-L6835) · [Before (L3597-L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3597-L3605)

```diff
- 	speedMultiplierByBlock: Readonly<Record<BlockName, number>>
- 	/** Caps how hard it is pushed while far below the speed it is aiming for, so it takes longer to get going. \`0\` = no cap. */
- 	maxPushDistance: number
- 	/** How hard steering pushes it. Bigger = it speeds up and changes direction more sharply. */
- 	movementForceMultiplier: number
- 	/** Turns off the usual steering-driven movement, as for a sleeping player. */
- 	disableBaseMovement: boolean
- 	/** Whether footstep sounds are silenced. */
- 	disableFootstepSounds: boolean
+ 	var onBlockStand: (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => void
+ 
```

#### 89. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3607-L3608` → after: `L6837-L6842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6837-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6837-L6842) · [Before (L3607-L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3607-L3608)

```diff
- 	 * How bouncy walls are: \`0\` stops dead, \`1\` keeps all its speed. Stacks with the \`bounciness\` client
- 	 * option. Rebounds have a floor speed, so slow bumps come back faster than they arrived.
+ 	 * Called when a player enters a block. Only called once per block until the player leaves the block.
+ 	 * @param playerId - The id of the player that entered the block
+ 	 * @param x - The x coordinate of the block that was entered
+ 	 * @param y - The y coordinate of the block that was entered
+ 	 * @param z - The z coordinate of the block that was entered
+ 	 * @param blockName - The name of the block that was entered
```

#### 90. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3610` → after: `L6844-L6845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6844-L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6844-L6845) · [Before (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3610)

```diff
- 	horizontalBounciness: number
+ 	var onBlockStandStart: (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => void
+ 
```

#### 91. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3612-L3613` → after: `L6847-L6852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6847-L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6847-L6852) · [Before (L3612-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3612-L3613)

```diff
- 	 * How bouncy the floor is: \`0\` lands flat, \`1\` bounces back as fast as it fell. Stacks with the
- 	 * \`bounciness\` client option, and has the same rebound floor as \`horizontalBounciness\`.
+ 	 * Called when a player leaves a block. Stepping from one block onto another calls onBlockStandStart for the new block first and onBlockStandStop for the old one after it, so check blockName (or x, y, z) before undoing what onBlockStandStart did, or stepping onto the block you c … [truncated]
+ 	 * @param playerId - The id of the player that left the block
+ 	 * @param x - The x coordinate of the block that was left
+ 	 * @param y - The y coordinate of the block that was left
+ 	 * @param z - The z coordinate of the block that was left
+ 	 * @param blockName - The name of the block that was left
```

#### 92. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3615-L3617` → after: `L6854-L6855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6854-L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6854-L6855) · [Before (L3615-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3615-L3617)

```diff
- 	verticalBounciness: number
- 	/** How fast it must hit a wall, in blocks per second, before \`horizontalBounciness\` applies. \`0\` = any contact. */
- 	minHorizontalSpeedToBounce: number
+ 	var onBlockStandStop: (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => void
+ 
```

#### 93. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3619-L3620` → after: `L6857-L6862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6857-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6857-L6862) · [Before (L3619-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3619-L3620)

```diff
- 	 * How fast it must be falling, in blocks per second, before \`verticalBounciness\` applies. \`0\` bounces
- 	 * off any contact, leaving a bouncy vehicle jiggling in place.
+ 	 * Called when a player attempts to craft an item
+ 	 * Return "preventCraft" to prevent a craft from happening
+ 	 * @param playerId - The id of the player that is attempting to craft the item
+ 	 * @param itemName - The name of the item that is being crafted
+ 	 * @param craftingIdx - The index of the used recipe in the item's recipe list
+ 	 * @param craftTimes - The number of times the craft recipe is used at once (e.g. shift held while crafting)
```

#### 94. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3622-L3626` → after: `L6864-L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6864-L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6864-L6865) · [Before (L3622-L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3622-L3626)

```diff
- 	minVerticalSpeedToBounce: number
- 	/** Shakes the camera when it hits a wall hard enough; it need not bounce. \`null\` = no shake. See \`ImpactCameraShakeOpts\`. */
- 	horizontalImpactCameraShake: ImpactCameraShakeOpts | null
- 	/** Shakes the camera when it hits a floor or ceiling hard enough; it need not bounce. \`null\` = no shake. See \`ImpactCameraShakeOpts\`. */
- 	verticalImpactCameraShake: ImpactCameraShakeOpts | null
+ 	var onPlayerAttemptCraft: (playerId: PlayerId, itemName: string, craftingIdx: number, craftTimes: number) => void | "preventCraft"
+ 
```

#### 95. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3628-L3629` → after: `L6867-L6872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6867-L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6867-L6872) · [Before (L3628-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3628-L3629)

```diff
- 	 * Makes it steer like a car: left and right turn it rather than sliding it sideways. \`null\` moves
- 	 * freely in any direction, like a walking player. See \`SteeringOpts\`.
+ 	 * Called when a player crafts an item
+ 	 * @param playerId - The id of the player that crafted the item
+ 	 * @param itemName - The name of the item that was crafted
+ 	 * @param craftingIdx - The index of the used recipe in the item's recipe list
+ 	 * @param recipe - The recipe that was used to craft the item
+ 	 * @param craftTimes - The number of times the craft recipe is used at once (e.g. shift held while crafting)
```

#### 96. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3631-L3635` → after: `L6874-L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6874-L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6874-L6875) · [Before (L3631-L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3631-L3635)

```diff
- 	steering: SteeringOpts | null
- 	/** Locks the direction it faces, in radians, ignoring the camera. \`null\` = it faces wherever the camera or steering points. */
- 	fixedHeading: number | null
- 	/** Makes it skip across water like a stone once it is fast enough. \`null\` = it floats normally. See \`FluidSkipOpts\`. */
- 	fluidSkip: FluidSkipOpts | null
+ 	var onPlayerCraft: (playerId: PlayerId, itemName: string, craftingIdx: number, recipe: RecipesForItem[number], craftTimes: number) => void
+ 
```

#### 97. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3637-L3638` → after: `L6877-L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6877-L6878) · [Before (L3637-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3637-L3638)

```diff
- 	 * Lets it fly once mid-air and descending. Supported movement types: \`GLIDING\` and \`FLOATING\`.
- 	 * \`null\` = it cannot fly. See \`AirborneModeOpts\`.
+ 	 * Called when a player attempts to open a chest
+ 	 * Return "preventOpen" to prevent the player from opening the chest
```

#### 98. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3640-L3642` → after: `L6880-L6881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6880-L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6880-L6881) · [Before (L3640-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3640-L3642)

```diff
- 	airborneMode: AirborneModeOpts | null
- 	/** How it moves while flying. \`null\` = it steers the same way it does on the ground. See \`AirborneMovementOpts\`. */
- 	airborneMovement: AirborneMovementOpts | null
+ 	var onPlayerAttemptOpenChest: (playerId: PlayerId, x: number, y: number, z: number, isMoonstoneChest: boolean, isIronChest: boolean) => void | "preventOpen"
+ 
```

#### 99. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3644-L3645` → after: `L6883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6883) · [Before (L3644-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3644-L3645)

```diff
- 	 * Caps how fast it falls while flying. Only used when \`airborneMovement\` is \`"heading"\`.
- 	 * \`null\` = it falls at full speed. See \`FallSpeedLimitOpts\`.
+ 	 * Called when a player opens a chest
```

#### 100. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3647-L3673` → after: `L6885-L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6885-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6885-L6886) · [Before (L3647-L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3647-L3673)

```diff
- 	airborneFallSpeedLimit: FallSpeedLimitOpts | null
- }>
- type AllPhysicsSettings = {
- 	[0]: {}
- 	[1]: {}
- 	[2]: {}
- 	[3]: {}
- 	[4]: {}
- 	[5]: {}
- 	[6]: {}
- 	[7]: {}
- }
- type ImpactCameraShakeOpts = Readonly<{
- 	/** The crash speed, in blocks per second, needed to shake at all, so small bumps are ignored. */
- 	minSpeed: number
- 	/** How much shake each extra block per second adds. Shake runs from \`0\` (still) to \`1\` (violent). */
- ... (11 more removed lines; see GitHub link above)
+ 	var onPlayerOpenedChest: (playerId: PlayerId, x: number, y: number, z: number, isMoonstoneChest: boolean, isIronChest: boolean) => void
+ 
```

#### 101. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3675-L3676` → after: `L6888-L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6888-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6888-L6889) · [Before (L3675-L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3675-L3676)

```diff
- 	 * How much it grips the ground. \`0\` slides sideways like a hovercraft on ice; bigger values make it
- 	 * follow its nose round corners. Solid ground only, unless \`gripInFluid\` is on.
+ 	 * Called when a player moves an item out of their inventory
+ 	 * Return "preventChange" to prevent the movement
```

#### 102. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L3678-L4337` → after: `L6891-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R6891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L6891-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/649.js#L6891-L7378) · [Before (L3678-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/649.js#L3678-L4337)

```diff
- 	gripStrength: number
- 	/** Whether it also grips while floating in water, so a boat can corner like a kart. */
- 	gripInFluid: boolean
- }>
- type FluidSkipOpts = Readonly<{
- 	/** How fast it must be going, in blocks per second, to start skipping. */
- 	minSpeed: number
- 	/** How much of its speed above \`minSpeed\` becomes upward launch speed. Bigger = higher skips. */
- 	launchSpeedFraction: number
- 	/** How snappily it leaves the water. Bigger = a sharp pop; smaller = a slow heave. */
- 	launchApproachRate: number
- }>
- type AirborneModeOpts = Readonly<{
- 	/** Which movement type to switch to: \`GLIDING\` for gliders, \`FLOATING\` for balloons. */
- 	activeMovementType: MovementType
- 	/** How long the flying lasts, in milliseconds, before it drops the rider. \`null\` = no limit. */
- ... (644 more removed lines; see GitHub link above)
+ 	var onPlayerMoveItemOutOfInventory: (playerId: PlayerId, itemName: string, itemAmount: number, fromIdx: number, movementType: string) => void | "preventChange"
+ 
+ 	/**
+ 	 * Called for all types of inventory item movement.
+ 	 * Certain methods of moving item can result in splitting a stack
+ 	 * into multiple slots. (e.g. shift-click).
+ 	 * toStartIdx and toEndIdx provide the min and max idxs moved into.
+ 	 * Return "preventChange" to prevent item movement.
+ 	 */
+ 	var onPlayerMoveInvenItem: (playerId: PlayerId, fromIdx: number, toStartIdx: number, toEndIdx: number, amt: number) => void | "preventChange"
+ 
+ 	/**
+ 	 * Called when a player moves an item into an index within a range of inventory slots
+ 	 * Return "preventChange" to prevent the movement
+ 	 */
+ 	var onPlayerMoveItemIntoIdxs: (playerId: PlayerId, start: number, end: number, moveIdx: number, itemAmount: number) => void | "preventChange"
+ ... (472 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/650.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/650.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0)

#### 1. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/650.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/650.js#L4)

```diff
-   56131: (ss, ds, xs) => {
+   56033: (FF, cF, IF) => {
+     function KF() {
+       return KF = Object.assign ? Object.assign.bind() : function(FF) {
+         for (var cF = 1; cF < arguments.length; cF++) {
+           var IF = arguments[cF];
+           for (var KF in IF)({}).hasOwnProperty.call(IF, KF) && (FF[KF] = IF[KF])
+         }
+         return FF
+       }, KF.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/650.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/650.js#L6)

```diff
-       c: () => fs
+       b: () => kF,
+       d: () => iF
```

#### 3. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L8-L7377` → after: `L18-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L18-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/650.js#L18-L230) · [Before (L8-L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/650.js#L8-L7377)

```diff
-     const fs = String.raw`interface Map<K, V> {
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
- ... (7354 more removed lines; see GitHub link above)
+     var sF = !1;
+     try {
+       sF = "undefined" !== typeof localStorage
+     } catch (YF) {}
+     var AF = "undefined" !== typeof process,
+       uF = sF && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || AF && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(FF) {
+         return ""
+       };
+ ... (197 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/651.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/651.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada)

#### 1. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L4-L31` → after: `L4-L112530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L4-L112530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L4-L112530) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L4-L31)

```diff
-   56139: (ss, ds, xs) => {
-     function fs() {
-       return fs = Object.assign ? Object.assign.bind() : function(ss) {
-         for (var ds = 1; ds < arguments.length; ds++) {
-           var xs = arguments[ds];
-           for (var fs in xs)({}).hasOwnProperty.call(xs, fs) && (ss[fs] = xs[fs])
-         }
-         return ss
-       }, fs.apply(null, arguments)
-     }
-     xs.d(ds, {
-       e: () => Ks,
-       i: () => Xs
-     });
-     var Bs = !1;
-     try {
- ... (12 more removed lines; see GitHub link above)
+   56054: (FF, cF, IF) => {
+     var KF = "/index.js",
+       sF = {};
+     (FF => {
+       var cF = Object.defineProperty,
+         sF = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (FF, IF) => {
+           for (var KF in IF) cF(FF, KF, {
+             get: IF[KF],
+             enumerable: !0
+           })
+         }),
+         AF = {};
+       sF(AF, {
+         ANONYMOUS: () => N0,
+         AccessFlags: () => bA,
+         AssertionLevel: () => VI,
+ ... (112511 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L35-L48` → after: `L122260-L122654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR122260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L122260-L122654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L122260-L122654) · [Before (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L35-L48)

```diff
-     function Xs(ss, ds, xs, Bs, Gs) {
-       void 0 === Bs && (Bs = {});
-       var Ys = fs({}, qs(xs), Bs),
-         Xs = function(ss, ds, xs, Bs, Gs) {
-           var Ys = [].concat(ds),
-             Xs = ws(ss, xs, Bs),
-             rs = Xs.compilerHost,
-             Es = Xs.updateFile,
-             qs = Xs.deleteFile,
-             Ns = new Map,
-             Ks = 0,
-             Ls = fs({}, rs, {
-               getProjectVersion: function() {
-                 return Ks.toString()
+       function RpF(FF) {
+         return void 0 !== FF.kind
+       }
+ 
+       function ppF(FF) {
+         FF.print(!1, !1, !1)
+       }
+ 
+       function fpF(FF) {
+         let cF, IF, KF;
+         const sF = {
+           get(FF, cF, sF, AF) {
+             if (IF && KF === uF(FF, sF, AF)) return IF.get(cF)
+           },
+           set(IF, KF, sF, uF, bF, oF, rF) {
+             if (AF(IF, sF, uF).set(KF, iF(bF, oF, rF, void 0, !1)), rF)
+ ... (379 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L50-L51` → after: `L122656-L122668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR122656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L122656-L122668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L122656-L122668) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L50-L51)

```diff
-               getCompilationSettings: function() {
-                 return xs
+               openExternalProject: FF => (this.projectService.openExternalProject(FF.arguments, !0), this.requiredResponse(!0)),
+               openExternalProjects: FF => (this.projectService.openExternalProjects(FF.arguments.projects), this.requiredResponse(!0)),
+               closeExternalProject: FF => (this.projectService.closeExternalProject(FF.arguments.projectFileName, !0), this.requiredResponse(!0)),
+               synchronizeProjectList: FF => {
+                 const cF = this.projectService.synchronizeProjectList(FF.arguments.knownProjects, FF.arguments.includeProjectReferenceRedirectInfo);
+                 if (!cF.some((FF => FF.projectErrors && 0 !== FF.projectErrors.length))) return this.requiredResponse(cF);
+                 const IF = aF(cF, (FF => FF.projectErrors && 0 !== FF.projectErrors.length ? {
+                   info: FF.info,
+                   changes: FF.changes,
+                   files: FF.files,
+                   projectErrors: this.convertToDiagnosticsWithLinePosition(FF.projectErrors, void 0)
+                 } : FF));
+                 return this.requiredResponse(IF)
```

#### 4. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L53-L54` → after: `L122670-L123056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR122670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L122670-L123056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L122670-L123056) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L53-L54)

```diff
-               getCustomTransformers: function() {
-                 return Gs
+               updateOpen: FF => (this.changeSeq++, this.projectService.applyChangesInOpenFiles(FF.arguments.openFiles && qF(FF.arguments.openFiles, (FF => ({
+                 fileName: FF.file,
+                 content: FF.fileContent,
+                 scriptKind: FF.scriptKindName,
+                 projectRootPath: FF.projectRootPath
+               }))), FF.arguments.changedFiles && qF(FF.arguments.changedFiles, (FF => ({
+                 fileName: FF.fileName,
+                 changes: UF(Yc(FF.textChanges), (cF => {
+                   const IF = JK.checkDefined(this.projectService.getScriptInfo(FF.fileName)),
+                     KF = IF.lineOffsetToPosition(cF.start.line, cF.start.offset),
+                     sF = IF.lineOffsetToPosition(cF.end.line, cF.end.offset);
+                   return KF >= 0 ? {
+                     span: {
+                       start: KF,
+                       length: sF - KF
+                     },
+ ... (371 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L56-L57` → after: `L123058-L123061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR123058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L123058-L123061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L123058-L123061) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L56-L57)

```diff
-               getScriptFileNames: function() {
-                 return Ys.slice()
+               bF = (cF, IF) => {
+                 if (this.semanticCheck(cF, IF), this.changeSeq === sF) return this.getPreferences(cF).disableSuggestions ? iF() : void FF.immediate("suggestionCheck", (() => {
+                   this.suggestionCheck(cF, IF), iF()
+                 }))
```

#### 6. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L59-L61` → after: `L123063-L123371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR123063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L123063-L123371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L123063-L123371) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L59-L61)

```diff
-               getScriptSnapshot: function(ds) {
-                 var xs = ss.readFile(ds);
-                 if (xs && "string" === typeof xs) return Bs.ScriptSnapshot.fromString(xs)
+               oF = () => {
+                 if (this.changeSeq !== sF) return;
+                 let IF, AF = cF[uF];
+                 if (sI(AF) ? AF = this.toPendingErrorCheck(AF) : "xB" in AF && (IF = AF.xB, AF = this.toPendingErrorCheck(AF.file)), !AF) return iF();
+                 const {
+                   fileName: oF,
+                   project: rF
+                 } = AF;
+                 return opF(rF), rF.containsFile(oF, KF) && (this.syntacticCheck(oF, rF), this.changeSeq === sF) ? 0 !== rF.projectService.serverMode ? iF() : IF ? FF.immediate("regionSemanticCheck", (() => {
+                   const cF = this.projectService.getScriptInfoForNormalizedPath(oF);
+                   cF && this.regionSemanticCheck(oF, rF, IF.map((FF => this.getRange({
+                     file: oF,
+                     ...FF
+                   }, cF)))), this.changeSeq === sF && FF.immediate("semanticCheck", (() => bF(oF, rF)))
+                 })) : void FF.immediate("semanticCheck", (() => bF(oF, rF))) : void 0
+               };
+ ... (293 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L63-L64` → after: `L123373-L123775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR123373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L123373-L123775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L123373-L123775) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L63-L64)

```diff
-               getScriptVersion: function(ss) {
-                 return Ns.get(ss) || "0"
+               end: {
+                 line: AF.line + 1,
+                 offset: AF.character + 1
+               }
+             }
+           }
+           toFileSpanWithContext(FF, cF, IF, KF) {
+             const sF = this.toFileSpan(FF, cF, KF),
+               AF = IF && this.toFileSpan(FF, IF, KF);
+             return AF ? {
+               ...sF,
+               contextStart: AF.start,
+               contextEnd: AF.end
+             } : sF
+           }
+           getTypeDefinition(FF) {
+ ... (387 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L66-L71` → after: `L123777-L124121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR123777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L123777-L124121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L123777-L124121) · [Before (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L66-L71)

```diff
-               writeFile: ss.writeFile
-             }),
-             Vs = {
-               languageServiceHost: Ls,
-               updateFile: function(ss) {
-                 Ks++, Ns.set(ss.fileName, Ks.toString()), Ys.includes(ss.fileName) || Ys.push(ss.fileName), Es(ss)
+               uF = HpF(IF, this.getDefaultProject(FF), AF, AF, OpF, (FF => (this.logger.info(`Finding references to file ${KF} in project ${FF.getProjectName()}`), FF.getLanguageService().getFileReferences(KF))));
+             let iF;
+             if (II(uF)) iF = uF;
+             else {
+               iF = [];
+               const FF = XpF(this.host.useCaseSensitiveFileNames);
+               uF.forEach((cF => {
+                 for (const IF of cF) FF.has(IF) || (iF.push(IF), FF.add(IF))
+               }))
+             }
+             if (!cF) return iF;
+             return {
+               refs: iF.map((FF => KfF(this.projectService, FF, sF))),
+               symbolName: `"${FF.file}"`
+             }
+           }
+ ... (329 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L73-L114` → after: `L124123-L124817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR124123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L124123-L124817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L124123-L124817) · [Before (L73-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L73-L114)

```diff
-               deleteFile: function(ss) {
-                 Ks++, Ns.set(ss.fileName, Ks.toString());
-                 var ds = Ys.indexOf(ss.fileName); - 1 !== ds && Ys.splice(ds, 1), qs(ss)
-               }
-             };
-           return Vs
-         }(ss, ds, Ys, xs, Gs),
-         rs = Xs.languageServiceHost,
-         Es = Xs.updateFile,
-         Ns = Xs.deleteFile,
-         Ks = xs.createLanguageService(rs),
-         Ls = Ks.getCompilerOptionsDiagnostics();
-       if (Ls.length) {
-         var Vs = ws(ss, Bs, xs);
-         throw new Error(xs.formatDiagnostics(Ls, Vs.compilerHost))
-       }
- ... (26 more removed lines; see GitHub link above)
+               ji: FF.insertString
+             })))
+           }
+           reload(FF) {
+             const cF = ptF(FF.file),
+               IF = void 0 === FF.tmpfile ? void 0 : ptF(FF.tmpfile),
+               KF = this.projectService.getScriptInfoForNormalizedPath(cF);
+             KF && (this.changeSeq++, KF.reloadFromFile(IF))
+           }
+           saveToTmp(FF, cF) {
+             const IF = this.projectService.getScriptInfo(FF);
+             IF && IF.saveTo(cF)
+           }
+           closeClientFile(FF) {
+             if (!FF) return;
+             const cF = Ki(FF);
+ ... (679 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L119-L121` → after: `L124821-L124826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR124821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L124821-L124826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L124821-L124826) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L119-L121)

```diff
-     function rs(ss) {
-       throw new Error("Method '" + ss + "' is not implemented.")
-     }
+       function vpF(FF, cF) {
+         return {
+           start: cF.positionToLineOffset(FF.start),
+           end: cF.positionToLineOffset(Wb(FF))
+         }
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L123-L148` → after: `L124828-L124836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR124828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L124828-L124836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L124828-L124836) · [Before (L123-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L123-L148)

```diff
-     function Es(ss, ds) {
-       return function() {
-         for (var xs = arguments.length, fs = new Array(xs), Bs = 0; Bs < xs; Bs++) fs[Bs] = arguments[Bs];
-         var Gs = ds.apply(void 0, fs),
-           Xs = "string" === typeof Gs ? Gs.slice(0, 80) + "..." : Gs;
-         return Ys.apply(void 0, ["> " + ss].concat(fs)), Ys("< " + Xs), Gs
-       }
-     }
-     var qs = function(ss) {
-         return fs({}, ss.getDefaultCompilerOptions(), {
-           jsx: ss.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: ss.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
- ... (10 more removed lines; see GitHub link above)
+       function FfF(FF, cF, IF) {
+         const KF = vpF(FF, IF),
+           sF = cF && vpF(cF, IF);
+         return sF ? {
+           ...KF,
+           contextStart: sF.start,
+           contextEnd: sF.end
+         } : KF
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L150-L168` → after: `L124838-L124977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR124838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L124838-L124977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L124838-L124977) · [Before (L150-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L150-L168)

```diff
-     function Ks(ss) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return rs("createDirectory")
-         },
-         directoryExists: Es("directoryExists", (function(ds) {
-           return Array.from(ss.keys()).some((function(ss) {
-             return ss.startsWith(ds)
-           }))
-         })),
-         exit: function() {
-           return rs("exit")
-         },
-         fileExists: Es("fileExists", (function(ds) {
-           return ss.has(ds) || ss.has(Ns(ds))
- ... (3 more removed lines; see GitHub link above)
+       function cfF(FF, cF) {
+         return RpF(FF) ? {
+           line: (IF = FF.getLineAndCharacterOfPosition(cF)).line + 1,
+           offset: IF.character + 1
+         } : FF.positionToLineOffset(cF);
+         var IF
+       }
+ 
+       function IfF(FF, cF, IF, KF) {
+         const sF = function(FF, cF, IF) {
+             for (const {
+                 fileName: KF,
+                 textChanges: sF
+               }
+               of IF)
+               if (KF === cF)
+ ... (124 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L170-L171` → after: `L124979-L124985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR124979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L124979-L124985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L124979-L124985) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L170-L171)

```diff
-         getDirectories: function() {
-           return []
+         ifF = class {
+           constructor(FF, cF, IF) {
+             this.pos = FF, this.deleteLen = cF, this.insertedText = IF
+           }
+           getTextChangeRange() {
+             return So(Yo(this.pos, this.deleteLen), this.insertedText ? this.insertedText.length : 0)
+           }
```

#### 14. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L173-L174` → after: `L124987-L125069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR124987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L124987-L125069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L124987-L125069) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L173-L174)

```diff
-         getExecutingFilePath: function() {
-           return rs("getExecutingFilePath")
+         bfF = class FF {
+           constructor() {
+             this.changes = [], this.versions = new Array(FF.maxVersions), this.minVersion = 0, this.currentVersion = 0
+           }
+           versionToIndex(cF) {
+             if (!(cF < this.minVersion || cF > this.currentVersion)) return cF % FF.maxVersions
+           }
+           currentVersionToIndex() {
+             return this.currentVersion % FF.maxVersions
+           }
+           edit(cF, IF, KF) {
+             this.changes.push(new ifF(cF, IF, KF)), (this.changes.length > FF.changeNumberThreshold || IF > FF.changeLengthThreshold || KF && KF.length > FF.changeLengthThreshold) && this.getSnapshot()
+           }
+           getSnapshot() {
+             return this._getSnapshot()
+           }
+ ... (67 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L176-L184` → after: `L125071-L125197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR125071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L125071-L125197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L125071-L125197) · [Before (L176-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L176-L184)

```diff
-         readDirectory: Es("readDirectory", (function(ds) {
-           return "/" === ds ? Array.from(ss.keys()) : []
-         })),
-         readFile: Es("readFile", (function(ds) {
-           var xs;
-           return null != (xs = ss.get(ds)) ? xs : ss.get(Ns(ds))
-         })),
-         resolvePath: function(ss) {
-           return ss
+         GfF = class FF {
+           constructor() {
+             this.checkEdits = !1
+           }
+           absolutePositionOfStartOfLine(FF) {
+             return this.lineNumberToInfo(FF).absolutePosition
+           }
+           positionToLineOffset(FF) {
+             const {
+               oneBasedLine: cF,
+               zeroBasedColumn: IF
+             } = this.root.charOffsetToLineInfo(1, FF);
+             return {
+               line: cF,
+               offset: IF + 1
+             }
+ ... (111 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L186-L189` → after: `L125199-L125334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR125199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L125199-L125334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L125199-L125334) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L186-L189)

```diff
-         newLine: "\n",
-         useCaseSensitiveFileNames: !0,
-         write: function() {
-           return rs("write")
+         kfF = class FF {
+           constructor() {
+             let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+             this.children = FF, this.totalChars = 0, this.totalLines = 0, FF.length && this.updateCounts()
+           }
+           isLeaf() {
+             return !1
+           }
+           updateCounts() {
+             this.totalChars = 0, this.totalLines = 0;
+             for (const FF of this.children) this.totalChars += FF.charCount(), this.totalLines += FF.lineCount()
+           }
+           execWalk(FF, cF, IF, KF, sF) {
+             return IF.pre && IF.pre(FF, cF, this.children[KF], this, sF), IF.goSubtree ? (this.children[KF].walk(FF, cF, IF), IF.post && IF.post(FF, cF, this.children[KF], this, sF)) : IF.goSubtree = !0, IF.done
+           }
+           skipChild(FF, cF, IF, KF, sF) {
+ ... (120 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L191-L192` → after: `L125336-L125351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR125336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L125336-L125351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L125336-L125351) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L191-L192)

```diff
-         writeFile: function(ds, xs) {
-           ss.set(ds, xs)
+         QfF = class {
+           constructor(FF) {
+             this.text = FF
+           }
+           isLeaf() {
+             return !0
+           }
+           walk(FF, cF, IF) {
+             IF.leaf(FF, cF, this)
+           }
+           charCount() {
+             return this.text.length
+           }
+           lineCount() {
+             return 1
+           }
```

#### 18. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L194-L213` → after: `L125353-L125391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR125353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L125353-L125391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L125353-L125391) · [Before (L194-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L194-L213)

```diff
-         deleteFile: function(ds) {
-           ss.delete(ds)
-         }
-       }
-     }
- 
-     function ws(ss, ds, xs) {
-       var Bs = new Map;
-       return {
-         compilerHost: fs({}, ss, {
-           getCanonicalFileName: function(ss) {
-             return ss
-           },
-           getDefaultLibFileName: function() {
-             return "/" + xs.getDefaultLibFileName(ds)
-           },
- ... (4 more removed lines; see GitHub link above)
+         YfF = class FF {
+           constructor(FF, cF, IF, KF, sF, AF) {
+             this.telemetryEnabled = FF, this.logger = cF, this.host = IF, this.globalTypingsCacheLocation = KF, this.event = sF, this.maxActiveRequestCount = AF, this.activeRequestCount = 0, this.requestQueue = FI(), this.requestMap = new Map, this.requestedRegistry = !1, this.pa … [truncated]
+           }
+           isKnownTypesPackageName(FF) {
+             var cF;
+             return Q3.validatePackageName(FF) === Q3.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (cF = this.typesRegistryCache) ? void 0 : cF.has(FF)))
+           }
+           installPackage(FF) {
+             this.packageInstallId++;
+             const cF = {
+                 kind: "installPackage",
+                 ...FF,
+                 id: this.packageInstallId
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L215-L218` → after: `L125393-L125575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR125393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L125393-L125575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L125393-L125575) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L215-L218)

```diff
-             return Bs.get(fs) || (Xs = xs.createSourceFile(fs, ss.readFile(fs), null != (Ys = null != Gs ? Gs : ds.target) ? Ys : qs(xs).target, !1), Bs.set(Xs.fileName, Xs), Xs)
-           },
-           useCaseSensitiveFileNames: function() {
-             return ss.useCaseSensitiveFileNames
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${x3(FF)}`), FF.kind) {
+               case V3:
+                 this.typesRegistryCache = new Map(Object.entries(FF.typesRegistry));
+                 break;
+               case S3: {
+                 const KF = null == (cF = this.packageInstalledPromise) ? void 0 : cF.get(FF.id);
+                 JK.assertIsDefined(KF, "Should find the promise for package install"), null == (IF = this.packageInstalledPromise) || IF.delete(FF.id), FF.success ? KF.resolve({
+                   successMessage: FF.message
+                 }) : KF.reject(FF.message), this.projectService.updateTypingsForProject(FF), this.event(FF, "setTypings");
+                 break
+               }
+               case p3: {
+                 const cF = {
+                     message: FF.message
+                   },
+                   IF = "typesInstallerInitializationFailed";
+ ... (167 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L230` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/651.js#L125586) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/651.js#L230)

```diff
-     }
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/652.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/652.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e)

#### 1. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L4-L122085` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/652.js#L4-L31) · [Before (L4-L122085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/652.js#L4-L122085)

```diff
-   56160: (ss, ds, xs) => {
-     var fs = "/index.js",
-       Bs = {};
-     (ss => {
-       var ds = Object.defineProperty,
-         Bs = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ss, xs) => {
-           for (var fs in xs) ds(ss, fs, {
-             get: xs[fs],
-             enumerable: !0
-           })
-         }),
-         Gs = {};
-       Bs(Gs, {
-         ANONYMOUS: () => n5,
-         AccessFlags: () => qJ,
-         AssertionLevel: () => ud,
- ... (122066 more removed lines; see GitHub link above)
+   56334: (FF, cF, IF) => {
+     IF.d(cF, {
+       collectImportedWorldCodePluginNames: () => oF
+     });
+     var KF = IF(3753),
+       sF = IF(39854),
+       AF = IF(56054),
+       uF = IF.n(AF);
+ 
+     function iF(FF) {
+       return uF().isImportDeclaration(FF) && uF().isStringLiteral(FF.moduleSpecifier) && function(FF) {
+         const cF = FF.importClause;
+         if (!cF) return !0;
+         if (cF.isTypeOnly) return !1;
+         const IF = cF.namedBindings;
+         return !(IF && !uF().isNamespaceImport(IF)) || !!cF.name || IF.elements.some((FF => !FF.isTypeOnly))
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L124560-L125459` → after: `L34-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L34-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/652.js#L34-L57) · [Before (L124560-L125459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/652.js#L124560-L125459)

```diff
-             const Ys = [],
-               Xs = [],
-               rs = [],
-               Es = [],
-               qs = gOs(xs),
-               Ns = this.projectService.ensureDefaultProjectForFile(qs);
-             for (const ws of Gs)
-               if (this.getCanonicalFileName(ws) === this.getCanonicalFileName(xs)) Ys.push(ws);
-               else {
-                 this.projectService.getScriptInfo(ws).isScriptOpen() ? Xs.push(ws) : IC(ws) ? Es.push(ws) : rs.push(ws)
-               } const Ks = [...Ys, ...Xs, ...rs, ...Es].map((ss => ({
-               fileName: ss,
-               project: Ns
-             })));
-             this.updateErrorCheck(ss, Ks, ds, !1)
-           }
- ... (884 more removed lines; see GitHub link above)
+             AF.pop()
+           } const uF = AF.join("/");
+       for (const iF of [uF, `${uF}.ts`, `${uF}.js`])
+         if (iF in IF && !(0, KF.k)(iF)) return iF
+     }
+ 
+     function oF(FF) {
+       const cF = new Set,
+         IF = (0, sF.c)(FF);
+       if (!IF) return [];
+       const KF = [IF],
+         AF = new Set;
+       for (; KF.length > 0;) {
+         const IF = KF.pop();
+         if (!IF || AF.has(IF)) continue;
+         AF.add(IF);
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L125461-L125585` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/652.js#L59-L61) · [Before (L125461-L125585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/652.js#L125461-L125585)

```diff
-           }
-           scheduleRequest(ds) {
-             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${ds.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
-               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${c2(ds)}`), this.installer.send(ds)
-             }), ss.requestDelayMillis, `${ds.projectName}::${ds.kind}`)
-           }
-         };
-       Lgs.requestDelayMillis = 100;
-       var Vgs = Lgs,
-         Fgs = {};
-       Bs(Fgs, {
-         ActionInvalidate: () => V2,
-         ActionPackageInstalled: () => F2,
-         ActionSet: () => L2,
-         ActionWatchTypingLocations: () => g2,
-         Arguments: () => K2,
- ... (109 more removed lines; see GitHub link above)
+             uF().forEachChild(oF, rF)
+           };
+         rF(oF)
```

#### 4. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L125587-L125588` → after: `L63-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L63-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/652.js#L63-L79) · [Before (L125587-L125588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/652.js#L125587-L125588)

```diff
-     })
-   }
+       return [...cF].sort()
+     }
+   },
+   56092: FF => {
+     function cF(FF) {
+       var cF = new Error("Cannot find module '" + FF + "'");
+       throw cF.code = "MODULE_NOT_FOUND", cF
+     }
+     cF.keys = () => [], cF.resolve = cF, cF.id = 56092, FF.exports = cF
+   },
+   56086: () => {},
+   56067: () => {},
+   56099: () => {},
+   56084: () => {},
+   56076: () => {},
+   56062: () => {},
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/653.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/653.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29)

#### 1. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/653.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/653.js#L4-L6)

```diff
-   56414: (ss, ds, xs) => {
-     xs.d(ds, {
-       collectImportedWorldCodePluginNames: () => Es
+   56118: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       default: () => pF
```

#### 2. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L8-L11` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/653.js#L8-L18) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/653.js#L8-L11)

```diff
-     var fs = xs(3842),
-       Bs = xs(40014),
-       Gs = xs(56160),
-       Ys = xs.n(Gs);
+     var KF = IF(83),
+       sF = IF(6453),
+       AF = IF(1955),
+       uF = IF(1294),
+       iF = IF.n(uF),
+       bF = IF(1714),
+       oF = IF(1393),
+       rF = IF(6428),
+       GF = IF(6444),
+       kF = IF(6447),
+       QF = IF(1490);
```

#### 3. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L14-L22` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/653.js#L21-L27) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/653.js#L14-L22)

```diff
-       return Ys().isImportDeclaration(ss) && Ys().isStringLiteral(ss.moduleSpecifier) && function(ss) {
-         const ds = ss.importClause;
-         if (!ds) return !0;
-         if (ds.isTypeOnly) return !1;
-         const xs = ds.namedBindings;
-         return !(xs && !Ys().isNamespaceImport(xs)) || !!ds.name || xs.elements.some((ss => !ss.isTypeOnly))
-       }(ss) || Ys().isExportDeclaration(ss) && ss.moduleSpecifier && Ys().isStringLiteral(ss.moduleSpecifier) && function(ss) {
-         return !ss.isTypeOnly && (!ss.exportClause || !Ys().isNamedExports(ss.exportClause) || 0 === ss.exportClause.elements.length || ss.exportClause.elements.some((ss => !ss.isTypeOnly)))
-       }(ss) ? ss.moduleSpecifier.text : Ys().isImportEqualsDeclaration(ss) && !ss.isTypeOnly && Ys().isExternalModuleReference(ss.moduleReference) && ss.moduleReference.expression && Ys().isStringLiteral(ss.moduleReference.expression) ? ss.moduleReference.expression.text : Ys().i … [truncated]
+       return FF.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+     rF.c.registerLanguage("javascript", GF.b), rF.c.registerLanguage("typescript", kF.e);
+ 
+     function zF(FF, cF) {
+       const IF = YF(FF).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${cF}" title="${IF}" aria-label="${IF}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L25-L32` → after: `L30-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L30-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/653.js#L30-L212) · [Before (L25-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/653.js#L25-L32)

```diff
-     function rs(ss, ds, xs) {
-       if (!ds.startsWith("./") && !ds.startsWith("../")) return;
-       const Bs = ((ss.includes("/") ? ss.slice(0, ss.lastIndexOf("/") + 1) : "") + ds).split("/"),
-         Gs = [];
-       for (const fs of Bs)
-         if ("" !== fs && "." !== fs)
-           if (".." !== fs) Gs.push(fs);
-           else {
+     function BF(FF, cF) {
+       const IF = [],
+         KF = FF.toLowerCase(),
+         sF = cF.toLowerCase();
+       let AF = 0;
+       for (; AF < FF.length;) {
+         const uF = KF.indexOf(sF, AF);
+         if (-1 === uF) {
+           IF.push(FF.slice(AF));
+           break
+         }
+         uF > AF && IF.push(FF.slice(AF, uF)), IF.push((0, QF.jsx)("mark", {
+           className: "DocsHighlight",
+           children: FF.slice(uF, uF + cF.length)
+         }, uF)), AF = uF + cF.length
+       }
+ ... (167 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L34-L79` → after: `L214-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L214-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/653.js#L214-L424) · [Before (L34-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/653.js#L34-L79)

```diff
-             Gs.pop()
-           } const Ys = Gs.join("/");
-       for (const Xs of [Ys, `${Ys}.ts`, `${Ys}.js`])
-         if (Xs in xs && !(0, fs.j)(Xs)) return Xs
-     }
- 
-     function Es(ss) {
-       const ds = new Set,
-         xs = (0, Bs.c)(ss);
-       if (!xs) return [];
-       const fs = [xs],
-         Gs = new Set;
-       for (; fs.length > 0;) {
-         const xs = fs.pop();
-         if (!xs || Gs.has(xs)) continue;
-         Gs.add(xs);
- ... (30 more removed lines; see GitHub link above)
+             const IF = (TF + FF + cF.length) % cF.length;
+             dF(IF), yF(IF)
+           }), [TF]),
+           sc = (0, KF.useCallback)((FF => {
+             var cF;
+             const IF = null === (cF = RF[FF]) || void 0 === cF ? void 0 : cF.tabStep;
+             IF && IF === nF && (0, tF.d)(IF), FF !== LF ? (HF(!0), CF(FF), dF(0), aF.current && (aF.current.scrollTop = 0), wF && yF(0)) : HF(!lF)
+           }), [wF, LF, lF, nF]),
+           Ac = (0, KF.useCallback)((FF => {
+             var cF;
+             const IF = Array.from((null === (cF = aF.current) || void 0 === cF ? void 0 : cF.querySelectorAll(".DocsH2, .DocsH3")) || []).find((cF => {
+               var IF;
+               return null === (IF = cF.textContent) || void 0 === IF ? void 0 : IF.includes(FF)
+             }));
+             IF && IF.scrollIntoView({
+               block: "start",
+ ... (195 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/654.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/654.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9)

#### 1. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/654.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/654.js#L4)

```diff
-   56227: (ss, ds, xs) => {
+   56321: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/654.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/654.js#L6)

```diff
-       default: () => es
+       openSeasonPassRewardsCreditedPopup: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L8-L18` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/654.js#L8-L10) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/654.js#L8-L18)

```diff
-     var fs = xs(66),
-       Bs = xs(6547),
-       Gs = xs(2030),
-       Ys = xs(1311),
-       Xs = xs.n(Ys),
-       rs = xs(1774),
-       Es = xs(1418),
-       qs = xs(6514),
-       Ns = xs(6530),
-       Ks = xs(6539),
-       ws = xs(1518);
+     var KF = IF(1590),
+       sF = IF(1598),
+       AF = IF(1490);
```

#### 4. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L21` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/654.js#L13-L36) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/654.js#L21)

```diff
-       return ss.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       KF.NotificationProvider.showCustomPopup({
+         body: cF => (0, AF.jsx)(sF.f, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: cF
+           },
+           children: (0, AF.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: FF.map((FF => {
+               let {
+                 name: cF,
+                 amount: IF
+               } = FF;
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/655.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/655.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422)

#### 1. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/655.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/655.js#L4-L6)

```diff
-   56404: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       openSeasonPassRewardsCreditedPopup: () => Ys
+   56343: (FF, cF, IF) => {
+     IF.d(cF, {
+       ensureLocalBloxdTypes: () => JF
```

#### 2. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L8-L10` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/655.js#L8-L17) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/655.js#L8-L10)

```diff
-     var fs = xs(1636),
-       Bs = xs(1644),
-       Gs = xs(1518);
+     var KF = IF(6470),
+       sF = IF(56027),
+       AF = IF(56022),
+       uF = IF(39845),
+       iF = IF(39854),
+       bF = IF(39866);
+     const oF = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 3. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L13-L36` → after: `L20-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L20-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/655.js#L20-L107) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/655.js#L13-L36)

```diff
-       fs.NotificationProvider.showCustomPopup({
-         body: ds => (0, Gs.jsx)(Bs.h, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: ds
-           },
-           children: (0, Gs.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: ss.map((ss => {
-               let {
-                 name: ds,
-                 amount: xs
-               } = ss;
- ... (8 more removed lines; see GitHub link above)
+       return FF.replace(/^\//, "")
+     }
+ 
+     function GF(FF) {
+       return rF((0, iF.u)(FF.name, "")).replace(/\/$/, "")
+     }
+ 
+     function kF(FF) {
+       return FF.typesVfsPath.slice(FF.typesVfsPath.lastIndexOf("/") + 1)
+     }
+ 
+     function QF(FF) {
+       return JSON.stringify({
+         name: FF.specifier,
+         types: kF(FF)
+       }, null, "\t") + "\n"
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/656.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/656.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719)

#### 1. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L4` → after: `L4-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L4-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/656.js#L4-L66) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/656.js#L4)

```diff
-   56423: (ss, ds, xs) => {
+   56460: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       installImageBitmapTextureLoader: () => oF
+     });
+     var KF = IF(43343),
+       sF = IF(56463),
+       AF = IF(5021);
+ 
+     function uF(FF, cF) {
+       if ("string" === typeof FF) {
+         const IF = (0, AF.k)(FF);
+         return IF ? new Blob([(0, AF.d)(IF.base64)], {
+           type: IF.mimeType || cF
+         }) : null
+       }
+       return FF instanceof Blob ? FF : new Blob([FF], {
+ ... (47 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L6` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/656.js#L68-L69) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/656.js#L6)

```diff
-       ensureLocalBloxdTypes: () => is
+       e: () => KF.h,
+       g: () => KF.o
```

#### 3. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L8-L108` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/656.js#L71-L72) · [Before (L8-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/656.js#L8-L108)

```diff
-     var fs = xs(6570),
-       Bs = xs(56131),
-       Gs = xs(56124),
-       Ys = xs(40003),
-       Xs = xs(40014),
-       rs = xs(40025);
-     const Es = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
- 
-     function qs(ss) {
-       return ss.replace(/^\//, "")
-     }
- 
-     function Ns(ss) {
- ... (85 more removed lines; see GitHub link above)
+     var KF = IF(43507);
+     (0, KF.w)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/657.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/657.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1)

#### 1. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/657.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/657.js#L4-L6)

```diff
-   56540: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       installImageBitmapTextureLoader: () => Es
+   56545: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => AF
```

#### 2. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L8-L10` → after: `L8-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L8-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/657.js#L8-L111) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/657.js#L8-L10)

```diff
-     var fs = xs(43603),
-       Bs = xs(56547),
-       Gs = xs(5090);
+     var KF = IF(56535),
+       sF = IF(56551);
+ 
+     function AF(FF) {
+       (0, sF.d)(FF), (0, KF.p)(FF);
+       const cF = FF._surfaces;
+       for (const IF of cF) IF._renderingContexts.length = 0, IF._ro?.disconnect(), IF._context.unconfigure();
+       cF.length = 0;
+       try {
+         FF._disposeManagedResources?.(), FF._disposeStorageBuffers?.()
+       } finally {
+         FF._device.destroy()
+       }
+     }
+   },
+   56535: (FF, cF, IF) => {
+ ... (88 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L13-L17` → after: `L114-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L114-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/657.js#L114-L138) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/657.js#L13-L17)

```diff
-       if ("string" === typeof ss) {
-         const xs = (0, Gs.k)(ss);
-         return xs ? new Blob([(0, Gs.d)(xs.base64)], {
-           type: xs.mimeType || ds
-         }) : null
+       return -1 === FF._renderingContexts.indexOf(cF) && (FF._renderingContexts.push(cF), !0)
+     }
+     var zF = null;
+     var BF = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
+     async function JF(FF, cF) {
+       const AF = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance",
+         ...zF ? zF() : {}
+       });
+       AF || (0, KF.b)(47);
+       const uF = zF?.deviceFeatures?.(AF, cF) ?? function(FF) {
+           return BF.filter((cF => FF.features.has(cF)))
+         }(AF),
+         iF = await AF.requestDevice({
+           requiredFeatures: uF,
+           requiredLimits: cF?.requiredLimits
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L19-L21` → after: `L140-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L140-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/657.js#L140-L182) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/657.js#L19-L21)

```diff
-       return ss instanceof Blob ? ss : new Blob([ss], {
-         type: ds
-       })
+       let QF, YF, JF, SF;
+       if (kF) {
+         const [{
+           wrapRenderableForFO: FF,
+           lightFoVersion: cF,
+           applyLightFoOffset: KF
+         }, {
+           makePackMeshWorld: sF
+         }] = await Promise.all([IF.e(710).then((() => IF(67140))), IF.e(711).then((() => IF(67145)))]);
+         QF = FF, YF = sF, JF = cF, SF = KF
+       }
+       const VF = {
+           _device: iF
+         },
+         tF = [VF];
+       return Object.assign(VF, {
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L23-L26` → after: `L184-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L184-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/657.js#L184-L200) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/657.js#L23-L26)

```diff
-     const Xs = function(ss, ds, xs, fs) {
-       let Gs, Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
-         rs = arguments.length > 5 ? arguments[5] : void 0,
-         Es = arguments.length > 6 ? arguments[6] : void 0;
+ 
+     function tF(FF, cF) {
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF.surfaces;
+       if (IF !== FF.surfaces)
+         for (let sF = IF.length; sF--;) IF[sF].engine !== FF && (0, KF.b)(49);
+       RF(FF, cF, IF)
+     }
+ 
+     function RF(FF, cF) {
+       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF._surfaces,
+         KF = 0;
+       for (let AF = IF.length; AF--;) KF += IF[AF]._renderingContexts.length;
+       if (!KF) return FF.drawCallCount = 0, FF._flushGpuRetirements?.(FF);
+       const sF = FF._device.createCommandEncoder({
+         label: "frame"
+       });
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L28-L63` → after: `L202-L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L202-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/657.js#L202-L1306) · [Before (L28-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/657.js#L28-L63)

```diff
-         Gs = Ys(ss, Xs)
-       } catch {
-         Gs = null
-       }
-       return Gs ? (createImageBitmap(Gs, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none",
-         ...rs
-       }).then((ss => {
-         ds(ss)
-       }), (() => {
-         (0, Bs.g)(ss, ds, xs, fs, Xs, rs, Es)
-       })), null) : (0, Bs.g)(ss, ds, xs, fs, Xs, rs, Es)
-     };
-     let rs = "idle";
- 
- ... (20 more removed lines; see GitHub link above)
+         FF._gpuTimerBegin?.(sF), KF = 0;
+         for (let FF = 0; FF < IF.length; FF++) {
+           const cF = IF[FF];
+           cF._capturePreFrame?.(cF), oF(cF);
+           const sF = cF._renderingContexts;
+           for (let FF = 0; FF < sF.length; FF++) {
+             const cF = sF[FF];
+             cF._update(), KF += cF._drawCallsPre + cF._record()
+           }
+         }
+         const cF = FF._currentEncoder;
+         for (let FF = 0; FF < IF.length; FF++) {
+           const KF = IF[FF];
+           KF._captureService?.(KF, cF)
+         }
+         FF._gpuTimerEnd?.(cF), FF._cbs[0] = cF.finish(), FF._device.queue.submit(FF._cbs), FF._flushGpuRetirements?.(FF), FF.drawCallCount = KF, FF._gpuTimerResolve?.()
+ ... (1089 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L66` → after: `L1309-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L1309-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/657.js#L1309-L1312) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/657.js#L66)

```diff
-   56547: (ss, ds, xs) => {
+   56509: (FF, cF, IF) => {
+     function KF(FF, cF) {
+       return Math.floor(Math.log2(Math.max(FF, cF))) + 1
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L68-L69` → after: `L1314-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L1314-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/657.js#L1314-L1320) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/657.js#L68-L69)

```diff
-       e: () => fs.h,
-       g: () => fs.n
+       c: () => KF
+     })
+   },
+   56477: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => oF,
+       g: () => rF
```

#### 9. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L71-L72` → after: `L1322-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L1322-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/657.js#L1322-L1379) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/657.js#L71-L72)

```diff
-     var fs = xs(43763);
-     (0, fs.s)()
+     var KF = IF(56485),
+       sF = IF(56489),
+       AF = IF(56494),
+       uF = IF(56498),
+       iF = IF(56507),
+       bF = IF(56509);
+ 
+     function oF(FF, cF, IF, iF) {
+       let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       (cF < 1 || IF < 1 || iF < 1) && (0, KF.b)(722, cF, IF, iF);
+       const rF = FF._device,
+         GF = oF.mipMaps ?? !0,
+         kF = oF.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
+         QF = rF.createTexture({
+           size: {
+             width: cF,
+ ... (42 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/658.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/658.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43)

#### 1. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L4)

```diff
-   56629: (ss, ds, xs) => {
+   56596: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L6)

```diff
-       d: () => Gs
+       c: () => oF
```

#### 3. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L8-L19` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L8-L15) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L8-L19)

```diff
-     var fs = xs(56613),
-       Bs = xs(56637);
- 
-     function Gs(ss) {
-       (0, Bs.c)(ss), (0, fs.q)(ss);
-       const ds = ss._surfaces;
-       for (const xs of ds) xs._renderingContexts.length = 0, xs._ro?.disconnect(), xs._context.unconfigure();
-       ds.length = 0;
-       try {
-         ss._disposeManagedResources?.(), ss._disposeStorageBuffers?.()
-       } finally {
-         ss._device.destroy()
+     var KF = IF(40071),
+       sF = IF(40104),
+       AF = IF(43446),
+       uF = IF(40076),
+       iF = IF(40184);
+     class bF {
+       constructor(FF, cF, IF, KF) {
+         this.name = FF, this.worldAxisForNormal = cF, this.worldAxisForFileX = IF, this.worldAxisForFileY = KF
```

#### 4. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L22-L76` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L18-L20) · [Before (L22-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L22-L76)

```diff
-   },
-   56613: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ks,
-       f: () => is,
-       j: () => ws,
-       l: () => Ls,
-       m: () => us,
-       p: () => Os,
-       q: () => ps
-     });
-     var fs = xs(56575);
-     var Bs = "Babylon Lite v1.32.0",
-       Gs = xs(56620);
- 
-     function Ys(ss) {
- ... (39 more removed lines; see GitHub link above)
+     class oF {
+       static _NearestPow2Floor(FF) {
+         return FF <= 1 ? 1 : 1 << Math.floor(Math.log2(FF))
```

#### 5. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L78-L104` → after: `L22-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L22-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L22-L61) · [Before (L78-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L78-L104)

```diff
-     }
- 
-     function Es(ss) {
-       const ds = ss._context.getCurrentTexture(),
-         xs = ss.scRT;
-       xs._colorTexture = ds, xs._colorView = ds.createView({
-         format: ss.format
-       }), xs._width = ds.width, xs._height = ds.height
-     }
- 
-     function qs(ss) {
-       const ds = ss.canvas;
-       if (!Ys(ds)) return;
-       const xs = ss._w ?? ds.clientWidth,
-         fs = ss._h ?? ds.clientHeight;
-       if (!(xs > 0 && fs > 0)) return;
- ... (11 more removed lines; see GitHub link above)
+       static ConvertCubeMapTextureToSphericalPolynomial(FF) {
+         if (!FF.isCube) return null;
+         FF.vN()?.gY().flushFramebuffer();
+         const cF = FF.getSize().width,
+           IF = FF._sphericalPolynomialTargetSize,
+           KF = IF > 0 ? this._NearestPow2Floor(IF) : 0,
+           sF = !FF.noMipmap && !0 === FF._texture?.generateMipMaps,
+           AF = KF > 0 && KF < cF && sF,
+           uF = AF ? Math.max(0, Math.round(Math.log2(cF / KF))) : 0,
+           iF = AF ? Math.max(1, Math.floor(cF / Math.pow(2, uF))) : cF,
+           bF = FF.readPixels(0, uF, void 0, !1),
+           oF = FF.readPixels(1, uF, void 0, !1);
+         let rF, GF;
+         FF.isRenderTarget ? (rF = FF.readPixels(3, uF, void 0, !1), GF = FF.readPixels(2, uF, void 0, !1)) : (rF = FF.readPixels(2, uF, void 0, !1), GF = FF.readPixels(3, uF, void 0, !1));
+         const kF = FF.readPixels(4, uF, void 0, !1),
+           QF = FF.readPixels(5, uF, void 0, !1),
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L106-L138` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L63-L64) · [Before (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L106-L138)

```diff
-     }
-     var Ks = 0;
- 
-     function ws(ss, ds) {
-       return -1 !== ss._renderingContexts.indexOf(ds)
-     }
- 
-     function Ls(ss, ds) {
-       return -1 === ss._renderingContexts.indexOf(ds) && (ss._renderingContexts.push(ds), !0)
-     }
-     var Vs = null;
-     var Fs = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
-     async function is(ss, ds) {
-       const Gs = await navigator.gpu.requestAdapter({
-         powerPreference: "high-performance",
-         ...Vs ? Vs() : {}
- ... (17 more removed lines; see GitHub link above)
+       static _AreaElement(FF, cF) {
+         return Math.atan2(FF * cF, Math.sqrt(FF * FF + cF * cF + 1))
```

#### 7. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L140-L149` → after: `L66-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L66-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L66-L90) · [Before (L140-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L140-L149)

```diff
-       let ws, Ls, is, Os;
-       if (Ks) {
-         const [{
-           wrapRenderableForFO: ss,
-           lightFoVersion: ds,
-           applyLightFoOffset: fs
-         }, {
-           makePackMeshWorld: Bs
-         }] = await Promise.all([xs.e(711).then((() => xs(67273))), xs.e(712).then((() => xs(67278)))]);
-         ws = ss, Ls = Bs, is = ds, Os = fs
+       static _DownsampleFace(FF, cF, IF, KF) {
+         const sF = FF instanceof Float32Array ? FF : Float32Array.from(FF),
+           AF = IF * IF * KF,
+           uF = new Float32Array(AF),
+           iF = cF / IF,
+           bF = 1 / (iF * iF);
+         for (let rF = 0; rF < IF; rF++) {
+           const FF = Math.floor(rF * iF),
+             AF = Math.floor((rF + 1) * iF);
+           for (let oF = 0; oF < IF; oF++) {
+             const GF = Math.floor(oF * iF),
+               kF = Math.floor((oF + 1) * iF),
+               QF = (rF * IF + oF) * KF;
+             for (let IF = 0; IF < KF; IF++) {
+               let iF = 0;
+               for (let uF = FF; uF < AF; uF++)
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L151-L209` → after: `L92-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L92-L103) · [Before (L151-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L151-L209)

```diff
-       const ps = {
-           _device: Xs
-         },
-         us = [ps];
-       return Object.assign(ps, {
-         engine: ps,
-         surfaces: us,
-         _surfaces: us,
-         _device: Xs,
-         _options: ds,
-         drawCallCount: 0,
-         gpuFrameTimeMs: 0,
-         useHighPrecisionMatrix: Ns,
-         useFloatingOrigin: Ks,
-         _animFrameId: 0,
-         _renderFn: null,
- ... (43 more removed lines; see GitHub link above)
+       static ConvertCubeMapToSphericalPolynomial(FF) {
+         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const IF = cF > 0 ? this._NearestPow2Floor(cF) : 0;
+         if (IF > 0 && FF.size > IF) {
+           const cF = 5 === FF.format ? 4 : 3,
+             KF = ["right", "left", "up", "down", "front", "back"],
+             sF = {};
+           for (const AF of KF) sF[AF] = this._DownsampleFace(FF[AF], FF.size, IF, cF);
+           FF = {
+             ...FF,
+             ...sF,
+             size: IF
```

#### 9. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L212-L215` → after: `L106-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L106-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L106-L139) · [Before (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L212-L215)

```diff
-         const ds = ss._currentEncoder;
-         for (let ss = 0; ss < xs.length; ss++) {
-           const fs = xs[ss];
-           fs._captureService?.(fs, ds)
+         const KF = new AF.c;
+         let bF = 0;
+         const oF = 2 / FF.size,
+           rF = oF,
+           GF = .5 * oF,
+           kF = GF - 1;
+         for (let AF = 0; AF < 6; AF++) {
+           const cF = this._FileFaces[AF],
+             IF = FF[cF.name];
+           let QF = kF;
+           const YF = 5 === FF.format ? 4 : 3;
+           for (let AF = 0; AF < FF.size; AF++) {
+             let zF = kF;
+             for (let rF = 0; rF < FF.size; rF++) {
+               const kF = cF.worldAxisForFileX.scale(zF).add(cF.worldAxisForFileY.scale(QF)).add(cF.worldAxisForNormal);
+               kF.normalize();
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L217-L219` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L141-L142) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L217-L219)

```diff
-         ss._gpuTimerEnd?.(ds), ss._cbs[0] = ds.finish(), ss._device.queue.submit(ss._cbs), ss._flushGpuRetirements?.(ss), ss.drawCallCount = fs, ss._gpuTimerResolve?.()
-       } finally {
-         ss._currentEncoder = void 0
+         const QF = 6 * (4 * Math.PI) / 6 / bF;
+         return KF.scaleInPlace(QF), KF.convertIncidentRadianceToIrradiance(), KF.convertIrradianceToLambertianRadiance(), AF.f.FromHarmonics(KF)
```

#### 11. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L223` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L147) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L223)

```diff
-   56581: (ss, ds, xs) => {
+   56590: (FF, cF, IF) => {
```

#### 12. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L225-L227` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L149) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L225-L227)

```diff
-       c: () => Bs,
-       d: () => Gs,
-       e: () => fs
+       DDSTools: () => YF
```

#### 13. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L229-L237` → after: `L151-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L151-L156) · [Before (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L229-L237)

```diff
-     var fs = globalThis.GPUTextureUsage,
-       Bs = globalThis.GPUBufferUsage,
-       Gs = globalThis.GPUShaderStage;
-     globalThis.GPUColorWrite
-   },
-   56637: (ss, ds, xs) => {
-     function fs(ss) {
-       Bs(ss.splice(0))
-     }
+     var KF = IF(40104),
+       sF = IF(41720),
+       AF = IF(56596),
+       uF = IF(43529);
+     const iF = 131072,
+       bF = 131072;
```

#### 14. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L240-L243` → after: `L159-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L159-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L159-L202) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L240-L243)

```diff
-       for (const xs of ss) try {
-         xs()
-       } catch (ds) {
-         console.error("GPU resource retirement failed.", ds)
+       return FF.charCodeAt(0) + (FF.charCodeAt(1) << 8) + (FF.charCodeAt(2) << 16) + (FF.charCodeAt(3) << 24)
+     }
+     const rF = oF("DXT1"),
+       GF = oF("DXT3"),
+       kF = oF("DXT5"),
+       QF = oF("DX10");
+     class YF {
+       static GetDDSInfo(FF) {
+         const cF = new Int32Array(FF.buffer, FF.byteOffset, 31),
+           IF = new Int32Array(FF.buffer, FF.byteOffset, 35);
+         let KF = 1;
+         cF[2] & iF && (KF = Math.max(1, cF[7]));
+         const sF = cF[21],
+           AF = sF === QF ? IF[32] : 0;
+         let uF = 0;
+         switch (sF) {
+ ... (28 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L245-L295` → after: `L204-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L204-L213) · [Before (L245-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L245-L295)

```diff
-     }
- 
-     function Gs(ss, ds) {
-       ss._flushGpuRetirements ??= Ys, (ss._retirements ??= []).push(ds)
-     }
- 
-     function Ys(ss) {
-       const ds = ss._retirements;
-       if (!ds) return;
-       ss._retirements = null;
-       const xs = ss._retiring ??= new Set;
-       xs.add(ds), queueMicrotask((() => {
-         ss._device.queue.onSubmittedWorkDone().then((() => {
-           xs.delete(ds), fs(ds)
-         })).catch((() => {}))
-       }))
- ... (35 more removed lines; see GitHub link above)
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
+         const iF = new Float32Array(KF),
+           bF = new Uint16Array(sF, IF);
+         let oF = 0;
+         for (let rF = 0; rF < cF; rF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 4 * (cF + rF * FF);
+             iF[oF] = (0, uF.d)(bF[IF]), iF[oF + 1] = (0, uF.d)(bF[IF + 1]), iF[oF + 2] = (0, uF.d)(bF[IF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = AF : iF[oF + 3] = (0, uF.d)(bF[IF + 3]), oF += 4
+           }
+         return iF
```

#### 16. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L297-L338` → after: `L215-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L215-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L215-L227) · [Before (L297-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L297-L338)

```diff
-     }
- 
-     function Ys(ss, ds) {
-       if (ss._eager) return void ss._syncEager?.(ds);
-       Xs(ss);
-       const xs = ss._descriptor,
-         {
-           width: Gs,
-           height: Ys
-         } = (ss._resolveSize ?? Bs)(xs);
-       ss._width = Gs, ss._height = Ys;
-       const rs = ds._device;
-       xs.format && (ss._colorTexture = rs.createTexture({
-         label: xs.lbl,
-         size: {
-           width: Gs,
- ... (26 more removed lines; see GitHub link above)
+       static _GetHalfFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
+         if (YF.StoreLODInAlphaChannel) {
+           const iF = new Uint16Array(KF),
+             bF = new Uint16Array(sF, IF);
+           let oF = 0;
+           for (let IF = 0; IF < cF; IF++)
+             for (let cF = 0; cF < FF; cF++) {
+               const KF = 4 * (cF + IF * FF);
+               iF[oF] = bF[KF], iF[oF + 1] = bF[KF + 1], iF[oF + 2] = bF[KF + 2], iF[oF + 3] = (0, uF.j)(AF), oF += 4
+             }
+           return iF
+         }
+         return new Uint16Array(sF, IF, KF)
```

#### 17. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L340-L427` → after: `L229-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L229-L241) · [Before (L340-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L340-L427)

```diff
-     }
-   },
-   56648: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => fs,
-       e: () => Bs,
-       f: () => Gs
-     });
-     var fs = Float32Array,
-       Bs = Float64Array,
-       Gs = Uint32Array
-   },
-   56655: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => fs
-     });
- ... (72 more removed lines; see GitHub link above)
+       static _GetFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
+         if (YF.StoreLODInAlphaChannel) {
+           const uF = new Float32Array(KF),
+             iF = new Float32Array(sF, IF);
+           let bF = 0;
+           for (let IF = 0; IF < cF; IF++)
+             for (let cF = 0; cF < FF; cF++) {
+               const KF = 4 * (cF + IF * FF);
+               uF[bF] = iF[KF], uF[bF + 1] = iF[KF + 1], uF[bF + 2] = iF[KF + 2], uF[bF + 3] = AF, bF += 4
+             }
+           return uF
+         }
+         return new Float32Array(sF, IF, KF)
```

#### 18. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L429-L446` → after: `L243-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L243-L249) · [Before (L429-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L429-L446)

```diff
-       let Es = Xs.get(rs);
-       return Es || Xs.set(rs, Es = Bs.createSampler(ds)), Es
-     }
-   },
-   56645: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => zs,
-       e: () => os
-     });
-     var fs = xs(56620),
-       Bs = xs(56613);
- 
-     function Gs(ss, ds) {
-       ds._passes.length = 0, ss._currentProcessedTask = ds;
-       try {
-         ds.record()
- ... (2 more removed lines; see GitHub link above)
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(FF, cF, IF, KF, sF, AF) {
+         const iF = new Uint16Array(KF),
+           bF = new Float32Array(sF, IF);
+         let oF = 0;
+         for (let rF = 0; rF < cF; rF++)
+           for (let cF = 0; cF < FF; cF++) iF[oF] = (0, uF.j)(bF[oF]), iF[oF + 1] = (0, uF.j)(bF[oF + 1]), iF[oF + 2] = (0, uF.j)(bF[oF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = (0, uF.j)(AF) : iF[oF + 3] = (0, uF.j)(bF[oF + 3]), oF += 4;
+         return iF
```

#### 19. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L448-L501` → after: `L251-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L251-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L251-L258) · [Before (L448-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L448-L501)

```diff
-     }
-     var Ys = xs(56648);
- 
-     function Xs(ss) {
-       const ds = ss.worldMatrixVersion;
-       if (ss._viewVer === ds) return ss._viewCache;
-       const xs = ss._viewCache,
-         fs = ss.worldMatrix,
-         Bs = ss._useFloatingOrigin,
-         Gs = Bs ? 0 : fs[12],
-         Ys = Bs ? 0 : fs[13],
-         Xs = Bs ? 0 : fs[14];
-       return xs[0] = fs[0], xs[1] = fs[4], xs[2] = fs[8], xs[3] = 0, xs[4] = fs[1], xs[5] = fs[5], xs[6] = fs[9], xs[7] = 0, xs[8] = fs[2], xs[9] = fs[6], xs[10] = fs[10], xs[11] = 0, xs[12] = -(fs[0] * Gs + fs[1] * Ys + fs[2] * Xs), xs[13] = -(fs[4] * Gs + fs[5] * Ys + fs[6] * X … [truncated]
-     }
-     var rs = null;
- 
- ... (38 more removed lines; see GitHub link above)
+       static _GetFloatAsUIntRGBAArrayBuffer(FF, cF, IF, sF, AF, uF) {
+         const iF = new Uint8Array(sF),
+           bF = new Float32Array(AF, IF);
+         let oF = 0;
+         for (let rF = 0; rF < cF; rF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 4 * (cF + rF * FF);
+             iF[oF] = 255 * (0, KF.Clamp)(bF[IF]), iF[oF + 1] = 255 * (0, KF.Clamp)(bF[IF + 1]), iF[oF + 2] = 255 * (0, KF.Clamp)(bF[IF + 2]), YF.StoreLODInAlphaChannel ? iF[oF + 3] = uF : iF[oF + 3] = 255 * (0, KF.Clamp)(bF[IF + 3]), oF += 4
```

#### 20. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L503-L616` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L260) · [Before (L503-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L503-L616)

```diff
-         }, {
-           binding: 1,
-           visibility: Ns.d.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }]
-       }), xs.set(ds, fs)), fs
-     }
- 
-     function Fs(ss, ds, xs) {
-       const fs = ss._device,
-         Bs = Ks(ss, ds.byteLength, xs);
-       try {
-         fs.queue.writeBuffer(Bs, 0, ds.buffer, ds.byteOffset, ds.byteLength)
-       } catch (Gs) {
- ... (98 more removed lines; see GitHub link above)
+         return iF
```

#### 21. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L618-L719` → after: `L262-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L262-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L262-L269) · [Before (L618-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L618-L719)

```diff
-     }
- 
-     function Ws(ss, ds, xs) {
-       ss.clr ??= !0;
-       const Bs = ss.rt._descriptor,
-         Gs = ss.depth?._descriptor,
-         rs = {
-           _colorFormat: Bs.format,
-           _depthStencilFormat: Gs?.dFormat ?? Bs.dFormat,
-           _depthCompare: Bs.depthCompare ?? Gs?.depthCompare,
-           _sampleCount: Bs.samples
-         },
-         qs = {
-           loadOp: "clear",
-           storeOp: "store"
-         },
- ... (86 more removed lines; see GitHub link above)
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(FF, cF, IF, sF, AF, iF) {
+         const bF = new Uint8Array(sF),
+           oF = new Uint16Array(AF, IF);
+         let rF = 0;
+         for (let GF = 0; GF < cF; GF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 4 * (cF + GF * FF);
+             bF[rF] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF])), bF[rF + 1] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 1])), bF[rF + 2] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 2])), YF.StoreLODInAlphaChannel ? bF[rF + 3] = iF : bF[rF + 3] = 255 * (0, KF.Clamp)((0, uF.d)(oF[IF + 3])), rF … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L721-L806` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L271) · [Before (L721-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L721-L806)

```diff
-         };
-       return Ns
-     }
- 
-     function cs(ss, ds) {
-       return ds._sortDistance - ss._sortDistance || ss.renderable.order - ds.renderable.order
-     }
- 
-     function Hs(ss, ds) {
-       return ss.renderable.order - ds.renderable.order
-     }
- 
-     function vs(ss) {
-       let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss._renderables,
-         xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Bs = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
- ... (70 more removed lines; see GitHub link above)
+         return bF
```

#### 23. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L808-L826` → after: `L273-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L273-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L273-L280) · [Before (L808-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L808-L826)

```diff
-       let qs = Xs.length;
-       return ds.executeBundles(rs), ds.setBindGroup(0, Es), qs += Zs(ds, ss._directBindings, xs), qs += Zs(ds, ss._transparentBindings, xs), qs
-     }
- 
-     function Ts(ss, ds) {
-       let xs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const fs = es(ds, ss.Dw)._buffer;
-       if (fs === ss._lightsUBO) return;
-       const Bs = ds._device.createBindGroup({
-         layout: Vs(ds),
-         entries: [{
-           binding: 0,
-           resource: {
-             buffer: ss._sceneUBO
-           }
-         }, {
- ... (3 more removed lines; see GitHub link above)
+       static _GetRGBAArrayBuffer(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+         const oF = new Uint8Array(KF),
+           rF = new Uint8Array(sF, IF);
+         let GF = 0;
+         for (let kF = 0; kF < cF; kF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 4 * (cF + kF * FF);
+             oF[GF] = rF[IF + AF], oF[GF + 1] = rF[IF + uF], oF[GF + 2] = rF[IF + iF], oF[GF + 3] = rF[IF + bF], GF += 4
```

#### 24. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L828-L842` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L282) · [Before (L828-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L828-L842)

```diff
-         }]
-       });
-       ss._lightsUBO = fs, ss._sceneBG = Bs, xs && (ss._ob = [])
-     }
- 
-     function ys(ss, ds) {
-       for (const xs of ss) xs.update?.(ds)
-     }
- 
-     function Zs(ss, ds, xs) {
-       let fs = null,
-         Bs = 0;
-       for (const Gs of ds) {
-         const ds = Gs.renderable.mesh;
-         ds && !1 === ds.visible || (Gs.pipeline !== fs && (ss.setPipeline(Gs.pipeline), fs = Gs.pipeline), Bs += Gs.draw(ss, xs))
+         return oF
```

#### 25. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L844-L881` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L284-L285) · [Before (L844-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L844-L881)

```diff
-       return Bs
-     }
- 
-     function Cs(ss) {
-       const ds = ss._materialSwapQueue;
-       if (!ds[0] || ss._runtimeBuilds?.w) return;
-       let fs, Bs, Gs;
-       const Ys = ss._renderables;
-       for (const xs of ds) {
-         const ds = xs.material;
-         if (!ds) continue;
-         const Xs = xs._runtimeThinBuild;
-         if (Xs) {
-           Bs = Xs(ss, xs, Bs);
-           continue
-         }
- ... (22 more removed lines; see GitHub link above)
+       static _ExtractLongWordOrder(FF) {
+         return 0 === FF || 255 === FF || -16777216 === FF ? 0 : 1 + YF._ExtractLongWordOrder(FF >> 8)
```

#### 26. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L883-L948` → after: `L287-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L287-L294) · [Before (L883-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L883-L948)

```diff
-       if (fs && (Ys.sort(((ss, ds) => ss.order - ds.order)), ss._renderableVersion++, ss._materialEpoch++), ds.length = 0, !Gs) return Bs;
-       const Xs = Gs;
-       return xs.e(716).then((() => xs(67296))).then((ds => {
-         let {
-           C: xs
-         } = ds;
-         return xs(ss, Xs, Bs)
-       }), (ds => {
-         const xs = ss._runtimeBuilds;
-         xs ? xs._x(ds) : console.error(ds)
-       }))
-     }
-     var As = null;
- 
-     function zs(ss, ds) {
-       const xs = ss.engine,
- ... (50 more removed lines; see GitHub link above)
+       static _GetRGBArrayBuffer(FF, cF, IF, KF, sF, AF, uF, iF) {
+         const bF = new Uint8Array(KF),
+           oF = new Uint8Array(sF, IF);
+         let rF = 0;
+         for (let GF = 0; GF < cF; GF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = 3 * (cF + GF * FF);
+             bF[rF] = oF[IF + AF], bF[rF + 1] = oF[IF + uF], bF[rF + 2] = oF[IF + iF], rF += 3
```

#### 27. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L950-L998` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L296) · [Before (L950-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L950-L998)

```diff
-         },
-         Ys = function() {
-           const ss = {
-             _tasks: [],
-             _currentProcessedTask: null,
-             build() {
-               for (let ds = 0; ds < ss._tasks.length; ds++) Gs(ss, ss._tasks[ds]);
-               for (const ds of ss._tasks)
-                 for (const ss of ds._passes) ss._initialize()
-             },
-             execute() {
-               let ds = 0;
-               for (const xs of ss._tasks)
-                 if (!1 !== xs.executionEnabled)
-                   if (xs.execute) ds += xs.execute();
-                   else
- ... (33 more removed lines; see GitHub link above)
+         return bF
```

#### 28. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L1000-L1006` → after: `L298-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L298-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L298-L307) · [Before (L1000-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L1000-L1006)

```diff
-       return Bs._disposables.push((() => Ys.dispose())), Bs
-     }
-     async function as(ss) {
-       const ds = ss;
-       for (ds._built || (ds._materialSwapQueue.length = 0); ds._deferredBuilders.length;) {
-         const ss = ds._deferredBuilders.splice(0);
-         await Promise.all(ss.map((ss => ss())))
+       static _GetLuminanceArrayBuffer(FF, cF, IF, KF, sF) {
+         const AF = new Uint8Array(KF),
+           uF = new Uint8Array(sF, IF);
+         let iF = 0;
+         for (let bF = 0; bF < cF; bF++)
+           for (let cF = 0; cF < FF; cF++) {
+             const IF = cF + bF * FF;
+             AF[iF] = uF[IF], iF++
+           }
+         return AF
```

#### 29. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L1008-L1169` → after: `L309-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L309-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L309-L354) · [Before (L1008-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L1008-L1169)

```diff
-       await Cs(ds), As?.get(ds)?.() || (ds._runtimeBuilds?._e(), ds._renderableVersion++, ds._built = !0), await (ds._rebuildHook?.(ds))
-     }
-     var ls = null;
-     async function os(ss) {
-       const ds = ss,
-         fs = ds.surface;
-       (0, Bs.j)(fs, ds) || (await as(ss), ds._renderables.sort(ms), await Promise.all(ds._frameGraph._tasks.map((ss => ss._preload?.()))), ls && await ls(ds), ds._frameGraph.build(), fs._renderingContexts[0] && (await xs.e(714).then((() => xs(67289)))).configureSwapchainOverlaySc … [truncated]
-     }
-     var ms = (ss, ds) => ss.order - ds.order
-   },
-   56611: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Es,
-       f: () => qs
-     });
-     var fs = xs(56575),
- ... (146 more removed lines; see GitHub link above)
+       static UploadDDSLevels(FF, cF, IF, KF, uF, bF) {
+         let oF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
+           zF = arguments.length > 7 ? arguments[7] : void 0,
+           BF = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
+           JF = null;
+         KF.sphericalPolynomial && (JF = []);
+         const SF = !!FF.getCaps().s3tc;
+         cF.generateMipMaps = uF;
+         const VF = new Int32Array(IF.buffer, IF.byteOffset, 31);
+         let tF, RF, pF, fF, MF, eF, DF, LF = 0,
+           CF = 0,
+           xF = 1;
+         if (542327876 !== VF[0]) return void sF.e.Error("Invalid magic number in DDS header");
+         if (!KF.isFourCC && !KF.isRGB && !KF.isLuminance) return void sF.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (KF.isCompressed && !SF) return void sF.e.Error("Compressed textures are not supported on this platform.");
+         let aF = VF[22];
+ ... (30 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L1171-L1223` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L356) · [Before (L1171-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L1171-L1223)

```diff
-             const [Xs, rs] = await Promise.all([Os.popErrorScope(), Os.popErrorScope()]);
-             if (xs) throw xs;
-             const Es = rs ?? Xs;
-             if (Es) throw new Error(`createTexture2DFromExternalImage: GPU upload failed: ${Es.message}`, {
-               cause: Es
-             });
-             const qs = is.texture;
-             return qs && Gs || (0, fs.b)(677), {
-               texture: qs,
-               view: qs.createView(),
-               sampler: Gs,
-               width: Ns,
-               height: Ks
-             }
-           }, bs = await (ss._dlr?.x(Vs, Ns, Ks, ps, us, es, Rs, Ls, Ss)) ?? await Ss(Vs);
-         return (0, Gs.e)(bs), bs
- ... (37 more removed lines; see GitHub link above)
+             if (FF) break
```

#### 31. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L1225-L1262` → after: `L358-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L358-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L358-L409) · [Before (L1225-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L1225-L1262)

```diff
-         }, {
-           binding: 1,
-           visibility: fs.d.FRAGMENT,
-           sampler: {}
-         }]
-       })
-     }
- 
-     function ws(ss, ds, xs) {
-       const fs = ss._device,
-         Bs = fs.createCommandEncoder();
-       Ls(ss, ds, Bs, xs), fs.queue.submit([Bs.finish()])
-     }
- 
-     function Ls(ss, ds, xs, fs) {
-       if (ds.mipLevelCount <= 1) return;
- ... (22 more removed lines; see GitHub link above)
+           default:
+             return void sF.e.Error(["Unsupported FourCC code:", (PF = tF, String.fromCharCode(255 & PF, PF >> 8 & 255, PF >> 16 & 255, PF >> 24 & 255))])
+         }
+         var PF;
+         const TF = YF._ExtractLongWordOrder(VF[23]),
+           dF = YF._ExtractLongWordOrder(VF[24]),
+           XF = YF._ExtractLongWordOrder(VF[25]),
+           yF = YF._ExtractLongWordOrder(VF[26]);
+         qF && (CF = FF._getRGBABufferInternalSizedFormat(KF.textureType)), eF = 1, VF[2] & iF && !1 !== uF && (eF = Math.max(1, VF[7]));
+         const lF = zF || 0,
+           HF = FF.getCaps();
+         for (let sF = lF; sF < bF; sF++) {
+           for (RF = VF[4], pF = VF[3], DF = 0; DF < eF; ++DF) {
+             if (-1 === oF || oF === DF) {
+               const AF = -1 === oF ? DF : 0;
+               if (!KF.isCompressed && KF.isFourCC) {
+ ... (36 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L1264-L1305` → after: `L411-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L411-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L411-L426) · [Before (L1264-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L1264-L1305)

```diff
-           }), Xs.set(ds, fs)), fs
-         }(ss, ds.format),
-         Ys = null != fs ? {
-           dimension: "2d",
-           baseArrayLayer: fs,
-           arrayLayerCount: 1
-         } : {};
-       for (let Xs = 1; Xs < ds.mipLevelCount; Xs++) {
-         const ss = ds.createView({
-             baseMipLevel: Xs - 1,
-             mipLevelCount: 1,
-             ...Ys
-           }),
-           fs = ds.createView({
-             baseMipLevel: Xs,
-             mipLevelCount: 1,
- ... (26 more removed lines; see GitHub link above)
+             fF += aF ? RF * pF * (aF / 8) : LF, RF *= .5, pF *= .5, RF = Math.max(1, RF), pF = Math.max(1, pF)
+           }
+           if (void 0 !== zF) break
+         }
+         JF && JF.length > 0 ? KF.sphericalPolynomial = AF.c.ConvertCubeMapToSphericalPolynomial({
+           size: VF[4],
+           right: JF[0],
+           left: JF[1],
+           up: JF[2],
+           down: JF[3],
+           front: JF[4],
+           back: JF[5],
+           format: 5,
+           type: 1,
+           gammaSpace: !1
+         }) : KF.sphericalPolynomial = void 0
```

#### 33. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L1308-L1379` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/658.js#L429) · [Before (L1308-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/658.js#L1308-L1379)

```diff
-   },
-   56596: (ss, ds, xs) => {
-     function fs(ss, ds) {
-       return Math.floor(Math.log2(Math.max(ss, ds))) + 1
-     }
-     xs.d(ds, {
-       d: () => fs
-     })
-   },
-   56566: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Es,
-       d: () => qs
-     });
-     var fs = xs(56575),
-       Bs = xs(56581),
- ... (56 more removed lines; see GitHub link above)
+     YF.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/659.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/659.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d)

#### 1. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/659.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/659.js#L2)

```diff
- export const ids = [659];
+ export const ids = [658, 659];
```

#### 2. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/659.js#L4-L43) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/659.js#L4)

```diff
-   56681: (ss, ds, xs) => {
+   56608: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       _DDSTextureLoader: () => AF
+     });
+     var KF = IF(43446),
+       sF = IF(56590);
+     class AF {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(FF, cF, IF, AF) {
+         const uF = cF.gY();
+         let iF, bF = !1,
+           oF = 1e3;
+         if (Array.isArray(FF))
+           for (let KF = 0; KF < FF.length; KF++) {
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L6` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/659.js#L45) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/659.js#L6)

```diff
-       e: () => Es
+       c: () => oF
```
