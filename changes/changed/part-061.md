# Changed — Bundle Modifications Report (Part 061 / 148)

- **Updated at**: `2026-12-11T03:19 JST`
- **Part**: `61 / 148` (**431** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 060](part-060.md) · [Part 062 →](part-062.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (u5xdw.1043d2f9 → b4ruis.e87503e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (2530 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 652. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9166` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9162) · [Before (L9166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9166)

```diff
-         [Sr, Er, Br, Nr] = gr[Zr],
+         [zf, uf, Xf, of] = df[nf],
```

#### 653. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9169-L9174` → after: `L9165-L9170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9165-L9170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9165-L9170) · [Before (L9169-L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9169-L9174)

```diff
-         Lr = Rr.i.Lerp(new Rr.i(Er, Br), new Rr.i(zr, Dr), Kr),
-         lr = Rr.i.Normalize(new Rr.i(1, Nr)),
-         Qr = Rr.i.Normalize(new Rr.i(1, pr)),
-         Fr = Rr.i.Normalize(Rr.i.Lerp(lr, Qr, Kr)),
-         ar = (0, dr.d)(Wr, -150, nr);
-       Lr.Imr(Fr.scale(ar / 3e3));
+         Tf = af.m.Lerp(new af.m(uf, Xf), new af.m(wf, Uf), rf),
+         Of = af.m.Normalize(new af.m(1, of)),
+         kf = af.m.Normalize(new af.m(1, Jf)),
+         Kf = af.m.Normalize(af.m.Lerp(Of, kf, rf)),
+         lf = (0, Ef.b)(tf, -150, Df);
+       Tf.lIf(Kf.scale(lf / 3e3));
```

#### 654. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9178` → after: `L9174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9174) · [Before (L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9178)

```diff
-       return new Rr.j(Ar / fr, 1, (1 - Ar - fr) / fr)
+       return new af.o(Qf / Yf, 1, (1 - Qf - Yf) / Yf)
```

#### 655. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9180-L9181` → after: `L9176-L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9176-L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9176-L9177) · [Before (L9180-L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9180-L9181)

```diff
-     const Er = Rr.b.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
-       Br = Rr.b.Invert(Er);
+     const uf = af.e.FromArray([.8951, -.7502, .0389, 0, .2664, 1.7135, -.0685, 0, -.1614, .0367, 1.0296, 0, 0, 0, 0, 1]),
+       Xf = af.e.Invert(uf);
```

#### 656. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9183-L9185` → after: `L9179-L9181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9179-L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9179-L9181) · [Before (L9183-L9185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9183-L9185)

```diff
-     function Nr(rr, Wr) {
-       const or = Wr > 0 ? rr / Wr : 10;
-       return (0, dr.d)(or, .1, 10)
+     function of(ff, tf) {
+       const If = tf > 0 ? ff / tf : 10;
+       return (0, Ef.b)(If, .1, 10)
```

#### 657. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9189-L9191` → after: `L9185-L9187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9185-L9187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9185-L9187) · [Before (L9189-L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9189-L9191)

```diff
-       const or = Rr.j.TransformNormal(rr, Er),
-         mr = Rr.j.TransformNormal(Wr, Er),
-         xr = Rr.b.FromArray([Nr(mr.x, or.x), 0, 0, 0, 0, Nr(mr.y, or.y), 0, 0, 0, 0, Nr(mr.z, or.z), 0, 0, 0, 0, 1]);
+       const If = af.o.TransformNormal(ff, uf),
+         bf = af.o.TransformNormal(tf, uf),
+         ef = af.e.FromArray([of(bf.x, If.x), 0, 0, 0, 0, of(bf.y, If.y), 0, 0, 0, 0, of(bf.z, If.z), 0, 0, 0, 0, 1]);
```

#### 658. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9194-L9199` → after: `L9190-L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9190-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9190-L9195) · [Before (L9194-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9194-L9199)

```diff
-     const zr = new Rr.j(.95047, 1, 1.08883),
-       Dr = Rr.b.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Ur(zr, Sr(6500, 0))),
-       pr = Rr.b.Invert(Dr),
-       Kr = Rr.j.TransformNormal(new Rr.j(1, 1, 1), Dr);
-     var Lr = or(41440),
-       lr = or(41531);
+     const wf = new af.o(.95047, 1, 1.08883),
+       Uf = af.e.FromArray([.4124564, .2126729, .0193339, 0, .3575761, .7151522, .119192, 0, .1804375, .072175, .9503041, 0, 0, 0, 0, 1]).multiply(Cf(wf, zf(6500, 0))),
+       Jf = af.e.Invert(Uf),
+       rf = af.o.TransformNormal(new af.o(1, 1, 1), Uf);
+     var Tf = If(41379),
+       Of = If(41460);
```

#### 659. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9202` → after: `L9198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9198) · [Before (L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9202)

```diff
-       let Wr, or, Vr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur = [],
+       let tf, If, Lf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf = [],
```

#### 660. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9228` → after: `L9224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9224) · [Before (L9228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9228)

```diff
-           this._dirty = !0, this._tempColor = new Zr.e(0, 0, 0, 0), this._globalCurve = new Zr.e(0, 0, 0, 0), this._highlightsCurve = new Zr.e(0, 0, 0, 0), this._midtonesCurve = new Zr.e(0, 0, 0, 0), this._shadowsCurve = new Zr.e(0, 0, 0, 0), this._positiveCurve = new Zr.e(0, 0,  … [truncated]
+           this._dirty = !0, this._tempColor = new nf.f(0, 0, 0, 0), this._globalCurve = new nf.f(0, 0, 0, 0), this._highlightsCurve = new nf.f(0, 0, 0, 0), this._midtonesCurve = new nf.f(0, 0, 0, 0), this._shadowsCurve = new nf.f(0, 0, 0, 0), this._positiveCurve = new nf.f(0, 0,  … [truncated]
```

#### 661. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9375` → after: `L9371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9371) · [Before (L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9375)

```diff
-           return Lr.c.Clone((() => new rr), this)
+           return Tf.e.Clone((() => new ff), this)
```

#### 662. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9378` → after: `L9374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9374) · [Before (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9378)

```diff
-           return Lr.c.Serialize(this)
+           return Tf.e.Serialize(this)
```

#### 663. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9388` → after: `L9384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9384) · [Before (L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9388)

```diff
-         Wr = [(0, xr.G)()], or = [(0, xr.G)()], Vr = [(0, xr.G)()], dr = [(0, xr.G)()], Rr = [(0, xr.G)()], gr = [(0, xr.G)()], Xr = [(0, xr.G)()], nr = [(0, xr.G)()], Sr = [(0, xr.G)()], Er = [(0, xr.G)()], Br = [(0, xr.G)()], Nr = [(0, xr.G)()], (0, mr.g)(null, null, Wr, {
+         tf = [(0, ef.J)()], If = [(0, ef.J)()], Lf = [(0, ef.J)()], Ef = [(0, ef.J)()], af = [(0, ef.J)()], df = [(0, ef.J)()], sf = [(0, ef.J)()], Df = [(0, ef.J)()], zf = [(0, ef.J)()], uf = [(0, ef.J)()], Xf = [(0, ef.J)()], of = [(0, ef.J)()], (0, bf.j)(null, null, tf, {
```

#### 664. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9401` → after: `L9397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9397) · [Before (L9401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9401)

```diff
-         }, Ur, zr), (0, mr.g)(null, null, or, {
+         }, Cf, wf), (0, bf.j)(null, null, If, {
```

#### 665. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9414` → after: `L9410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9410) · [Before (L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9414)

```diff
-         }, Dr, pr), (0, mr.g)(null, null, Vr, {
+         }, Uf, Jf), (0, bf.j)(null, null, Lf, {
```

#### 666. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9427` → after: `L9423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9423) · [Before (L9427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9427)

```diff
-         }, Kr, Qr), (0, mr.g)(null, null, dr, {
+         }, rf, kf), (0, bf.j)(null, null, Ef, {
```

#### 667. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9440` → after: `L9436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9436) · [Before (L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9440)

```diff
-         }, Fr, ar), (0, mr.g)(null, null, Rr, {
+         }, Kf, lf), (0, bf.j)(null, null, af, {
```

#### 668. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9453` → after: `L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9449) · [Before (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9453)

```diff
-         }, Cr, Ar), (0, mr.g)(null, null, gr, {
+         }, Bf, Qf), (0, bf.j)(null, null, df, {
```

#### 669. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9466` → after: `L9462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9462) · [Before (L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9466)

```diff
-         }, fr, wr), (0, mr.g)(null, null, Xr, {
+         }, Yf, Af), (0, bf.j)(null, null, sf, {
```

#### 670. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9479` → after: `L9475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9475) · [Before (L9479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9479)

```diff
-         }, Or, kr), (0, mr.g)(null, null, nr, {
+         }, Sf, Vf), (0, bf.j)(null, null, Df, {
```

#### 671. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9492` → after: `L9488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9488) · [Before (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9492)

```diff
-         }, hr, cr), (0, mr.g)(null, null, Sr, {
+         }, jf, Rf), (0, bf.j)(null, null, zf, {
```

#### 672. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9505` → after: `L9501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9501) · [Before (L9505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9505)

```diff
-         }, br, Gr), (0, mr.g)(null, null, Er, {
+         }, Pf, yf), (0, bf.j)(null, null, uf, {
```

#### 673. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9518` → after: `L9514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9514) · [Before (L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9518)

```diff
-         }, tr, er), (0, mr.g)(null, null, Br, {
+         }, mf, hf), (0, bf.j)(null, null, Xf, {
```

#### 674. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9531` → after: `L9527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9527) · [Before (L9531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9531)

```diff
-         }, Ir, vr), (0, mr.g)(null, null, Nr, {
+         }, vf, Nf), (0, bf.j)(null, null, of, {
```

#### 675. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9550` → after: `L9546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9546) · [Before (L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9550)

```diff
-       })(), rr.PrepareUniforms = lr.e, rr
+       })(), ff.PrepareUniforms = Of.d, ff
```

#### 676. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9559-L9561` → after: `L9555-L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9555-L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9555-L9557) · [Before (L9559-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9559-L9561)

```diff
-     var ar = or(41317),
-       Cr = or(41533),
-       Ar = or(41402);
+     var lf = If(41290),
+       Bf = If(41462),
+       Qf = If(41357);
```

#### 677. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9564` → after: `L9560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9560) · [Before (L9564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9564)

```diff
-         let Wr, or, gr, Er, Br, Nr, zr, lr, Ar, fr, wr, Or, kr, hr, cr, br, Gr, tr, er, Ir, vr, Mr, Jr, qr, Hr, ur, Tr, Yr, sr = [],
+         let tf, If, df, uf, Xf, of, wf, Of, Qf, Yf, Af, Sf, Vf, jf, Rf, Pf, yf, mf, hf, vf, Nf, Gf, Zf, xf, Mf, Wf, qf, gf, pf = [],
```

#### 678. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9622` → after: `L9618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9618) · [Before (L9622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9622)

```diff
-             this.colorCurves = (0, mr.k)(this, sr, new Qr), this._colorCurvesEnabled = ((0, mr.k)(this, yr), (0, mr.k)(this, ir, !1)), this._colorGradingTexture = ((0, mr.k)(this, Pr), (0, mr.k)(this, jr, void 0)), this._colorGradingEnabled = ((0, mr.k)(this, rW), (0, mr.k)(this, … [truncated]
+             this.colorCurves = (0, bf.l)(this, pf, new kf), this._colorCurvesEnabled = ((0, bf.l)(this, Ff), (0, bf.l)(this, Hf, !1)), this._colorGradingTexture = ((0, bf.l)(this, ft), (0, bf.l)(this, tt, void 0)), this._colorGradingEnabled = ((0, bf.l)(this, It), (0, bf.l)(this, … [truncated]
```

#### 679. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9688` → after: `L9684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9684) · [Before (L9688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9688)

```diff
-             rr = Number.isNaN(rr) ? Xr : Math.max(rr, Xr), this._temperature !== rr && (this._temperature = rr, this._updateParameters())
+             ff = Number.isNaN(ff) ? sf : Math.max(ff, sf), this._temperature !== ff && (this._temperature = ff, this._updateParameters())
```

#### 680. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9694` → after: `L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9690) · [Before (L9694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9694)

```diff
-             rr = (0, dr.d)(rr, -150, nr), this._tint !== rr && (this._tint = rr, this._updateParameters())
+             ff = (0, Ef.b)(ff, -150, Df), this._tint !== ff && (this._tint = ff, this._updateParameters())
```

#### 681. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9700` → after: `L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9696) · [Before (L9700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9700)

```diff
-               return Rr.b.GetAsMatrix3x3(mr)
+               return af.e.GetAsMatrix3x3(bf)
```

#### 682. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9782-L9783` → after: `L9778-L9779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9778-L9779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9778-L9779) · [Before (L9782-L9783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9782-L9783)

```diff
-               const or = 1 / (this.outputTextureWidth || rr.pD().getRenderWidth()),
-                 mr = 1 / (this.outputTextureHeight || rr.pD().getRenderHeight());
+               const If = 1 / (this.outputTextureWidth || ff.mC().getRenderWidth()),
+                 bf = 1 / (this.outputTextureHeight || ff.mC().getRenderHeight());
```

#### 683. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9785` → after: `L9781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9781) · [Before (L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9785)

```diff
-                 const xr = null != Wr ? Wr : mr / or;
+                 const ef = null != tf ? tf : bf / If;
```

#### 684. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9789` → after: `L9785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9785) · [Before (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9789)

```diff
-                 Zr = (0, ar.i)(Zr, dr, this.vignetteStretch), Vr = (0, ar.i)(Vr, dr, this.vignetteStretch), rr.setFloat4("vignetteSettings1", Zr, Vr, -Zr * this.vignetteCenterX, -Vr * this.vignetteCenterY);
+                 nf = (0, lf.k)(nf, Ef, this.vignetteStretch), Lf = (0, lf.k)(Lf, Ef, this.vignetteStretch), ff.setFloat4("vignetteSettings1", nf, Lf, -nf * this.vignetteCenterX, -Lf * this.vignetteCenterY);
```

#### 685. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9801` → after: `L9797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9797) · [Before (L9801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9801)

```diff
-             return Lr.c.Clone((() => new rr), this)
+             return Tf.e.Clone((() => new ff), this)
```

#### 686. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9804` → after: `L9800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9800) · [Before (L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9804)

```diff
-             return Lr.c.Serialize(this)
+             return Tf.e.Serialize(this)
```

#### 687. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9814` → after: `L9810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9810) · [Before (L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9814)

```diff
-           Wr = [(0, xr.g)()], or = [(0, xr.G)()], gr = [(0, xr.A)("colorGradingTexture")], Er = [(0, xr.G)()], Br = [(0, xr.G)()], Nr = [(0, xr.G)()], zr = [(0, xr.G)()], lr = [(0, xr.G)()], Ar = [(0, xr.G)()], fr = [(0, xr.G)()], wr = [(0, xr.G)()], Or = [(0, xr.G)()], kr = [(0, … [truncated]
+           tf = [(0, ef.h)()], If = [(0, ef.J)()], df = [(0, ef.C)("colorGradingTexture")], uf = [(0, ef.J)()], Xf = [(0, ef.J)()], of = [(0, ef.J)()], wf = [(0, ef.J)()], Of = [(0, ef.J)()], Qf = [(0, ef.J)()], Yf = [(0, ef.J)()], Af = [(0, ef.J)()], Sf = [(0, ef.J)()], Vf = [(0, … [truncated]
```

#### 688. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9827` → after: `L9823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9823) · [Before (L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9827)

```diff
-           }, sr, yr), (0, mr.g)(null, null, or, {
+           }, pf, Ff), (0, bf.j)(null, null, If, {
```

#### 689. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9840` → after: `L9836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9836) · [Before (L9840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9840)

```diff
-           }, ir, Pr), (0, mr.g)(null, null, gr, {
+           }, Hf, ft), (0, bf.j)(null, null, df, {
```

#### 690. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9853` → after: `L9849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9849) · [Before (L9853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9853)

```diff
-           }, jr, rW), (0, mr.g)(null, null, Er, {
+           }, tt, It), (0, bf.j)(null, null, uf, {
```

#### 691. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9866` → after: `L9862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9862) · [Before (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9866)

```diff
-           }, WW, oW), (0, mr.g)(null, null, Br, {
+           }, bt, et), (0, bf.j)(null, null, Xf, {
```

#### 692. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9879` → after: `L9875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9875) · [Before (L9879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9879)

```diff
-           }, mW, xW), (0, mr.g)(null, null, Nr, {
+           }, Lt, nt), (0, bf.j)(null, null, of, {
```

#### 693. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9892` → after: `L9888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9888) · [Before (L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9892)

```diff
-           }, VW, ZW), (0, mr.g)(null, null, zr, {
+           }, Et, dt), (0, bf.j)(null, null, wf, {
```

#### 694. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9905` → after: `L9901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9901) · [Before (L9905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9905)

```diff
-           }, dW, RW), (0, mr.g)(null, null, lr, {
+           }, ct, st), (0, bf.j)(null, null, Of, {
```

#### 695. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9918` → after: `L9914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9914) · [Before (L9918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9918)

```diff
-           }, gW, XW), (0, mr.g)(null, null, Ar, {
+           }, Dt, zt), (0, bf.j)(null, null, Qf, {
```

#### 696. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9931` → after: `L9927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9927) · [Before (L9931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9931)

```diff
-           }, nW, SW), (0, mr.g)(null, null, fr, {
+           }, ut, Xt), (0, bf.j)(null, null, Yf, {
```

#### 697. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9944` → after: `L9940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9940) · [Before (L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9944)

```diff
-           }, EW, BW), (0, mr.g)(null, null, wr, {
+           }, ot, Ct), (0, bf.j)(null, null, Af, {
```

#### 698. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9957` → after: `L9953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9953) · [Before (L9957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9957)

```diff
-           }, NW, UW), (0, mr.g)(null, null, Or, {
+           }, wt, Ut), (0, bf.j)(null, null, Sf, {
```

#### 699. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9970` → after: `L9966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9966) · [Before (L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9970)

```diff
-           }, zW, DW), (0, mr.g)(null, null, kr, {
+           }, Jt, rt), (0, bf.j)(null, null, Vf, {
```

#### 700. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9983` → after: `L9979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9979) · [Before (L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9983)

```diff
-           }, pW, KW), (0, mr.g)(null, null, hr, {
+           }, Tt, Ot), (0, bf.j)(null, null, jf, {
```

#### 701. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9996` → after: `L9992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R9992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L9992) · [Before (L9996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L9996)

```diff
-           }, LW, lW), (0, mr.g)(null, null, cr, {
+           }, kt, Kt), (0, bf.j)(null, null, Rf, {
```

#### 702. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10009` → after: `L10005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10005) · [Before (L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10009)

```diff
-           }, QW, FW), (0, mr.g)(null, null, br, {
+           }, lt, Bt), (0, bf.j)(null, null, Pf, {
```

#### 703. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10022` → after: `L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10018) · [Before (L10022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10022)

```diff
-           }, aW, CW), (0, mr.g)(null, null, Gr, {
+           }, Qt, Yt), (0, bf.j)(null, null, yf, {
```

#### 704. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10035` → after: `L10031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10031) · [Before (L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10035)

```diff
-           }, AW, fW), (0, mr.g)(null, null, tr, {
+           }, At, St), (0, bf.j)(null, null, mf, {
```

#### 705. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10048` → after: `L10044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10044) · [Before (L10048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10048)

```diff
-           }, wW, OW), (0, mr.g)(null, null, er, {
+           }, Vt, jt), (0, bf.j)(null, null, hf, {
```

#### 706. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10061` → after: `L10057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10057) · [Before (L10061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10061)

```diff
-           }, kW, hW), (0, mr.g)(null, null, Ir, {
+           }, Rt, Pt), (0, bf.j)(null, null, vf, {
```

#### 707. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10074` → after: `L10070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10070) · [Before (L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10074)

```diff
-           }, cW, bW), (0, mr.g)(null, null, vr, {
+           }, yt, mt), (0, bf.j)(null, null, Nf, {
```

#### 708. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10087` → after: `L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10083) · [Before (L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10087)

```diff
-           }, GW, tW), (0, mr.g)(null, null, Mr, {
+           }, ht, vt), (0, bf.j)(null, null, Gf, {
```

#### 709. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10100` → after: `L10096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10096) · [Before (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10100)

```diff
-           }, eW, IW), (0, mr.g)(null, null, Jr, {
+           }, Nt, Gt), (0, bf.j)(null, null, Zf, {
```

#### 710. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10113` → after: `L10109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10109) · [Before (L10113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10113)

```diff
-           }, vW, MW), (0, mr.g)(null, null, qr, {
+           }, Zt, xt), (0, bf.j)(null, null, xf, {
```

#### 711. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10126` → after: `L10122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10122) · [Before (L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10126)

```diff
-           }, JW, qW), (0, mr.g)(null, null, Hr, {
+           }, it, Mt), (0, bf.j)(null, null, Mf, {
```

#### 712. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10139` → after: `L10135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10135) · [Before (L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10139)

```diff
-           }, HW, uW), (0, mr.g)(null, null, ur, {
+           }, Wt, qt), (0, bf.j)(null, null, Wf, {
```

#### 713. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10152` → after: `L10148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10148) · [Before (L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10152)

```diff
-           }, TW, YW), (0, mr.g)(null, null, Tr, {
+           }, gt, pt), (0, bf.j)(null, null, qf, {
```

#### 714. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10165` → after: `L10161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10161) · [Before (L10165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10165)

```diff
-           }, sW, yW), (0, mr.g)(null, null, Yr, {
+           }, Ft, Ht), (0, bf.j)(null, null, gf, {
```

#### 715. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10184` → after: `L10180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10180) · [Before (L10184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10184)

```diff
-         })(), rr.TONEMAPPING_STANDARD = 0, rr.TONEMAPPING_ACES = 1, rr.TONEMAPPING_KHR_PBR_NEUTRAL = 2, rr.PrepareUniforms = Cr.e, rr.PrepareSamplers = Cr.c, rr._VIGNETTEMODE_MULTIPLY = 0, rr._VIGNETTEMODE_OPAQUE = 1, rr
+         })(), ff.TONEMAPPING_STANDARD = 0, ff.TONEMAPPING_ACES = 1, ff.TONEMAPPING_KHR_PBR_NEUTRAL = 2, ff.PrepareUniforms = Bf.d, ff.PrepareSamplers = Bf.c, ff._VIGNETTEMODE_MULTIPLY = 0, ff._VIGNETTEMODE_OPAQUE = 1, ff
```

#### 716. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10189` → after: `L10185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10185) · [Before (L10189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10189)

```diff
-       const Wr = Lr.c.Parse((() => new fr), rr, null, null);
+       const tf = Tf.e.Parse((() => new Yf), ff, null, null);
```

#### 717. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10194` → after: `L10190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10190) · [Before (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10194)

```diff
-       wr || (wr = !0, fr.Parse = Or, Lr.c._ImageProcessingConfigurationParser = Or, (0, Ar.f)("BABYLON.ImageProcessingConfiguration", fr))
+       Af || (Af = !0, Yf.Parse = Sf, Tf.e._ImageProcessingConfigurationParser = Sf, (0, Qf.d)("BABYLON.ImageProcessingConfiguration", Yf))
```

#### 718. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10197` → after: `L10193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10193) · [Before (L10197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10197)

```diff
-   41690: (rr, Wr, or) => {
+   41630: (ff, tf, If) => {
```

#### 719. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10199` → after: `L10195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10195) · [Before (L10199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10199)

```diff
-       d: () => Dr
+       b: () => Uf
```

#### 720. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10201-L10211` → after: `L10197-L10207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10197-L10207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10197-L10207) · [Before (L10201-L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10201-L10211)

```diff
-     var mr = or(41414),
-       xr = or(41421),
-       Vr = or(41513),
-       Zr = or(41203),
-       dr = or(41209),
-       Rr = or(41694),
-       gr = or(41536),
-       Xr = or(41230),
-       nr = or(41603),
-       Sr = or(41724),
-       Er = or(41440);
+     var bf = If(41363),
+       ef = If(41365),
+       Lf = If(41438),
+       nf = If(41167),
+       Ef = If(41175),
+       af = If(41638),
+       df = If(41467),
+       sf = If(41192),
+       Df = If(41545),
+       zf = If(41670),
+       uf = If(41379);
```

#### 721. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10214` → after: `L10210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10210) · [Before (L10214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10214)

```diff
-       let Wr, or, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Br, Nr, Ur = [];
+       let tf, If, Lf, nf, Ef, af, df, sf, Df, zf, Xf, of, Cf = [];
```

#### 722. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10217` → after: `L10213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10213) · [Before (L10217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10217)

```diff
-           this._func = (0, mr.k)(this, Ur), this.reset()
+           this._func = (0, bf.l)(this, Cf), this.reset()
```

#### 723. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10298` → after: `L10294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10294) · [Before (L10298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10298)

```diff
-           Er.c.Clone((() => rr), this)
+           uf.e.Clone((() => ff), this)
```

#### 724. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10301` → after: `L10297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10297) · [Before (L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10301)

```diff
-           return Er.c.Serialize(this)
+           return uf.e.Serialize(this)
```

#### 725. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10304` → after: `L10300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10300) · [Before (L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10304)

```diff
-           Er.c.Parse((() => this), rr, Wr, or)
+           uf.e.Parse((() => this), ff, tf, If)
```

#### 726. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10308` → after: `L10304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10304) · [Before (L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10308)

```diff
-         Wr = [(0, xr.G)()], or = [(0, xr.G)()], Vr = [(0, xr.G)()], Zr = [(0, xr.G)()], dr = [(0, xr.G)()], Rr = [(0, xr.G)()], gr = [(0, xr.G)()], Xr = [(0, xr.G)()], nr = [(0, xr.G)()], Sr = [(0, xr.G)()], Br = [(0, xr.G)()], Nr = [(0, xr.G)()], (0, mr.g)(rr, null, Wr, {
+         tf = [(0, ef.J)()], If = [(0, ef.J)()], Lf = [(0, ef.J)()], nf = [(0, ef.J)()], Ef = [(0, ef.J)()], af = [(0, ef.J)()], df = [(0, ef.J)()], sf = [(0, ef.J)()], Df = [(0, ef.J)()], zf = [(0, ef.J)()], Xf = [(0, ef.J)()], of = [(0, ef.J)()], (0, bf.j)(ff, null, tf, {
```

#### 727. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10318` → after: `L10314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10314) · [Before (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10318)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, or, {
+         }, null, Cf), (0, bf.j)(ff, null, If, {
```

#### 728. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10328` → after: `L10324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10324) · [Before (L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10328)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, Vr, {
+         }, null, Cf), (0, bf.j)(ff, null, Lf, {
```

#### 729. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10338` → after: `L10334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10334) · [Before (L10338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10338)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, Zr, {
+         }, null, Cf), (0, bf.j)(ff, null, nf, {
```

#### 730. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10348` → after: `L10344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10344) · [Before (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10348)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, dr, {
+         }, null, Cf), (0, bf.j)(ff, null, Ef, {
```

#### 731. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10358` → after: `L10354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10354) · [Before (L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10358)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, Rr, {
+         }, null, Cf), (0, bf.j)(ff, null, af, {
```

#### 732. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10368` → after: `L10364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10364) · [Before (L10368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10368)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, gr, {
+         }, null, Cf), (0, bf.j)(ff, null, df, {
```

#### 733. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10378` → after: `L10374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10374) · [Before (L10378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10378)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, Xr, {
+         }, null, Cf), (0, bf.j)(ff, null, sf, {
```

#### 734. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10388` → after: `L10384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10384) · [Before (L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10388)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, nr, {
+         }, null, Cf), (0, bf.j)(ff, null, Df, {
```

#### 735. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10398` → after: `L10394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10394) · [Before (L10398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10398)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, Sr, {
+         }, null, Cf), (0, bf.j)(ff, null, zf, {
```

#### 736. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10408` → after: `L10404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10404) · [Before (L10408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10408)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, Br, {
+         }, null, Cf), (0, bf.j)(ff, null, Xf, {
```

#### 737. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10418` → after: `L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10414) · [Before (L10418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10418)

```diff
-         }, null, Ur), (0, mr.g)(rr, null, Nr, {
+         }, null, Cf), (0, bf.j)(ff, null, of, {
```

#### 738. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10436-L10438` → after: `L10432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10432) · [Before (L10436-L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10436-L10438)

```diff
-     var Nr = or(41731),
-       Ur = or(41303),
-       zr = or(41263);
+     var of = If(41672), Cf = If(41268), wf = If(41225);
```

#### 739. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10497` → after: `L10491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10491) · [Before (L10497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10497)

```diff
-           this._useVertexPulling !== Wr && (this._useVertexPulling = Wr, this.Uxr(rr.MiscDirtyFlag))
+           this._useVertexPulling !== tf && (this._useVertexPulling = tf, this.Ibf(ff.MiscDirtyFlag))
```

#### 740. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10512` → after: `L10506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10506) · [Before (L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10512)

```diff
-           this._alpha = Wr, 1 !== or && 1 !== Wr || this.Uxr(rr.MiscDirtyFlag + rr.PrePassDirtyFlag)
+           this._alpha = tf, 1 !== If && 1 !== tf || this.Ibf(ff.MiscDirtyFlag + ff.PrePassDirtyFlag)
```

#### 741. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10518` → after: `L10512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10512) · [Before (L10518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10518)

```diff
-           this._backFaceCulling !== Wr && (this._backFaceCulling = Wr, this.Uxr(rr.TextureDirtyFlag))
+           this._backFaceCulling !== tf && (this._backFaceCulling = tf, this.Ibf(ff.TextureDirtyFlag))
```

#### 742. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10525` → after: `L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10519) · [Before (L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10525)

```diff
-           this._textureRepetitionMode !== or && (this._textureRepetitionMode = or, this.Uxr(rr.TextureDirtyFlag))
+           this._textureRepetitionMode !== If && (this._textureRepetitionMode = If, this.Ibf(ff.TextureDirtyFlag))
```

#### 743. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10531` → after: `L10525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10525) · [Before (L10531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10531)

```diff
-           this._cullBackFaces !== Wr && (this._cullBackFaces = Wr, this.Uxr(rr.TextureDirtyFlag))
+           this._cullBackFaces !== tf && (this._cullBackFaces = tf, this.Ibf(ff.TextureDirtyFlag))
```

#### 744. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10554` → after: `L10548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10548) · [Before (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10554)

```diff
-           this._onDisposeObserver && this.k_.remove(this._onDisposeObserver), this._onDisposeObserver = this.k_.add(rr)
+           this._onDisposeObserver && this.mq.remove(this._onDisposeObserver), this._onDisposeObserver = this.mq.add(ff)
```

#### 745. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10579` → after: `L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10573) · [Before (L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10579)

```diff
-           this._alphaMode[or] !== Wr && (this._alphaMode[or] = Wr, this.Uxr(rr.TextureDirtyFlag))
+           this._alphaMode[If] !== tf && (this._alphaMode[If] = tf, this.Ibf(ff.TextureDirtyFlag))
```

#### 746. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10591` → after: `L10585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10585) · [Before (L10591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10591)

```diff
-           this._fogEnabled !== Wr && (this._fogEnabled = Wr, this.Uxr(rr.MiscDirtyFlag))
+           this._fogEnabled !== tf && (this._fogEnabled = tf, this.Ibf(ff.MiscDirtyFlag))
```

#### 747. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10624` → after: `L10618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10618) · [Before (L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10624)

```diff
-           this._fillMode !== Wr && (this._fillMode = Wr, this.Uxr(rr.MiscDirtyFlag))
+           this._fillMode !== tf && (this._fillMode = tf, this.Ibf(ff.MiscDirtyFlag))
```

#### 748. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10630` → after: `L10624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10624) · [Before (L10630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10630)

```diff
-           const Wr = this.U_().pD().getCaps().fragmentDepthSupported;
+           const tf = this.pW().mC().getCaps().fragmentDepthSupported;
```

#### 749. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10647-L10649` → after: `L10641-L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10641-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10641-L10643) · [Before (L10647-L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10647-L10649)

```diff
-           this.customShaderNameResolve = (0, mr.k)(this, ur), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, mr.k)(this, Tr, void 0), this.uniqueId = ((0, mr.k)(this, Yr) … [truncated]
-           const Xr = or || dr.d.LastCreatedScene;
-           Xr && (this._scene = Xr, this._dirtyCallbacks = {}, this._forceGLSL = Rr, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
+           this.customShaderNameResolve = (0, bf.l)(this, Wf), this.shadowDepthWrapper = null, this.allowShaderHotSwapping = !0, this._shaderLanguage = 0, this._forceGLSL = !1, this._useVertexPulling = !1, this.id = (0, bf.l)(this, qf, void 0), this.uniqueId = ((0, bf.l)(this, gf) … [truncated]
+           const sf = If || Ef.c.LastCreatedScene;
+           sf && (this._scene = sf, this._dirtyCallbacks = {}, this._forceGLSL = af, this._dirtyCallbacks[1] = this._markAllSubMeshesAsTexturesDirty.bind(this), this._dirtyCallbacks[2] = this._markAllSubMeshesAsLightsDirty.bind(this), this._dirtyCallbacks[4] = this._markAllSubMesh … [truncated]
```

#### 750. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10652-L10653` → after: `L10646-L10647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10646-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10646-L10647) · [Before (L10652-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10652-L10653)

```diff
-           const rr = this.U_().pD();
-           this._uniformBuffer?.dispose(), rr.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new gr.c(rr, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new gr.c(this._scene.pD(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
+           const ff = this.pW().mC();
+           this._uniformBuffer?.dispose(), ff.isWebGPU && !this._forceGLSL ? (this._uniformBuffer = new df.d(ff, void 0, void 0, this.name, !0), this._shaderLanguage = 1) : this._uniformBuffer = new df.d(this._scene.mC(), void 0, void 0, this.name), this._uniformBufferLayoutBuilt  … [truncated]
```

#### 751. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10724` → after: `L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10718) · [Before (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10724)

```diff
-           const or = this.U_().meshes;
+           const If = this.pW().meshes;
```

#### 752. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10726-L10728` → after: `L10720-L10722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10720-L10722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10720-L10722) · [Before (L10726-L10728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10726-L10728)

```diff
-             if (rr.Xw)
-               for (const or of rr.Xw)
-                 if (or.Dmr() === this)
+             if (ff.sK)
+               for (const If of ff.sK)
+                 if (If.EIf() === this)
```

#### 753. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10730` → after: `L10724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10724) · [Before (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10730)

```diff
-           Wr && this.Uxr(rr.AllDirtyFlag)
+           tf && this.Ibf(ff.AllDirtyFlag)
```

#### 754. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10734` → after: `L10728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10728) · [Before (L10734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10734)

```diff
-           const mr = this._scene.pD(),
+           const bf = this._scene.mC(),
```

#### 755. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10750` → after: `L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10744) · [Before (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10750)

```diff
-           this._useUBO ? this._needToBindSceneUbo = !0 : rr.setMatrix("view", this.U_().getViewMatrix())
+           this._useUBO ? this._needToBindSceneUbo = !0 : ff.setMatrix("view", this.pW().getViewMatrix())
```

#### 756. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10753` → after: `L10747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10747) · [Before (L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10753)

```diff
-           this._useUBO ? this._needToBindSceneUbo = !0 : (rr.setMatrix("viewProjection", this.U_().getTransformMatrix()), rr.setMatrix("projection", this.U_().getProjectionMatrix()), rr.setMatrix("inverseProjection", this.U_().getInverseProjectionMatrix()))
+           this._useUBO ? this._needToBindSceneUbo = !0 : (ff.setMatrix("viewProjection", this.pW().getTransformMatrix()), ff.setMatrix("projection", this.pW().getProjectionMatrix()), ff.setMatrix("inverseProjection", this.pW().getInverseProjectionMatrix()))
```

#### 757. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10760-L10761` → after: `L10754-L10755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10754-L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10754-L10755) · [Before (L10760-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10760-L10761)

```diff
-           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && Wr && (this._needToBindSceneUbo = !1, (0, Nr.s)(Wr, this.U_().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = rr ? rr.visibility : 1, this._onBindObservable && … [truncated]
-             const rr = this._scene.pD();
+           if (this._scene._cachedMaterial = this, this._needToBindSceneUbo && tf && (this._needToBindSceneUbo = !1, (0, of.w)(tf, this.pW().getSceneUniformBuffer()), this._scene.finalizeSceneUbo()), this._scene._cachedVisibility = ff ? ff.visibility : 1, this._onBindObservable && … [truncated]
+             const ff = this._scene.mC();
```

#### 758. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10765` → after: `L10759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10759) · [Before (L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10765)

```diff
-             const rr = this._scene.pD();
+             const ff = this._scene.mC();
```

#### 759. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10769` → after: `L10763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10763) · [Before (L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10769)

```diff
-             const rr = this._scene.pD();
+             const ff = this._scene.mC();
```

#### 760. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10775` → after: `L10769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10769) · [Before (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10775)

```diff
-             this._scene.pD().setDepthFunction(this._cachedDepthFunctionState)
+             this._scene.mC().setDepthFunction(this._cachedDepthFunctionState)
```

#### 761. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10778` → after: `L10772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10772) · [Before (L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10778)

```diff
-             this._scene.pD().setDepthWrite(this._cachedDepthWriteState)
+             this._scene.mC().setDepthWrite(this._cachedDepthWriteState)
```

#### 762. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10781` → after: `L10775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10775) · [Before (L10781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10781)

```diff
-             this._scene.pD().setColorWrite(this._cachedColorWriteState)
+             this._scene.mC().setColorWrite(this._cachedColorWriteState)
```

#### 763. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10821` → after: `L10815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10815) · [Before (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10821)

```diff
-             Vr = this.U_(),
+             Lf = this.pW(),
```

#### 764. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10825` → after: `L10819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10819) · [Before (L10825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10825)

```diff
-             if (!this._scene || !this._scene.pD()) return;
+             if (!this._scene || !this._scene.mC()) return;
```

#### 765. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10827` → after: `L10821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10821) · [Before (L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10827)

```diff
-             if (xr.clipPlane && (Vr.clipPlane = new nr.b(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
+             if (ef.clipPlane && (Lf.clipPlane = new Df.d(0, 0, 0, 1)), this._storeEffectOnSubMeshes) {
```

#### 766. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10830` → after: `L10824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10824) · [Before (L10830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10830)

```diff
-               if (rr.Xw) {
+               if (ff.sK) {
```

#### 767. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10849-L10850` → after: `L10843-L10844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10843-L10844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10843-L10844) · [Before (L10849-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10849-L10850)

```diff
-         Uxr(Wr) {
-           this.U_().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (rr._DirtyCallbackArray.length = 0, Wr & rr.ImageProcessingDirtyFlag && rr._DirtyCallbackArray.push(rr._ImageProcessingDirtyCallBack), Wr & rr.TextureDirtyFlag && rr._DirtyCallbackArray.push(rr._Textu … [truncated]
+         Ibf(tf) {
+           this.pW().blockMaterialDirtyMechanism || this._blockDirtyMechanism || (ff._DirtyCallbackArray.length = 0, tf & ff.ImageProcessingDirtyFlag && ff._DirtyCallbackArray.push(ff._ImageProcessingDirtyCallBack), tf & ff.TextureDirtyFlag && ff._DirtyCallbackArray.push(ff._Textu … [truncated]
```

#### 768. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10853` → after: `L10847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10847) · [Before (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10853)

```diff
-           const rr = this.U_().meshes;
+           const ff = this.pW().meshes;
```

#### 769. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10855-L10856` → after: `L10849-L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10849-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10849-L10850) · [Before (L10855-L10856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10855-L10856)

```diff
-             if (Wr.Xw)
-               for (const rr of Wr.Xw) rr.Dmr() === this && rr.resetDrawCache()
+             if (tf.sK)
+               for (const ff of tf.sK) ff.EIf() === this && ff.resetDrawCache()
```

#### 770. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10859` → after: `L10853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10853) · [Before (L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10859)

```diff
-           const Wr = this.U_();
+           const tf = this.pW();
```

#### 771. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10863-L10865` → after: `L10857-L10859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10857-L10859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10857-L10859) · [Before (L10863-L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10863-L10865)

```diff
-             if (mr.Xw)
-               for (const or of mr.Xw) {
-                 if ((or.Dmr() || (Wr._hasDefaultMaterial ? Wr.defaultMaterial : null)) === this)
+             if (bf.sK)
+               for (const If of bf.sK) {
+                 if ((If.EIf() || (tf._hasDefaultMaterial ? tf.defaultMaterial : null)) === this)
```

#### 772. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10870-L10872` → after: `L10864-L10866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10864-L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10864-L10866) · [Before (L10870-L10872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10870-L10872)

```diff
-           if (this.U_().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
-           const rr = this.U_().enablePrePassRenderer();
-           rr && rr.Uxr()
+           if (this.pW().blockMaterialDirtyMechanism || this._blockDirtyMechanism) return;
+           const ff = this.pW().enablePrePassRenderer();
+           ff && ff.Ibf()
```

#### 773. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10910` → after: `L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10904) · [Before (L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10910)

```diff
-             this.k_.add((() => {
+             this.mq.add((() => {
```

#### 774. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10919` → after: `L10913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10913) · [Before (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10919)

```diff
-           const mr = this.U_();
+           const bf = this.pW();
```

#### 775. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10933` → after: `L10927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10927) · [Before (L10933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10933)

```diff
-           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.k_.notifyObservers(this), this.k_.clear(), this._onBindObservable && this._onBind … [truncated]
+           this._uniformBuffer.dispose(), this._drawWrapper.effect && (this._storeEffectOnSubMeshes || this._drawWrapper.effect.dispose(), this._drawWrapper.effect = null), this.metadata = null, this.mq.notifyObservers(this), this.mq.clear(), this._onBindObservable && this._onBind … [truncated]
```

#### 776. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10940-L10941` → after: `L10934-L10935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10934-L10935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10934-L10935) · [Before (L10940-L10941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10940-L10941)

```diff
-             if (rr.Xw && or)
-               for (const mr of rr.Xw) {
+             if (ff.sK && If)
+               for (const bf of ff.sK) {
```

#### 777. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10950` → after: `L10944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10944) · [Before (L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10950)

```diff
-           rr.material !== this || rr.rmr || (rr.material = null)
+           ff.material !== this || ff.vtf || (ff.material = null)
```

#### 778. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10953` → after: `L10947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10947) · [Before (L10953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10953)

```diff
-           const rr = Er.c.Serialize(this);
+           const ff = uf.e.Serialize(this);
```

#### 779. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10967` → after: `L10961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10961) · [Before (L10967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10967)

```diff
-           const xr = Vr.g.Instantiate(Wr.customType).Parse(Wr, or, mr);
+           const ef = Lf.d.Instantiate(tf.customType).Parse(tf, If, bf);
```

#### 780. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10976` → after: `L10970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10970) · [Before (L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10976)

```diff
-                 const rr = Vr.g.Instantiate("BABYLON." + xr);
+                 const ff = Lf.d.Instantiate("BABYLON." + ef);
```

#### 781. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10984` → after: `L10978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10978) · [Before (L10984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10984)

```diff
-         Wr = [(0, xr.G)()], or = [(0, xr.G)()], zr = [(0, xr.G)()], Dr = [(0, xr.G)()], pr = [(0, xr.G)()], Kr = [(0, xr.G)()], Lr = [(0, xr.G)()], lr = [(0, xr.G)("alpha")], Qr = [(0, xr.G)("backFaceCulling")], Fr = [(0, xr.G)("textureRepetitionMode")], ar = [(0, xr.G)("textureR … [truncated]
+         tf = [(0, ef.J)()], If = [(0, ef.J)()], wf = [(0, ef.J)()], Uf = [(0, ef.J)()], Jf = [(0, ef.J)()], rf = [(0, ef.J)()], Tf = [(0, ef.J)()], Of = [(0, ef.J)("alpha")], kf = [(0, ef.J)("backFaceCulling")], Kf = [(0, ef.J)("textureRepetitionMode")], lf = [(0, ef.J)("textureR … [truncated]
```

#### 782. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L10994` → after: `L10988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10988) · [Before (L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L10994)

```diff
-         }, null, ur), (0, mr.g)(rr, null, Mr, {
+         }, null, Wf), (0, bf.j)(ff, null, Gf, {
```

#### 783. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11004` → after: `L10998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R10998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L10998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L10998) · [Before (L11004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11004)

```diff
-         }, null, ur), (0, mr.g)(rr, null, Jr, {
+         }, null, Wf), (0, bf.j)(ff, null, Zf, {
```

#### 784. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11014` → after: `L11008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11008) · [Before (L11014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11014)

```diff
-         }, null, ur), (0, mr.g)(rr, null, Hr, {
+         }, null, Wf), (0, bf.j)(ff, null, Mf, {
```

#### 785. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11024` → after: `L11018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11018) · [Before (L11024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11024)

```diff
-         }, null, ur), (0, mr.g)(null, null, Wr, {
+         }, null, Wf), (0, bf.j)(null, null, tf, {
```

#### 786. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11037` → after: `L11031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11031) · [Before (L11037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11037)

```diff
-         }, Tr, Yr), (0, mr.g)(null, null, or, {
+         }, qf, gf), (0, bf.j)(null, null, If, {
```

#### 787. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11050` → after: `L11044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11044) · [Before (L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11050)

```diff
-         }, sr, yr), (0, mr.g)(null, null, zr, {
+         }, pf, Ff), (0, bf.j)(null, null, wf, {
```

#### 788. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11063` → after: `L11057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11057) · [Before (L11063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11063)

```diff
-         }, ir, Pr), (0, mr.g)(null, null, Dr, {
+         }, Hf, ft), (0, bf.j)(null, null, Uf, {
```

#### 789. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11076` → after: `L11070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11070) · [Before (L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11076)

```diff
-         }, jr, rW), (0, mr.g)(null, null, pr, {
+         }, tt, It), (0, bf.j)(null, null, Jf, {
```

#### 790. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11089` → after: `L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11083) · [Before (L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11089)

```diff
-         }, WW, oW), (0, mr.g)(null, null, Kr, {
+         }, bt, et), (0, bf.j)(null, null, rf, {
```

#### 791. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11102` → after: `L11096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11096) · [Before (L11102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11102)

```diff
-         }, mW, xW), (0, mr.g)(null, null, Lr, {
+         }, Lt, nt), (0, bf.j)(null, null, Tf, {
```

#### 792. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11115` → after: `L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11109) · [Before (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11115)

```diff
-         }, VW, ZW), (0, mr.g)(null, null, lr, {
+         }, Et, dt), (0, bf.j)(null, null, Of, {
```

#### 793. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11128` → after: `L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11122) · [Before (L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11128)

```diff
-         }, dW, RW), (0, mr.g)(null, null, Qr, {
+         }, ct, st), (0, bf.j)(null, null, kf, {
```

#### 794. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11141` → after: `L11135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11135) · [Before (L11141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11141)

```diff
-         }, gW, XW), (0, mr.g)(null, null, Fr, {
+         }, Dt, zt), (0, bf.j)(null, null, Kf, {
```

#### 795. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11154` → after: `L11148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11148) · [Before (L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11154)

```diff
-         }, nW, SW), (0, mr.g)(null, null, ar, {
+         }, ut, Xt), (0, bf.j)(null, null, lf, {
```

#### 796. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11167` → after: `L11161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11161) · [Before (L11167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11167)

```diff
-         }, EW, BW), (0, mr.g)(null, null, Cr, {
+         }, ot, Ct), (0, bf.j)(null, null, Bf, {
```

#### 797. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11180` → after: `L11174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11174) · [Before (L11180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11180)

```diff
-         }, NW, UW), (0, mr.g)(null, null, Ar, {
+         }, wt, Ut), (0, bf.j)(null, null, Qf, {
```

#### 798. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11193` → after: `L11187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11187) · [Before (L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11193)

```diff
-         }, zW, DW), (0, mr.g)(null, null, fr, {
+         }, Jt, rt), (0, bf.j)(null, null, Yf, {
```

#### 799. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11206` → after: `L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11200) · [Before (L11206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11206)

```diff
-         }, pW, KW), (0, mr.g)(null, null, wr, {
+         }, Tt, Ot), (0, bf.j)(null, null, Af, {
```

#### 800. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11219` → after: `L11213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11213) · [Before (L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11219)

```diff
-         }, LW, lW), (0, mr.g)(null, null, Or, {
+         }, kt, Kt), (0, bf.j)(null, null, Sf, {
```

#### 801. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11232` → after: `L11226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11226) · [Before (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11232)

```diff
-         }, QW, FW), (0, mr.g)(null, null, kr, {
+         }, lt, Bt), (0, bf.j)(null, null, Vf, {
```

#### 802. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11245` → after: `L11239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11239) · [Before (L11245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11245)

```diff
-         }, aW, CW), (0, mr.g)(null, null, hr, {
+         }, Qt, Yt), (0, bf.j)(null, null, jf, {
```

#### 803. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11258` → after: `L11252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11252) · [Before (L11258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11258)

```diff
-         }, AW, fW), (0, mr.g)(null, null, cr, {
+         }, At, St), (0, bf.j)(null, null, Rf, {
```

#### 804. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11271` → after: `L11265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11265) · [Before (L11271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11271)

```diff
-         }, wW, OW), (0, mr.g)(null, null, br, {
+         }, Vt, jt), (0, bf.j)(null, null, Pf, {
```

#### 805. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11284` → after: `L11278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11278) · [Before (L11284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11284)

```diff
-         }, kW, hW), (0, mr.g)(null, null, Gr, {
+         }, Rt, Pt), (0, bf.j)(null, null, yf, {
```

#### 806. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11297` → after: `L11291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11291) · [Before (L11297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11297)

```diff
-         }, cW, bW), (0, mr.g)(null, null, tr, {
+         }, yt, mt), (0, bf.j)(null, null, mf, {
```

#### 807. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11310` → after: `L11304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11304) · [Before (L11310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11310)

```diff
-         }, GW, tW), (0, mr.g)(null, null, er, {
+         }, ht, vt), (0, bf.j)(null, null, hf, {
```

#### 808. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11323` → after: `L11317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11317) · [Before (L11323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11323)

```diff
-         }, eW, IW), (0, mr.g)(null, null, Ir, {
+         }, Nt, Gt), (0, bf.j)(null, null, vf, {
```

#### 809. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11336` → after: `L11330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11330) · [Before (L11336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11336)

```diff
-         }, vW, MW), (0, mr.g)(null, null, qr, {
+         }, Zt, xt), (0, bf.j)(null, null, xf, {
```

#### 810. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11363` → after: `L11357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11357) · [Before (L11363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11363)

```diff
-     Object.getOwnPropertyDescriptor(Dr.prototype, "pluginManager") || Object.defineProperty(Dr.prototype, "pluginManager", (0, zr.d)("Material", "pluginManager"))
+     Object.getOwnPropertyDescriptor(Uf.prototype, "pluginManager") || Object.defineProperty(Uf.prototype, "pluginManager", (0, wf.c)("Material", "pluginManager"))
```

#### 811. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11365` → after: `L11359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11359) · [Before (L11365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11365)

```diff
-   41681: (rr, Wr, or) => {
+   41626: (ff, tf, If) => {
```

#### 812. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11367` → after: `L11361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11361) · [Before (L11367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11367)

```diff
-       c: () => mr
+       d: () => bf
```

#### 813. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11464` → after: `L11458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11458) · [Before (L11464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11464)

```diff
-   41749: (rr, Wr, or) => {
+   41684: (ff, tf, If) => {
```

#### 814. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11466` → after: `L11460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11460) · [Before (L11466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11466)

```diff
-       d: () => xr
+       c: () => ef
```

#### 815. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11468` → after: `L11462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11462) · [Before (L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11468)

```diff
-     var mr = or(41277);
+     var bf = If(41242);
```

#### 816. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11474` → after: `L11468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11468) · [Before (L11474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11474)

```diff
-         this._DiffuseTextureEnabled !== rr && (this._DiffuseTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._DiffuseTextureEnabled !== ff && (this._DiffuseTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 817. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11480` → after: `L11474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11474) · [Before (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11480)

```diff
-         this._BaseWeightTextureEnabled !== rr && (this._BaseWeightTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._BaseWeightTextureEnabled !== ff && (this._BaseWeightTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 818. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11486` → after: `L11480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11480) · [Before (L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11486)

```diff
-         this._BaseDiffuseRoughnessTextureEnabled !== rr && (this._BaseDiffuseRoughnessTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._BaseDiffuseRoughnessTextureEnabled !== ff && (this._BaseDiffuseRoughnessTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 819. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11492` → after: `L11486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11486) · [Before (L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11492)

```diff
-         this._DetailTextureEnabled !== rr && (this._DetailTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._DetailTextureEnabled !== ff && (this._DetailTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 820. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11498` → after: `L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11492) · [Before (L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11498)

```diff
-         this._DecalMapEnabled !== rr && (this._DecalMapEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._DecalMapEnabled !== ff && (this._DecalMapEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 821. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11504` → after: `L11498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11498) · [Before (L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11504)

```diff
-         this._AmbientTextureEnabled !== rr && (this._AmbientTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._AmbientTextureEnabled !== ff && (this._AmbientTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 822. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11510` → after: `L11504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11504) · [Before (L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11510)

```diff
-         this._OpacityTextureEnabled !== rr && (this._OpacityTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._OpacityTextureEnabled !== ff && (this._OpacityTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 823. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11516` → after: `L11510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11510) · [Before (L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11516)

```diff
-         this._ReflectionTextureEnabled !== rr && (this._ReflectionTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._ReflectionTextureEnabled !== ff && (this._ReflectionTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 824. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11522` → after: `L11516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11516) · [Before (L11522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11522)

```diff
-         this._EmissiveTextureEnabled !== rr && (this._EmissiveTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._EmissiveTextureEnabled !== ff && (this._EmissiveTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 825. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11528` → after: `L11522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11522) · [Before (L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11528)

```diff
-         this._SpecularTextureEnabled !== rr && (this._SpecularTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._SpecularTextureEnabled !== ff && (this._SpecularTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 826. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11534` → after: `L11528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11528) · [Before (L11534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11534)

```diff
-         this._BumpTextureEnabled !== rr && (this._BumpTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._BumpTextureEnabled !== ff && (this._BumpTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 827. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11540` → after: `L11534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11534) · [Before (L11540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11540)

```diff
-         this._LightmapTextureEnabled !== rr && (this._LightmapTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._LightmapTextureEnabled !== ff && (this._LightmapTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 828. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11546` → after: `L11540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11540) · [Before (L11546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11546)

```diff
-         this._RefractionTextureEnabled !== rr && (this._RefractionTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._RefractionTextureEnabled !== ff && (this._RefractionTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 829. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11552` → after: `L11546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11546) · [Before (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11552)

```diff
-         this._ColorGradingTextureEnabled !== rr && (this._ColorGradingTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._ColorGradingTextureEnabled !== ff && (this._ColorGradingTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 830. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11558` → after: `L11552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11552) · [Before (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11558)

```diff
-         this._FresnelEnabled !== rr && (this._FresnelEnabled = rr, mr.b.MarkAllMaterialsAsDirty(4))
+         this._FresnelEnabled !== ff && (this._FresnelEnabled = ff, bf.e.MarkAllMaterialsAsDirty(4))
```

#### 831. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11564` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11558) · [Before (L11564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11564)

```diff
-         this._ClearCoatTextureEnabled !== rr && (this._ClearCoatTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatTextureEnabled !== ff && (this._ClearCoatTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 832. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11570` → after: `L11564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11564) · [Before (L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11570)

```diff
-         this._ClearCoatBumpTextureEnabled !== rr && (this._ClearCoatBumpTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatBumpTextureEnabled !== ff && (this._ClearCoatBumpTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 833. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11576` → after: `L11570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11570) · [Before (L11576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11576)

```diff
-         this._ClearCoatTintTextureEnabled !== rr && (this._ClearCoatTintTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._ClearCoatTintTextureEnabled !== ff && (this._ClearCoatTintTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 834. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11582` → after: `L11576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11576) · [Before (L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11582)

```diff
-         this._SheenTextureEnabled !== rr && (this._SheenTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._SheenTextureEnabled !== ff && (this._SheenTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 835. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11588` → after: `L11582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11582) · [Before (L11588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11588)

```diff
-         this._AnisotropicTextureEnabled !== rr && (this._AnisotropicTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._AnisotropicTextureEnabled !== ff && (this._AnisotropicTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 836. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11594` → after: `L11588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11588) · [Before (L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11594)

```diff
-         this._ThicknessTextureEnabled !== rr && (this._ThicknessTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._ThicknessTextureEnabled !== ff && (this._ThicknessTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 837. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11600` → after: `L11594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11594) · [Before (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11600)

```diff
-         this._RefractionIntensityTextureEnabled !== rr && (this._RefractionIntensityTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._RefractionIntensityTextureEnabled !== ff && (this._RefractionIntensityTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 838. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11606` → after: `L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11600) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11606)

```diff
-         this._TranslucencyIntensityTextureEnabled !== rr && (this._TranslucencyIntensityTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._TranslucencyIntensityTextureEnabled !== ff && (this._TranslucencyIntensityTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 839. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11612` → after: `L11606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11606) · [Before (L11612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11612)

```diff
-         this._TranslucencyColorTextureEnabled !== rr && (this._TranslucencyColorTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._TranslucencyColorTextureEnabled !== ff && (this._TranslucencyColorTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 840. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11618` → after: `L11612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11612) · [Before (L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11618)

```diff
-         this._IridescenceTextureEnabled !== rr && (this._IridescenceTextureEnabled = rr, mr.b.MarkAllMaterialsAsDirty(1))
+         this._IridescenceTextureEnabled !== ff && (this._IridescenceTextureEnabled = ff, bf.e.MarkAllMaterialsAsDirty(1))
```

#### 841. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11623` → after: `L11617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11617) · [Before (L11623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11623)

```diff
-   41731: (rr, Wr, or) => {
+   41672: (ff, tf, If) => {
```

#### 842. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11626-L11628` → after: `L11620-L11621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11620-L11621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11620-L11621) · [Before (L11626-L11628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11626-L11628)

```diff
-       D: () => Er,
-       F: () => Sr,
-       G: () => vr,
+       E: () => Bf,
+       I: () => Qf,
```

#### 843. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11630-L11631` → after: `L11623-L11625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11623-L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11623-L11625) · [Before (L11630-L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11630-L11631)

```diff
-       N: () => hr,
-       Q: () => kr,
+       L: () => zf,
+       M: () => Nf,
+       O: () => Pf,
```

#### 844. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11633-L11637` → after: `L11627-L11634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11627-L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11627-L11634) · [Before (L11633-L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11633-L11637)

```diff
-       S: () => wr,
-       W: () => Mr,
-       _: () => Jr,
-       b: () => Or,
-       cb: () => qr,
+       T: () => Vf,
+       U: () => Uf,
+       X: () => Af,
+       Y: () => Gf,
+       Z: () => Zf,
+       bb: () => xf,
+       db: () => gf,
+       e: () => Sf,
```

#### 845. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11641-L11645` → after: `L11638-L11640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11638-L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11638-L11640) · [Before (L11641-L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11641-L11645)

```diff
-       h: () => zr,
-       j: () => ar,
-       jb: () => ur,
-       n: () => Rr,
-       nb: () => Tr,
+       hb: () => qf,
+       k: () => wf,
+       lb: () => Xf,
```

#### 846. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11647-L11649` → after: `L11642-L11643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11642-L11643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11642-L11643) · [Before (L11647-L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11647-L11649)

```diff
-       ob: () => Br,
-       s: () => Ur,
-       v: () => pr,
+       q: () => af,
+       u: () => of,
```

#### 847. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11654-L11658` → after: `L11648-L11652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11648-L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11648-L11652) · [Before (L11654-L11658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11654-L11658)

```diff
-     var mr = or(41230),
-       xr = or(41209),
-       Vr = or(41606),
-       Zr = or(41740),
-       dr = or(41749);
+     var bf = If(41192),
+       ef = If(41175),
+       Lf = If(41549),
+       nf = If(41679),
+       Ef = If(41684);
```

#### 848. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11682` → after: `L11676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11676) · [Before (L11682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11682)

```diff
-       or && rr.fogEnabled && (!Wr || Wr.applyFog) && 0 !== rr.fogMode && (or.setFloat4("vFogInfos", rr.fogMode, rr.fogStart, rr.fogEnd, rr.fogDensity), mr ? (rr.fogColor.toLinearSpaceToRef(gr, rr.pD().useExactSrgbConversions), or.setColor3("vFogColor", gr)) : or.setColor3("vFogCo … [truncated]
+       If && ff.fogEnabled && (!tf || tf.applyFog) && 0 !== ff.fogMode && (If.setFloat4("vFogInfos", ff.fogMode, ff.fogStart, ff.fogEnd, ff.fogDensity), bf ? (ff.fogColor.toLinearSpaceToRef(df, ff.mC().useExactSrgbConversions), If.setColor3("vFogColor", df)) : If.setColor3("vFogCo … [truncated]
```

#### 849. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11693-L11694` → after: `L11687-L11688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11687-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11687-L11688) · [Before (L11693-L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11693-L11694)

```diff
-       if (Zr > 0 && xr.d.LastCreatedEngine) {
-         const dr = xr.d.LastCreatedEngine.getCaps().maxVertexAttribs,
+       if (nf > 0 && ef.c.LastCreatedEngine) {
+         const Ef = ef.c.LastCreatedEngine.getCaps().maxVertexAttribs,
```

#### 850. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11712` → after: `L11706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11706) · [Before (L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11712)

```diff
-     function Nr(rr, Wr) {
+     function of(ff, tf) {
```

#### 851. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11730-L11731` → after: `L11724-L11725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11724-L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11724-L11725) · [Before (L11730-L11731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11730-L11731)

```diff
-       if (rr.texturesEnabled && xr && dr.d.ReflectionTextureEnabled) {
-         if (or.Qxr("reflectionMatrix", xr.getReflectionTextureMatrix()), or.updateFloat2("vReflectionInfos", xr.level * rr.iblIntensity, Sr), Rr && xr.boundingBoxSize) {
+       if (ff.texturesEnabled && ef && Ef.c.ReflectionTextureEnabled) {
+         if (If.cbf("reflectionMatrix", ef.getReflectionTextureMatrix()), If.updateFloat2("vReflectionInfos", ef.level * ff.iblIntensity, zf), af && ef.boundingBoxSize) {
```

#### 852. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11758` → after: `L11752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11752) · [Before (L11758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11758)

```diff
-       Wr.Qxr(or + "Matrix", mr)
+       tf.cbf(If + "Matrix", bf)
```

#### 853. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11774` → after: `L11768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11768) · [Before (L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11774)

```diff
-           Vr && (Wr.setMatrices("mBones", Vr), or && rr.U_().prePassRenderer && rr.U_().prePassRenderer.getIndex(2) && (or.previousBones[rr.uniqueId] || (or.previousBones[rr.uniqueId] = Vr.slice()), Wr.setMatrices("mPreviousBones", or.previousBones[rr.uniqueId]), mr = Vr, or.prev … [truncated]
+           Lf && (tf.setMatrices("mBones", Lf), If && ff.pW().prePassRenderer && ff.pW().prePassRenderer.getIndex(2) && (If.previousBones[ff.uniqueId] || (If.previousBones[ff.uniqueId] = Lf.slice()), tf.setMatrices("mPreviousBones", If.previousBones[ff.uniqueId]), bf = Lf, If.prev … [truncated]
```

#### 854. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11790` → after: `L11784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11784) · [Before (L11790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11790)

```diff
-         lr(Wr.lightSources[Zr], Zr, rr, or, "boolean" === typeof mr ? mr : mr.SPECULARTERM, Wr.receiveShadows)
+         Of(tf.lightSources[nf], nf, ff, If, "boolean" === typeof bf ? bf : bf.SPECULARTERM, tf.receiveShadows)
```

#### 855. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11841` → after: `L11835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11835) · [Before (L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11841)

```diff
-         const or = rr.pD().getCaps().maxUniformBuffersPerShaderStage;
+         const If = ff.mC().getCaps().maxUniformBuffersPerShaderStage;
```

#### 856. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11857-L11858` → after: `L11851-L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11851-L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11851-L11852) · [Before (L11857-L11858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11857-L11858)

```diff
-           Vr || (Vr = new Set, Fr.set(rr, Vr)), Vr.has(xr) || (Vr.add(xr), mr.c.Warn(`maxSimultaneousLights is ${Wr} but this engine supports at most ${or} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${xr} lights affecting this mes … [truncated]
-         }(rr.pD(), dr, Vr, Math.min(Wr.lightSources.length, dr));
+           Lf || (Lf = new Set, Kf.set(ff, Lf)), Lf.has(ef) || (Lf.add(ef), bf.c.Warn(`maxSimultaneousLights is ${tf} but this engine supports at most ${If} simultaneous lights. Each light declares its own uniform buffer in the vertex shader, so the ${ef} lights affecting this mes … [truncated]
+         }(ff.mC(), Ef, Lf, Math.min(tf.lightSources.length, Ef));
```

#### 857. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11866` → after: `L11860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11860) · [Before (L11866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11866)

```diff
-       const nr = rr.pD().getCaps();
+       const Df = ff.mC().getCaps();
```

#### 858. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11874` → after: `L11868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11868) · [Before (L11874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11874)

```diff
-       if (Wr && dr.d.ReflectionTextureEnabled) {
+       if (tf && Ef.c.ReflectionTextureEnabled) {
```

#### 859. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11876-L11877` → after: `L11870-L11871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11870-L11871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11870-L11871) · [Before (L11876-L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11876-L11877)

```diff
-         or._needNormals = !0, or.REFLECTION = !0, or.GAMMAREFLECTION = Wr.gammaSpace, or.RGBDREFLECTION = Wr.isRGBD, or.LODINREFLECTIONALPHA = Wr.lodLevelInAlpha, or.LINEARSPECULARREFLECTION = Wr.linearSpecularLOD, or.USEIRRADIANCEMAP = !1, or.LODBASEDMICROSFURACE = rr.pD().getCa … [truncated]
-         const Zr = rr.pD();
+         If._needNormals = !0, If.REFLECTION = !0, If.GAMMAREFLECTION = tf.gammaSpace, If.RGBDREFLECTION = tf.isRGBD, If.LODINREFLECTIONALPHA = tf.lodLevelInAlpha, If.LINEARSPECULARREFLECTION = tf.linearSpecularLOD, If.USEIRRADIANCEMAP = !1, If.LODBASEDMICROSFURACE = ff.mC().getCa … [truncated]
+         const nf = ff.mC();
```

#### 860. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11913` → after: `L11907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11907) · [Before (L11913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11913)

```diff
-         case Vr.d.FALLOFF_GLTF:
+         case Lf.c.FALLOFF_GLTF:
```

#### 861. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11916` → after: `L11910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11910) · [Before (L11916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11916)

```diff
-         case Vr.d.FALLOFF_PHYSICAL:
+         case Lf.c.FALLOFF_PHYSICAL:
```

#### 862. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11919` → after: `L11913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11913) · [Before (L11919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11919)

```diff
-         case Vr.d.FALLOFF_STANDARD:
+         case Lf.c.FALLOFF_STANDARD:
```

#### 863. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11929` → after: `L11923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11923) · [Before (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11929)

```diff
-       or.lightmapMode != Vr.d.LIGHTMAP_DEFAULT ? (dr.lightmapMode = !0, xr["LIGHTMAPEXCLUDED" + mr] = !0, xr["LIGHTMAPNOSPECULAR" + mr] = or.lightmapMode == Vr.d.LIGHTMAP_SHADOWSONLY) : (xr["LIGHTMAPEXCLUDED" + mr] = !1, xr["LIGHTMAPNOSPECULAR" + mr] = !1)
+       If.lightmapMode != Lf.c.LIGHTMAP_DEFAULT ? (Ef.lightmapMode = !0, ef["LIGHTMAPEXCLUDED" + bf] = !0, ef["LIGHTMAPNOSPECULAR" + bf] = If.lightmapMode == Lf.c.LIGHTMAP_SHADOWSONLY) : (ef["LIGHTMAPEXCLUDED" + bf] = !1, ef["LIGHTMAPNOSPECULAR" + bf] = !1)
```

#### 864. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11946` → after: `L11940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11940) · [Before (L11946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11946)

```diff
-       !1 !== Vr && (Rr = (0, Zr.h)(or, rr, mr)), mr.DEPTHPREPASS !== !Wr.getColorWrite() && (mr.DEPTHPREPASS = !mr.DEPTHPREPASS, Rr = !0), mr.INSTANCES !== xr && (mr.INSTANCES = xr, Rr = !0), mr.THIN_INSTANCES !== dr && (mr.THIN_INSTANCES = dr, Rr = !0), Rr && mr.markAsUnprocesse … [truncated]
+       !1 !== Lf && (af = (0, nf.i)(If, ff, bf)), bf.DEPTHPREPASS !== !tf.getColorWrite() && (bf.DEPTHPREPASS = !bf.DEPTHPREPASS, af = !0), bf.INSTANCES !== ef && (bf.INSTANCES = ef, af = !0), bf.THIN_INSTANCES !== Ef && (bf.THIN_INSTANCES = Ef, af = !0), af && bf.markAsUnprocesse … [truncated]
```

#### 865. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11959` → after: `L11953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11953) · [Before (L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11959)

```diff
-       for (let mr = 1; mr <= 6; ++mr) Wr["UV" + mr] = !!Wr._needUVs && rr.isVerticesDataPresent(`uv${1===mr?"":mr}`);
+       for (let bf = 1; bf <= 6; ++bf) tf["UV" + bf] = !!tf._needUVs && ff.isVerticesDataPresent(`uv${1===bf?"":bf}`);
```

#### 866. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11964` → after: `L11958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11958) · [Before (L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11964)

```diff
-       return rr.isVerticesDataPresent("instanceColor") && (rr.Wmr || rr.hasThinInstances) && (Wr.INSTANCESCOLOR = !0), xr && function(rr, Wr) {
+       return ff.isVerticesDataPresent("instanceColor") && (ff.Ntf || ff.hasThinInstances) && (tf.INSTANCESCOLOR = !0), ef && function(ff, tf) {
```

#### 867. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11971` → after: `L11965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11965) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11971)

```diff
-             const xr = rr.U_(),
+             const ef = ff.pW(),
```

#### 868. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11981` → after: `L11975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11975) · [Before (L11981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11981)

```diff
-               const or = xr.pD().getCaps().maxVertexUniformVectors;
+               const If = ef.mC().getCaps().maxVertexUniformVectors;
```

#### 869. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11984` → after: `L11978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11978) · [Before (L11984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11984)

```diff
-                   Vr = Zr ? tr : Gr,
+                   Lf = nf ? mf : yf,
```

#### 870. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11986` → after: `L11980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R11980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L11980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L11980) · [Before (L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L11986)

```diff
-                 (xr > dr || Zr && 3 * xr > or) && (Ir.add(rr.skeleton), mr.c.Warn(`Skeleton "${rr.skeleton.name}": ${rr.skeleton.bones.length} bones stored as vertex uniforms use ${xr} of ~${dr} usable uniform vectors${Zr?" (multiview)":""} on a device reporting ${or}. This can e … [truncated]
+                 (ef > Ef || nf && 3 * ef > If) && (vf.add(ff.skeleton), bf.c.Warn(`Skeleton "${ff.skeleton.name}": ${ff.skeleton.bones.length} bones stored as vertex uniforms use ${ef} of ~${Ef} usable uniform vectors${nf?" (multiview)":""} on a device reporting ${If}. This can e … [truncated]
```

#### 871. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12010` → after: `L12004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12004) · [Before (L12010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12010)

```diff
-       Wr.ORDER_INDEPENDENT_TRANSPARENCY = rr.useOrderIndependentTransparency && or, Wr.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !rr.pD().getCaps().textureFloatLinearFiltering, mr === Wr.ORDER_INDEPENDENT_TRANSPARENCY && xr === Wr.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Wr.markAsU … [truncated]
+       tf.ORDER_INDEPENDENT_TRANSPARENCY = ff.useOrderIndependentTransparency && If, tf.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !ff.mC().getCaps().textureFloatLinearFiltering, bf === tf.ORDER_INDEPENDENT_TRANSPARENCY && ef === tf.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || tf.markAsU … [truncated]
```

#### 872. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12113` → after: `L12107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12107) · [Before (L12113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12113)

```diff
-   41774: (rr, Wr, or) => {
+   41717: (ff, tf, If) => {
```

#### 873. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12117` → after: `L12111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12111) · [Before (L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12117)

```diff
-     var mr, xr = or(41374);
+     var bf, ef = If(41332);
```

#### 874. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12126-L12127` → after: `L12120-L12121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12120-L12121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12120-L12121) · [Before (L12126-L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12126-L12127)

```diff
-           previousViewProjection: xr.b.Zero(),
-           currentViewProjection: xr.b.Zero(),
+           previousViewProjection: ef.e.Zero(),
+           currentViewProjection: ef.e.Zero(),
```

#### 875. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12147` → after: `L12141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12141) · [Before (L12147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12147)

```diff
-           void 0 !== rr && (xr += `#define ${Zr.define}\n#define ${Zr.defineIndex} ${rr}\n`)
+           void 0 !== ff && (ef += `#define ${nf.define}\n#define ${nf.defineIndex} ${ff}\n`)
```

#### 876. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12149` → after: `L12143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12143) · [Before (L12149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12149)

```diff
-         mr.objectIdIsRedFormat && (xr += "#define PREPASS_OBJECT_ID_R8\n"), mr._defines = xr + `#define SCENE_MRT_COUNT ${Wr.length}\n`
+         bf.objectIdIsRedFormat && (ef += "#define PREPASS_OBJECT_ID_R8\n"), bf._defines = ef + `#define SCENE_MRT_COUNT ${tf.length}\n`
```

#### 877. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12183-L12184` → after: `L12177-L12178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12177-L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12177-L12178) · [Before (L12183-L12184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12183-L12184)

```diff
-           if (or.Xw)
-             for (const Wr of or.Xw) Wr._removeDrawWrapper(rr)
+           if (If.sK)
+             for (const tf of If.sK) tf._removeDrawWrapper(ff)
```

#### 878. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12204-L12205` → after: `L12198-L12199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12198-L12199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12198-L12199) · [Before (L12204-L12205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12204-L12205)

```diff
-         const dr = or.U_(),
-           Rr = dr.pD();
+         const Ef = If.pW(),
+           af = Ef.mC();
```

#### 879. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12212` → after: `L12206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12206) · [Before (L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12212)

```diff
-             if (!Number.isInteger(mr) || mr < 0 || mr > or) throw new Error(`Invalid geometry object ID ${mr} for mesh "${rr.name}". Object IDs must be integers between 0 and 0x${or.toString(16).toUpperCase()}.`);
+             if (!Number.isInteger(bf) || bf < 0 || bf > If) throw new Error(`Invalid geometry object ID ${bf} for mesh "${ff.name}". Object IDs must be integers between 0 and 0x${If.toString(16).toUpperCase()}.`);
```

#### 880. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12215` → after: `L12209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12209) · [Before (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12215)

```diff
-           else if (mr > rr) throw new Error(`Invalid geometry object ID ${mr} for mesh "${or.name}". Object IDs must be integers between 0 and 0x${rr.toString(16).toUpperCase()}.`);
+           else if (bf > ff) throw new Error(`Invalid geometry object ID ${bf} for mesh "${If.name}". Object IDs must be integers between 0 and 0x${ff.toString(16).toUpperCase()}.`);
```

#### 881. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12221` → after: `L12215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12215) · [Before (L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12221)

```diff
-             if (!Number.isInteger(or) || or < 0 || or > 255 || 0 !== or && 0 === (63 & or)) throw new Error(`Invalid geometry mesh-blending tag ${or} for mesh "${rr.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
+             if (!Number.isInteger(If) || If < 0 || If > 255 || 0 !== If && 0 === (63 & If)) throw new Error(`Invalid geometry mesh-blending tag ${If} for mesh "${ff.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
```

#### 882. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12229` → after: `L12223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12223) · [Before (L12229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12229)

```diff
-           if (rr[or.uniqueId] || (rr[or.uniqueId] = mr.clone(), Zr.previousWorldMatrices[or.uniqueId] = mr.clone()), xr[or.uniqueId] !== Rr.frameId && (Zr.previousWorldMatrices[or.uniqueId].f4(rr[or.uniqueId]), xr[or.uniqueId] = Rr.frameId), rr[or.uniqueId].f4(mr), -1 === Zr.last … [truncated]
+           if (ff[If.uniqueId] || (ff[If.uniqueId] = bf.clone(), nf.previousWorldMatrices[If.uniqueId] = bf.clone()), ef[If.uniqueId] !== af.frameId && (nf.previousWorldMatrices[If.uniqueId].Bx(ff[If.uniqueId]), ef[If.uniqueId] = af.frameId), ff[If.uniqueId].Bx(bf), -1 === nf.last … [truncated]
```

#### 883. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12343` → after: `L12337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12337) · [Before (L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12343)

```diff
-   41761: (rr, Wr, or) => {
+   41706: (ff, tf, If) => {
```

#### 884. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12345` → after: `L12339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12339) · [Before (L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12345)

```diff
-       b: () => Sr,
+       d: () => zf,
```

#### 885. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12348-L12351` → after: `L12342-L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12342-L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12342-L12345) · [Before (L12348-L12351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12348-L12351)

```diff
-     var mr = or(41414),
-       xr = or(41421),
-       Vr = or(41269),
-       Zr = or(41233);
+     var bf = If(41363),
+       ef = If(41365),
+       Lf = If(41228),
+       nf = If(41197);
```

#### 886. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12355` → after: `L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12349) · [Before (L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12355)

```diff
-         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = rr, this._scene = rr.U_(), this._engine = this._scene.pD()
+         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ff, this._scene = ff.pW(), this._engine = this._scene.mC()
```

#### 887. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12360` → after: `L12354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12354) · [Before (L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12360)

```diff
-         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !rr.isCompatible(this._material.shaderLanguage)) throw `The plugin "${rr.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
+         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ff.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ff.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
```

#### 888. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12460` → after: `L12454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12454) · [Before (L12460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12460)

```diff
-                             rr = `${Wr.type}f`
+                             ff = `${tf.type}f`
```

#### 889. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12462-L12463` → after: `L12456-L12457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12456-L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12456-L12457) · [Before (L12462-L12463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12462-L12463)

```diff
-                         this._uboDeclaration += mr > 0 ? `uniform ${Wr.name}: array<${rr}, ${mr}>;\n` : `uniform ${Wr.name}: ${rr};\n`
-                       } else this._uboDeclaration += `${Wr.type} ${Wr.name}${mr>0?`[${mr}]`:""};\n`
+                         this._uboDeclaration += bf > 0 ? `uniform ${tf.name}: array<${ff}, ${bf}>;\n` : `uniform ${tf.name}: ${ff};\n`
+                       } else this._uboDeclaration += `${tf.type} ${tf.name}${bf>0?`[${bf}]`:""};\n`
```

#### 890. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12503` → after: `L12497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12497) · [Before (L12503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12503)

```diff
-                 K4: this._engine.K4,
+                 Kx: this._engine.Kx,
```

#### 891. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12505` → after: `L12499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12499) · [Before (L12505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12505)

```diff
-               }), Rr.isFragment = "fragment" === or, (0, Vr.i)(gr, Rr, (rr => gr = rr))), xr += gr + "\n")
+               }), af.isFragment = "fragment" === If, (0, Lf.l)(df, af, (ff => df = ff))), ef += df + "\n")
```

#### 892. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12542-L12543` → after: `L12536-L12537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12536-L12537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12536-L12537) · [Before (L12542-L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12542-L12543)

```diff
-     var Xr = or(41440),
-       nr = or(41402);
+     var sf = If(41379),
+       Df = If(41357);
```

#### 893. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12552` → after: `L12546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12546) · [Before (L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12552)

```diff
-           Nr = [],
+           of = [],
```

#### 894. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12565` → after: `L12559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12559) · [Before (L12565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12565)

```diff
-             this.name = (0, mr.k)(this, dr, void 0), this.priority = ((0, mr.k)(this, gr), (0, mr.k)(this, nr, 500)), this.resolveIncludes = ((0, mr.k)(this, Sr), (0, mr.k)(this, Er, !1)), this.registerForExtraEvents = ((0, mr.k)(this, Br), (0, mr.k)(this, Nr, !1)), this.doNotSer … [truncated]
+             this.name = (0, bf.l)(this, Ef, void 0), this.priority = ((0, bf.l)(this, df), (0, bf.l)(this, Df, 500)), this.resolveIncludes = ((0, bf.l)(this, zf), (0, bf.l)(this, uf, !1)), this.registerForExtraEvents = ((0, bf.l)(this, Xf), (0, bf.l)(this, of, !1)), this.doNotSer … [truncated]
```

#### 895. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12613` → after: `L12607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12607) · [Before (L12613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12613)

```diff
-             Xr.c.Clone((() => rr), this)
+             sf.e.Clone((() => ff), this)
```

#### 896. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12616` → after: `L12610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12610) · [Before (L12616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12616)

```diff
-             return Xr.c.Serialize(this)
+             return sf.e.Serialize(this)
```

#### 897. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12619` → after: `L12613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12613) · [Before (L12619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12619)

```diff
-             Xr.c.Parse((() => this), rr, Wr, or)
+             sf.e.Parse((() => this), ff, tf, If)
```

#### 898. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12623` → after: `L12617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12617) · [Before (L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12623)

```diff
-           Wr = [(0, xr.G)()], or = [(0, xr.G)()], Vr = [(0, xr.G)()], Zr = [(0, xr.G)()], (0, mr.g)(null, null, Wr, {
+           tf = [(0, ef.J)()], If = [(0, ef.J)()], Lf = [(0, ef.J)()], nf = [(0, ef.J)()], (0, bf.j)(null, null, tf, {
```

#### 899. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12636` → after: `L12630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12630) · [Before (L12636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12636)

```diff
-           }, dr, gr), (0, mr.g)(null, null, or, {
+           }, Ef, df), (0, bf.j)(null, null, If, {
```

#### 900. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12649` → after: `L12643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12643) · [Before (L12649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12649)

```diff
-           }, nr, Sr), (0, mr.g)(null, null, Vr, {
+           }, Df, zf), (0, bf.j)(null, null, Lf, {
```

#### 901. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12662` → after: `L12656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12656) · [Before (L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12662)

```diff
-           }, Er, Br), (0, mr.g)(null, null, Zr, {
+           }, uf, Xf), (0, bf.j)(null, null, nf, {
```

#### 902. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12675` → after: `L12669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12669) · [Before (L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12675)

```diff
-           }, Nr, Ur), Rr && Object.defineProperty(rr, Symbol.metadata, {
+           }, of, Cf), af && Object.defineProperty(ff, Symbol.metadata, {
```

#### 903. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12686` → after: `L12680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12680) · [Before (L12686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12686)

```diff
-       Er || (Er = !0, (0, nr.f)("BABYLON.MaterialPluginBase", Sr))
+       uf || (uf = !0, (0, Df.d)("BABYLON.MaterialPluginBase", zf))
```

#### 904. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12689` → after: `L12683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12683) · [Before (L12689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12689)

```diff
-   41754: (rr, Wr, or) => {
+   41692: (ff, tf, If) => {
```

#### 905. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12691` → after: `L12685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12685) · [Before (L12691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12691)

```diff
-       d: () => Vr
+       b: () => Lf
```

#### 906. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12693-L12695` → after: `L12687-L12689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12687-L12689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12687-L12689) · [Before (L12693-L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12693-L12695)

```diff
-     var mr = or(41374),
-       xr = or(41690);
-     class Vr extends xr.d {
+     var bf = If(41332),
+       ef = If(41630);
+     class Lf extends ef.b {
```

#### 907. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12698` → after: `L12692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12692) · [Before (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12698)

```diff
-         super(rr, Wr, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new mr.b, this._storeEffectOnSubMeshes = or
+         super(ff, tf, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new bf.e, this._storeEffectOnSubMeshes = If
```

#### 908. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12704` → after: `L12698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12698) · [Before (L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12704)

```diff
-         return !!rr && (!this._storeEffectOnSubMeshes || (!rr.Xw || 0 === rr.Xw.length || this.isReadyForSubMesh(rr, rr.Xw[0], Wr)))
+         return !!ff && (!this._storeEffectOnSubMeshes || (!ff.sK || 0 === ff.sK.length || this.isReadyForSubMesh(ff, ff.sK[0], tf)))
```

#### 909. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12708` → after: `L12702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12702) · [Before (L12708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12708)

```diff
-         return !(this.checkReadyOnEveryCall || !rr.effect || !Wr || Wr._renderId !== this.U_().getRenderId())
+         return !(this.checkReadyOnEveryCall || !ff.effect || !tf || tf._renderId !== this.pW().getRenderId())
```

#### 910. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12717` → after: `L12711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12711) · [Before (L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12717)

```diff
-         Wr && this.bindForSubMesh(rr, Wr, Wr.Xw[0])
+         tf && this.bindForSubMesh(ff, tf, tf.sK[0])
```

#### 911. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12722` → after: `L12716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12716) · [Before (L12722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12722)

```diff
-         super._afterBind(rr, Wr, or), this.U_()._cachedEffect = Wr, or ? or._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
+         super._afterBind(ff, tf, If), this.pW()._cachedEffect = tf, If ? If._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 912. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12733` → after: `L12727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12727) · [Before (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12733)

```diff
-   41667: (rr, Wr, or) => {
+   41610: (ff, tf, If) => {
```

#### 913. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12735` → after: `L12729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12729) · [Before (L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12735)

```diff
-       c: () => cr
+       b: () => Rf
```

#### 914. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12737-L12742` → after: `L12731-L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12731-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12731-L12736) · [Before (L12737-L12742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12737-L12742)

```diff
-     var mr = or(41414),
-       xr = or(41421),
-       Vr = or(41527),
-       Zr = or(41510),
-       dr = or(41457),
-       Rr = or(41544);
+     var bf = If(41363),
+       ef = If(41365),
+       Lf = If(41452),
+       nf = If(41434),
+       Ef = If(41393),
+       af = If(41479);
```

#### 915. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12754-L12755` → after: `L12748-L12749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12748-L12749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12748-L12749) · [Before (L12754-L12755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12754-L12755)

```diff
-           const xr = Wr.pD();
-           this.currentViewProjection.updateFlag !== Wr.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = xr.frameId, this.previousViewProjection.f4(this.currentViewProjection), this.currentViewProjection.f4(Wr.getTransformMatrix())) : this._lastUpdateFrameId !== xr.fra … [truncated]
+           const ef = tf.mC();
+           this.currentViewProjection.updateFlag !== tf.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = ef.frameId, this.previousViewProjection.Bx(this.currentViewProjection), this.currentViewProjection.Bx(tf.getTransformMatrix())) : this._lastUpdateFrameId !== ef.fra … [truncated]
```

#### 916. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12759-L12768` → after: `L12753-L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12753-L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12753-L12762) · [Before (L12759-L12768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12759-L12768)

```diff
-     var Xr = or(41674),
-       nr = or(41529),
-       Sr = or(41690),
-       Er = or(41681),
-       Br = or(41754),
-       Nr = or(41749),
-       Ur = or(41759),
-       zr = or(41761),
-       Dr = or(41731);
-     class pr extends Er.c {
+     var sf = If(41618),
+       Df = If(41457),
+       zf = If(41630),
+       uf = If(41626),
+       Xf = If(41692),
+       of = If(41684),
+       Cf = If(41697),
+       wf = If(41706),
+       Uf = If(41672);
+     class Jf extends uf.d {
```

#### 917. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12775` → after: `L12769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12769) · [Before (L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12775)

```diff
-       let Zr, dr, Rr, gr, Xr, nr, Er = zr.b,
+       let nf, Ef, af, df, sf, Df, uf = wf.d,
```

#### 918. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12790` → after: `L12784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12784) · [Before (L12790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12790)

```diff
-           return (0, mr.b)(this, Wr, "f")
+           return (0, bf.d)(this, tf, "f")
```

#### 919. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12793` → after: `L12787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12787) · [Before (L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12793)

```diff
-           (0, mr.e)(this, Wr, rr, "f")
+           (0, bf.g)(this, tf, ff, "f")
```

#### 920. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12796` → after: `L12790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12790) · [Before (L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12796)

```diff
-           return (0, mr.b)(this, or, "f")
+           return (0, bf.d)(this, If, "f")
```

#### 921. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12799` → after: `L12793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12793) · [Before (L12799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12799)

```diff
-           (0, mr.e)(this, or, rr, "f")
+           (0, bf.g)(this, If, ff, "f")
```

#### 922. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12802` → after: `L12796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12796) · [Before (L12802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12802)

```diff
-           return (0, mr.b)(this, Vr, "f")
+           return (0, bf.d)(this, Lf, "f")
```

#### 923. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12805` → after: `L12799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12799) · [Before (L12805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12805)

```diff
-           (0, mr.e)(this, Vr, rr, "f")
+           (0, bf.g)(this, Lf, ff, "f")
```

#### 924. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12815` → after: `L12809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12809) · [Before (L12815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12815)

```diff
-           super(rr, "DetailMap", 140, new pr, xr), this._texture = null, Wr.set(this, (0, mr.k)(this, Br, void 0)), this.diffuseBlendLevel = ((0, mr.k)(this, Ur), (0, mr.k)(this, Kr, 1)), this.roughnessBlendLevel = ((0, mr.k)(this, Lr), (0, mr.k)(this, lr, 1)), this.bumpLevel = ( … [truncated]
+           super(ff, "DetailMap", 140, new Jf, ef), this._texture = null, tf.set(this, (0, bf.l)(this, Xf, void 0)), this.diffuseBlendLevel = ((0, bf.l)(this, Cf), (0, bf.l)(this, rf, 1)), this.roughnessBlendLevel = ((0, bf.l)(this, Tf), (0, bf.l)(this, Of, 1)), this.bumpLevel = ( … [truncated]
```

#### 925. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12818` → after: `L12812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12812) · [Before (L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12818)

```diff
-           return !this._isEnabled || !(rr._areTexturesDirty && Wr.texturesEnabled && or.getCaps().standardDerivatives && this._texture && Nr.d.DetailTextureEnabled && !this._texture.isReady())
+           return !this._isEnabled || !(ff._areTexturesDirty && tf.texturesEnabled && If.getCaps().standardDerivatives && this._texture && of.c.DetailTextureEnabled && !this._texture.isReady())
```

#### 926. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12823-L12824` → after: `L12817-L12818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12817-L12818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12817-L12818) · [Before (L12823-L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12823-L12824)

```diff
-             const or = Wr.pD();
-             rr._areTexturesDirty && (or.getCaps().standardDerivatives && this._texture && Nr.d.DetailTextureEnabled && this._isEnabled ? ((0, Dr.R)(this._texture, rr, "DETAIL"), rr.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : rr.DETAIL = !1)
+             const If = tf.mC();
+             ff._areTexturesDirty && (If.getCaps().standardDerivatives && this._texture && of.c.DetailTextureEnabled && this._isEnabled ? ((0, Uf.U)(this._texture, ff, "DETAIL"), ff.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ff.DETAIL = !1)
```

#### 927. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12830` → after: `L12824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12824) · [Before (L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12830)

```diff
-           rr.useUbo && or && rr.isSync || this._texture && Nr.d.DetailTextureEnabled && (rr.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Dr.v)(this._texture, rr, "detail")), Wr.texturesEnabled  … [truncated]
+           ff.useUbo && If && ff.isSync || this._texture && of.c.DetailTextureEnabled && (ff.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Uf.x)(this._texture, ff, "detail")), tf.texturesEnabled  … [truncated]
```

#### 928. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12865` → after: `L12859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12859) · [Before (L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12865)

```diff
-         Zr = [(0, xr.A)("detailTexture"), (0, xr.c)("_markAllSubMeshesAsTexturesDirty")], dr = [(0, xr.G)()], Rr = [(0, xr.G)()], gr = [(0, xr.G)()], Xr = [(0, xr.G)(), (0, xr.c)("_markAllSubMeshesAsTexturesDirty")], nr = [(0, xr.G)(), (0, xr.c)("_markAllSubMeshesAsTexturesDirty" … [truncated]
+         nf = [(0, ef.C)("detailTexture"), (0, ef.d)("_markAllSubMeshesAsTexturesDirty")], Ef = [(0, ef.J)()], af = [(0, ef.J)()], df = [(0, ef.J)()], sf = [(0, ef.J)(), (0, ef.d)("_markAllSubMeshesAsTexturesDirty")], Df = [(0, ef.J)(), (0, ef.d)("_markAllSubMeshesAsTexturesDirty" … [truncated]
```

#### 929. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12878` → after: `L12872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12872) · [Before (L12878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12878)

```diff
-         }, Br, Ur), (0, mr.g)(rr, null, Xr, {
+         }, Xf, Cf), (0, bf.j)(ff, null, sf, {
```

#### 930. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12891` → after: `L12885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12885) · [Before (L12891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12891)

```diff
-         }, Cr, Ar), (0, mr.g)(rr, null, nr, {
+         }, Bf, Qf), (0, bf.j)(ff, null, Df, {
```

#### 931. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12904` → after: `L12898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12898) · [Before (L12904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12904)

```diff
-         }, fr, wr), (0, mr.g)(null, null, dr, {
+         }, Yf, Af), (0, bf.j)(null, null, Ef, {
```

#### 932. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12917` → after: `L12911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12911) · [Before (L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12917)

```diff
-         }, Kr, Lr), (0, mr.g)(null, null, Rr, {
+         }, rf, Tf), (0, bf.j)(null, null, af, {
```

#### 933. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12930` → after: `L12924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12924) · [Before (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12930)

```diff
-         }, lr, Qr), (0, mr.g)(null, null, gr, {
+         }, Of, kf), (0, bf.j)(null, null, df, {
```

#### 934. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12951-L12958` → after: `L12945-L12952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12945-L12952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12945-L12952) · [Before (L12951-L12958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12951-L12958)

```diff
-     var Lr = or(41740),
-       lr = or(41767),
-       Qr = or(41440),
-       Fr = or(41770),
-       ar = or(41774);
-     var Cr = or(41424);
-     var Ar = or(41402),
-       fr = or(41263);
+     var Tf = If(41679),
+       Of = If(41711),
+       kf = If(41379),
+       Kf = If(41713),
+       lf = If(41717);
+     var Bf = If(41368);
+     var Qf = If(41357),
+       Yf = If(41225);
```

#### 935. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12975-L12976` → after: `L12969-L12970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12969-L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12969-L12970) · [Before (L12975-L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12975-L12976)

```diff
-     }(Er.c))) {}
-     class kr extends((0, Xr.g)(Or)) {
+     }(uf.d))) {}
+     class Vf extends((0, sf.f)(Sf)) {
```

#### 936. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L12990` → after: `L12984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12984) · [Before (L12990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L12990)

```diff
-           const Wr = (0, Cr.c)(rr[Symbol.metadata]);
+           const tf = (0, Bf.b)(ff[Symbol.metadata]);
```

#### 937. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13003` → after: `L12997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R12997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L12997) · [Before (L13003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13003)

```diff
-           rr !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !rr && this.U_ ? this._imageProcessingConfiguration = this.U … [truncated]
+           ff !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ff && this.pW ? this._imageProcessingConfiguration = this.p … [truncated]
```

#### 938. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13050` → after: `L13044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13044) · [Before (L13050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13050)

```diff
-     }(Br.d)) {}
+     }(Xf.b)) {}
```

#### 939. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13202` → after: `L13196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13196) · [Before (L13202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13202)

```diff
-             return (0, mr.b)(this, Wr, "f")
+             return (0, bf.d)(this, tf, "f")
```

#### 940. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13205` → after: `L13199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13199) · [Before (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13205)

```diff
-             (0, mr.e)(this, Wr, rr, "f")
+             (0, bf.g)(this, tf, ff, "f")
```

#### 941. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13208` → after: `L13202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13202) · [Before (L13208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13208)

```diff
-             return (0, mr.b)(this, Xr, "f")
+             return (0, bf.d)(this, sf, "f")
```

#### 942. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13211` → after: `L13205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13205) · [Before (L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13211)

```diff
-             (0, mr.e)(this, Xr, rr, "f")
+             (0, bf.g)(this, sf, ff, "f")
```

#### 943. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13214` → after: `L13208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13208) · [Before (L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13214)

```diff
-             return (0, mr.b)(this, Er, "f")
+             return (0, bf.d)(this, uf, "f")
```

#### 944. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13217` → after: `L13211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13211) · [Before (L13217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13217)

```diff
-             (0, mr.e)(this, Er, rr, "f")
+             (0, bf.g)(this, uf, ff, "f")
```

#### 945. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13220` → after: `L13214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13214) · [Before (L13220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13220)

```diff
-             return (0, mr.b)(this, zr, "f")
+             return (0, bf.d)(this, wf, "f")
```

#### 946. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13223` → after: `L13217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13217) · [Before (L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13223)

```diff
-             (0, mr.e)(this, zr, rr, "f")
+             (0, bf.g)(this, wf, ff, "f")
```

#### 947. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13226` → after: `L13220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13220) · [Before (L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13226)

```diff
-             return (0, mr.b)(this, pr, "f")
+             return (0, bf.d)(this, Jf, "f")
```

#### 948. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13229` → after: `L13223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13223) · [Before (L13229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13229)

```diff
-             (0, mr.e)(this, pr, rr, "f")
+             (0, bf.g)(this, Jf, ff, "f")
```

#### 949. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13232` → after: `L13226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13226) · [Before (L13232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13232)

```diff
-             return (0, mr.b)(this, Cr, "f")
+             return (0, bf.d)(this, Bf, "f")
```

#### 950. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13235` → after: `L13229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13229) · [Before (L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13235)

```diff
-             (0, mr.e)(this, Cr, rr, "f")
+             (0, bf.g)(this, Bf, ff, "f")
```

#### 951. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13238` → after: `L13232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13232) · [Before (L13238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13238)

```diff
-             return (0, mr.b)(this, Ar, "f")
+             return (0, bf.d)(this, Qf, "f")
```

#### 952. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13241` → after: `L13235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13235) · [Before (L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13241)

```diff
-             (0, mr.e)(this, Ar, rr, "f")
+             (0, bf.g)(this, Qf, ff, "f")
```

#### 953. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13244` → after: `L13238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13238) · [Before (L13244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13244)

```diff
-             return (0, mr.b)(this, fr, "f")
+             return (0, bf.d)(this, Yf, "f")
```

#### 954. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13247` → after: `L13241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13241) · [Before (L13247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13247)

```diff
-             (0, mr.e)(this, fr, rr, "f")
+             (0, bf.g)(this, Yf, ff, "f")
```

#### 955. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13250` → after: `L13244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13244) · [Before (L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13250)

```diff
-             return (0, mr.b)(this, Or, "f")
+             return (0, bf.d)(this, Sf, "f")
```

#### 956. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13253` → after: `L13247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13247) · [Before (L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13253)

```diff
-             (0, mr.e)(this, Or, rr, "f")
+             (0, bf.g)(this, Sf, ff, "f")
```

#### 957. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13256` → after: `L13250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13250) · [Before (L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13256)

```diff
-             return (0, mr.b)(this, cr, "f")
+             return (0, bf.d)(this, Rf, "f")
```

#### 958. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13259` → after: `L13253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13253) · [Before (L13259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13259)

```diff
-             (0, mr.e)(this, cr, rr, "f")
+             (0, bf.g)(this, Rf, ff, "f")
```

#### 959. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13262` → after: `L13256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13256) · [Before (L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13262)

```diff
-             return (0, mr.b)(this, br, "f")
+             return (0, bf.d)(this, Pf, "f")
```

#### 960. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13265` → after: `L13259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13259) · [Before (L13265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13265)

```diff
-             (0, mr.e)(this, br, rr, "f")
+             (0, bf.g)(this, Pf, ff, "f")
```

#### 961. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13268` → after: `L13262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13262) · [Before (L13268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13268)

```diff
-             return (0, mr.b)(this, Gr, "f")
+             return (0, bf.d)(this, yf, "f")
```

#### 962. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13271` → after: `L13265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13265) · [Before (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13271)

```diff
-             (0, mr.e)(this, Gr, rr, "f")
+             (0, bf.g)(this, yf, ff, "f")
```

#### 963. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13274` → after: `L13268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13268) · [Before (L13274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13274)

```diff
-             return (0, mr.b)(this, tr, "f")
+             return (0, bf.d)(this, mf, "f")
```

#### 964. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13277` → after: `L13271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13271) · [Before (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13277)

```diff
-             (0, mr.e)(this, tr, rr, "f")
+             (0, bf.g)(this, mf, ff, "f")
```

#### 965. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13280` → after: `L13274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13274) · [Before (L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13280)

```diff
-             return (0, mr.b)(this, er, "f")
+             return (0, bf.d)(this, hf, "f")
```

#### 966. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13283` → after: `L13277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13277) · [Before (L13283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13283)

```diff
-             (0, mr.e)(this, er, rr, "f")
+             (0, bf.g)(this, hf, ff, "f")
```

#### 967. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13286` → after: `L13280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13280) · [Before (L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13286)

```diff
-             return (0, mr.b)(this, Ir, "f")
+             return (0, bf.d)(this, vf, "f")
```

#### 968. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13289` → after: `L13283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13283) · [Before (L13289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13289)

```diff
-             (0, mr.e)(this, Ir, rr, "f")
+             (0, bf.g)(this, vf, ff, "f")
```

#### 969. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13292` → after: `L13286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13286) · [Before (L13292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13292)

```diff
-             return (0, mr.b)(this, vr, "f")
+             return (0, bf.d)(this, Nf, "f")
```

#### 970. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13295` → after: `L13289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13289) · [Before (L13295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13295)

```diff
-             (0, mr.e)(this, vr, rr, "f")
+             (0, bf.g)(this, Nf, ff, "f")
```

#### 971. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13298` → after: `L13292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13292) · [Before (L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13298)

```diff
-             return (0, mr.b)(this, Mr, "f")
+             return (0, bf.d)(this, Gf, "f")
```

#### 972. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13301` → after: `L13295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13295) · [Before (L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13301)

```diff
-             (0, mr.e)(this, Mr, rr, "f")
+             (0, bf.g)(this, Gf, ff, "f")
```

#### 973. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13304` → after: `L13298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13298) · [Before (L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13304)

```diff
-             return (0, mr.b)(this, Jr, "f")
+             return (0, bf.d)(this, Zf, "f")
```

#### 974. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13307` → after: `L13301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13301) · [Before (L13307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13307)

```diff
-             (0, mr.e)(this, Jr, rr, "f")
+             (0, bf.g)(this, Zf, ff, "f")
```

#### 975. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13310` → after: `L13304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13304) · [Before (L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13310)

```diff
-             return (0, mr.b)(this, qr, "f")
+             return (0, bf.d)(this, xf, "f")
```

#### 976. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13313` → after: `L13307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13307) · [Before (L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13313)

```diff
-             (0, mr.e)(this, qr, rr, "f")
+             (0, bf.g)(this, xf, ff, "f")
```

#### 977. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13316` → after: `L13310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13310) · [Before (L13316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13316)

```diff
-             return (0, mr.b)(this, Hr, "f")
+             return (0, bf.d)(this, Mf, "f")
```

#### 978. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13319` → after: `L13313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13313) · [Before (L13319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13319)

```diff
-             (0, mr.e)(this, Hr, rr, "f")
+             (0, bf.g)(this, Mf, ff, "f")
```

#### 979. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13322` → after: `L13316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13316) · [Before (L13322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13322)

```diff
-             return (0, mr.b)(this, ur, "f")
+             return (0, bf.d)(this, Wf, "f")
```

#### 980. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13325` → after: `L13319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13319) · [Before (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13325)

```diff
-             (0, mr.e)(this, ur, rr, "f")
+             (0, bf.g)(this, Wf, ff, "f")
```

#### 981. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13328` → after: `L13322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13322) · [Before (L13328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13328)

```diff
-             return (0, mr.b)(this, Tr, "f")
+             return (0, bf.d)(this, qf, "f")
```

#### 982. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13331` → after: `L13325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13325) · [Before (L13331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13331)

```diff
-             (0, mr.e)(this, Tr, rr, "f")
+             (0, bf.g)(this, qf, ff, "f")
```

#### 983. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13334` → after: `L13328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13328) · [Before (L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13334)

```diff
-             return (0, mr.b)(this, Yr, "f")
+             return (0, bf.d)(this, gf, "f")
```

#### 984. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13337` → after: `L13331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13331) · [Before (L13337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13337)

```diff
-             (0, mr.e)(this, Yr, rr, "f")
+             (0, bf.g)(this, gf, ff, "f")
```

#### 985. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13340` → after: `L13334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13334) · [Before (L13340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13340)

```diff
-             return (0, mr.b)(this, sr, "f")
+             return (0, bf.d)(this, pf, "f")
```

#### 986. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13343` → after: `L13337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13337) · [Before (L13343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13343)

```diff
-             (0, mr.e)(this, sr, rr, "f")
+             (0, bf.g)(this, pf, ff, "f")
```

#### 987. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13346` → after: `L13340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13340) · [Before (L13346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13346)

```diff
-             return (0, mr.b)(this, yr, "f")
+             return (0, bf.d)(this, Ff, "f")
```

#### 988. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13349` → after: `L13343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13343) · [Before (L13349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13349)

```diff
-             (0, mr.e)(this, yr, rr, "f")
+             (0, bf.g)(this, Ff, ff, "f")
```

#### 989. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13352` → after: `L13346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13346) · [Before (L13352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13352)

```diff
-             return (0, mr.b)(this, ir, "f")
+             return (0, bf.d)(this, Hf, "f")
```

#### 990. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13355` → after: `L13349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13349) · [Before (L13355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13355)

```diff
-             (0, mr.e)(this, ir, rr, "f")
+             (0, bf.g)(this, Hf, ff, "f")
```

#### 991. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13358` → after: `L13352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13352) · [Before (L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13358)

```diff
-             return (0, mr.b)(this, Pr, "f")
+             return (0, bf.d)(this, ft, "f")
```

#### 992. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13361` → after: `L13355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13355) · [Before (L13361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13361)

```diff
-             (0, mr.e)(this, Pr, rr, "f")
+             (0, bf.g)(this, ft, ff, "f")
```

#### 993. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13364` → after: `L13358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13358) · [Before (L13364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13364)

```diff
-             return (0, mr.b)(this, jr, "f")
+             return (0, bf.d)(this, tt, "f")
```

#### 994. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13367` → after: `L13361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13361) · [Before (L13367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13367)

```diff
-             (0, mr.e)(this, jr, rr, "f")
+             (0, bf.g)(this, tt, ff, "f")
```

#### 995. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13370` → after: `L13364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13364) · [Before (L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13370)

```diff
-             return (0, mr.b)(this, rW, "f")
+             return (0, bf.d)(this, It, "f")
```

#### 996. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13373` → after: `L13367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13367) · [Before (L13373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13373)

```diff
-             (0, mr.e)(this, rW, rr, "f")
+             (0, bf.g)(this, It, ff, "f")
```

#### 997. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13376` → after: `L13370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13370) · [Before (L13376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13376)

```diff
-             return (0, mr.b)(this, WW, "f")
+             return (0, bf.d)(this, bt, "f")
```

#### 998. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13379` → after: `L13373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13373) · [Before (L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13379)

```diff
-             (0, mr.e)(this, WW, rr, "f")
+             (0, bf.g)(this, bt, ff, "f")
```

#### 999. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13382` → after: `L13376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13376) · [Before (L13382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13382)

```diff
-             return (0, mr.b)(this, oW, "f")
+             return (0, bf.d)(this, et, "f")
```

#### 1000. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13385` → after: `L13379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13379) · [Before (L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13385)

```diff
-             (0, mr.e)(this, oW, rr, "f")
+             (0, bf.g)(this, et, ff, "f")
```

#### 1001. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13388` → after: `L13382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13382) · [Before (L13388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13388)

```diff
-             return (0, mr.b)(this, mW, "f")
+             return (0, bf.d)(this, Lt, "f")
```

#### 1002. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13391` → after: `L13385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13385) · [Before (L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13391)

```diff
-             (0, mr.e)(this, mW, rr, "f")
+             (0, bf.g)(this, Lt, ff, "f")
```

#### 1003. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13400` → after: `L13394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13394) · [Before (L13400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13400)

```diff
-             super(or, xr, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || rr.ForceGLSL), this._diffuseTexture = (0, mr.k)(this, fo, null), Wr.set(this, ((0, mr.k)(this, wo), (0, mr.k)(this, Oo, void 0))), this._ambientTexture = ((0, mr.k)(this, ko), (0, … [truncated]
+             super(If, ef, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ff.ForceGLSL), this._diffuseTexture = (0, bf.l)(this, YI, null), tf.set(this, ((0, bf.l)(this, AI), (0, bf.l)(this, SI, void 0))), this._ambientTexture = ((0, bf.l)(this, VI), (0, … [truncated]
```

#### 1004. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13412` → after: `L13406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13406) · [Before (L13412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13412)

```diff
-             return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === Sr.d.MATERIAL_ALPHATEST)
+             return this._hasTransparencyMode ? this._transparencyModeIsTest : this._hasAlphaChannel() && (null == this._transparencyMode || this._transparencyMode === zf.b.MATERIAL_ALPHATEST)
```

#### 1005. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13415` → after: `L13409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13409) · [Before (L13415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13415)

```diff
-             return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== Sr.d.MATERIAL_OPAQUE
+             return null != this._diffuseTexture && this._diffuseTexture.hasAlpha && this._useAlphaFromDiffuseTexture && this._transparencyMode !== zf.b.MATERIAL_OPAQUE
```

#### 1006. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13429` → after: `L13423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13423) · [Before (L13429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13429)

```diff
-             const Vr = this.U_(),
+             const Lf = this.pW(),
```

#### 1007. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13432-L13436` → after: `L13426-L13430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13426-L13430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13426-L13430) · [Before (L13432-L13436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13432-L13436)

```diff
-             const dr = Vr.pD();
-             if (Zr._needNormals = (0, Dr.Q)(Vr, Wr, Zr, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Dr.b)(Vr, Wr, this._maxSimultaneousLights, this._disableLighting)) return !1;
-             (0, Dr.W)(Vr, Zr);
-             const Xr = this.needAlphaBlendingForMesh(Wr) && this.U_().useOrderIndependentTransparency;
-             if ((0, Dr.cb)(Vr, Zr, this.canRenderToMRT && !Xr), (0, Dr._)(Vr, Zr, Xr), ar.c.PrepareDefines(dr.currentRenderPassId, Wr, Zr), Zr._areTexturesDirty) {
+             const Ef = Lf.mC();
+             if (nf._needNormals = (0, Uf.T)(Lf, tf, nf, !0, this._maxSimultaneousLights, this._disableLighting), !(0, Uf.e)(Lf, tf, this._maxSimultaneousLights, this._disableLighting)) return !1;
+             (0, Uf.Y)(Lf, nf);
+             const sf = this.needAlphaBlendingForMesh(tf) && this.pW().useOrderIndependentTransparency;
+             if ((0, Uf.bb)(Lf, nf, this.canRenderToMRT && !sf), (0, Uf.Z)(Lf, nf, sf), lf.c.PrepareDefines(Ef.currentRenderPassId, tf, nf), nf._areTexturesDirty) {
```

#### 1008. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13442` → after: `L13436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13436) · [Before (L13442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13442)

```diff
-                   (0, Dr.R)(this._diffuseTexture, Zr, "DIFFUSE")
+                   (0, Uf.U)(this._diffuseTexture, nf, "DIFFUSE")
```

#### 1009. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13446` → after: `L13440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13440) · [Before (L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13446)

```diff
-                   (0, Dr.R)(this._ambientTexture, Zr, "AMBIENT")
+                   (0, Uf.U)(this._ambientTexture, nf, "AMBIENT")
```

#### 1010. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13450` → after: `L13444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13444) · [Before (L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13450)

```diff
-                   (0, Dr.R)(this._opacityTexture, Zr, "OPACITY"), Zr.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
+                   (0, Uf.U)(this._opacityTexture, nf, "OPACITY"), nf.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
```

#### 1011. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13452` → after: `L13446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13446) · [Before (L13452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13452)

```diff
-                 if (this._reflectionTexture && rr.ReflectionTextureEnabled ? (Zr.ROUGHNESS = this._roughness > 0, Zr.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Zr.ROUGHNESS = !1, Zr.REFLECTIONOVERALPHA = !1), !(0, Dr.N)(Vr, this._reflectionTexture, Zr)) return !1;
+                 if (this._reflectionTexture && ff.ReflectionTextureEnabled ? (nf.ROUGHNESS = this._roughness > 0, nf.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (nf.ROUGHNESS = !1, nf.REFLECTIONOVERALPHA = !1), !(0, Uf.R)(Lf, this._reflectionTexture, nf)) return !1;
```

#### 1012. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13455` → after: `L13449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13449) · [Before (L13455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13455)

```diff
-                   (0, Dr.R)(this._emissiveTexture, Zr, "EMISSIVE")
+                   (0, Uf.U)(this._emissiveTexture, nf, "EMISSIVE")
```

#### 1013. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13459` → after: `L13453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13453) · [Before (L13459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13459)

```diff
-                   (0, Dr.R)(this._lightmapTexture, Zr, "LIGHTMAP"), Zr.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Zr.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
+                   (0, Uf.U)(this._lightmapTexture, nf, "LIGHTMAP"), nf.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, nf.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
```

#### 1014. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13463` → after: `L13457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13457) · [Before (L13463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13463)

```diff
-                   (0, Dr.R)(this._specularTexture, Zr, "SPECULAR"), Zr.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
+                   (0, Uf.U)(this._specularTexture, nf, "SPECULAR"), nf.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
```

#### 1015. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13465` → after: `L13459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13459) · [Before (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13465)

```diff
-                 if (Vr.pD().getCaps().standardDerivatives && this._bumpTexture && rr.BumpTextureEnabled) {
+                 if (Lf.mC().getCaps().standardDerivatives && this._bumpTexture && ff.BumpTextureEnabled) {
```

#### 1016. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13467` → after: `L13461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13461) · [Before (L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13467)

```diff
-                   (0, Dr.R)(this._bumpTexture, Zr, "BUMP"), Zr.PARALLAX = this._useParallax, Zr.PARALLAX_RHS = Vr.useRightHandedSystem, Zr.PARALLAXOCCLUSION = this._useParallaxOcclusion, Zr.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
+                   (0, Uf.U)(this._bumpTexture, nf, "BUMP"), nf.PARALLAX = this._useParallax, nf.PARALLAX_RHS = Lf.useRightHandedSystem, nf.PARALLAXOCCLUSION = this._useParallaxOcclusion, nf.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
```

#### 1017. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13485` → after: `L13479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13479) · [Before (L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13485)

```diff
-             (0, Dr.S)(Wr, Vr, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(Wr), Zr, this._applyDecalMapAfterDetailMap, this._useVertexPulling, or.getRenderingMesh(), this._isVertexOutputInvariant), (0, Dr.J)(Vr, dr, this, Zr, mr, null … [truncated]
+             (0, Uf.X)(tf, Lf, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(tf), nf, this._applyDecalMapAfterDetailMap, this._useVertexPulling, If.getRenderingMesh(), this._isVertexOutputInvariant), (0, Uf.O)(Lf, Ef, this, nf, bf, null … [truncated]
```

#### 1018. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13491-L13495` → after: `L13485-L13489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13485-L13489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13485-L13489) · [Before (L13491-L13495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13491-L13495)

```diff
-               Zr.REFLECTION && xr.addFallback(0, "REFLECTION"), Zr.SPECULAR && xr.addFallback(0, "SPECULAR"), Zr.BUMP && xr.addFallback(0, "BUMP"), Zr.PARALLAX && xr.addFallback(1, "PARALLAX"), Zr.PARALLAX_RHS && xr.addFallback(1, "PARALLAX_RHS"), Zr.PARALLAXOCCLUSION && xr.addFa … [truncated]
-               const Xr = [Rr.p.PositionKind];
-               Zr.NORMAL && Xr.push(Rr.p.NormalKind), Zr.TANGENT && Xr.push(Rr.p.TangentKind);
-               for (let rr = 1; rr <= 6; ++rr) Zr["UV" + rr] && Xr.push(`uv${1===rr?"":rr}`);
-               Zr.VERTEXCOLOR && Xr.push(Rr.p.ColorKind), (0, Dr.z)(Xr, Wr, Zr, xr), (0, Dr.B)(Xr, Zr), (0, Dr.D)(Xr, Wr, Zr), (0, Dr.x)(Xr, Wr, Zr);
+               nf.REFLECTION && ef.addFallback(0, "REFLECTION"), nf.SPECULAR && ef.addFallback(0, "SPECULAR"), nf.BUMP && ef.addFallback(0, "BUMP"), nf.PARALLAX && ef.addFallback(1, "PARALLAX"), nf.PARALLAX_RHS && ef.addFallback(1, "PARALLAX_RHS"), nf.PARALLAXOCCLUSION && ef.addFa … [truncated]
+               const sf = [af.l.PositionKind];
+               nf.NORMAL && sf.push(af.l.NormalKind), nf.TANGENT && sf.push(af.l.TangentKind);
+               for (let ff = 1; ff <= 6; ++ff) nf["UV" + ff] && sf.push(`uv${1===ff?"":ff}`);
+               nf.VERTEXCOLOR && sf.push(af.l.ColorKind), (0, Uf.E)(sf, tf, nf, ef), (0, Uf.I)(sf, nf), (0, Uf.J)(sf, tf, nf), (0, Uf.B)(sf, tf, nf);
```

#### 1019. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13498-L13499` → after: `L13492-L13493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13492-L13493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13492-L13493) · [Before (L13498-L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13498-L13499)

```diff
-                 Nr = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitD … [truncated]
-               (0, Dr.jb)(Br, Nr, !1);
+                 of = ["diffuseSampler", "ambientSampler", "opacitySampler", "reflectionCubeSampler", "reflection2DSampler", "emissiveSampler", "specularSampler", "bumpSampler", "lightmapSampler", "refractionCubeSampler", "refraction2DSampler", "boneSampler", "morphTargets", "oitD … [truncated]
+               (0, Uf.fb)(Xf, of, !1);
```

#### 1020. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13505` → after: `L13499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13499) · [Before (L13505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13505)

```diff
-               if (this._eventInfo.fallbacks = xr, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Zr, this._eventInfo.uniforms = Br, this._eventInfo.attributes = Xr, this._eventInfo.samplers = Nr, this._eventInfo.uniformBuffersNames = zr, this._eventInfo.customCode =  … [truncated]
+               if (this._eventInfo.fallbacks = ef, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = nf, this._eventInfo.uniforms = Xf, this._eventInfo.attributes = sf, this._eventInfo.samplers = of, this._eventInfo.uniformBuffersNames = wf, this._eventInfo.customCode =  … [truncated]
```

#### 1021. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13508` → after: `L13502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13502) · [Before (L13508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13508)

```diff
-                   samplers: Nr,
+                   samplers: of,
```

#### 1022. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13512` → after: `L13506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13506) · [Before (L13512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13512)

```diff
-                 }), (0, Lr.d)(Br), this._useVertexPulling) {
+                 }), (0, Tf.c)(Xf), this._useVertexPulling) {
```

#### 1023. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13515-L13516` → after: `L13509-L13510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13509-L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13509-L13510) · [Before (L13515-L13516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13515-L13516)

```diff
-                 Wr && (this._vertexPullingMetadata = (0, lr.d)(Wr), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((rr, Wr) => {
-                   Br.push(`vp_${Wr}_info`)
+                 tf && (this._vertexPullingMetadata = (0, Of.g)(tf), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ff, tf) => {
+                   Xf.push(`vp_${tf}_info`)
```

#### 1024. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13520` → after: `L13514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13514) · [Before (L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13520)

```diff
-               this.customShaderNameResolve && (Er = this.customShaderNameResolve(Er, Br, zr, Nr, Zr, Xr, Kr));
+               this.customShaderNameResolve && (uf = this.customShaderNameResolve(uf, Xf, wf, of, nf, sf, rf));
```

#### 1025. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13523` → after: `L13517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13517) · [Before (L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13523)

```diff
-                 Cr = Vr.pD().createEffect(Er, {
+                 Bf = Lf.mC().createEffect(uf, {
```

#### 1026. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13527` → after: `L13521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13521) · [Before (L13527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13527)

```diff
-                   samplers: Nr,
+                   samplers: of,
```

#### 1027. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13548` → after: `L13542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13542) · [Before (L13548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13548)

```diff
-             rr.addUniform("diffuseLeftColor", 4), rr.addUniform("diffuseRightColor", 4), rr.addUniform("opacityParts", 4), rr.addUniform("reflectionLeftColor", 4), rr.addUniform("reflectionRightColor", 4), rr.addUniform("refractionLeftColor", 4), rr.addUniform("refractionRightCol … [truncated]
+             ff.addUniform("diffuseLeftColor", 4), ff.addUniform("diffuseRightColor", 4), ff.addUniform("opacityParts", 4), ff.addUniform("reflectionLeftColor", 4), ff.addUniform("reflectionRightColor", 4), ff.addUniform("refractionLeftColor", 4), ff.addUniform("refractionRightCol … [truncated]
```

#### 1028. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13551` → after: `L13545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13545) · [Before (L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13551)

```diff
-             const xr = this.U_(),
+             const ef = this.pW(),
```

#### 1029. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13556` → after: `L13550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13550) · [Before (L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13556)

```diff
-             this._activeEffect = Rr, or.getMeshUniformBuffer().bindToEffect(Rr, "Mesh"), or.transferToEffect(Wr), this._uniformBuffer.bindToEffect(Rr, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, xr, or, Wr, this.isFrozen), ar.c.Bind(xr.pD().currentRe … [truncated]
+             this._activeEffect = af, If.getMeshUniformBuffer().bindToEffect(af, "Mesh"), If.transferToEffect(tf), this._uniformBuffer.bindToEffect(af, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, ef, If, tf, this.isFrozen), lf.c.Bind(ef.mC().currentRe … [truncated]
```

#### 1030. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13562-L13563` → after: `L13556-L13557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13556-L13557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13556-L13557) · [Before (L13562-L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13562-L13563)

```diff
-               Sr = xr.pD()._features.needToAlwaysBindUniformBuffers;
-             (0, Dr.f)(or, Rr), this._vertexPullingMetadata && (0, lr.b)(Rr, this._vertexPullingMetadata);
+               zf = ef.mC()._features.needToAlwaysBindUniformBuffers;
+             (0, Uf.f)(If, af), this._vertexPullingMetadata && (0, Of.d)(af, this._vertexPullingMetadata);
```

#### 1031. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13569` → after: `L13563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13563) · [Before (L13569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13569)

```diff
-                     const rr = dr.k.Color3[0];
+                     const ff = Ef.j.Color3[0];
```

#### 1032. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13574` → after: `L13568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13568) · [Before (L13574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13574)

```diff
-                 if (Vr.ALPHATEST && Er.updateFloat("alphaCutOff", this.alphaCutOff), xr.texturesEnabled && (this._diffuseTexture && rr.DiffuseTextureEnabled && (Er.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, Dr.v)(this._di … [truncated]
+                 if (Lf.ALPHATEST && uf.updateFloat("alphaCutOff", this.alphaCutOff), ef.texturesEnabled && (this._diffuseTexture && ff.DiffuseTextureEnabled && (uf.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, Uf.x)(this._di … [truncated]
```

#### 1033. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13576` → after: `L13570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13570) · [Before (L13576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13576)

```diff
-                   if (this._refractionTexture.isCube || (Er.Qxr("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (rr = this._refractionTexture.depth)), Er.updateFloat4("vRefractionInfos", this._refractionTexture.level, th … [truncated]
+                   if (this._refractionTexture.isCube || (uf.cbf("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (ff = this._refractionTexture.depth)), uf.updateFloat4("vRefractionInfos", this._refractionTexture.level, th … [truncated]
```

#### 1034. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13581` → after: `L13575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13575) · [Before (L13581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13581)

```diff
-                 this.pointsCloud && Er.updateFloat("pointSize", this.pointSize), Er.updateColor4("vSpecularColor", this.specularColor, this.specularPower), Er.updateColor3("vEmissiveColor", rr.EmissiveTextureEnabled ? this.emissiveColor : dr.d.BlackReadOnly), Er.updateColor4("vDi … [truncated]
+                 this.pointsCloud && uf.updateFloat("pointSize", this.pointSize), uf.updateColor4("vSpecularColor", this.specularColor, this.specularPower), uf.updateColor3("vEmissiveColor", ff.EmissiveTextureEnabled ? this.emissiveColor : Ef.e.BlackReadOnly), uf.updateColor4("vDi … [truncated]
```

#### 1035. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13583` → after: `L13577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13577) · [Before (L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13583)

```diff
-               xr.texturesEnabled && (this._diffuseTexture && rr.DiffuseTextureEnabled && Rr.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && rr.AmbientTextureEnabled && Rr.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && rr.Op … [truncated]
+               ef.texturesEnabled && (this._diffuseTexture && ff.DiffuseTextureEnabled && af.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ff.AmbientTextureEnabled && af.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ff.Op … [truncated]
```

#### 1036. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13585` → after: `L13579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13579) · [Before (L13585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13585)

```diff
-             !nr && this.isFrozen && !Sr || !xr.lightsEnabled || this._disableLighting || (0, Dr.j)(xr, or, Rr, Vr, this._maxSimultaneousLights), !nr && this.isFrozen || ((xr.fogEnabled && or.applyFog && xr.fogMode !== Zr.g.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
+             !Df && this.isFrozen && !zf || !ef.lightsEnabled || this._disableLighting || (0, Uf.o)(ef, If, af, Lf, this._maxSimultaneousLights), !Df && this.isFrozen || ((ef.fogEnabled && If.applyFog && ef.fogMode !== nf.e.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
```

#### 1037. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13589` → after: `L13583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13583) · [Before (L13589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13589)

```diff
-             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === rr.prototype.isReadyForSubMesh && this.bindForSubMesh === rr.prototype.bindForSubMesh && this._mustRebind === Br.d.prototy … [truncated]
+             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ff.prototype.isReadyForSubMesh && this.bindForSubMesh === ff.prototype.bindForSubMesh && this._mustRebind === Xf.b.prototy … [truncated]
```

#### 1038. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13617` → after: `L13611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13611) · [Before (L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13617)

```diff
-             const xr = Qr.c.Clone((() => new rr(Wr, this.U_())), this, {
+             const ef = kf.e.Clone((() => new ff(tf, this.pW())), this, {
```

#### 1039. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13623-L13624` → after: `L13617-L13618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13617-L13618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13617-L13618) · [Before (L13623-L13624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13623-L13624)

```diff
-             const xr = Qr.c.Parse((() => new rr(Wr.name, or)), Wr, or, mr);
-             return Wr.stencil && xr.stencil.parse(Wr.stencil, or, mr), Sr.d._ParsePlugins(Wr, xr, or, mr), xr
+             const ef = kf.e.Parse((() => new ff(tf.name, If)), tf, If, bf);
+             return tf.stencil && ef.stencil.parse(tf.stencil, If, bf), zf.b._ParsePlugins(tf, ef, If, bf), ef
```

#### 1040. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13627` → after: `L13621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13621) · [Before (L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13627)

```diff
-             return Nr.d.DiffuseTextureEnabled
+             return of.c.DiffuseTextureEnabled
```

#### 1041. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13630` → after: `L13624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13624) · [Before (L13630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13630)

```diff
-             Nr.d.DiffuseTextureEnabled = rr
+             of.c.DiffuseTextureEnabled = ff
```

#### 1042. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13633` → after: `L13627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13627) · [Before (L13633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13633)

```diff
-             return Nr.d.DetailTextureEnabled
+             return of.c.DetailTextureEnabled
```

#### 1043. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13636` → after: `L13630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13630) · [Before (L13636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13636)

```diff
-             Nr.d.DetailTextureEnabled = rr
+             of.c.DetailTextureEnabled = ff
```

#### 1044. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13639` → after: `L13633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13633) · [Before (L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13639)

```diff
-             return Nr.d.AmbientTextureEnabled
+             return of.c.AmbientTextureEnabled
```

#### 1045. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13642` → after: `L13636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13636) · [Before (L13642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13642)

```diff
-             Nr.d.AmbientTextureEnabled = rr
+             of.c.AmbientTextureEnabled = ff
```

#### 1046. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13645` → after: `L13639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13639) · [Before (L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13645)

```diff
-             return Nr.d.OpacityTextureEnabled
+             return of.c.OpacityTextureEnabled
```

#### 1047. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13648` → after: `L13642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13642) · [Before (L13648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13648)

```diff
-             Nr.d.OpacityTextureEnabled = rr
+             of.c.OpacityTextureEnabled = ff
```

#### 1048. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13651` → after: `L13645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13645) · [Before (L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13651)

```diff
-             return Nr.d.ReflectionTextureEnabled
+             return of.c.ReflectionTextureEnabled
```

#### 1049. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13654` → after: `L13648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13648) · [Before (L13654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13654)

```diff
-             Nr.d.ReflectionTextureEnabled = rr
+             of.c.ReflectionTextureEnabled = ff
```

#### 1050. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13657` → after: `L13651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13651) · [Before (L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13657)

```diff
-             return Nr.d.EmissiveTextureEnabled
+             return of.c.EmissiveTextureEnabled
```

#### 1051. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13660` → after: `L13654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13654) · [Before (L13660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13660)

```diff
-             Nr.d.EmissiveTextureEnabled = rr
+             of.c.EmissiveTextureEnabled = ff
```

#### 1052. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13663` → after: `L13657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13657) · [Before (L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13663)

```diff
-             return Nr.d.SpecularTextureEnabled
+             return of.c.SpecularTextureEnabled
```

#### 1053. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13666` → after: `L13660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13660) · [Before (L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13666)

```diff
-             Nr.d.SpecularTextureEnabled = rr
+             of.c.SpecularTextureEnabled = ff
```

#### 1054. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13669` → after: `L13663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13663) · [Before (L13669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13669)

```diff
-             return Nr.d.BumpTextureEnabled
+             return of.c.BumpTextureEnabled
```

#### 1055. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13672` → after: `L13666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13666) · [Before (L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13672)

```diff
-             Nr.d.BumpTextureEnabled = rr
+             of.c.BumpTextureEnabled = ff
```

#### 1056. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13675` → after: `L13669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13669) · [Before (L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13675)

```diff
-             return Nr.d.LightmapTextureEnabled
+             return of.c.LightmapTextureEnabled
```

#### 1057. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13678` → after: `L13672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13672) · [Before (L13678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13678)

```diff
-             Nr.d.LightmapTextureEnabled = rr
+             of.c.LightmapTextureEnabled = ff
```

#### 1058. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13681` → after: `L13675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13675) · [Before (L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13681)

```diff
-             return Nr.d.RefractionTextureEnabled
+             return of.c.RefractionTextureEnabled
```

#### 1059. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13684` → after: `L13678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13678) · [Before (L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13684)

```diff
-             Nr.d.RefractionTextureEnabled = rr
+             of.c.RefractionTextureEnabled = ff
```

#### 1060. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13687` → after: `L13681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13681) · [Before (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13687)

```diff
-             return Nr.d.ColorGradingTextureEnabled
+             return of.c.ColorGradingTextureEnabled
```

#### 1061. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13690` → after: `L13684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13684) · [Before (L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13690)

```diff
-             Nr.d.ColorGradingTextureEnabled = rr
+             of.c.ColorGradingTextureEnabled = ff
```

#### 1062. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13693` → after: `L13687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13687) · [Before (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13693)

```diff
-             return Nr.d.FresnelEnabled
+             return of.c.FresnelEnabled
```

#### 1063. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13696` → after: `L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13690) · [Before (L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13696)

```diff
-             Nr.d.FresnelEnabled = rr
+             of.c.FresnelEnabled = ff
```

#### 1064. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13700` → after: `L13694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13694) · [Before (L13700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13700)

```diff
-           xW = [(0, xr.A)("diffuseTexture")], VW = [(0, xr.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], ZW = [(0, xr.A)("ambientTexture")], dW = [(0, xr.c)("_markAllSubMeshesAsTexturesDirty")], RW = [(0, xr.A)("opacityTexture")], gW = [(0, xr.c)("_markAllSubMeshesAsTexturesAnd … [truncated]
+           nt = [(0, ef.C)("diffuseTexture")], Et = [(0, ef.d)("_markAllSubMeshesAsTexturesAndMiscDirty")], dt = [(0, ef.C)("ambientTexture")], ct = [(0, ef.d)("_markAllSubMeshesAsTexturesDirty")], st = [(0, ef.C)("opacityTexture")], Dt = [(0, ef.d)("_markAllSubMeshesAsTexturesAnd … [truncated]
```

#### 1065. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13710` → after: `L13704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13704) · [Before (L13710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13710)

```diff
-           })], wW = [(0, xr.G)("useEmissiveAsIllumination")], OW = [(0, xr.c)("_markAllSubMeshesAsTexturesDirty")], kW = [(0, xr.G)("linkEmissiveWithDiffuse")], hW = [(0, xr.c)("_markAllSubMeshesAsTexturesDirty")], cW = [(0, xr.G)("useSpecularOverAlpha")], bW = [(0, xr.c)("_markA … [truncated]
+           })], Vt = [(0, ef.J)("useEmissiveAsIllumination")], jt = [(0, ef.d)("_markAllSubMeshesAsTexturesDirty")], Rt = [(0, ef.J)("linkEmissiveWithDiffuse")], Pt = [(0, ef.d)("_markAllSubMeshesAsTexturesDirty")], yt = [(0, ef.J)("useSpecularOverAlpha")], mt = [(0, ef.d)("_markA … [truncated]
```

#### 1066. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13723` → after: `L13717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13717) · [Before (L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13723)

```diff
-           }, Oo, ko), (0, mr.g)(rr, null, dW, {
+           }, SI, VI), (0, bf.j)(ff, null, ct, {
```

#### 1067. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13736` → after: `L13730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13730) · [Before (L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13736)

```diff
-           }, bo, Go), (0, mr.g)(rr, null, gW, {
+           }, PI, yI), (0, bf.j)(ff, null, Dt, {
```

#### 1068. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13749` → after: `L13743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13743) · [Before (L13749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13749)

```diff
-           }, Io, vo), (0, mr.g)(rr, null, nW, {
+           }, vI, NI), (0, bf.j)(ff, null, ut, {
```

#### 1069. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13762` → after: `L13756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13756) · [Before (L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13762)

```diff
-           }, qo, Ho), (0, mr.g)(rr, null, EW, {
+           }, xI, iI), (0, bf.j)(ff, null, ot, {
```

#### 1070. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13775` → after: `L13769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13769) · [Before (L13775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13775)

```diff
-           }, Yo, so), (0, mr.g)(rr, null, NW, {
+           }, qI, gI), (0, bf.j)(ff, null, wt, {
```

#### 1071. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13788` → after: `L13782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13782) · [Before (L13788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13788)

```diff
-           }, Po, jo), (0, mr.g)(rr, null, zW, {
+           }, HI, fb), (0, bf.j)(ff, null, Jt, {
```

#### 1072. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13801` → after: `L13795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13795) · [Before (L13801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13801)

```diff
-           }, om, mm), (0, mr.g)(rr, null, pW, {
+           }, bb, eb), (0, bf.j)(ff, null, Tt, {
```

#### 1073. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13814` → after: `L13808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13808) · [Before (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13814)

```diff
-           }, Zm, dm), (0, mr.g)(rr, null, LW, {
+           }, Eb, ab), (0, bf.j)(ff, null, kt, {
```

#### 1074. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13827` → after: `L13821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13821) · [Before (L13827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13827)

```diff
-           }, Xm, nm), (0, mr.g)(rr, null, fW, {
+           }, sb, Db), (0, bf.j)(ff, null, St, {
```

#### 1075. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13840` → after: `L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13834) · [Before (L13840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13840)

```diff
-           }, Fm, am), (0, mr.g)(rr, null, OW, {
+           }, Kb, lb), (0, bf.j)(ff, null, jt, {
```

#### 1076. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13853` → after: `L13847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13847) · [Before (L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13853)

```diff
-           }, fm, wm), (0, mr.g)(rr, null, hW, {
+           }, Yb, Ab), (0, bf.j)(ff, null, Pt, {
```

#### 1077. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13866` → after: `L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13860) · [Before (L13866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13866)

```diff
-           }, hm, cm), (0, mr.g)(rr, null, bW, {
+           }, jb, Rb), (0, bf.j)(ff, null, mt, {
```

#### 1078. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13879` → after: `L13873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13873) · [Before (L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13879)

```diff
-           }, tm, em), (0, mr.g)(rr, null, tW, {
+           }, mb, hb), (0, bf.j)(ff, null, vt, {
```

#### 1079. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13892` → after: `L13886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13886) · [Before (L13892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13892)

```diff
-           }, Jm, qm), (0, mr.g)(rr, null, IW, {
+           }, Gb, Zb), (0, bf.j)(ff, null, Gt, {
```

#### 1080. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13905` → after: `L13899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13899) · [Before (L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13905)

```diff
-           }, Tm, Ym), (0, mr.g)(rr, null, MW, {
+           }, Mb, Wb), (0, bf.j)(ff, null, xt, {
```

#### 1081. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13918` → after: `L13912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13912) · [Before (L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13918)

```diff
-           }, im, Pm), (0, mr.g)(rr, null, qW, {
+           }, pb, Fb), (0, bf.j)(ff, null, Mt, {
```

#### 1082. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L13931` → after: `L13925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R13925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L13925) · [Before (L13931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L13931)

```diff
-           }, Wx, ox), (0, mr.g)(rr, null, uW, {
+           }, te, Ie), (0, bf.j)(ff, null, qt, {
```
