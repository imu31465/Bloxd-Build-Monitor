# Changed — Bundle Modifications Report (Part 063 / 148)

- **Updated at**: `2026-12-11T03:19 JST`
- **Part**: `63 / 148` (**404** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 062](part-062.md) · [Part 064 →](part-064.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (u5xdw.1043d2f9 → b4ruis.e87503e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (2530 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1518. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19504` → after: `L19498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19498) · [Before (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19504)

```diff
-                 for (Xr.reset(), Wr = 0; Wr < 4; Wr++) Br = xr[Er + Wr], Br > 0 && (Vr.b.FromFloat32ArrayToRefScaled(or, Math.floor(16 * mr[Er + Wr]), Br, nr), Xr.addToSelf(nr));
+                 for (sf.reset(), tf = 0; tf < 4; tf++) Xf = ef[uf + tf], Xf > 0 && (Lf.e.FromFloat32ArrayToRefScaled(If, Math.floor(16 * bf[uf + tf]), Xf, Df), sf.addToSelf(Df));
```

#### 1519. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19506` → after: `L19500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19500) · [Before (L19506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19506)

```diff
-                   for (Wr = 0; Wr < 4; Wr++) Br = Rr[Er + Wr], Br > 0 && (Vr.b.FromFloat32ArrayToRefScaled(or, Math.floor(16 * dr[Er + Wr]), Br, nr), Xr.addToSelf(nr));
+                   for (tf = 0; tf < 4; tf++) Xf = af[uf + tf], Xf > 0 && (Lf.e.FromFloat32ArrayToRefScaled(If, Math.floor(16 * Ef[uf + tf]), Xf, Df), sf.addToSelf(Df));
```

#### 1520. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19512` → after: `L19506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19506) · [Before (L19512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19512)

```diff
-             let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zr.p.PositionKind;
+             let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nf.l.PositionKind;
```

#### 1521. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19525` → after: `L19519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19519) · [Before (L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19525)

```diff
-                 case Zr.p.PositionKind:
+                 case nf.l.PositionKind:
```

#### 1522. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19528` → after: `L19522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19522) · [Before (L19528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19528)

```diff
-                 case Zr.p.NormalKind:
+                 case nf.l.NormalKind:
```

#### 1523. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19531` → after: `L19525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19525) · [Before (L19531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19531)

```diff
-                 case Zr.p.TangentKind:
+                 case nf.l.TangentKind:
```

#### 1524. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19534` → after: `L19528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19528) · [Before (L19534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19534)

```diff
-                 case Zr.p.UVKind:
+                 case nf.l.UVKind:
```

#### 1525. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19537` → after: `L19531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19531) · [Before (L19537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19537)

```diff
-                 case Zr.p.UV2Kind:
+                 case nf.l.UV2Kind:
```

#### 1526. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19540` → after: `L19534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19534) · [Before (L19540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19540)

```diff
-                 case Zr.p.ColorKind:
+                 case nf.l.ColorKind:
```

#### 1527. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19562-L19563` → after: `L19556-L19557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19556-L19557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19556-L19557) · [Before (L19562-L19563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19562-L19563)

```diff
-               const rr = dr(Zr.p.MatricesIndicesKind),
-                 xr = dr(Zr.p.MatricesWeightsKind);
+               const ff = Ef(nf.l.MatricesIndicesKind),
+                 ef = Ef(nf.l.MatricesWeightsKind);
```

#### 1528. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19566-L19567` → after: `L19560-L19561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19560-L19561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19560-L19561) · [Before (L19566-L19567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19566-L19567)

```diff
-                   Xr = Vr ? dr(Zr.p.MatricesIndicesExtraKind) : null,
-                   nr = Vr ? dr(Zr.p.MatricesWeightsExtraKind) : null;
+                   sf = Lf ? Ef(nf.l.MatricesIndicesExtraKind) : null,
+                   Df = Lf ? Ef(nf.l.MatricesWeightsExtraKind) : null;
```

#### 1529. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19572-L19573` → after: `L19566-L19567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19566-L19567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19566-L19567) · [Before (L19572-L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19572-L19573)

```diff
-               const Wr = dr(Zr.p.MatricesIndicesKind),
-                 xr = dr(Zr.p.MatricesWeightsKind);
+               const tf = Ef(nf.l.MatricesIndicesKind),
+                 ef = Ef(nf.l.MatricesWeightsKind);
```

#### 1530. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19576-L19577` → after: `L19570-L19571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19570-L19571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19570-L19571) · [Before (L19576-L19577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19576-L19577)

```diff
-                   Rr = Vr ? dr(Zr.p.MatricesIndicesExtraKind) : null,
-                   gr = Vr ? dr(Zr.p.MatricesWeightsExtraKind) : null,
+                   af = Lf ? Ef(nf.l.MatricesIndicesExtraKind) : null,
+                   df = Lf ? Ef(nf.l.MatricesWeightsExtraKind) : null,
```

#### 1531. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19582` → after: `L19576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19576) · [Before (L19582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19582)

```diff
-             if (!1 !== Wr.updatePositionsArray && mr === Zr.p.PositionKind) {
+             if (!1 !== tf.updatePositionsArray && bf === nf.l.PositionKind) {
```

#### 1532. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19586-L19587` → after: `L19580-L19581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19580-L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19580-L19581) · [Before (L19586-L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19586-L19587)

```diff
-                 for (let or = Wr; or < rr.length; or++) rr[or] = new Vr.j;
-               for (let mr = 0, xr = 0; mr < rr.length; mr++, xr += 3) rr[mr].ior(or[xr], or[xr + 1], or[xr + 2]);
+                 for (let If = tf; If < ff.length; If++) ff[If] = new Lf.o;
+               for (let bf = 0, ef = 0; bf < ff.length; bf++, ef += 3) ff[bf].Ptf(If[ef], If[ef + 1], If[ef + 2]);
```

#### 1533. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19599` → after: `L19593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19593) · [Before (L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19599)

```diff
-             }, null, Zr.p.NormalKind)
+             }, null, nf.l.NormalKind)
```

#### 1534. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19609` → after: `L19603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19603) · [Before (L19609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19609)

```diff
-             }, or, Zr.p.PositionKind)
+             }, If, nf.l.PositionKind)
```

#### 1535. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19612` → after: `L19606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19606) · [Before (L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19612)

```diff
-             return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new Xr.c(Vr.j.Zero(), Vr.j.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
+             return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new sf.c(Lf.o.Zero(), Lf.o.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 1536. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19615-L19616` → after: `L19609-L19610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19609-L19610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19609-L19610) · [Before (L19615-L19616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19615-L19616)

```diff
-             if (!this.Xw) return this;
-             const Wr = this.Xw.length;
+             if (!this.sK) return this;
+             const tf = this.sK.length;
```

#### 1537. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19618` → after: `L19612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19612) · [Before (L19618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19618)

```diff
-               const mr = this.Xw[or];
+               const bf = this.sK[If];
```

#### 1538. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19624` → after: `L19618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19618) · [Before (L19624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19624)

```diff
-             this.zmr || (this._boundingInfoIsDirty = !0)
+             this.LIf || (this._boundingInfoIsDirty = !0)
```

#### 1539. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19627` → after: `L19621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19621) · [Before (L19627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19627)

```diff
-             return this.p_().isInFrustum(rr, this.cullingStrategy)
+             return this.FW().isInFrustum(ff, this.cullingStrategy)
```

#### 1540. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19630` → after: `L19624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19624) · [Before (L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19630)

```diff
-             return this.p_().isCompletelyInFrustum(rr)
+             return this.FW().isCompletelyInFrustum(ff)
```

#### 1541. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19632` → after: `L19626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19626) · [Before (L19632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19632)

```diff
-           gxr(rr) {
+           qIf(ff) {
```

#### 1542. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19635-L19636` → after: `L19629-L19630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19629-L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19629-L19630) · [Before (L19635-L19636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19635-L19636)

```diff
-             const mr = this.p_(),
-               xr = rr.p_();
+             const bf = this.FW(),
+               ef = ff.FW();
```

#### 1543. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19640` → after: `L19634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19634) · [Before (L19640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19640)

```diff
-                 if (Vr.gxr(rr, Wr, !0)) return !0;
+                 if (Lf.qIf(ff, tf, !0)) return !0;
```

#### 1544. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19644` → after: `L19638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19638) · [Before (L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19644)

```diff
-             return this.p_().intersectsPoint(rr)
+             return this.FW().intersectsPoint(ff)
```

#### 1545. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19658` → after: `L19652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19652) · [Before (L19658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19658)

```diff
-             const or = this.U_().collisionCoordinator;
+             const If = this.pW().collisionCoordinator;
```

#### 1546. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19667` → after: `L19661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19661) · [Before (L19667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19667)

```diff
-               for (let xr = or; xr < mr; xr++) rr._lastColliderWorldVertices.push(Vr.j.TransformCoordinates(this._positions[xr], Wr))
+               for (let ef = If; ef < bf; ef++) ff._lastColliderWorldVertices.push(Lf.o.TransformCoordinates(this._positions[ef], tf))
```

#### 1547. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19669` → after: `L19663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19663) · [Before (L19669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19669)

```diff
-             return or._collide(rr._trianglePlanes, rr._lastColliderWorldVertices, this.Lxr(), rr.indexStart, rr.indexStart + rr.indexCount, rr.verticesStart, !!rr.Dmr(), this, this._shouldConvertRHS(), 7 === rr.Dmr()?.fillMode), this
+             return If._collide(ff._trianglePlanes, ff._lastColliderWorldVertices, this.abf(), ff.indexStart, ff.indexStart + ff.indexCount, ff.verticesStart, !!ff.EIf(), this, this._shouldConvertRHS(), 7 === ff.EIf()?.fillMode), this
```

#### 1548. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19684-L19687` → after: `L19678-L19681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19678-L19681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19678-L19681) · [Before (L19684-L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19684-L19687)

```diff
-             if (!this.p_()._checkCollision(rr)) return this;
-             const Wr = Vr.h.Matrix[0],
-               or = Vr.h.Matrix[1];
-             return Vr.b.ScalingToRef(1 / rr._radius.x, 1 / rr._radius.y, 1 / rr._radius.z, Wr), this.worldMatrixFromCache.multiplyToRef(Wr, or), this._processCollisionsForSubMeshes(rr, or), this
+             if (!this.FW()._checkCollision(ff)) return this;
+             const tf = Lf.l.Matrix[0],
+               If = Lf.l.Matrix[1];
+             return Lf.e.ScalingToRef(1 / ff._radius.x, 1 / ff._radius.y, 1 / ff._radius.z, tf), this.worldMatrixFromCache.multiplyToRef(tf, If), this._processCollisionsForSubMeshes(ff, If), this
```

#### 1549. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19696` → after: `L19690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19690) · [Before (L19696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19696)

```diff
-             const dr = new gr.c,
+             const Ef = new df.e,
```

#### 1550. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19699-L19702` → after: `L19693-L19696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19693-L19696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19693-L19696) · [Before (L19699-L19702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19699-L19702)

```diff
-               nr = this.p_();
-             if (!this.Xw) return dr;
-             if (!Zr && (!rr.intersectsSphere(nr.umr, Xr) || !rr.intersectsBox(nr.boundingBox, Xr))) return dr;
-             if (mr) return dr.hit = !Zr, dr.pickedMesh = Zr ? null : this, dr.QS = Zr ? 0 : Vr.j.Distance(rr.origin, nr.umr.center), dr.subMeshId = 0, dr;
+               Df = this.FW();
+             if (!this.sK) return Ef;
+             if (!nf && (!ff.intersectsSphere(Df.VIf, sf) || !ff.intersectsBox(Df.boundingBox, sf))) return Ef;
+             if (bf) return Ef.hit = !nf, Ef.pickedMesh = nf ? null : this, Ef.UD = nf ? 0 : Lf.o.Distance(ff.origin, Df.VIf.center), Ef.subMeshId = 0, Ef;
```

#### 1551. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19707` → after: `L19701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19701) · [Before (L19707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19707)

```diff
-             let Nr = !1;
+             let of = !1;
```

#### 1552. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19709` → after: `L19703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19703) · [Before (L19709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19709)

```diff
-               const rr = Er.data[Vr].Dmr();
+               const ff = uf.data[Lf].EIf();
```

#### 1553. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19711` → after: `L19705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19705) · [Before (L19711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19711)

```diff
-                 Nr = !0;
+                 of = !0;
```

#### 1554. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19715` → after: `L19709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19709) · [Before (L19715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19715)

```diff
-             if (!Nr) return dr.hit = !0, dr.pickedMesh = this, dr.QS = Vr.j.Distance(rr.origin, nr.umr.center), dr.subMeshId = -1, dr;
+             if (!of) return Ef.hit = !0, Ef.pickedMesh = this, Ef.UD = Lf.o.Distance(ff.origin, Df.VIf.center), Ef.subMeshId = -1, Ef;
```

#### 1555. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19719-L19720` → after: `L19713-L19714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19713-L19714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19713-L19714) · [Before (L19719-L19720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19719-L19720)

```diff
-               const xr = mr.intersects(rr, this._positions, this.Lxr(), Wr, or);
-               if (xr && (Wr || !Sr || xr.QS < Sr.QS) && (Sr = xr, Sr.subMeshId = mr._id, Sr._internalSubMeshId = Vr, Wr)) break
+               const ef = bf.intersects(ff, this._positions, this.abf(), tf, If);
+               if (ef && (tf || !zf || ef.UD < zf.UD) && (zf = ef, zf.subMeshId = bf._id, zf._internalSubMeshId = Lf, tf)) break
```

#### 1556. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19724-L19728` → after: `L19718-L19722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19718-L19722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19718-L19722) · [Before (L19724-L19728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19724-L19728)

```diff
-                 or = Vr.h.uC[0],
-                 mr = Vr.h.uC[1];
-               Vr.j.TransformCoordinatesToRef(rr.origin, Wr, or), rr.direction.scaleToRef(Sr.QS, mr);
-               const Zr = Vr.j.TransformNormal(mr, Wr).addInPlace(or);
-               return dr.hit = !0, dr.QS = Vr.j.Distance(or, Zr), dr.pickedPoint = Zr, dr.pickedMesh = this, dr.bu = Sr.bu || 0, dr.bv = Sr.bv || 0, dr.subMeshFaceId = Sr.faceId, dr.faceId = Sr.faceId + Er.data[Sr._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexO … [truncated]
+                 If = Lf.l.Wk[0],
+                 bf = Lf.l.Wk[1];
+               Lf.o.TransformCoordinatesToRef(ff.origin, tf, If), ff.direction.scaleToRef(zf.UD, bf);
+               const nf = Lf.o.TransformNormal(bf, tf).addInPlace(If);
+               return Ef.hit = !0, Ef.UD = Lf.o.Distance(If, nf), Ef.pickedPoint = nf, Ef.pickedMesh = this, Ef.bu = zf.bu || 0, Ef.bv = zf.bv || 0, Ef.subMeshFaceId = zf.faceId, Ef.faceId = zf.faceId + uf.data[zf._internalSubMeshId].indexStart / (-1 !== this.getClassName().indexO … [truncated]
```

#### 1557. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19737-L19739` → after: `L19731-L19733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19731-L19733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19731-L19733) · [Before (L19737-L19739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19737-L19739)

```diff
-             if (this.Xw)
-               for (; this.Xw.length;) this.Xw[0].dispose(rr);
-             else this.Xw = [];
+             if (this.sK)
+               for (; this.sK.length;) this.sK[0].dispose(ff);
+             else this.sK = [];
```

#### 1558. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19744` → after: `L19738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19738) · [Before (L19744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19744)

```diff
-             const mr = this.U_();
+             const bf = this.pW();
```

#### 1559. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19764-L19765` → after: `L19758-L19759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19758-L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19758-L19759) · [Before (L19764-L19765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19764-L19765)

```diff
-             const Vr = mr.pD();
-             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Vr.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Vr.wipeCaches(), mr.tmr(this), this._parentContainer) {
+             const Lf = bf.mC();
+             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Lf.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Lf.wipeCaches(), bf.kIf(this), this._parentContainer) {
```

#### 1560. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19770` → after: `L19764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19764) · [Before (L19770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19770)

```diff
-               for (Wr = 0; Wr < mr.Gw.length; Wr++) mr.Gw[Wr].emitter === this && (mr.Gw[Wr].dispose(), Wr--);
+               for (tf = 0; tf < bf.zK.length; tf++) bf.zK[tf].emitter === this && (bf.zK[tf].dispose(), tf--);
```

#### 1561. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19775-L19776` → after: `L19769-L19770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19769-L19770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19769-L19770) · [Before (L19775-L19776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19775-L19776)

```diff
-             rr.facetNormals || (rr.facetNormals = []), rr.facetPositions || (rr.facetPositions = []), rr.facetPartitioning || (rr.facetPartitioning = new Array), rr.facetNb = this.Lxr().length / 3 | 0, rr.partitioningSubdivisions = rr.partitioningSubdivisions ? rr.partitioningSub … [truncated]
-             for (let Wr = 0; Wr < rr.facetNb; Wr++) rr.facetNormals[Wr] = Vr.j.Zero(), rr.facetPositions[Wr] = Vr.j.Zero();
+             ff.facetNormals || (ff.facetNormals = []), ff.facetPositions || (ff.facetPositions = []), ff.facetPartitioning || (ff.facetPartitioning = new Array), ff.facetNb = this.abf().length / 3 | 0, ff.partitioningSubdivisions = ff.partitioningSubdivisions ? ff.partitioningSub … [truncated]
+             for (let tf = 0; tf < ff.facetNb; tf++) ff.facetNormals[tf] = Lf.o.Zero(), ff.facetPositions[tf] = Lf.o.Zero();
```

#### 1562. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19782-L19785` → after: `L19776-L19779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19776-L19779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19776-L19779) · [Before (L19782-L19785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19782-L19785)

```diff
-             const Wr = this.getVerticesData(Zr.p.PositionKind),
-               or = this.Lxr(),
-               mr = this.getVerticesData(Zr.p.NormalKind)?.slice(),
-               xr = this.p_();
+             const tf = this.getVerticesData(nf.l.PositionKind),
+               If = this.abf(),
+               bf = this.getVerticesData(nf.l.NormalKind)?.slice(),
+               ef = this.FW();
```

#### 1563. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19800-L19801` → after: `L19794-L19795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19794-L19795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19794-L19795) · [Before (L19800-L19801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19800-L19801)

```diff
-                 const Wr = this.U_().activeCamera;
-                 rr.facetDepthSortFrom = Wr ? Wr.position : Vr.j.Zero()
+                 const tf = this.pW().activeCamera;
+                 ff.facetDepthSortFrom = tf ? tf.position : Lf.o.Zero()
```

#### 1564. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19811` → after: `L19805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19805) · [Before (L19811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19811)

```diff
-               rr.invertedMatrix = Vr.b.Identity(), rr.facetDepthSortOrigin = Vr.j.Zero()
+               ff.invertedMatrix = Lf.e.Identity(), ff.facetDepthSortOrigin = Lf.o.Zero()
```

#### 1565. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19815` → after: `L19809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19809) · [Before (L19815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19815)

```diff
-             if (Rr = Rr > rr.bbSize.z ? Rr : rr.bbSize.z, rr.subDiv.max = rr.partitioningSubdivisions, rr.subDiv.X = Math.floor(rr.subDiv.max * rr.bbSize.x / Rr), rr.subDiv.Y = Math.floor(rr.subDiv.max * rr.bbSize.y / Rr), rr.subDiv.Z = Math.floor(rr.subDiv.max * rr.bbSize.z / Rr … [truncated]
+             if (af = af > ff.bbSize.z ? af : ff.bbSize.z, ff.subDiv.max = ff.partitioningSubdivisions, ff.subDiv.X = Math.floor(ff.subDiv.max * ff.bbSize.x / af), ff.subDiv.Y = Math.floor(ff.subDiv.max * ff.bbSize.y / af), ff.subDiv.Z = Math.floor(ff.subDiv.max * ff.bbSize.z / af … [truncated]
```

#### 1566. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19839` → after: `L19833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19833) · [Before (L19839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19839)

```diff
-             const Wr = Vr.j.Zero();
+             const tf = Lf.o.Zero();
```

#### 1567. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19845` → after: `L19839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19839) · [Before (L19845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19845)

```diff
-             return Vr.j.TransformCoordinatesToRef(or, mr, Wr), this
+             return Lf.o.TransformCoordinatesToRef(If, bf, tf), this
```

#### 1568. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19848` → after: `L19842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19842) · [Before (L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19848)

```diff
-             const Wr = Vr.j.Zero();
+             const tf = Lf.o.Zero();
```

#### 1569. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19853` → after: `L19847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19847) · [Before (L19853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19853)

```diff
-             return Vr.j.TransformNormalToRef(or, this.getWorldMatrix(), Wr), this
+             return Lf.o.TransformNormalToRef(If, this.getWorldMatrix(), tf), this
```

#### 1570. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19856` → after: `L19850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19850) · [Before (L19856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19856)

```diff
-             const mr = this.p_(),
+             const bf = this.FW(),
```

#### 1571. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19867` → after: `L19861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19861) · [Before (L19867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19867)

```diff
-               Rr = Vr.h.Matrix[5];
+               af = Lf.l.Matrix[5];
```

#### 1572. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19869-L19870` → after: `L19863-L19864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19863-L19864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19863-L19864) · [Before (L19869-L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19869-L19870)

```diff
-             const gr = Vr.h.uC[8];
-             Vr.j.TransformCoordinatesFromFloatsToRef(rr, Wr, or, Rr, gr);
+             const df = Lf.l.Wk[8];
+             Lf.o.TransformCoordinatesFromFloatsToRef(ff, tf, If, af, df);
```

#### 1573. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19872` → after: `L19866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19866) · [Before (L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19872)

```diff
-             return mr && Vr.j.TransformCoordinatesFromFloatsToRef(mr.x, mr.y, mr.z, dr, mr), Xr
+             return bf && Lf.o.TransformCoordinatesFromFloatsToRef(bf.x, bf.y, bf.z, Ef, bf), sf
```

#### 1574. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19878-L19880` → after: `L19872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19872) · [Before (L19878-L19880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19878-L19880)

```diff
-             const Nr = this.getFacetLocalPositions(),
-               Ur = this.getFacetLocalNormals(),
-               zr = this.getFacetsAtLocalCoordinates(rr, Wr, or);
+             const of = this.getFacetLocalPositions(), Cf = this.getFacetLocalNormals(), wf = this.getFacetsAtLocalCoordinates(ff, tf, If);
```

#### 1575. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19883` → after: `L19875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19875) · [Before (L19883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19883)

```diff
-             for (let Qr = 0; Qr < zr.length; Qr++) pr = zr[Qr], Kr = Ur[pr], Lr = Nr[pr], dr = (rr - Lr.x) * Kr.x + (Wr - Lr.y) * Kr.y + (or - Lr.z) * Kr.z, (!Sr || Sr && Er && dr >= 0 || Sr && !Er && dr <= 0) && (dr = Kr.x * Lr.x + Kr.y * Lr.y + Kr.z * Lr.z, Rr = -(Kr.x * rr + K … [truncated]
+             for (let kf = 0; kf < wf.length; kf++) Jf = wf[kf], rf = Cf[Jf], Tf = of [Jf], Ef = (ff - Tf.x) * rf.x + (tf - Tf.y) * rf.y + (If - Tf.z) * rf.z, (!zf || zf && uf && Ef >= 0 || zf && !uf && Ef <= 0) && (Ef = rf.x * Tf.x + rf.y * Tf.y + rf.z * Tf.z, af = -(rf.x * ff +  … [truncated]
```

#### 1576. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19897-L19898` → after: `L19889-L19890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19889-L19890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19889-L19890) · [Before (L19897-L19898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19897-L19898)

```diff
-             const Wr = this.getVerticesData(Zr.p.PositionKind),
-               or = this.Lxr();
+             const tf = this.getVerticesData(nf.l.PositionKind),
+               If = this.abf();
```

#### 1577. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19900-L19902` → after: `L19892-L19894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19892-L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19892-L19894) · [Before (L19900-L19902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19900-L19902)

```diff
-             return mr = this.isVerticesDataPresent(Zr.p.NormalKind) ? this.getVerticesData(Zr.p.NormalKind) : [], dr.c.ComputeNormals(Wr, or, mr, {
-               useRightHandedSystem: this.U_().useRightHandedSystem
-             }), this.setVerticesData(Zr.p.NormalKind, mr, rr), this
+             return bf = this.isVerticesDataPresent(nf.l.NormalKind) ? this.getVerticesData(nf.l.NormalKind) : [], Ef.e.ComputeNormals(tf, If, bf, {
+               useRightHandedSystem: this.pW().useRightHandedSystem
+             }), this.setVerticesData(nf.l.NormalKind, bf, ff), this
```

#### 1578. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19905` → after: `L19897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19897) · [Before (L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19905)

```diff
-             const rr = this.Lxr();
+             const ff = this.abf();
```

#### 1579. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19909` → after: `L19901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19901) · [Before (L19909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19909)

```diff
-             } = await or.e(361).then((() => or(54178)));
+             } = await If.e(361).then((() => If(54173)));
```

#### 1580. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19913-L19916` → after: `L19905-L19908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19905-L19908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19905-L19908) · [Before (L19913-L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19913-L19916)

```diff
-             Wr || (Wr = Lr.c.Y);
-             const or = Vr.h.uC[0],
-               mr = Vr.h.uC[1];
-             return Vr.j.CrossToRef(Wr, rr, mr), Vr.j.CrossToRef(rr, mr, or), this.rotationQuaternion ? Vr.e.RotationQuaternionFromAxisToRef(or, rr, mr, this.rotationQuaternion) : Vr.j.RotationFromAxisToRef(or, rr, mr, this.rotation), this
+             tf || (tf = Tf.e.Y);
+             const If = Lf.l.Wk[0],
+               bf = Lf.l.Wk[1];
+             return Lf.o.CrossToRef(tf, ff, bf), Lf.o.CrossToRef(ff, bf, If), this.rotationQuaternion ? Lf.h.RotationQuaternionFromAxisToRef(If, ff, bf, this.rotationQuaternion) : Lf.o.RotationFromAxisToRef(If, ff, bf, this.rotation), this
```

#### 1581. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19922` → after: `L19914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19914) · [Before (L19922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19922)

```diff
-             throw (0, Ur.j)("EdgesRenderer")
+             throw (0, Cf.h)("EdgesRenderer")
```

#### 1582. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19925` → after: `L19917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19917) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19925)

```diff
-             throw (0, Ur.j)("EdgesRenderer")
+             throw (0, Cf.h)("EdgesRenderer")
```

#### 1583. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19928` → after: `L19920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19920) · [Before (L19928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19928)

```diff
-             return this._scene.Gw.filter((rr => rr.emitter === this))
+             return this._scene.zK.filter((ff => ff.emitter === this))
```

#### 1584. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19934` → after: `L19926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19926) · [Before (L19934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19934)

```diff
-           }))], (0, mr.g)(rr, null, Wr, {
+           }))], (0, bf.j)(ff, null, tf, {
```

#### 1585. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19950` → after: `L19942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19942) · [Before (L19950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19950)

```diff
-         })(), rr.OCCLUSION_TYPE_NONE = ((0, mr.k)(rr, Er), 0), rr.OCCLUSION_TYPE_OPTIMISTIC = 1, rr.OCCLUSION_TYPE_STRICT = 2, rr.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, rr.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, rr.CULLINGSTRATEGY_STANDARD = 0, rr.CULLINGSTRATEGY_BOUNDINGSPHER … [truncated]
+         })(), ff.OCCLUSION_TYPE_NONE = ((0, bf.l)(ff, uf), 0), ff.OCCLUSION_TYPE_OPTIMISTIC = 1, ff.OCCLUSION_TYPE_STRICT = 2, ff.OCCLUSION_ALGORITHM_TYPE_ACCURATE = 0, ff.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE = 1, ff.CULLINGSTRATEGY_STANDARD = 0, ff.CULLINGSTRATEGY_BOUNDINGSPHER … [truncated]
```

#### 1586. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19955-L19956` → after: `L19947-L19948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19947-L19948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19947-L19948) · [Before (L19955-L19956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19955-L19956)

```diff
-       hr || (hr = !0, (0, ar.f)("BABYLON.AbstractMesh", kr))
-     }(Er = kr.prototype).createOrUpdateSubmeshesOctree ?? (Er.createOrUpdateSubmeshesOctree = (0, Ur.f)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Br = kr.prototype).getPhysicsImpostor ?? (Br.getPhysicsImpostor = (0, Ur.f)("AbstractMesh", "getPhysicsImpostor")), (Nr = kr … [truncated]
+       jf || (jf = !0, (0, lf.d)("BABYLON.AbstractMesh", Vf))
+     }(uf = Vf.prototype).createOrUpdateSubmeshesOctree ?? (uf.createOrUpdateSubmeshesOctree = (0, Cf.f)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Xf = Vf.prototype).getPhysicsImpostor ?? (Xf.getPhysicsImpostor = (0, Cf.f)("AbstractMesh", "getPhysicsImpostor")), (of = Vf … [truncated]
```

#### 1587. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19958` → after: `L19950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19950) · [Before (L19958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19958)

```diff
-   41809: (rr, Wr, or) => {
+   41757: (ff, tf, If) => {
```

#### 1588. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19960` → after: `L19952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19952) · [Before (L19960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19960)

```diff
-       c: () => zr
+       b: () => wf
```

#### 1589. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19962-L19975` → after: `L19954-L19967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19954-L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19954-L19967) · [Before (L19962-L19975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19962-L19975)

```diff
-     var mr = or(41374),
-       xr = or(41457),
-       Vr = or(41805),
-       Zr = or(41544),
-       dr = or(41694),
-       Rr = or(41814),
-       gr = or(41706),
-       Xr = or(41513),
-       nr = or(41230),
-       Sr = or(41449),
-       Er = or(41720),
-       Br = or(41209),
-       Nr = or(41816),
-       Ur = or(41481);
+     var bf = If(41332),
+       ef = If(41393),
+       Lf = If(41748),
+       nf = If(41479),
+       Ef = If(41638),
+       af = If(41763),
+       df = If(41646),
+       sf = If(41438),
+       Df = If(41192),
+       zf = If(41388),
+       uf = If(41661),
+       Xf = If(41175),
+       of = If(41766),
+       Cf = If(41417);
```

#### 1590. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19981` → after: `L19973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19973) · [Before (L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19981)

```diff
-         this._boundingBias ? this._boundingBias.f4(rr) : this._boundingBias = rr.clone(), this._updateBoundingInfo(!0, null)
+         this._boundingBias ? this._boundingBias.Bx(ff) : this._boundingBias = ff.clone(), this._updateBoundingInfo(!0, null)
```

#### 1591. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19984` → after: `L19976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19976) · [Before (L19984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19984)

```diff
-         const Wr = new zr(zr.RandomId(), rr.U_());
+         const tf = new wf(wf.RandomId(), ff.pW());
```

#### 1592. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L19995-L19997` → after: `L19987-L19989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R19987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L19987-L19989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L19987-L19989) · [Before (L19995-L19997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L19995-L19997)

```diff
-           minimum: new mr.j(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-           maximum: new mr.j(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
-         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = Wr || Br.d.LastCreatedScene, this._scene && (this.id = rr, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
+           minimum: new bf.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+           maximum: new bf.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
+         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = tf || Xf.c.LastCreatedScene, this._scene && (this.id = ff, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
```

#### 1593. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20031` → after: `L20023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20023) · [Before (L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20031)

```diff
-         const xr = new Zr.p(this._engine, Wr, rr, {
+         const ef = new nf.l(this._engine, tf, ff, {
```

#### 1594. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20049` → after: `L20041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20041) · [Before (L20049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20049)

```diff
-         if (xr === Zr.p.PositionKind) {
+         if (ef === nf.l.PositionKind) {
```

#### 1595. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20051-L20052` → after: `L20043-L20044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20043-L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20043-L20044) · [Before (L20051-L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20051-L20052)

```diff
-           const or = this._extend && this._extend.minimum || new mr.j(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-             xr = this._extend && this._extend.maximum || new mr.j(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
+           const If = this._extend && this._extend.minimum || new bf.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+             ef = this._extend && this._extend.maximum || new bf.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
```

#### 1596. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20068` → after: `L20060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20060) · [Before (L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20068)

```diff
-         mr && (mr.update(Wr), rr === Zr.p.PositionKind && this._updateBoundingInfo(or, Wr), this._notifyUpdate(rr))
+         bf && (bf.update(tf), ff === nf.l.PositionKind && this._updateBoundingInfo(If, tf), this._notifyUpdate(ff))
```

#### 1597. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20074-L20075` → after: `L20066-L20067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20066-L20067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20066-L20067) · [Before (L20074-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20074-L20075)

```diff
-             Wr.hasBoundingInfo ? Wr.p_().reConstruct(this._extend.minimum, this._extend.maximum) : Wr.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
-             const rr = Wr.Xw;
+             tf.hasBoundingInfo ? tf.FW().reConstruct(this._extend.minimum, this._extend.maximum) : tf.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
+             const ff = tf.sK;
```

#### 1598. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20102` → after: `L20094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20094) · [Before (L20102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20102)

```diff
-         mr && (0, Ur.d)(mr, or.getSize(), or.type, or.byteOffset, or.byteStride, or.normalized, this._totalVertices, Wr[rr])
+         bf && (0, Cf.b)(bf, If.getSize(), If.type, If.byteOffset, If.byteStride, If.normalized, this._totalVertices, tf[ff])
```

#### 1599. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20152` → after: `L20144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20144) · [Before (L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20152)

```diff
-       Lxr(rr, Wr) {
+       abf(ff, tf) {
```

#### 1600. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20182-L20183` → after: `L20174-L20175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20174-L20175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20174-L20175) · [Before (L20182-L20183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20182-L20183)

```diff
-           if (!rr && (rr = this.getVerticesData(Zr.p.PositionKind), !rr)) return;
-           this._extend = (0, Er.c)(rr, 0, this._totalVertices, this.boundingBias, 3)
+           if (!ff && (ff = this.getVerticesData(nf.l.PositionKind), !ff)) return;
+           this._extend = (0, uf.g)(ff, 0, this._totalVertices, this.boundingBias, 3)
```

#### 1601. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20189` → after: `L20181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20181) · [Before (L20189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20189)

```diff
-           or._buffer.getBuffer() || or.create(), Wr === Zr.p.PositionKind && (this._extend || this._updateExtend(), rr.buildBoundingInfo(this._extend.minimum, this._extend.maximum), rr._createGlobalSubMesh(rr.isUnIndexed), rr._updateBoundingInfo())
+           If._buffer.getBuffer() || If.create(), tf === nf.l.PositionKind && (this._extend || this._updateExtend(), ff.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ff._createGlobalSubMesh(ff.isUnIndexed), ff._updateBoundingInfo())
```

#### 1602. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20210` → after: `L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20202) · [Before (L20210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20210)

```diff
-             rr.removePendingData(this), rr.i4 || nr.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${or}`)
+             ff.removePendingData(this), ff.XM || Df.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${If}`)
```

#### 1603. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20215` → after: `L20207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20207) · [Before (L20215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20215)

```diff
-         const rr = this.Lxr(!1);
+         const ff = this.abf(!1);
```

#### 1604. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20223` → after: `L20215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20215) · [Before (L20223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20223)

```diff
-         const Wr = this.getVerticesData(Zr.p.PositionKind, !1);
+         const tf = this.getVerticesData(nf.l.PositionKind, !1);
```

#### 1605. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20226` → after: `L20218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20218) · [Before (L20226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20226)

```diff
-           this.setVerticesData(Zr.p.PositionKind, Wr, !1)
+           this.setVerticesData(nf.l.PositionKind, tf, !1)
```

#### 1606. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20228` → after: `L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20220) · [Before (L20228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20228)

```diff
-         const or = this.getVerticesData(Zr.p.NormalKind, !1);
+         const If = this.getVerticesData(nf.l.NormalKind, !1);
```

#### 1607. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20231` → after: `L20223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20223) · [Before (L20231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20231)

```diff
-           this.setVerticesData(Zr.p.NormalKind, or, !1)
+           this.setVerticesData(nf.l.NormalKind, If, !1)
```

#### 1608. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20239` → after: `L20231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20231) · [Before (L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20239)

```diff
-         const rr = this.getVerticesData(Zr.p.PositionKind);
+         const ff = this.getVerticesData(nf.l.PositionKind);
```

#### 1609. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20241` → after: `L20233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20233) · [Before (L20241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20241)

```diff
-         for (let Wr = 3 * this._positionsCache.length, or = this._positionsCache.length; Wr < rr.length; Wr += 3, ++or) this._positionsCache[or] = mr.j.FromArray(rr, Wr);
+         for (let tf = 3 * this._positionsCache.length, If = this._positionsCache.length; tf < ff.length; tf += 3, ++If) this._positionsCache[If] = bf.o.FromArray(ff, tf);
```

#### 1610. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20272` → after: `L20264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20264) · [Before (L20272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20272)

```diff
-           or = this.Lxr(void 0, !0);
+           If = this.abf(void 0, !0);
```

#### 1611. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20293-L20294` → after: `L20285-L20286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20285-L20286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20285-L20286) · [Before (L20293-L20294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20293-L20294)

```diff
-           const Er = (0, Ur.t)(or, dr, Rr, gr, Xr, Sr, !0),
-             Br = new Zr.p(this._engine, Er, mr, {
+           const uf = (0, Cf.p)(If, Ef, af, df, sf, zf, !0),
+             Xf = new nf.l(this._engine, uf, bf, {
```

#### 1612. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20312` → after: `L20304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20304) · [Before (L20312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20312)

```diff
-         return rr.id = this.id, rr.uniqueId = this.uniqueId, rr.updatable = this._updatable, Sr.e && Sr.e.HasTags(this) && (rr.tags = Sr.e.GetTags(this)), rr
+         return ff.id = this.id, ff.uniqueId = this.uniqueId, ff.updatable = this._updatable, zf.c && zf.c.HasTags(this) && (ff.tags = zf.c.GetTags(this)), ff
```

#### 1613. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20315` → after: `L20307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20307) · [Before (L20315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20315)

```diff
-         return Array.isArray(rr) ? rr : Array.prototype.slice.call(rr)
+         return Array.isArray(ff) ? ff : Array.prototype.slice.call(ff)
```

#### 1614. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20323` → after: `L20315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20315) · [Before (L20323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20323)

```diff
-         return this.isVerticesDataPresent(Zr.p.PositionKind) && (rr.positions = this._toNumberArray(this.getVerticesData(Zr.p.PositionKind)), this.isVertexBufferUpdatable(Zr.p.PositionKind) && (rr.positionsUpdatable = !0)), this.isVerticesDataPresent(Zr.p.NormalKind) && (rr.norma … [truncated]
+         return this.isVerticesDataPresent(nf.l.PositionKind) && (ff.positions = this._toNumberArray(this.getVerticesData(nf.l.PositionKind)), this.isVertexBufferUpdatable(nf.l.PositionKind) && (ff.positionsUpdatable = !0)), this.isVerticesDataPresent(nf.l.NormalKind) && (ff.norma … [truncated]
```

#### 1615. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20330` → after: `L20322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20322) · [Before (L20330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20330)

```diff
-         return Xr.g.RandomId()
+         return sf.d.RandomId()
```

#### 1616. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20338` → after: `L20330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20330) · [Before (L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20338)

```diff
-         const or = Wr.U_(),
+         const If = tf.pW(),
```

#### 1617. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20348` → after: `L20340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20340) · [Before (L20348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20348)

```diff
-             Wr.setVerticesData(Zr.p.PositionKind, mr, !1)
+             tf.setVerticesData(nf.l.PositionKind, bf, !1)
```

#### 1618. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20352` → after: `L20344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20344) · [Before (L20352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20352)

```diff
-             Wr.setVerticesData(Zr.p.NormalKind, mr, !1)
+             tf.setVerticesData(nf.l.NormalKind, bf, !1)
```

#### 1619. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20356` → after: `L20348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20348) · [Before (L20356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20356)

```diff
-             Wr.setVerticesData(Zr.p.TangentKind, mr, !1)
+             tf.setVerticesData(nf.l.TangentKind, bf, !1)
```

#### 1620. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20360` → after: `L20352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20352) · [Before (L20360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20360)

```diff
-             if (Nr.c)
+             if (of.e)
```

#### 1621. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20362` → after: `L20354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20354) · [Before (L20362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20362)

```diff
-             Wr.setVerticesData(Zr.p.UVKind, mr, !1)
+             tf.setVerticesData(nf.l.UVKind, bf, !1)
```

#### 1622. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20366` → after: `L20358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20358) · [Before (L20366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20366)

```diff
-             if (Nr.c)
+             if (of.e)
```

#### 1623. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20368` → after: `L20360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20360) · [Before (L20368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20368)

```diff
-             Wr.setVerticesData(Zr.p.UV2Kind, mr, !1)
+             tf.setVerticesData(nf.l.UV2Kind, bf, !1)
```

#### 1624. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20372` → after: `L20364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20364) · [Before (L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20372)

```diff
-             if (Nr.c)
+             if (of.e)
```

#### 1625. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20374` → after: `L20366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20366) · [Before (L20374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20374)

```diff
-             Wr.setVerticesData(Zr.p.UV3Kind, mr, !1)
+             tf.setVerticesData(nf.l.UV3Kind, bf, !1)
```

#### 1626. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20378` → after: `L20370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20370) · [Before (L20378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20378)

```diff
-             if (Nr.c)
+             if (of.e)
```

#### 1627. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20380` → after: `L20372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20372) · [Before (L20380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20380)

```diff
-             Wr.setVerticesData(Zr.p.UV4Kind, mr, !1)
+             tf.setVerticesData(nf.l.UV4Kind, bf, !1)
```

#### 1628. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20384` → after: `L20376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20376) · [Before (L20384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20384)

```diff
-             if (Nr.c)
+             if (of.e)
```

#### 1629. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20386` → after: `L20378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20378) · [Before (L20386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20386)

```diff
-             Wr.setVerticesData(Zr.p.UV5Kind, mr, !1)
+             tf.setVerticesData(nf.l.UV5Kind, bf, !1)
```

#### 1630. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20390` → after: `L20382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20382) · [Before (L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20390)

```diff
-             if (Nr.c)
+             if (of.e)
```

#### 1631. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20392` → after: `L20384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20384) · [Before (L20392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20392)

```diff
-             Wr.setVerticesData(Zr.p.UV6Kind, mr, !1)
+             tf.setVerticesData(nf.l.UV6Kind, bf, !1)
```

#### 1632. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20396` → after: `L20388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20388) · [Before (L20396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20396)

```diff
-             Wr.setVerticesData(Zr.p.ColorKind, mr, !1, or.colorsAttrDesc.stride)
+             tf.setVerticesData(nf.l.ColorKind, bf, !1, If.colorsAttrDesc.stride)
```

#### 1633. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20405` → after: `L20397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20397) · [Before (L20405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20405)

```diff
-             Wr.setVerticesData(Zr.p.MatricesIndicesKind, xr, !1)
+             tf.setVerticesData(nf.l.MatricesIndicesKind, ef, !1)
```

#### 1634. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20414` → after: `L20406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20406) · [Before (L20414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20414)

```diff
-             Wr.setVerticesData(Zr.p.MatricesIndicesExtraKind, xr, !1)
+             tf.setVerticesData(nf.l.MatricesIndicesExtraKind, ef, !1)
```

#### 1635. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20418` → after: `L20410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20410) · [Before (L20418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20418)

```diff
-             Wr.setVerticesData(Zr.p.MatricesWeightsKind, mr, !1)
+             tf.setVerticesData(nf.l.MatricesWeightsKind, bf, !1)
```

#### 1636. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20426` → after: `L20418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20418) · [Before (L20426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20426)

```diff
-             Wr.Xw = [];
+             tf.sK = [];
```

#### 1637. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20437-L20438` → after: `L20429-L20430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20429-L20430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20429-L20430) · [Before (L20437-L20438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20437-L20438)

```diff
-           if (Wr.setVerticesData(Zr.p.PositionKind, rr.positions, rr.positions._updatable || rr.positionsUpdatable), Wr.setVerticesData(Zr.p.NormalKind, rr.normals, rr.normals._updatable || rr.normalsUpdatable), rr.tangents && Wr.setVerticesData(Zr.p.TangentKind, rr.tangents, rr. … [truncated]
-             if (rr.matricesIndices._isExpanded || rr.matricesIndicesExpanded) delete rr.matricesIndices._isExpanded, delete rr.matricesIndicesExpanded, Wr.setVerticesData(Zr.p.MatricesIndicesKind, rr.matricesIndices, rr.matricesIndices._updatable || rr.matricesIndicesUpdatable);
+           if (tf.setVerticesData(nf.l.PositionKind, ff.positions, ff.positions._updatable || ff.positionsUpdatable), tf.setVerticesData(nf.l.NormalKind, ff.normals, ff.normals._updatable || ff.normalsUpdatable), ff.tangents && tf.setVerticesData(nf.l.TangentKind, ff.tangents, ff. … [truncated]
+             if (ff.matricesIndices._isExpanded || ff.matricesIndicesExpanded) delete ff.matricesIndices._isExpanded, delete ff.matricesIndicesExpanded, tf.setVerticesData(nf.l.MatricesIndicesKind, ff.matricesIndices, ff.matricesIndices._updatable || ff.matricesIndicesUpdatable);
```

#### 1638. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20445` → after: `L20437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20437) · [Before (L20445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20445)

```diff
-               Wr.setVerticesData(Zr.p.MatricesIndicesKind, or, rr.matricesIndices._updatable || rr.matricesIndicesUpdatable)
+               tf.setVerticesData(nf.l.MatricesIndicesKind, If, ff.matricesIndices._updatable || ff.matricesIndicesUpdatable)
```

#### 1639. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20447` → after: `L20439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20439) · [Before (L20447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20447)

```diff
-             if (rr.matricesIndicesExtraExpanded || rr.matricesIndicesExtra._isExpanded) delete rr.matricesIndices._isExpanded, delete rr.matricesIndicesExtraExpanded, Wr.setVerticesData(Zr.p.MatricesIndicesExtraKind, rr.matricesIndicesExtra, rr.matricesIndicesExtra._updatable ||  … [truncated]
+             if (ff.matricesIndicesExtraExpanded || ff.matricesIndicesExtra._isExpanded) delete ff.matricesIndices._isExpanded, delete ff.matricesIndicesExtraExpanded, tf.setVerticesData(nf.l.MatricesIndicesExtraKind, ff.matricesIndicesExtra, ff.matricesIndicesExtra._updatable ||  … [truncated]
```

#### 1640. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20454-L20455` → after: `L20446-L20447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20446-L20447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20446-L20447) · [Before (L20454-L20455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20454-L20455)

```diff
-               Wr.setVerticesData(Zr.p.MatricesIndicesExtraKind, or, rr.matricesIndicesExtra._updatable || rr.matricesIndicesExtraUpdatable)
-             } rr.matricesWeights && (zr._CleanMatricesWeights(rr, Wr), Wr.setVerticesData(Zr.p.MatricesWeightsKind, rr.matricesWeights, rr.matricesWeights._updatable)), rr.matricesWeightsExtra && Wr.setVerticesData(Zr.p.MatricesWeightsExtraKind, rr.matricesWeightsExtra, rr.matric … [truncated]
+               tf.setVerticesData(nf.l.MatricesIndicesExtraKind, If, ff.matricesIndicesExtra._updatable || ff.matricesIndicesExtraUpdatable)
+             } ff.matricesWeights && (wf._CleanMatricesWeights(ff, tf), tf.setVerticesData(nf.l.MatricesWeightsKind, ff.matricesWeights, ff.matricesWeights._updatable)), ff.matricesWeightsExtra && tf.setVerticesData(nf.l.MatricesWeightsExtraKind, ff.matricesWeightsExtra, ff.matric … [truncated]
```

#### 1641. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20457-L20460` → after: `L20449-L20452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20449-L20452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20449-L20452) · [Before (L20457-L20460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20457-L20460)

```diff
-         if (rr.Xw) {
-           Wr.Xw = [];
-           for (let or = 0; or < rr.Xw.length; or++) {
-             const mr = rr.Xw[or];
+         if (ff.sK) {
+           tf.sK = [];
+           for (let If = 0; If < ff.sK.length; If++) {
+             const bf = ff.sK[If];
```

#### 1642. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20472` → after: `L20464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20464) · [Before (L20472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20472)

```diff
-           const or = Wr.U_().getLastSkeletonById(rr.skeletonId);
+           const If = tf.pW().getLastSkeletonById(ff.skeletonId);
```

#### 1643. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20476-L20477` → after: `L20468-L20469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20468-L20469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20468-L20469) · [Before (L20476-L20477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20476-L20477)

```diff
-         const xr = Wr.getVerticesData(Zr.p.MatricesIndicesKind),
-           Vr = Wr.getVerticesData(Zr.p.MatricesIndicesExtraKind),
+         const ef = tf.getVerticesData(nf.l.MatricesIndicesKind),
+           Lf = tf.getVerticesData(nf.l.MatricesIndicesExtraKind),
```

#### 1644. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20501` → after: `L20493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20493) · [Before (L20501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20501)

```diff
-         Wr.setVerticesData(Zr.p.MatricesIndicesKind, xr), rr.matricesWeightsExtra && Wr.setVerticesData(Zr.p.MatricesIndicesExtraKind, Vr)
+         tf.setVerticesData(nf.l.MatricesIndicesKind, ef), ff.matricesWeightsExtra && tf.setVerticesData(nf.l.MatricesIndicesExtraKind, Lf)
```

#### 1645. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20505` → after: `L20497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20497) · [Before (L20505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20505)

```diff
-         return xr._loadedUniqueId = rr.uniqueId, Sr.e && Sr.e.AddTagsTo(xr, rr.tags), rr.delayLoadingFile ? (xr.delayLoadState = 4, xr.delayLoadingFile = or + rr.delayLoadingFile, xr._boundingInfo = new gr.c(mr.j.FromArray(rr.boundingBoxMinimum), mr.j.FromArray(rr.boundingBoxMaxi … [truncated]
+         return ef._loadedUniqueId = ff.uniqueId, zf.c && zf.c.AddTagsTo(ef, ff.tags), ff.delayLoadingFile ? (ef.delayLoadState = 4, ef.delayLoadingFile = If + ff.delayLoadingFile, ef._boundingInfo = new df.c(bf.o.FromArray(ff.boundingBoxMinimum), bf.o.FromArray(ff.boundingBoxMaxi … [truncated]
```

#### 1646. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20509` → after: `L20501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20501) · [Before (L20509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20509)

```diff
-   41842: (rr, Wr, or) => {
+   41783: (ff, tf, If) => {
```

#### 1647. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20512` → after: `L20504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20504) · [Before (L20512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20512)

```diff
-       c: () => Br
+       f: () => Xf
```

#### 1648. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20514-L20522` → after: `L20506-L20514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20506-L20514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20506-L20514) · [Before (L20514-L20522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20514-L20522)

```diff
-     var mr = or(41374),
-       xr = or(41230),
-       Vr = or(41820),
-       Zr = or(41794),
-       dr = or(41515),
-       Rr = or(41828),
-       gr = or(41544),
-       Xr = or(41402);
-     class nr extends Vr.e {
+     var bf = If(41332),
+       ef = If(41192),
+       Lf = If(41771),
+       nf = If(41739),
+       Ef = If(41443),
+       af = If(41773),
+       df = If(41479),
+       sf = If(41357);
+     class Df extends Lf.b {
```

#### 1649. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20524` → after: `L20516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20516) · [Before (L20524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20524)

```diff
-         super(rr, Wr.U_()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, Wr.Axr(this), this._sourceMesh = Wr, this._unIndexed = Wr._unIndexed, this.position.f4(Wr.position), this.rotation.f4(Wr.rotation), this.un.f4(Wr.un), Wr.rotationQuaternion && (this … [truncated]
+         super(ff, tf.pW()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, tf.ubf(this), this._sourceMesh = tf, this._unIndexed = tf._unIndexed, this.position.Bx(tf.position), this.rotation.Bx(tf.rotation), this.ps.Bx(tf.ps), tf.rotationQuaternion && (this … [truncated]
```

#### 1650. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20528` → after: `L20520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20520) · [Before (L20528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20528)

```diff
-           const rr = Wr.p_();
+           const ff = tf.FW();
```

#### 1651. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20584` → after: `L20576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20576) · [Before (L20584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20584)

```diff
-       get rmr() {
+       get vtf() {
```

#### 1652. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20607` → after: `L20599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20599) · [Before (L20607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20607)

```diff
-         return this.rmr && this.rmr.setVerticesData(rr, Wr, or, mr), this.rmr
+         return this.vtf && this.vtf.setVerticesData(ff, tf, If, bf), this.vtf
```

#### 1653. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20610` → after: `L20602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20602) · [Before (L20610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20610)

```diff
-         return this.rmr && this.rmr.updateVerticesData(rr, Wr, or, mr), this.rmr
+         return this.vtf && this.vtf.updateVerticesData(ff, tf, If, bf), this.vtf
```

#### 1654. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20614` → after: `L20606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20606) · [Before (L20614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20614)

```diff
-         return this.rmr && this.rmr.setIndices(rr, Wr), this.rmr
+         return this.vtf && this.vtf.setIndices(ff, tf), this.vtf
```

#### 1655. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20619-L20620` → after: `L20611-L20612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20611-L20612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20611-L20612) · [Before (L20619-L20620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20619-L20620)

```diff
-       Lxr() {
-         return this._sourceMesh.Lxr()
+       abf() {
+         return this._sourceMesh.abf()
```

#### 1656. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20628-L20629` → after: `L20620-L20621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20620-L20621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20620-L20621) · [Before (L20628-L20629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20628-L20629)

```diff
-         if (this.hasBoundingInfo && this.p_().isLocked) return this;
-         rr = "object" === typeof Wr ? Wr : {
+         if (this.hasBoundingInfo && this.FW().isLocked) return this;
+         ff = "object" === typeof tf ? tf : {
```

#### 1657. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20634` → after: `L20626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20626) · [Before (L20634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20634)

```diff
-         return this._refreshBoundingInfo(this._sourceMesh._getData(rr, null, gr.p.PositionKind), mr), this
+         return this._refreshBoundingInfo(this._sourceMesh._getData(ff, null, df.l.PositionKind), bf), this
```

#### 1658. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20640` → after: `L20632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20632) · [Before (L20640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20640)

```diff
-         if (super._activate(rr, Wr), this._sourceMesh.Xw || xr.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
+         if (super._activate(ff, tf), this._sourceMesh.sK || ef.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
```

#### 1659. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20652-L20653` → after: `L20644-L20645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20644-L20645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20644-L20645) · [Before (L20652-L20653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20652-L20653)

```diff
-         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== Rr.e.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
-           this._billboardWorldMatrix || (this._billboardWorldMatrix = new mr.b);
+         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== af.d.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
+           this._billboardWorldMatrix || (this._billboardWorldMatrix = new bf.e);
```

#### 1660. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20655` → after: `L20647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20647) · [Before (L20655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20655)

```diff
-           return this._currentLOD._masterMesh = this, mr.h.uC[7].f4(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.f4(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.f4(mr.h.uC[7]), this._currentLOD._masterMesh = … [truncated]
+           return this._currentLOD._masterMesh = this, bf.l.Wk[7].Bx(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.Bx(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.Bx(bf.l.Wk[7]), this._currentLOD._masterMesh = … [truncated]
```

#### 1661. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20659` → after: `L20651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20651) · [Before (L20659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20659)

```diff
-       get jor() {
+       get htf() {
```

#### 1662. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20664` → after: `L20656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20656) · [Before (L20664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20664)

```diff
-         const Wr = this.rmr.getLODLevels();
+         const tf = this.vtf.getLODLevels();
```

#### 1663. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20666-L20668` → after: `L20658-L20660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20658-L20660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20658-L20660) · [Before (L20666-L20668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20666-L20668)

```diff
-           const Wr = this.p_();
-           this._currentLOD = this.rmr.getLOD(rr, Wr.umr)
-         } else this._currentLOD = this.rmr;
+           const tf = this.FW();
+           this._currentLOD = this.vtf.getLOD(ff, tf.VIf)
+         } else this._currentLOD = this.vtf;
```

#### 1664. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20672` → after: `L20664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20664) · [Before (L20672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20672)

```diff
-         return this.rmr._preActivateForIntermediateRendering(rr)
+         return this.vtf._preActivateForIntermediateRendering(ff)
```

#### 1665. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20675-L20676` → after: `L20667-L20668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20667-L20668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20667-L20668) · [Before (L20675-L20676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20675-L20676)

```diff
-         if (this.releaseSubMeshes(), this._sourceMesh.Xw)
-           for (let rr = 0; rr < this._sourceMesh.Xw.length; rr++) this._sourceMesh.Xw[rr].clone(this, this._sourceMesh);
+         if (this.releaseSubMeshes(), this._sourceMesh.sK)
+           for (let ff = 0; ff < this._sourceMesh.sK.length; ff++) this._sourceMesh.sK[ff].clone(this, this._sourceMesh);
```

#### 1666. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20683` → after: `L20675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20675) · [Before (L20683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20683)

```diff
-         return this.hasBoundingInfo ? this.p_().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
+         return this.hasBoundingInfo ? this.FW().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 1667. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20689-L20691` → after: `L20681-L20683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20681-L20683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20681-L20683) · [Before (L20689-L20691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20689-L20691)

```diff
-         if (dr.b.DeepCopy(this, mr, ["name", "Xw", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "rmr", "jor", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "Wmr", "collider", "edgesRenderer", "forward", "up", "right", " … [truncated]
-           for (let xr = 0; xr < this.U_().meshes.length; xr++) {
-             const rr = this.U_().meshes[xr];
+         if (Ef.e.DeepCopy(this, bf, ["name", "sK", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "vtf", "htf", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "Ntf", "collider", "edgesRenderer", "forward", "up", "right", " … [truncated]
+           for (let ef = 0; ef < this.pW().meshes.length; ef++) {
+             const ff = this.pW().meshes[ef];
```

#### 1668. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20698` → after: `L20690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20690) · [Before (L20698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20698)

```diff
-         this._sourceMesh.wxr(this), super.dispose(rr, Wr)
+         this._sourceMesh.obf(this), super.dispose(ff, tf)
```

#### 1669. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20724` → after: `L20716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20716) · [Before (L20724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20724)

```diff
-       Sr || (Sr = !0, Zr.e._instancedMeshFactory = (rr, Wr) => {
+       zf || (zf = !0, nf.d._instancedMeshFactory = (ff, tf) => {
```

#### 1670. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20726-L20728` → after: `L20718-L20720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20718-L20720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20718-L20720) · [Before (L20726-L20728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20726-L20728)

```diff
-         if (Wr.Cxr) {
-           or.Cxr = {};
-           for (const rr in Wr.Cxr) or.Cxr[rr] = Wr.Cxr[rr]
+         if (tf.zbf) {
+           If.zbf = {};
+           for (const ff in tf.zbf) If.zbf[ff] = tf.zbf[ff]
```

#### 1671. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20731-L20734` → after: `L20723-L20726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20723-L20726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20723-L20726) · [Before (L20731-L20734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20731-L20734)

```diff
-       }, Zr.e.prototype.Oxr = function(rr, Wr) {
-         if (!this.Cxr) {
-           this.Cxr = {};
-           for (const rr of this.instances) rr.Cxr = {}
+       }, nf.d.prototype.Cbf = function(ff, tf) {
+         if (!this.zbf) {
+           this.zbf = {};
+           for (const ff of this.instances) ff.zbf = {}
```

#### 1672. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20741-L20742` → after: `L20733-L20734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20733-L20734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20733-L20734) · [Before (L20741-L20742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20741-L20742)

```diff
-           vertexArrayObjects: this.pD().getCaps().vertexArrayObject ? {} : void 0
-         }), this.Cxr[rr] = null, this._userInstancedBuffersStorage.strides[rr] = Wr;
+           vertexArrayObjects: this.mC().getCaps().vertexArrayObject ? {} : void 0
+         }), this.zbf[ff] = null, this._userInstancedBuffersStorage.strides[ff] = tf;
```

#### 1673. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20749` → after: `L20741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20741) · [Before (L20749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20749)

```diff
-         for (const mr of this.instances) mr.Cxr[rr] = null;
+         for (const bf of this.instances) bf.zbf[ff] = null;
```

#### 1674. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20751` → after: `L20743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20743) · [Before (L20751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20751)

```diff
-       }, Zr.e.prototype._processInstancedBuffers = function(rr, Wr) {
+       }, nf.d.prototype._processInstancedBuffers = function(ff, tf) {
```

#### 1675. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20766-L20767` → after: `L20758-L20759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20758-L20759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20758-L20759) · [Before (L20766-L20767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20766-L20767)

```diff
-         Wr && (Er(this.Cxr, dr, Rr, Zr, Xr), Xr += mr);
-         for (let gr = 0; gr < xr; gr++) Er(rr[gr].Cxr, dr, Rr, Zr, Xr), Xr += mr;
+         tf && (uf(this.zbf, Ef, af, nf, sf), sf += bf);
+         for (let df = 0; df < ef; df++) uf(ff[df].zbf, Ef, af, nf, sf), sf += bf;
```

#### 1676. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20772-L20774` → after: `L20764-L20766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20764-L20766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20764-L20766) · [Before (L20772-L20774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20772-L20774)

```diff
-         let Nr = !Br || Br.data !== Zr;
-         for (let gr = 0; !Nr && gr < dr.length; gr++) Nr = !Sr[dr[gr]];
-         if (!Nr) return void Br.buffer.updateDirectly(Zr, 0);
+         let of = !Xf || Xf.data !== nf;
+         for (let df = 0; !of && df < Ef.length; df++) of = !zf[Ef[df]];
+         if (!of) return void Xf.buffer.updateDirectly(nf, 0);
```

#### 1677. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20776` → after: `L20768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20768) · [Before (L20776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20776)

```diff
-         const Ur = new gr.d(this.pD(), Zr, !0, mr, !1, !0);
+         const Cf = new df.c(this.mC(), nf, !0, bf, !1, !0);
```

#### 1678. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20786` → after: `L20778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20778) · [Before (L20786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20786)

```diff
-       }, Zr.e.prototype._invalidateInstanceVertexArrayObject = function() {
+       }, nf.d.prototype._invalidateInstanceVertexArrayObject = function() {
```

#### 1679. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20788` → after: `L20780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20780) · [Before (L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20788)

```diff
-           for (const rr in this._userInstancedBuffersStorage.vertexArrayObjects) this.pD().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[rr]);
+           for (const ff in this._userInstancedBuffersStorage.vertexArrayObjects) this.mC().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ff]);
```

#### 1680. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20791` → after: `L20783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20783) · [Before (L20791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20791)

```diff
-       }, Zr.e.prototype._disposeInstanceSpecificData = function() {
+       }, nf.d.prototype._disposeInstanceSpecificData = function() {
```

#### 1681. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20794` → after: `L20786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20786) · [Before (L20794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20794)

```diff
-         for (const Wr in this.Cxr) this._userInstancedBuffersStorage.vertexBuffers[Wr] && this._userInstancedBuffersStorage.vertexBuffers[Wr].dispose();
+         for (const tf in this.zbf) this._userInstancedBuffersStorage.vertexBuffers[tf] && this._userInstancedBuffersStorage.vertexBuffers[tf].dispose();
```

#### 1682. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20800-L20801` → after: `L20792-L20793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20792-L20793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20792-L20793) · [Before (L20800-L20801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20800-L20801)

```diff
-         this._invalidateInstanceVertexArrayObject(), this.Cxr = {}
-       }, (0, Xr.f)("BABYLON.InstancedMesh", nr))
+         this._invalidateInstanceVertexArrayObject(), this.zbf = {}
+       }, (0, sf.d)("BABYLON.InstancedMesh", Df))
```

#### 1683. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20804` → after: `L20796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20796) · [Before (L20804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20804)

```diff
-   41794: (rr, Wr, or) => {
+   41739: (ff, tf, If) => {
```

#### 1684. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20806-L20808` → after: `L20798-L20800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20798-L20800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20798-L20800) · [Before (L20806-L20808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20806-L20808)

```diff
-       e: () => ir,
-       f: () => jr,
-       h: () => qr
+       d: () => Hf,
+       g: () => tt,
+       k: () => xf
```

#### 1685. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20810-L20815` → after: `L20802-L20816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20802-L20816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20802-L20816) · [Before (L20810-L20815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20810-L20815)

```diff
-     var mr = or(41203),
-       xr = or(41513),
-       Vr = or(41459),
-       Zr = or(41515),
-       dr = or(41449),
-       Rr = or(41799),
+     var bf = If(41167),
+       ef = If(41438),
+       Lf = If(41397),
+       nf = If(41443),
+       Ef = If(41388),
+       af = If(41743),
+       df = If(41564),
+       sf = If(41332),
+       Df = If(41393),
+       zf = If(41570),
+       uf = If(41479),
+       Xf = If(41748),
+       of = If(41757),
+       Cf = If(41771),
+       wf = If(41638),
```

#### 1686. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20817-L20828` → after: `L20818-L20820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20818-L20820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20818-L20820) · [Before (L20817-L20828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20817-L20828)

```diff
-       Xr = or(41374),
-       nr = or(41457),
-       Sr = or(41633),
-       Er = or(41544),
-       Br = or(41805),
-       Nr = or(41809),
-       Ur = or(41820),
-       zr = or(41694),
-       Dr = or(41690),
-       pr = or(41774);
-     class Kr extends Dr.d {
-       get kxr() {
+       Jf = If(41717);
+     class rf extends Uf.b {
+       get wbf() {
```

#### 1687. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20831` → after: `L20823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20823) · [Before (L20831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20831)

```diff
-       set kxr(rr) {
+       set wbf(ff) {
```

#### 1688. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20835` → after: `L20827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20827) · [Before (L20835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20835)

```diff
-         return this.kxr
+         return this.wbf
```

#### 1689. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20838` → after: `L20830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20830) · [Before (L20838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20838)

```diff
-         super(rr, Wr, !0), this._waitingSubMaterialsUniqueIds = [], this.U_().addMultiMaterial(this), this.kxr = [], this._storeEffectOnSubMeshes = !0
+         super(ff, tf, !0), this._waitingSubMaterialsUniqueIds = [], this.pW().addMultiMaterial(this), this.wbf = [], this._storeEffectOnSubMeshes = !0
```

#### 1690. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20855` → after: `L20847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20847) · [Before (L20855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20855)

```diff
-         return rr < 0 || rr >= this.kxr.length ? this.U_().defaultMaterial : this.kxr[rr]
+         return ff < 0 || ff >= this.wbf.length ? this.pW().defaultMaterial : this.wbf[ff]
```

#### 1691. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20858` → after: `L20850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20850) · [Before (L20858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20858)

```diff
-         return super.getActiveTextures().concat(...this.kxr.map((rr => rr ? rr.getActiveTextures() : [])))
+         return super.getActiveTextures().concat(...this.wbf.map((ff => ff ? ff.getActiveTextures() : [])))
```

#### 1692. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20862-L20863` → after: `L20854-L20855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20854-L20855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20854-L20855) · [Before (L20862-L20863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20862-L20863)

```diff
-         for (let Wr = 0; Wr < this.kxr.length; Wr++)
-           if (this.kxr[Wr]?.hasTexture(rr)) return !0;
+         for (let tf = 0; tf < this.wbf.length; tf++)
+           if (this.wbf[tf]?.hasTexture(ff)) return !0;
```

#### 1693. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20870-L20871` → after: `L20862-L20863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20862-L20863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20862-L20863) · [Before (L20870-L20871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20870-L20871)

```diff
-         for (let mr = 0; mr < this.kxr.length; mr++) {
-           const xr = this.kxr[mr];
+         for (let bf = 0; bf < this.wbf.length; bf++) {
+           const ef = this.wbf[bf];
```

#### 1694. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20883-L20884` → after: `L20875-L20876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20875-L20876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20875-L20876) · [Before (L20883-L20884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20883-L20884)

```diff
-         const or = new Kr(rr, this.U_());
-         for (let mr = 0; mr < this.kxr.length; mr++) {
+         const If = new rf(ff, this.pW());
+         for (let bf = 0; bf < this.wbf.length; bf++) {
```

#### 1695. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20886-L20887` → after: `L20878-L20879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20878-L20879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20878-L20879) · [Before (L20886-L20887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20886-L20887)

```diff
-           const Vr = this.kxr[mr];
-           xr = Wr && Vr ? Vr.clone(rr + "-" + Vr.name) : this.kxr[mr], or.kxr.push(xr)
+           const Lf = this.wbf[bf];
+           ef = tf && Lf ? Lf.clone(ff + "-" + Lf.name) : this.wbf[bf], If.wbf.push(ef)
```

#### 1696. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20893-L20895` → after: `L20885-L20887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20885-L20887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20885-L20887) · [Before (L20893-L20895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20893-L20895)

```diff
-         rr.name = this.name, rr.id = this.id, rr.uniqueId = this.uniqueId, dr.e && (rr.tags = dr.e.GetTags(this)), rr.materialsUniqueIds = [], rr.materials = [];
-         for (let Wr = 0; Wr < this.kxr.length; Wr++) {
-           const or = this.kxr[Wr];
+         ff.name = this.name, ff.id = this.id, ff.uniqueId = this.uniqueId, Ef.c && (ff.tags = Ef.c.GetTags(this)), ff.materialsUniqueIds = [], ff.materials = [];
+         for (let tf = 0; tf < this.wbf.length; tf++) {
+           const If = this.wbf[tf];
```

#### 1697. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20901` → after: `L20893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20893) · [Before (L20901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20901)

```diff
-         const mr = this.U_();
+         const bf = this.pW();
```

#### 1698. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20904-L20905` → after: `L20896-L20897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20896-L20897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20896-L20897) · [Before (L20904-L20905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20904-L20905)

```diff
-           for (let Vr = 0; Vr < this.kxr.length; Vr++) {
-             const or = this.kxr[Vr];
+           for (let Lf = 0; Lf < this.wbf.length; Lf++) {
+             const If = this.wbf[Lf];
```

#### 1699. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20912-L20917` → after: `L20904-L20909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20904-L20909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20904-L20909) · [Before (L20912-L20917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20912-L20917)

```diff
-     var Lr, lr, Qr, Fr, ar, Cr, Ar, fr, wr, Or, kr, hr, cr, br, Gr = or(41814),
-       tr = or(41440),
-       er = or(41230),
-       Ir = or(41402),
-       vr = or(41263),
-       Mr = or(41575);
+     var Tf, Of, kf, Kf, lf, Bf, Qf, Yf, Af, Sf, Vf, jf, Rf, Pf, yf = If(41763),
+       mf = If(41379),
+       hf = If(41192),
+       vf = If(41357),
+       Nf = If(41225),
+       Gf = If(41507);
```

#### 1700. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20956` → after: `L20948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20948) · [Before (L20956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20956)

```diff
-     class ir extends Ur.e {
+     class Hf extends Cf.b {
```

#### 1701. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20970` → after: `L20962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20962) · [Before (L20970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20970)

```diff
-         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== rr && (rr && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(Er.p.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
+         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ff && (ff && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(uf.l.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
```

#### 1702. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L20990` → after: `L20982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R20982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L20982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L20982) · [Before (L20990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L20990)

```diff
-       get Wmr() {
+       get Ntf() {
```

#### 1703. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21070-L21071` → after: `L21062-L21063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21062-L21063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21062-L21063) · [Before (L21070-L21071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21070-L21071)

```diff
-         const xr = this.U_();
-         if (rr._geometry && rr._geometry.applyToMesh(this), Zr.b.DeepCopy(rr, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Wmr", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
+         const ef = this.pW();
+         if (ff._geometry && ff._geometry.applyToMesh(this), nf.e.DeepCopy(ff, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "Ntf", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
```

#### 1704. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21075` → after: `L21067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21067) · [Before (L21075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21075)

```diff
-         if (rr.metadata && rr.metadata.clone ? this.metadata = rr.metadata.clone() : this.metadata = rr.metadata, this._internalMetadata = rr._internalMetadata, this.meshBlendingTag = rr.meshBlendingTag, dr.e && dr.e.HasTags(rr) && dr.e.AddTagsTo(this, dr.e.GetTags(rr, !0)), this … [truncated]
+         if (ff.metadata && ff.metadata.clone ? this.metadata = ff.metadata.clone() : this.metadata = ff.metadata, this._internalMetadata = ff._internalMetadata, this.meshBlendingTag = ff.meshBlendingTag, Ef.c && Ef.c.HasTags(ff) && Ef.c.AddTagsTo(this, Ef.c.GetTags(ff, !0)), this … [truncated]
```

#### 1705. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21082` → after: `L21074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21074) · [Before (L21082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21082)

```diff
-         if (rr.morphTargetManager && (this.morphTargetManager = rr.morphTargetManager), (0, vr.c)(xr.getPhysicsEngine)) {
+         if (ff.morphTargetManager && (this.morphTargetManager = ff.morphTargetManager), (0, Nf.b)(ef.getPhysicsEngine)) {
```

#### 1706. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21090-L21091` → after: `L21082-L21083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21082-L21083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21082-L21083) · [Before (L21090-L21091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21090-L21091)

```diff
-         for (let Vr = 0; Vr < xr.Gw.length; Vr++) {
-           const Wr = xr.Gw[Vr];
+         for (let Lf = 0; Lf < ef.zK.length; Lf++) {
+           const tf = ef.zK[Lf];
```

#### 1707. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21094` → after: `L21086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21086) · [Before (L21094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21094)

```diff
-         if (this.skeleton = rr.skeleton, mr && (rr._thinInstanceDataStorage.matrixData ? (this.DH("matrix", new Float32Array(rr._thinInstanceDataStorage.matrixData), 16, !rr._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = rr. … [truncated]
+         if (this.skeleton = ff.skeleton, bf && (ff._thinInstanceDataStorage.matrixData ? (this.Sy("matrix", new Float32Array(ff._thinInstanceDataStorage.matrixData), 16, !ff._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ff. … [truncated]
```

#### 1708. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21096` → after: `L21088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21088) · [Before (L21096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21096)

```diff
-           for (const rr in Wr.data) this.DH(rr, new Float32Array(Wr.data[rr]), Wr.strides[rr], !Wr.vertexBuffers?.[rr]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[rr] = Wr.sizes[rr]
+           for (const ff in tf.data) this.Sy(ff, new Float32Array(tf.data[ff]), tf.strides[ff], !tf.vertexBuffers?.[ff]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ff] = tf.sizes[ff]
```

#### 1709. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21106` → after: `L21098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21098) · [Before (L21106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21106)

```diff
-         super(rr, or), this._internalMeshDataInfo = new sr, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Yr, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
+         super(ff, If), this._internalMeshDataInfo = new pf, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new gf, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
```

#### 1710. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21114` → after: `L21106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21106) · [Before (L21114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21114)

```diff
-         Vr && this._copySource(Vr, Zr, dr, Rr), null !== Wr && (this.parent = Wr), this._instanceDataStorage.hardwareInstancedRendering = this.pD().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = rr => {
+         Lf && this._copySource(Lf, nf, Ef, af), null !== tf && (this.parent = tf), this._instanceDataStorage.hardwareInstancedRendering = this.mC().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ff => {
```

#### 1711. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21125-L21126` → after: `L21117-L21118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21117-L21118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21117-L21118) · [Before (L21125-L21126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21125-L21126)

```diff
-         mr.parent = rr || this.parent, mr.position = this.position.clone(), mr.un = this.un.clone(), this.rotationQuaternion ? mr.rotationQuaternion = this.rotationQuaternion.clone() : mr.rotation = this.rotation.clone(), or && or(this, mr);
-         for (const xr of this.getChildTransformNodes(!0)) "InstancedMesh" === xr.getClassName() && "Mesh" === mr.getClassName() && xr.rmr === this ? xr.instantiateHierarchy(mr, {
+         bf.parent = ff || this.parent, bf.position = this.position.clone(), bf.ps = this.ps.clone(), this.rotationQuaternion ? bf.rotationQuaternion = this.rotationQuaternion.clone() : bf.rotation = this.rotation.clone(), If && If(this, bf);
+         for (const ef of this.getChildTransformNodes(!0)) "InstancedMesh" === ef.getClassName() && "Mesh" === bf.getClassName() && ef.vtf === this ? ef.instantiateHierarchy(bf, {
```

#### 1712. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21144-L21145` → after: `L21136-L21137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21136-L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21136-L21137) · [Before (L21144-L21145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21144-L21145)

```diff
-             const rr = this.Lxr(),
-               or = this.getVerticesData(Er.p.PositionKind);
+             const ff = this.abf(),
+               If = this.getVerticesData(uf.l.PositionKind);
```

#### 1713. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21162` → after: `L21154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21154) · [Before (L21162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21162)

```diff
-         this._internalMeshDataInfo._LODLevels.sort(((Wr, or) => Wr.distanceOrScreenCoverage < or.distanceOrScreenCoverage ? rr : Wr.distanceOrScreenCoverage > or.distanceOrScreenCoverage ? -rr : 0))
+         this._internalMeshDataInfo._LODLevels.sort(((tf, If) => tf.distanceOrScreenCoverage < If.distanceOrScreenCoverage ? ff : tf.distanceOrScreenCoverage > If.distanceOrScreenCoverage ? -ff : 0))
```

#### 1714. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21185-L21186` → after: `L21177-L21178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21177-L21178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21177-L21178) · [Before (L21185-L21186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21185-L21186)

```diff
-         const mr = Wr || this.p_().umr,
-           xr = rr.mode === gr.c.ORTHOGRAPHIC_CAMERA ? rr.minZ : mr.centerWorld.subtract(rr.globalPosition).length();
+         const bf = tf || this.FW().VIf,
+           ef = ff.mode === df.d.ORTHOGRAPHIC_CAMERA ? ff.minZ : bf.centerWorld.subtract(ff.globalPosition).length();
```

#### 1715. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21251-L21252` → after: `L21243-L21244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21243-L21244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21243-L21244) · [Before (L21251-L21252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21251-L21252)

```diff
-       Lxr(rr, Wr) {
-         return this._geometry ? this._geometry.Lxr(rr, Wr) : []
+       abf(ff, tf) {
+         return this._geometry ? this._geometry.abf(ff, tf) : []
```

#### 1716. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21262` → after: `L21254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21254) · [Before (L21262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21262)

```diff
-         if (!this.Xw || 0 === this.Xw.length) return !0;
+         if (!this.sK || 0 === this.sK.length) return !0;
```

#### 1717. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21264-L21265` → after: `L21256-L21257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21256-L21257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21256-L21257) · [Before (L21264-L21265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21264-L21265)

```diff
-         const or = this.pD(),
-           mr = this.U_(),
+         const If = this.mC(),
+           bf = this.pW(),
```

#### 1718. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21271-L21272` → after: `L21263-L21264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21263-L21264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21263-L21264) · [Before (L21271-L21272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21271-L21272)

```diff
-             for (const dr of this.Xw) {
-               const rr = dr.Dmr();
+             for (const Ef of this.sK) {
+               const ff = Ef.EIf();
```

#### 1719. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21289-L21290` → after: `L21281-L21282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21281-L21282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21281-L21282) · [Before (L21289-L21290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21289-L21290)

```diff
-                 for (const Wr of this.Xw)
-                   if (!rr.isReady(Wr, xr, Wr.Dmr()?.needAlphaBlendingForMesh(this) ?? !1)) return or.currentRenderPassId = Zr, !1
+                 for (const tf of this.sK)
+                   if (!ff.isReady(tf, ef, tf.EIf()?.needAlphaBlendingForMesh(this) ?? !1)) return If.currentRenderPassId = nf, !1
```

#### 1720. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21303` → after: `L21295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21295) · [Before (L21303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21303)

```diff
-       pmr() {
+       dIf() {
```

#### 1721. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21320` → after: `L21312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21312) · [Before (L21320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21320)

```diff
-           Wr = this.U_().getRenderId();
+           tf = this.pW().getRenderId();
```

#### 1722. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21336` → after: `L21328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21328) · [Before (L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21336)

```diff
-         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.zmr || this.thinInstanceRefreshBoundingInfo(!1))
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.LIf || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 1723. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21344-L21345` → after: `L21336-L21337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21336-L21337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21336-L21337) · [Before (L21344-L21345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21344-L21345)

```diff
-         if (this.hasBoundingInfo && this.p_().isLocked) return this;
-         rr = "object" === typeof Wr ? Wr : {
+         if (this.hasBoundingInfo && this.FW().isLocked) return this;
+         ff = "object" === typeof tf ? tf : {
```

#### 1724. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21350` → after: `L21342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21342) · [Before (L21350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21350)

```diff
-         return this._refreshBoundingInfo(this._getData(rr, null, Er.p.PositionKind), mr), this
+         return this._refreshBoundingInfo(this._getData(ff, null, uf.l.PositionKind), bf), this
```

#### 1725. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21354-L21356` → after: `L21346-L21348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21346-L21348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21346-L21348) · [Before (L21354-L21356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21354-L21356)

```diff
-         if (!Wr || !this.Lxr()) return null;
-         if (this.Xw && this.Xw.length > 0) {
-           const or = this.Lxr();
+         if (!tf || !this.abf()) return null;
+         if (this.sK && this.sK.length > 0) {
+           const If = this.abf();
```

#### 1726. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21362` → after: `L21354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21354) · [Before (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21362)

```diff
-             for (const rr of this.Xw) {
+             for (const ff of this.sK) {
```

#### 1727. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21372` → after: `L21364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21364) · [Before (L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21372)

```diff
-           if (!xr) return this.Xw[0]
+           if (!ef) return this.sK[0]
```

#### 1728. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21374` → after: `L21366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21366) · [Before (L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21374)

```diff
-         return this.releaseSubMeshes(), new zr.d(0, 0, Wr, 0, this.getTotalIndices() || (this.isUnIndexed ? Wr : 0), this)
+         return this.releaseSubMeshes(), new wf.d(0, 0, tf, 0, this.getTotalIndices() || (this.isUnIndexed ? tf : 0), this)
```

#### 1729. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21383` → after: `L21375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21375) · [Before (L21383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21383)

```diff
-         for (let xr = 0; xr < rr && !(mr >= Wr); xr++) zr.d.CreateFromIndices(0, mr, mr + or >= Wr ? Wr - mr : or, this, void 0, !1), mr += or;
+         for (let ef = 0; ef < ff && !(bf >= tf); ef++) wf.d.CreateFromIndices(0, bf, bf + If >= tf ? tf - bf : If, this, void 0, !1), bf += If;
```

#### 1730. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21391` → after: `L21383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21383) · [Before (L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21391)

```diff
-           const mr = new Br.c;
+           const bf = new Xf.e;
```

#### 1731. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21393-L21394` → after: `L21385-L21386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21385-L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21385-L21386) · [Before (L21393-L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21393-L21394)

```diff
-           const xr = this.U_();
-           new Nr.c(Nr.c.RandomId(), xr, mr, or, this)
+           const ef = this.pW();
+           new of.b(of.b.RandomId(), ef, bf, If, this)
```

#### 1732. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21409` → after: `L21401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21401) · [Before (L21409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21409)

```diff
-         return this._geometry || (this._geometry = Nr.c.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(rr, or, Wr), this
+         return this._geometry || (this._geometry = of.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ff, If, tf), this
```

#### 1733. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21416` → after: `L21408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21408) · [Before (L21416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21416)

```diff
-         const or = this.getVerticesData(Er.p.PositionKind);
+         const If = this.getVerticesData(uf.l.PositionKind);
```

#### 1734. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21418-L21420` → after: `L21410-L21412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21410-L21412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21410-L21412) · [Before (L21418-L21420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21418-L21420)

```diff
-         if (rr(or), this.updateVerticesData(Er.p.PositionKind, or, !1, !1), Wr) {
-           const rr = this.Lxr(),
-             Wr = this.getVerticesData(Er.p.NormalKind);
+         if (ff(If), this.updateVerticesData(uf.l.PositionKind, If, !1, !1), tf) {
+           const ff = this.abf(),
+             tf = this.getVerticesData(uf.l.NormalKind);
```

#### 1735. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21422` → after: `L21414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21414) · [Before (L21422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21422)

```diff
-           Br.c.ComputeNormals(or, rr, Wr), this.updateVerticesData(Er.p.NormalKind, Wr, !1, !1)
+           Xf.e.ComputeNormals(If, ff, tf), this.updateVerticesData(uf.l.NormalKind, tf, !1, !1)
```

#### 1736. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21430` → after: `L21422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21422) · [Before (L21430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21430)

```diff
-           Wr = this._geometry.copy(Nr.c.RandomId());
+           tf = this._geometry.copy(of.b.RandomId());
```

#### 1737. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21436` → after: `L21428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21428) · [Before (L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21436)

```diff
-         xr || (xr = new Nr.c(Nr.c.RandomId(), this.U_(), void 0, void 0, this)), xr.setIndexBuffer(rr, Wr, or, mr)
+         ef || (ef = new of.b(of.b.RandomId(), this.pW(), void 0, void 0, this)), ef.setIndexBuffer(ff, tf, If, bf)
```

#### 1738. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21444` → after: `L21436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21436) · [Before (L21444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21444)

```diff
-           const mr = new Br.c;
+           const bf = new Xf.e;
```

#### 1739. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21446-L21447` → after: `L21438-L21439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21438-L21439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21438-L21439) · [Before (L21446-L21447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21446-L21447)

```diff
-           const xr = this.U_();
-           new Nr.c(Nr.c.RandomId(), xr, mr, or, this, Wr)
+           const ef = this.pW();
+           new of.b(of.b.RandomId(), ef, bf, If, this, tf)
```

#### 1740. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21461` → after: `L21453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21453) · [Before (L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21461)

```diff
-         const xr = this.U_().pD();
+         const ef = this.pW().mC();
```

#### 1741. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21464` → after: `L21456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21456) · [Before (L21464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21464)

```diff
-           if (this._getRenderingFillMode(or) === Dr.d.WireFrameFillMode) Vr = rr._getLinesIndexBuffer(this.Lxr(), xr);
+           if (this._getRenderingFillMode(If) === Uf.b.WireFrameFillMode) Lf = ff._getLinesIndexBuffer(this.abf(), ef);
```

#### 1742. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21467` → after: `L21459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21459) · [Before (L21467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21467)

```diff
-           case Dr.d.PointFillMode:
+           case Uf.b.PointFillMode:
```

#### 1743. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21470-L21471` → after: `L21462-L21463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21462-L21463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21462-L21463) · [Before (L21470-L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21470-L21471)

```diff
-           case Dr.d.WireFrameFillMode:
-             Vr = rr._getLinesIndexBuffer(this.Lxr(), xr);
+           case Uf.b.WireFrameFillMode:
+             Lf = ff._getLinesIndexBuffer(this.abf(), ef);
```

#### 1744. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21474` → after: `L21466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21466) · [Before (L21474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21474)

```diff
-           case Dr.d.TriangleFillMode:
+           case Uf.b.TriangleFillMode:
```

#### 1745. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21494` → after: `L21486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21486) · [Before (L21494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21494)

```diff
-         const mr = this.U_().pD(),
+         const bf = this.pW().mC(),
```

#### 1746. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21497` → after: `L21489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21489) · [Before (L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21497)

```diff
-         return this._unIndexed && Wr !== Dr.d.WireFrameFillMode || Wr == Dr.d.PointFillMode ? mr.drawArraysType(Wr, rr.verticesStart, rr.verticesCount, this.forcedInstanceCount || or) : Wr == Dr.d.WireFrameFillMode ? mr.drawElementsType(Wr, 0, rr._linesIndexCount, this.forcedInst … [truncated]
+         return this._unIndexed && tf !== Uf.b.WireFrameFillMode || tf == Uf.b.PointFillMode ? bf.drawArraysType(tf, ff.verticesStart, ff.verticesCount, this.forcedInstanceCount || If) : tf == Uf.b.WireFrameFillMode ? bf.drawElementsType(tf, 0, ff._linesIndexCount, this.forcedInst … [truncated]
```

#### 1747. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21518` → after: `L21510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21510) · [Before (L21518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21518)

```diff
-         const mr = this.U_(),
+         const bf = this.pW(),
```

#### 1748. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21538` → after: `L21530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21530) · [Before (L21538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21538)

```diff
-           Nr = 0;
+           of = 0;
```

#### 1749. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21542` → after: `L21534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21534) · [Before (L21542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21542)

```diff
-         if (this._instanceDataStorage.manualUpdate || gr.isFrozen && !Dr) Nr = (Ur ? 1 : 0) + dr;
+         if (this._instanceDataStorage.manualUpdate || df.isFrozen && !Uf) of = (Cf ? 1 : 0) + Ef;
```

#### 1750. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21546-L21548` → after: `L21538-L21540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21538-L21540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21538-L21540) · [Before (L21546-L21548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21546-L21548)

```diff
-             this._scene.needsPreviousWorldMatrices && (gr.masterMeshPreviousWorldMatrix ? (gr.masterMeshPreviousWorldMatrix.copyToArray(Rr.instancesPreviousData, Br), gr.masterMeshPreviousWorldMatrix.f4(Wr)) : (gr.masterMeshPreviousWorldMatrix = Wr.clone(), gr.masterMeshPreviousW … [truncated]
-             const rr = Wr.uor();
-             Rr.instancesData[Br + 12] = rr[12] - zr.x, Rr.instancesData[Br + 13] = rr[13] - zr.y, Rr.instancesData[Br + 14] = rr[14] - zr.z, Br += 16, Nr++
+             this._scene.needsPreviousWorldMatrices && (df.masterMeshPreviousWorldMatrix ? (df.masterMeshPreviousWorldMatrix.copyToArray(af.instancesPreviousData, Xf), df.masterMeshPreviousWorldMatrix.Bx(tf)) : (df.masterMeshPreviousWorldMatrix = tf.clone(), df.masterMeshPreviousW … [truncated]
+             const ff = tf.Stf();
+             af.instancesData[Xf + 12] = ff[12] - wf.x, af.instancesData[Xf + 13] = ff[13] - wf.y, af.instancesData[Xf + 14] = ff[14] - wf.z, Xf += 16, of ++
```

#### 1751. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21551` → after: `L21543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21543) · [Before (L21551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21551)

```diff
-             if (ir.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && rr.Dmr()?.needAlphaBlendingForMesh(rr.getRenderingMesh())) {
+             if (Hf.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ff.EIf()?.needAlphaBlendingForMesh(ff.getRenderingMesh())) {
```

#### 1752. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21555` → after: `L21547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21547) · [Before (L21555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21555)

```diff
-                 or._distanceToCamera = Xr.j.Distance(or.p_().umr.centerWorld, rr)
+                 If._distanceToCamera = sf.o.Distance(If.FW().VIf.centerWorld, ff)
```

#### 1753. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21562-L21564` → after: `L21554-L21556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21554-L21556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21554-L21556) · [Before (L21562-L21564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21562-L21564)

```diff
-               or.copyToArray(Rr.instancesData, Br), this._scene.needsPreviousWorldMatrices && (Wr._previousWorldMatrix ? (Wr._previousWorldMatrix.copyToArray(Rr.instancesPreviousData, Br), Wr._previousWorldMatrix.f4(or)) : (Wr._previousWorldMatrix = or.clone(), Wr._previousWorldM … [truncated]
-               const mr = or.uor();
-               Rr.instancesData[Br + 12] = mr[12] - zr.x, Rr.instancesData[Br + 13] = mr[13] - zr.y, Rr.instancesData[Br + 14] = mr[14] - zr.z, Br += 16, Nr++
+               If.copyToArray(af.instancesData, Xf), this._scene.needsPreviousWorldMatrices && (tf._previousWorldMatrix ? (tf._previousWorldMatrix.copyToArray(af.instancesPreviousData, Xf), tf._previousWorldMatrix.Bx(If)) : (tf._previousWorldMatrix = If.clone(), tf._previousWorldM … [truncated]
+               const bf = If.Stf();
+               af.instancesData[Xf + 12] = bf[12] - wf.x, af.instancesData[Xf + 13] = bf[13] - wf.y, af.instancesData[Xf + 14] = bf[14] - wf.z, Xf += 16, of ++
```

#### 1754. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21570` → after: `L21562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21562) · [Before (L21570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21570)

```diff
-           if (nr && nr.dispose(), Sr && Sr.dispose(), nr = new Er.d(mr, Rr.instancesData, !0, 16, !1, !0), Rr.instancesBuffer = nr, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (Df && Df.dispose(), zf && zf.dispose(), Df = new uf.c(bf, af.instancesData, !0, 16, !1, !0), af.instancesBuffer = Df, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 1755. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21575` → after: `L21567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21567) · [Before (L21575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21575)

```diff
-               vertexArrayObjects: this.pD().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.mC().getCaps().vertexArrayObject ? {} : void 0
```

#### 1756. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21582-L21584` → after: `L21574-L21576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21574-L21576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21574-L21576) · [Before (L21582-L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21582-L21584)

```diff
-           rr.world0 = nr.createVertexBuffer("world0", 0, 4), rr.world1 = nr.createVertexBuffer("world1", 4, 4), rr.world2 = nr.createVertexBuffer("world2", 8, 4), rr.world3 = nr.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Sr = new Er.d(mr, Rr.i … [truncated]
-         } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (nr.updateDirectly(Rr.instancesData, 0, Nr), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate  … [truncated]
-         this._processInstancedBuffers(Zr, Ur), Vr && void 0 !== xr && (this.U_()._activeIndices.addCount(rr.indexCount * Nr, !1), mr._currentDrawContext && (mr._currentDrawContext.useInstancing = !0), this._bind(rr, Vr, xr), this._draw(rr, xr, Nr)), !this._scene.needsPreviousWorl … [truncated]
+           ff.world0 = Df.createVertexBuffer("world0", 0, 4), ff.world1 = Df.createVertexBuffer("world1", 4, 4), ff.world2 = Df.createVertexBuffer("world2", 8, 4), ff.world3 = Df.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (zf = new uf.c(bf, af.i … [truncated]
+         } else this._instanceDataStorage.isFrozen && !this._instanceDataStorage.forceMatrixUpdates || (Df.updateDirectly(af.instancesData, 0, of), !this._scene.needsPreviousWorldMatrices || this._instanceDataStorage.manualUpdate && !this._instanceDataStorage.previousManualUpdate  … [truncated]
+         this._processInstancedBuffers(nf, Cf), Lf && void 0 !== ef && (this.pW()._activeIndices.addCount(ff.indexCount * of, !1), bf._currentDrawContext && (bf._currentDrawContext.useInstancing = !0), this._bind(ff, Lf, ef), this._draw(ff, ef, of)), !this._scene.needsPreviousWorl … [truncated]
```

#### 1757. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21597` → after: `L21589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21589) · [Before (L21597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21597)

```diff
-         this.U_()._activeIndices.addCount(rr.indexCount * xr, !1), mr._currentDrawContext && (mr._currentDrawContext.useInstancing = !0), this._bind(rr, or, Wr), this._draw(rr, Wr, xr), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
+         this.pW()._activeIndices.addCount(ff.indexCount * ef, !1), bf._currentDrawContext && (bf._currentDrawContext.useInstancing = !0), this._bind(ff, If, tf), this._draw(ff, tf, ef), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
```

#### 1758. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21601-L21602` → after: `L21593-L21594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21593-L21594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21593-L21594) · [Before (L21601-L21602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21601-L21602)

```diff
-         const Rr = this.U_(),
-           gr = Rr.pD();
+         const af = this.pW(),
+           df = af.mC();
```

#### 1759. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21653-L21654` → after: `L21645-L21646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21645-L21646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21645-L21646) · [Before (L21653-L21654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21653-L21654)

```diff
-         if (this.Xw) {
-           for (let rr = 0; rr < this.Xw.length; rr++) this._getInstancesRenderList(rr);
+         if (this.sK) {
+           for (let ff = 0; ff < this.sK.length; ff++) this._getInstancesRenderList(ff);
```

#### 1760. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21667` → after: `L21659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21659) · [Before (L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21667)

```diff
-         const Vr = this._scene.pD(),
+         const Lf = this._scene.mC(),
```

#### 1761. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21671-L21672` → after: `L21663-L21664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21663-L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21663-L21664) · [Before (L21671-L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21671-L21672)

```diff
-           for (let dr = 0; dr < this.Xw.length; dr++) {
-             const rr = this.Xw[dr];
+           for (let Ef = 0; Ef < this.sK.length; Ef++) {
+             const ff = this.sK[Ef];
```

#### 1762. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21678-L21679` → after: `L21670-L21671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21670-L21671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21670-L21671) · [Before (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21678-L21679)

```diff
-         if (!this.Xw) return this;
-         for (const rr of this.Xw) this.render(rr, !1);
+         if (!this.sK) return this;
+         for (const ff of this.sK) this.render(ff, !1);
```

#### 1763. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21683-L21684` → after: `L21675-L21676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21675-L21676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21675-L21676) · [Before (L21683-L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21683-L21684)

```diff
-         const mr = this.U_(),
-           xr = mr.pD();
+         const bf = this.pW(),
+           ef = bf.mC();
```

#### 1764. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21699` → after: `L21691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21691) · [Before (L21699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21699)

```diff
-           Br = rr.Dmr();
+           Xf = ff.EIf();
```

#### 1765. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21715` → after: `L21707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21707) · [Before (L21715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21715)

```diff
-               xr.setAlphaMode(void 0 !== or ? or : 2, !1, Wr)
+               ef.setAlphaMode(void 0 !== If ? If : 2, !1, tf)
```

#### 1766. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21718-L21720` → after: `L21710-L21712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21710-L21712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21710-L21712) · [Before (L21718-L21720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21718-L21720)

```diff
-         let Nr;
-         Nr = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? rr._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
-         const Ur = Nr?.effect ?? null;
+         let of;
+         of = this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes ? ff._drawWrapper : this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();
+         const Cf = of?.effect ?? null;
```

#### 1767. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21724` → after: `L21716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21716) · [Before (L21724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21724)

```diff
-         if (!Nr || !Ur) return Xr && (Xr.maxZ = gr, mr.updateTransformMatrix(!0)), this;
+         if (!of || !Cf) return sf && (sf.maxZ = df, bf.updateTransformMatrix(!0)), this;
```

#### 1768. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21729` → after: `L21721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21721) · [Before (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21729)

```diff
-           Kr = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), rr < 0 && (Kr = Kr === Dr.d.ClockWiseSideOrientation ? Dr.d.CounterClockWiseSideOrientation : Dr.d.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = Kr
+           rf = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ff < 0 && (rf = rf === Uf.b.ClockWiseSideOrientation ? Uf.b.CounterClockWiseSideOrientation : Uf.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = rf
```

#### 1769. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21731` → after: `L21723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21723) · [Before (L21731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21731)

```diff
-         const Lr = this._internalMeshDataInfo._effectiveMaterial._preBind(Nr, this._internalMeshDataInfo._effectiveSideOrientation);
+         const Tf = this._internalMeshDataInfo._effectiveMaterial._preBind(of, this._internalMeshDataInfo._effectiveSideOrientation);
```

#### 1770. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21753` → after: `L21745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21745) · [Before (L21753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21753)

```diff
-         const xr = rr.Dmr();
+         const ef = ff.EIf();
```

#### 1771. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21764` → after: `L21756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21756) · [Before (L21764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21764)

```diff
-         if (void 0 !== gr && gr !== Ur.e.OCCLUSION_TYPE_NONE || !xr._canBindRunFollower(or, mr, this, rr, Zr)) return !1;
+         if (void 0 !== df && df !== Cf.b.OCCLUSION_TYPE_NONE || !ef._canBindRunFollower(If, bf, this, ff, nf)) return !1;
```

#### 1772. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21777-L21779` → after: `L21769-L21771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21769-L21771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21769-L21771) · [Before (L21777-L21779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21777-L21779)

```diff
-             for (let Nr = 0; Nr < xr.alphaModes.length; Nr++) {
-               const rr = xr.alphaModes[Nr];
-               mr.setAlphaMode(void 0 !== rr ? rr : 2, !1, Nr)
+             for (let of = 0; of < ef.alphaModes.length; of ++) {
+               const ff = ef.alphaModes[of];
+               bf.setAlphaMode(void 0 !== ff ? ff : 2, !1, of)
```

#### 1773. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21784` → after: `L21776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21776) · [Before (L21784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21784)

```diff
-           rr < 0 && (Wr = Wr === Dr.d.ClockWiseSideOrientation ? Dr.d.CounterClockWiseSideOrientation : Dr.d.ClockWiseSideOrientation), Rr._effectiveSideOrientation = Wr
+           ff < 0 && (tf = tf === Uf.b.ClockWiseSideOrientation ? Uf.b.CounterClockWiseSideOrientation : Uf.b.ClockWiseSideOrientation), af._effectiveSideOrientation = tf
```

#### 1774. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21791` → after: `L21783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21783) · [Before (L21791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21791)

```diff
-         this.isVerticesDataPresent(Er.p.MatricesWeightsKind) && (this.isVerticesDataPresent(Er.p.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
+         this.isVerticesDataPresent(uf.l.MatricesWeightsKind) && (this.isVerticesDataPresent(uf.l.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
```

#### 1775. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21794` → after: `L21786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21786) · [Before (L21794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21794)

```diff
-         const rr = this.getVerticesData(Er.p.MatricesWeightsKind),
+         const ff = this.getVerticesData(uf.l.MatricesWeightsKind),
```

#### 1776. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21804` → after: `L21796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21796) · [Before (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21804)

```diff
-         this.setVerticesData(Er.p.MatricesWeightsKind, rr)
+         this.setVerticesData(uf.l.MatricesWeightsKind, ff)
```

#### 1777. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21807-L21808` → after: `L21799-L21800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21799-L21800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21799-L21800) · [Before (L21807-L21808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21807-L21808)

```diff
-         const rr = this.getVerticesData(Er.p.MatricesWeightsExtraKind),
-           Wr = this.getVerticesData(Er.p.MatricesWeightsKind),
+         const ff = this.getVerticesData(uf.l.MatricesWeightsExtraKind),
+           tf = this.getVerticesData(uf.l.MatricesWeightsKind),
```

#### 1778. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21818` → after: `L21810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21810) · [Before (L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21818)

```diff
-         this.setVerticesData(Er.p.MatricesWeightsKind, Wr), this.setVerticesData(Er.p.MatricesWeightsKind, rr)
+         this.setVerticesData(uf.l.MatricesWeightsKind, tf), this.setVerticesData(uf.l.MatricesWeightsKind, ff)
```

#### 1779. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21821-L21822` → after: `L21813-L21814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21813-L21814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21813-L21814) · [Before (L21821-L21822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21821-L21822)

```diff
-         const rr = this.getVerticesData(Er.p.MatricesWeightsExtraKind),
-           Wr = this.getVerticesData(Er.p.MatricesWeightsKind);
+         const ff = this.getVerticesData(uf.l.MatricesWeightsExtraKind),
+           tf = this.getVerticesData(uf.l.MatricesWeightsKind);
```

#### 1780. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21826` → after: `L21818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21818) · [Before (L21826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21826)

```diff
-           Cn: "not skinned"
+           Vs: "not skinned"
```

#### 1781. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21853-L21854` → after: `L21845-L21846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21845-L21846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21845-L21846) · [Before (L21853-L21854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21853-L21854)

```diff
-           Xr = this.getVerticesData(Er.p.MatricesIndicesKind),
-           nr = this.getVerticesData(Er.p.MatricesIndicesExtraKind);
+           sf = this.getVerticesData(uf.l.MatricesIndicesKind),
+           Df = this.getVerticesData(uf.l.MatricesIndicesExtraKind);
```

#### 1782. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21864` → after: `L21856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21856) · [Before (L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21864)

```diff
-           Cn: "Number of Weights = " + or / 4 + "\nMaximum influences = " + Vr + "\nMissing Weights = " + xr + "\nNot Sorted = " + mr + "\nNot Normalized = " + Zr + "\nWeightCounts = [" + Rr + "]\nNumber of bones = " + gr + "\nBad Bone Indices = " + Sr
+           Vs: "Number of Weights = " + If / 4 + "\nMaximum influences = " + Lf + "\nMissing Weights = " + ef + "\nNot Sorted = " + bf + "\nNot Normalized = " + nf + "\nWeightCounts = [" + af + "]\nNumber of bones = " + df + "\nBad Bone Indices = " + zf
```

#### 1783. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21868` → after: `L21860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21860) · [Before (L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21868)

```diff
-         const rr = this.U_();
+         const ff = this.pW();
```

#### 1784. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21881` → after: `L21873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21873) · [Before (L21881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21881)

```diff
-             rr.removePendingData(this), rr.i4 || er.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${or}`)
+             ff.removePendingData(this), ff.XM || hf.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${If}`)
```

#### 1785. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21889` → after: `L21881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21881) · [Before (L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21889)

```diff
-         const Wr = this.U_().materials;
+         const tf = this.pW().materials;
```

#### 1786. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21893` → after: `L21885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21885) · [Before (L21893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21893)

```diff
-         const mr = this.U_().multiMaterials;
+         const bf = this.pW().multiMaterials;
```

#### 1787. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21903-L21904` → after: `L21895-L21896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21895-L21896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21895-L21896) · [Before (L21903-L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21903-L21904)

```diff
-         if (!this.isVerticesDataPresent(Er.p.PositionKind)) return this;
-         const Wr = this.Xw.splice(0);
+         if (!this.isVerticesDataPresent(uf.l.PositionKind)) return this;
+         const tf = this.sK.splice(0);
```

#### 1788. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21906-L21907` → after: `L21898-L21899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21898-L21899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21898-L21899) · [Before (L21906-L21907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21906-L21907)

```diff
-         let or = this.getVerticesData(Er.p.PositionKind);
-         const mr = Xr.j.Zero();
+         let If = this.getVerticesData(uf.l.PositionKind);
+         const bf = sf.o.Zero();
```

#### 1789. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21909-L21912` → after: `L21901-L21904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21901-L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21901-L21904) · [Before (L21909-L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21909-L21912)

```diff
-         for (xr = 0; xr < or.length; xr += 3) Xr.j.TransformCoordinatesFromFloatsToRef(or[xr], or[xr + 1], or[xr + 2], rr, mr).toArray(or, xr);
-         if (this.setVerticesData(Er.p.PositionKind, or, this.getVertexBuffer(Er.p.PositionKind).isUpdatable()), this.isVerticesDataPresent(Er.p.NormalKind)) {
-           for (or = this.getVerticesData(Er.p.NormalKind), xr = 0; xr < or.length; xr += 3) Xr.j.TransformNormalFromFloatsToRef(or[xr], or[xr + 1], or[xr + 2], rr, mr).normalize().toArray(or, xr);
-           this.setVerticesData(Er.p.NormalKind, or, this.getVertexBuffer(Er.p.NormalKind).isUpdatable())
+         for (ef = 0; ef < If.length; ef += 3) sf.o.TransformCoordinatesFromFloatsToRef(If[ef], If[ef + 1], If[ef + 2], ff, bf).toArray(If, ef);
+         if (this.setVerticesData(uf.l.PositionKind, If, this.getVertexBuffer(uf.l.PositionKind).isUpdatable()), this.isVerticesDataPresent(uf.l.NormalKind)) {
+           for (If = this.getVerticesData(uf.l.NormalKind), ef = 0; ef < If.length; ef += 3) sf.o.TransformNormalFromFloatsToRef(If[ef], If[ef + 1], If[ef + 2], ff, bf).normalize().toArray(If, ef);
+           this.setVerticesData(uf.l.NormalKind, If, this.getVertexBuffer(uf.l.NormalKind).isUpdatable())
```

#### 1790. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21914-L21916` → after: `L21906-L21908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21906-L21908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21906-L21908) · [Before (L21914-L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21914-L21916)

```diff
-         if (this.isVerticesDataPresent(Er.p.TangentKind)) {
-           for (or = this.getVerticesData(Er.p.TangentKind), xr = 0; xr < or.length; xr += 4) Xr.j.TransformNormalFromFloatsToRef(or[xr], or[xr + 1], or[xr + 2], rr, mr).normalize().toArray(or, xr);
-           this.setVerticesData(Er.p.TangentKind, or, this.getVertexBuffer(Er.p.TangentKind).isUpdatable())
+         if (this.isVerticesDataPresent(uf.l.TangentKind)) {
+           for (If = this.getVerticesData(uf.l.TangentKind), ef = 0; ef < If.length; ef += 4) sf.o.TransformNormalFromFloatsToRef(If[ef], If[ef + 1], If[ef + 2], ff, bf).normalize().toArray(If, ef);
+           this.setVerticesData(uf.l.TangentKind, If, this.getVertexBuffer(uf.l.TangentKind).isUpdatable())
```

#### 1791. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21918` → after: `L21910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21910) · [Before (L21918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21918)

```diff
-         return rr.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.Xw = Wr, this
+         return ff.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.sK = tf, this
```

#### 1792. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21940` → after: `L21932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21932) · [Before (L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21940)

```diff
-           return yr.source = this, yr.doNotCloneChildren = or.doNotCloneChildren, yr.clonePhysicsImpostor = or.clonePhysicsImpostor, yr.cloneThinInstances = or.cloneThinInstances, new ir(rr, this.U_(), yr)
+           return Ff.source = this, Ff.doNotCloneChildren = If.doNotCloneChildren, Ff.clonePhysicsImpostor = If.clonePhysicsImpostor, Ff.cloneThinInstances = If.cloneThinInstances, new Hf(ff, this.pW(), Ff)
```

#### 1793. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21942` → after: `L21934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21934) · [Before (L21942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21942)

```diff
-         return new ir(rr, this.U_(), Wr, this, or, mr)
+         return new Hf(ff, this.pW(), tf, this, If, bf)
```

#### 1794. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21956` → after: `L21948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21948) · [Before (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21956)

```diff
-           const rr = this.U_().meshes;
+           const ff = this.pW().meshes;
```

#### 1795. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21970-L21971` → after: `L21962-L21963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21962-L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21962-L21963) · [Before (L21970-L21971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21970-L21971)

```diff
-         const gr = this.U_();
-         return (0, Vr.k)(rr, (rr => {
+         const df = this.pW();
+         return (0, Lf.r)(ff, (ff => {
```

#### 1796. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21974` → after: `L21966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21966) · [Before (L21974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21974)

```diff
-             gr = this.pD().createCanvas(Vr, Rr).getContext("2d");
+             df = this.mC().createCanvas(Lf, af).getContext("2d");
```

#### 1797. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21982-L21989` → after: `L21974-L21980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21974-L21980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21974-L21980) · [Before (L21982-L21989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21982-L21989)

```diff
-         if (!this.isVerticesDataPresent(Er.p.PositionKind) || !this.isVerticesDataPresent(Er.p.NormalKind) || !this.isVerticesDataPresent(Er.p.UVKind)) return er.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
-         const Rr = this.getVerticesData(Er.p.PositionKind, !0, !0),
-           gr = this.getVerticesData(Er.p.NormalKind),
-           nr = this.getVerticesData(Er.p.UVKind);
-         let Sr = Xr.j.Zero();
-         const Nr = Xr.j.Zero(),
-           Ur = Xr.i.Zero();
-         Vr = Vr || Xr.i.Zero(), Zr = Zr || new Xr.i(1, 1);
+         if (!this.isVerticesDataPresent(uf.l.PositionKind) || !this.isVerticesDataPresent(uf.l.NormalKind) || !this.isVerticesDataPresent(uf.l.UVKind)) return hf.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
+         const af = this.getVerticesData(uf.l.PositionKind, !0, !0),
+           df = this.getVerticesData(uf.l.NormalKind),
+           Df = this.getVerticesData(uf.l.UVKind);
+         let zf = sf.o.Zero();
+         const of = sf.o.Zero(), Cf = sf.m.Zero();
+         Lf = Lf || sf.m.Zero(), nf = nf || new sf.m(1, 1);
```

#### 1798. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21991` → after: `L21982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21982) · [Before (L21991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21991)

```diff
-           Xr.j.FromArrayToRef(Rr, Er, Sr), Xr.j.FromArrayToRef(gr, Er, Nr), Xr.i.FromArrayToRef(nr, Er / 3 * 2, Ur);
+           sf.o.FromArrayToRef(af, uf, zf), sf.o.FromArrayToRef(df, uf, of), sf.m.FromArrayToRef(Df, uf / 3 * 2, Cf);
```

#### 1799. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21994` → after: `L21985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21985) · [Before (L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21994)

```diff
-           Nr.normalize(), Nr.scaleInPlace(mr + (xr - mr) * Br), Sr = Sr.add(Nr), Sr.toArray(Rr, Er)
+           of.normalize(), of.scaleInPlace(bf + (ef - bf) * Xf), zf = zf.add(of), zf.toArray(af, uf)
```

#### 1800. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L21996` → after: `L21987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21987) · [Before (L21996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L21996)

```diff
-         return Br.c.ComputeNormals(Rr, this.Lxr(), gr), dr ? (this.setVerticesData(Er.p.PositionKind, Rr), this.setVerticesData(Er.p.NormalKind, gr), this.setVerticesData(Er.p.UVKind, nr)) : (this.updateVerticesData(Er.p.PositionKind, Rr), this.updateVerticesData(Er.p.NormalKind, … [truncated]
+         return Xf.e.ComputeNormals(af, this.abf(), df), Ef ? (this.setVerticesData(uf.l.PositionKind, af), this.setVerticesData(uf.l.NormalKind, df), this.setVerticesData(uf.l.UVKind, Df)) : (this.updateVerticesData(uf.l.PositionKind, af), this.updateVerticesData(uf.l.NormalKind, … [truncated]
```

#### 1801. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22003-L22005` → after: `L21994-L21996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21994-L21996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21994-L21996) · [Before (L22003-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22003-L22005)

```diff
-           const Zr = Xr.j.FromArray(Wr, 3 * rr[Vr]),
-             dr = Xr.j.FromArray(Wr, 3 * rr[Vr + 1]),
-             Rr = Xr.j.FromArray(Wr, 3 * rr[Vr + 2]),
+           const nf = sf.o.FromArray(tf, 3 * ff[Lf]),
+             Ef = sf.o.FromArray(tf, 3 * ff[Lf + 1]),
+             af = sf.o.FromArray(tf, 3 * ff[Lf + 2]),
```

#### 1802. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22008` → after: `L21999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R21999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L21999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L21999) · [Before (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22008)

```diff
-             Sr = Xr.j.Normalize(Xr.j.Cross(gr, nr));
+             zf = sf.o.Normalize(sf.o.Cross(df, Df));
```

#### 1803. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22017` → after: `L22008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22008) · [Before (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22017)

```diff
-           or = this.Lxr(!1, !0),
+           If = this.abf(!1, !0),
```

#### 1804. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22026-L22027` → after: `L22017-L22018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22017-L22018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22017-L22018) · [Before (L22026-L22027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22026-L22027)

```diff
-           Vr = this.p_(),
-           Zr = this.geometry ? this.Xw.slice(0) : [];
+           Lf = this.FW(),
+           nf = this.geometry ? this.sK.slice(0) : [];
```

#### 1805. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22032-L22034` → after: `L22023-L22025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22023-L22025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22023-L22025) · [Before (L22032-L22034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22032-L22034)

```diff
-           if (rr && dr === Er.p.NormalKind) {
-             const rr = this._getFlattenedNormals(or, mr[Er.p.PositionKind]);
-             this.setVerticesData(Er.p.NormalKind, rr, Wr.isUpdatable(), Vr)
+           if (ff && Ef === uf.l.NormalKind) {
+             const ff = this._getFlattenedNormals(If, bf[uf.l.PositionKind]);
+             this.setVerticesData(uf.l.NormalKind, ff, tf.isUpdatable(), Lf)
```

#### 1806. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22041` → after: `L22032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22032) · [Before (L22041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22041)

```diff
-             mr.hxr(xr(Vr, 3));
+             bf.Ubf(ef(Lf, 3));
```

#### 1807. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22056` → after: `L22047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22047) · [Before (L22056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22056)

```diff
-           const rr = dr.p_();
+           const ff = Ef.FW();
```

#### 1808. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22069` → after: `L22060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22060) · [Before (L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22069)

```diff
-         const Wr = Br.c.ExtractFromMesh(this);
+         const tf = Xf.e.ExtractFromMesh(this);
```

#### 1809. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22071` → after: `L22062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22062) · [Before (L22071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22071)

```diff
-         if (rr && this.isVerticesDataPresent(Er.p.NormalKind) && Wr.normals) {
+         if (ff && this.isVerticesDataPresent(uf.l.NormalKind) && tf.normals) {
```

#### 1810. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22073` → after: `L22064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22064) · [Before (L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22073)

```diff
-           this.setVerticesData(Er.p.NormalKind, Wr.normals, this.isVertexBufferUpdatable(Er.p.NormalKind))
+           this.setVerticesData(uf.l.NormalKind, tf.normals, this.isVertexBufferUpdatable(uf.l.NormalKind))
```

#### 1811. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22078` → after: `L22069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22069) · [Before (L22078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22078)

```diff
-           this.setIndices(Wr.indices, null, this.isVertexBufferUpdatable(Er.p.PositionKind), !0)
+           this.setIndices(tf.indices, null, this.isVertexBufferUpdatable(uf.l.PositionKind), !0)
```

#### 1812. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22084` → after: `L22075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22075) · [Before (L22084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22084)

```diff
-         const Wr = Br.c.ExtractFromMesh(this),
+         const tf = Xf.e.ExtractFromMesh(this),
```

#### 1813. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22095-L22098` → after: `L22086-L22089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22086-L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22086-L22089) · [Before (L22095-L22098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22095-L22098)

```diff
-           const nr = new Xr.j(0, 0, 0),
-             Sr = new Xr.j(0, 0, 0),
-             Br = new Xr.i(0, 0),
-             Nr = [],
+           const Df = new sf.o(0, 0, 0),
+             zf = new sf.o(0, 0, 0),
+             Xf = new sf.m(0, 0),
+             of = [],
```

#### 1814. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22116` → after: `L22107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22107) · [Before (L22116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22116)

```diff
-             dr[Zr] = zr[or[rr + 1]][or[rr + 2]], Nr.push(dr[0][0], dr[1][0], dr[1][1]);
+             Ef[nf] = wf[If[ff + 1]][If[ff + 2]], of.push(Ef[0][0], Ef[1][0], Ef[1][1]);
```

#### 1815. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22119-L22120` → after: `L22110-L22111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22110-L22111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22110-L22111) · [Before (L22119-L22120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22119-L22120)

```diff
-               for (Wr = 0; Wr < rr; Wr++) Nr.push(dr[rr][Wr], dr[rr + 1][Wr], dr[rr + 1][Wr + 1]), Nr.push(dr[rr][Wr], dr[rr + 1][Wr + 1], dr[rr][Wr + 1]);
-               Nr.push(dr[rr][Wr], dr[rr + 1][Wr], dr[rr + 1][Wr + 1])
+               for (tf = 0; tf < ff; tf++) of.push(Ef[ff][tf], Ef[ff + 1][tf], Ef[ff + 1][tf + 1]), of.push(Ef[ff][tf], Ef[ff + 1][tf + 1], Ef[ff][tf + 1]);
+               of.push(Ef[ff][tf], Ef[ff + 1][tf], Ef[ff + 1][tf + 1])
```

#### 1816. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22123` → after: `L22114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22114) · [Before (L22123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22123)

```diff
-           Wr.indices = Nr, Wr.applyToMesh(this, this.isVertexBufferUpdatable(Er.p.PositionKind))
+           tf.indices = of, tf.applyToMesh(this, this.isVertexBufferUpdatable(uf.l.PositionKind))
```

#### 1817. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22127` → after: `L22118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22118) · [Before (L22127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22127)

```diff
-         const rr = Br.c.ExtractFromMesh(this),
+         const ff = Xf.e.ExtractFromMesh(this),
```

#### 1818. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22142` → after: `L22133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22133) · [Before (L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22142)

```diff
-             Nr = [],
+             of = [],
```

#### 1819. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22165` → after: `L22156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22156) · [Before (L22165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22165)

```diff
-                     for (let Wr = 0; Wr < 4; Wr++) Nr.push(Vr[4 * Qr[rr] + Wr]);
+                     for (let tf = 0; tf < 4; tf++) of.push(Lf[4 * kf[ff] + tf]);
```

#### 1820. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22177` → after: `L22168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22168) · [Before (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22177)

```diff
-           Br.c.ComputeNormals(gr, Xr, Fr), rr.positions = gr, rr.indices = Xr, rr.normals = Fr, null !== Wr && void 0 !== Wr && (rr.uvs = nr), null !== xr && void 0 !== xr && (rr.colors = Sr), null !== Vr && void 0 !== Vr && (rr.matricesIndices = Nr), null !== Zr && void 0 !== Zr … [truncated]
+           Xf.e.ComputeNormals(df, sf, Kf), ff.positions = df, ff.indices = sf, ff.normals = Kf, null !== tf && void 0 !== tf && (ff.uvs = Df), null !== ef && void 0 !== ef && (ff.colors = zf), null !== Lf && void 0 !== Lf && (ff.matricesIndices = of), null !== nf && void 0 !== nf … [truncated]
```

#### 1821. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22181` → after: `L22172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22172) · [Before (L22181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22181)

```diff
-         throw (0, vr.j)("InstancedMesh")
+         throw (0, Nf.h)("InstancedMesh")
```

#### 1822. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22184` → after: `L22175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22175) · [Before (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22184)

```diff
-         throw (0, vr.j)("PhysicsImpostor")
+         throw (0, Nf.h)("PhysicsImpostor")
```

#### 1823. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22197-L22198` → after: `L22188-L22189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22188-L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22188-L22189) · [Before (L22197-L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22197-L22198)

```diff
-         const Wr = this.Lxr(),
-           or = this.getVerticesData(Er.p.PositionKind);
+         const tf = this.abf(),
+           If = this.getVerticesData(uf.l.PositionKind);
```

#### 1824. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22201` → after: `L22192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22192) · [Before (L22201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22201)

```diff
-         for (let xr = 0; xr < or.length; xr += 3) mr.push(Xr.j.FromArray(or, xr));
+         for (let ef = 0; ef < If.length; ef += 3) bf.push(sf.o.FromArray(If, ef));
```

#### 1825. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22203` → after: `L22194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22194) · [Before (L22203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22203)

```diff
-         return xr.d.SyncAsyncForLoop(mr.length, 40, (rr => {
+         return ef.c.SyncAsyncForLoop(bf.length, 40, (ff => {
```

#### 1826. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22215-L22216` → after: `L22206-L22207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22206-L22207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22206-L22207) · [Before (L22215-L22216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22215-L22216)

```diff
-           const or = this.Xw.slice(0);
-           this.setIndices(Wr), this.Xw = or, rr && rr(this)
+           const If = this.sK.slice(0);
+           this.setIndices(tf), this.sK = If, ff && ff(this)
```

#### 1827. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22221` → after: `L22212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22212) · [Before (L22221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22221)

```diff
-         rr.name = this.name, rr.id = this.id, rr.uniqueId = this.uniqueId, rr.type = this.getClassName(), dr.e && dr.e.HasTags(this) && (rr.tags = dr.e.GetTags(this)), rr.position = this.position.uor(), this.rotationQuaternion ? rr.rotationQuaternion = this.rotationQuaternion.uor … [truncated]
+         ff.name = this.name, ff.id = this.id, ff.uniqueId = this.uniqueId, ff.type = this.getClassName(), Ef.c && Ef.c.HasTags(this) && (ff.tags = Ef.c.GetTags(this)), ff.position = this.position.Stf(), this.rotationQuaternion ? ff.rotationQuaternion = this.rotationQuaternion.Stf … [truncated]
```

#### 1828. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22223-L22227` → after: `L22214-L22218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22214-L22218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22214-L22218) · [Before (L22223-L22227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22223-L22227)

```diff
-         if (Wr && this.Xw) {
-           rr.geometryUniqueId = Wr.uniqueId, rr.geometryId = Wr.id, rr.Xw = [];
-           for (let Wr = 0; Wr < this.Xw.length; Wr++) {
-             const or = this.Xw[Wr];
-             rr.Xw.push({
+         if (tf && this.sK) {
+           ff.geometryUniqueId = tf.uniqueId, ff.geometryId = tf.id, ff.sK = [];
+           for (let tf = 0; tf < this.sK.length; tf++) {
+             const If = this.sK[tf];
+             ff.sK.push({
```

#### 1829. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22236` → after: `L22227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22227) · [Before (L22236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22236)

```diff
-         if (this.material ? this.material.doNotSerialize || (rr.materialUniqueId = this.material.uniqueId, rr.materialId = this.material.id) : (this.material = null, rr.materialUniqueId = this._scene.defaultMaterial.uniqueId, rr.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+         if (this.material ? this.material.doNotSerialize || (ff.materialUniqueId = this.material.uniqueId, ff.materialId = this.material.id) : (this.material = null, ff.materialUniqueId = this._scene.defaultMaterial.uniqueId, ff.materialId = this._scene.defaultMaterial.id), this. … [truncated]
```

#### 1830. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22238` → after: `L22229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22229) · [Before (L22238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22238)

```diff
-           Wr && (rr.physicsMass = Wr.getParam("nn"), rr.physicsFriction = Wr.getParam("friction"), rr.physicsRestitution = Wr.getParam("nn"), rr.physicsImpostor = Wr.type)
+           tf && (ff.physicsMass = tf.getParam("Cs"), ff.physicsFriction = tf.getParam("friction"), ff.physicsRestitution = tf.getParam("Cs"), ff.physicsImpostor = tf.type)
```

#### 1831. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22249` → after: `L22240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22240) · [Before (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22249)

```diff
-             nH: Wr.nH,
+             Uy: tf.Uy,
```

#### 1832. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22251-L22252` → after: `L22242-L22243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22242-L22243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22242-L22243) · [Before (L22251-L22252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22251-L22252)

```diff
-             position: Wr.position.uor(),
-             un: Wr.un.uor()
+             position: tf.position.Stf(),
+             ps: tf.ps.Stf()
```

#### 1833. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22254` → after: `L22245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22245) · [Before (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22254)

```diff
-           if (Wr.parent && Wr.parent._serializeAsParent(mr), Wr.rotationQuaternion ? mr.rotationQuaternion = Wr.rotationQuaternion.uor() : Wr.rotation && (mr.rotation = Wr.rotation.uor()), this.U_()._getComponent(Mr.b.NAME_PHYSICSENGINE)) {
+           if (tf.parent && tf.parent._serializeAsParent(bf), tf.rotationQuaternion ? bf.rotationQuaternion = tf.rotationQuaternion.Stf() : tf.rotation && (bf.rotation = tf.rotation.Stf()), this.pW()._getComponent(Gf.c.NAME_PHYSICSENGINE)) {
```

#### 1834. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22256` → after: `L22247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22247) · [Before (L22256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22256)

```diff
-             rr && (mr.physicsMass = rr.getParam("nn"), mr.physicsFriction = rr.getParam("friction"), mr.physicsRestitution = rr.getParam("nn"), mr.physicsImpostor = rr.type)
+             ff && (bf.physicsMass = ff.getParam("Cs"), bf.physicsFriction = ff.getParam("friction"), bf.physicsRestitution = ff.getParam("Cs"), bf.physicsImpostor = ff.type)
```

#### 1835. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22258` → after: `L22249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22249) · [Before (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22258)

```diff
-           Wr.metadata && (mr.metadata = Wr.metadata), Wr.actionManager && (mr.actions = Wr.actionManager.serialize(Wr.name)), rr.instances.push(mr), tr.c.AppendSerializedAnimations(Wr, mr), mr.zS = Wr.serializeAnimationRanges()
+           tf.metadata && (bf.metadata = tf.metadata), tf.actionManager && (bf.actions = tf.actionManager.serialize(tf.name)), ff.instances.push(bf), mf.e.AppendSerializedAnimations(tf, bf), bf.zD = tf.serializeAnimationRanges()
```

#### 1836. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22264` → after: `L22255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22255) · [Before (L22264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22264)

```diff
-             enablePicking: this.cxr
+             enablePicking: this.Jbf
```

#### 1837. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22274` → after: `L22265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22265) · [Before (L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22274)

```diff
-         return tr.c.AppendSerializedAnimations(this, rr), rr.zS = this.serializeAnimationRanges(), rr.layerMask = this.layerMask, rr.alphaIndex = this.alphaIndex, rr.hasVertexAlpha = this.hasVertexAlpha, rr.overlayAlpha = this.overlayAlpha, rr.overlayColor = this.overlayColor.uor … [truncated]
+         return mf.e.AppendSerializedAnimations(this, ff), ff.zD = this.serializeAnimationRanges(), ff.layerMask = this.layerMask, ff.alphaIndex = this.alphaIndex, ff.hasVertexAlpha = this.hasVertexAlpha, ff.overlayAlpha = this.overlayAlpha, ff.overlayColor = this.overlayColor.Stf … [truncated]
```

#### 1838. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22287` → after: `L22278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22278) · [Before (L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22287)

```diff
-             this.geometry.setVerticesData(Er.p.PositionKind + Wr, mr, !1, 3);
+             this.geometry.setVerticesData(uf.l.PositionKind + tf, bf, !1, 3);
```

#### 1839. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22289` → after: `L22280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22280) · [Before (L22289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22289)

```diff
-             xr && this.geometry.setVerticesData(Er.p.NormalKind + Wr, xr, !1, 3);
+             ef && this.geometry.setVerticesData(uf.l.NormalKind + tf, ef, !1, 3);
```

#### 1840. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22291` → after: `L22282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22282) · [Before (L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22291)

```diff
-             Vr && this.geometry.setVerticesData(Er.p.TangentKind + Wr, Vr, !1, 3);
+             Lf && this.geometry.setVerticesData(uf.l.TangentKind + tf, Lf, !1, 3);
```

#### 1841. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22293` → after: `L22284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22284) · [Before (L22293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22293)

```diff
-             Zr && this.geometry.setVerticesData(Er.p.UVKind + "_" + Wr, Zr, !1, 2);
+             nf && this.geometry.setVerticesData(uf.l.UVKind + "_" + tf, nf, !1, 2);
```

#### 1842. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22295` → after: `L22286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22286) · [Before (L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22295)

```diff
-             dr && this.geometry.setVerticesData(Er.p.UV2Kind + "_" + Wr, dr, !1, 2);
+             Ef && this.geometry.setVerticesData(uf.l.UV2Kind + "_" + tf, Ef, !1, 2);
```

#### 1843. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22297` → after: `L22288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22288) · [Before (L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22297)

```diff
-             Rr && this.geometry.setVerticesData(Er.p.ColorKind + Wr, Rr, !1, 4)
+             af && this.geometry.setVerticesData(uf.l.ColorKind + tf, af, !1, 4)
```

#### 1844. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22301` → after: `L22292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22292) · [Before (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22301)

```diff
-           for (; this.geometry.isVerticesDataPresent(Er.p.PositionKind + rr);) this.geometry.removeVerticesData(Er.p.PositionKind + rr), this.geometry.isVerticesDataPresent(Er.p.NormalKind + rr) && this.geometry.removeVerticesData(Er.p.NormalKind + rr), this.geometry.isVerticesDa … [truncated]
+           for (; this.geometry.isVerticesDataPresent(uf.l.PositionKind + ff);) this.geometry.removeVerticesData(uf.l.PositionKind + ff), this.geometry.isVerticesDataPresent(uf.l.NormalKind + ff) && this.geometry.removeVerticesData(uf.l.NormalKind + ff), this.geometry.isVerticesDa … [truncated]
```

#### 1845. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22306` → after: `L22297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22297) · [Before (L22306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22306)

```diff
-         if (rr.type && "LinesMesh" === rr.type ? mr = ir._LinesMeshParser(rr, Wr) : rr.type && "GroundMesh" === rr.type ? mr = ir._GroundMeshParser(rr, Wr) : rr.type && "GoldbergMesh" === rr.type ? mr = ir._GoldbergMeshParser(rr, Wr) : rr.type && "GreasedLineMesh" === rr.type ? m … [truncated]
+         if (ff.type && "LinesMesh" === ff.type ? bf = Hf._LinesMeshParser(ff, tf) : ff.type && "GroundMesh" === ff.type ? bf = Hf._GroundMeshParser(ff, tf) : ff.type && "GoldbergMesh" === ff.type ? bf = Hf._GoldbergMeshParser(ff, tf) : ff.type && "GreasedLineMesh" === ff.type ? b … [truncated]
```

#### 1846. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22309` → after: `L22300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22300) · [Before (L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22309)

```diff
-               xr = (0, Ir.d)("BABYLON.Animation");
+               ef = (0, vf.b)("BABYLON.Animation");
```

#### 1847. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22312` → after: `L22303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22303) · [Before (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22312)

```diff
-           Sr.e.ParseAnimationRanges(mr, rr, Wr)
+           zf.d.ParseAnimationRanges(bf, ff, tf)
```

#### 1848. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22322` → after: `L22313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22313) · [Before (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22322)

```diff
-             if (or.id && (xr.id = or.id), dr.e && (or.tags ? dr.e.AddTagsTo(xr, or.tags) : dr.e.AddTagsTo(xr, rr.tags)), xr.position = Xr.j.FromArray(or.position), void 0 !== or.metadata && (xr.metadata = or.metadata), void 0 !== or.parentId && (xr._waitingParentId = or.parentId) … [truncated]
+             if (If.id && (ef.id = If.id), Ef.c && (If.tags ? Ef.c.AddTagsTo(ef, If.tags) : Ef.c.AddTagsTo(ef, ff.tags)), ef.position = sf.o.FromArray(If.position), void 0 !== If.metadata && (ef.metadata = If.metadata), void 0 !== If.parentId && (ef._waitingParentId = If.parentId) … [truncated]
```

#### 1849. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22325` → after: `L22316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22316) · [Before (L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22325)

```diff
-                   mr = (0, Ir.d)("BABYLON.Animation");
+                   bf = (0, vf.b)("BABYLON.Animation");
```

#### 1850. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22328` → after: `L22319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22319) · [Before (L22328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22328)

```diff
-               Sr.e.ParseAnimationRanges(xr, or, Wr), or.autoAnimate && Wr.beginAnimation(xr, or.autoAnimateFrom, or.autoAnimateTo, or.autoAnimateLoop, or.autoAnimateSpeed || 1)
+               zf.d.ParseAnimationRanges(ef, If, tf), If.autoAnimate && tf.beginAnimation(ef, If.autoAnimateFrom, If.autoAnimateTo, If.autoAnimateLoop, If.autoAnimateSpeed || 1)
```

#### 1851. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22333` → after: `L22324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22324) · [Before (L22333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22333)

```diff
-           if (mr.cxr = !!Wr.enablePicking, Wr.matrixData ? (mr.DH("matrix", new Float32Array(Wr.matrixData), 16, !1), mr._thinInstanceDataStorage.matrixBufferSize = Wr.matrixBufferSize, mr._thinInstanceDataStorage.instancesCount = Wr.instancesCount) : mr._thinInstanceDataStorage. … [truncated]
+           if (bf.Jbf = !!tf.enablePicking, tf.matrixData ? (bf.Sy("matrix", new Float32Array(tf.matrixData), 16, !1), bf._thinInstanceDataStorage.matrixBufferSize = tf.matrixBufferSize, bf._thinInstanceDataStorage.instancesCount = tf.instancesCount) : bf._thinInstanceDataStorage. … [truncated]
```

#### 1852. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22335` → after: `L22326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22326) · [Before (L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22335)

```diff
-             for (const rr in Wr.data) mr.DH(rr, new Float32Array(Wr.data[rr]), Wr.strides[rr], !1), mr._userThinInstanceBuffersStorage.sizes[rr] = Wr.sizes[rr]
+             for (const ff in tf.data) bf.Sy(ff, new Float32Array(tf.data[ff]), tf.strides[ff], !1), bf._userThinInstanceBuffersStorage.sizes[ff] = tf.sizes[ff]
```

#### 1853. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22343` → after: `L22334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22334) · [Before (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22343)

```diff
-           const Wr = this.getVerticesData(Er.p.PositionKind);
+           const tf = this.getVerticesData(uf.l.PositionKind);
```

#### 1854. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22345` → after: `L22336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22336) · [Before (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22345)

```diff
-           rr._sourcePositions = new Float32Array(Wr), this.isVertexBufferUpdatable(Er.p.PositionKind) || this.setVerticesData(Er.p.PositionKind, Wr, !0)
+           ff._sourcePositions = new Float32Array(tf), this.isVertexBufferUpdatable(uf.l.PositionKind) || this.setVerticesData(uf.l.PositionKind, tf, !0)
```

#### 1855. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22352` → after: `L22343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22343) · [Before (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22352)

```diff
-           const Wr = this.getVerticesData(Er.p.NormalKind);
+           const tf = this.getVerticesData(uf.l.NormalKind);
```

#### 1856. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22354` → after: `L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22345) · [Before (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22354)

```diff
-           rr._sourceNormals = new Float32Array(Wr), this.isVertexBufferUpdatable(Er.p.NormalKind) || this.setVerticesData(Er.p.NormalKind, Wr, !0)
+           ff._sourceNormals = new Float32Array(tf), this.isVertexBufferUpdatable(uf.l.NormalKind) || this.setVerticesData(uf.l.NormalKind, tf, !0)
```

#### 1857. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22360-L22364` → after: `L22351-L22355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22351-L22355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22351-L22355) · [Before (L22360-L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22360-L22364)

```diff
-         if (this.geometry._softwareSkinningFrameId == this.U_().getFrameId()) return this;
-         if (this.geometry._softwareSkinningFrameId = this.U_().getFrameId(), !this.isVerticesDataPresent(Er.p.PositionKind)) return this;
-         if (!this.isVerticesDataPresent(Er.p.MatricesIndicesKind)) return this;
-         if (!this.isVerticesDataPresent(Er.p.MatricesWeightsKind)) return this;
-         const Wr = this.isVerticesDataPresent(Er.p.NormalKind),
+         if (this.geometry._softwareSkinningFrameId == this.pW().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.pW().getFrameId(), !this.isVerticesDataPresent(uf.l.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(uf.l.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(uf.l.MatricesWeightsKind)) return this;
+         const tf = this.isVerticesDataPresent(uf.l.NormalKind),
```

#### 1858. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22367-L22368` → after: `L22358-L22359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22358-L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22358-L22359) · [Before (L22367-L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22367-L22368)

```diff
-           const rr = this.Xw.slice();
-           this.setPositionsForCPUSkinning(), this.Xw = rr
+           const ff = this.sK.slice();
+           this.setPositionsForCPUSkinning(), this.sK = ff
```

#### 1859. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22371` → after: `L22362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22362) · [Before (L22371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22371)

```diff
-         let mr = this.getVerticesData(Er.p.PositionKind);
+         let bf = this.getVerticesData(uf.l.PositionKind);
```

#### 1860. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22374` → after: `L22365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22365) · [Before (L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22374)

```diff
-         let xr = this.getVerticesData(Er.p.NormalKind);
+         let ef = this.getVerticesData(uf.l.NormalKind);
```

#### 1861. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22379-L22380` → after: `L22370-L22371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22370-L22371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22370-L22371) · [Before (L22379-L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22379-L22380)

```diff
-         const Vr = this.getVerticesData(Er.p.MatricesIndicesKind),
-           Zr = this.getVerticesData(Er.p.MatricesWeightsKind);
+         const Lf = this.getVerticesData(uf.l.MatricesIndicesKind),
+           nf = this.getVerticesData(uf.l.MatricesWeightsKind);
```

#### 1862. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22383-L22384` → after: `L22374-L22375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22374-L22375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22374-L22375) · [Before (L22383-L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22383-L22384)

```diff
-           Rr = dr ? this.getVerticesData(Er.p.MatricesIndicesExtraKind) : null,
-           gr = dr ? this.getVerticesData(Er.p.MatricesWeightsExtraKind) : null,
+           af = Ef ? this.getVerticesData(uf.l.MatricesIndicesExtraKind) : null,
+           df = Ef ? this.getVerticesData(uf.l.MatricesWeightsExtraKind) : null,
```

#### 1863. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22386-L22388` → after: `L22377-L22379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22377-L22379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22377-L22379) · [Before (L22386-L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22386-L22388)

```diff
-           Sr = Xr.j.Zero(),
-           Br = new Xr.b,
-           Nr = new Xr.b;
+           zf = sf.o.Zero(),
+           Xf = new sf.e,
+           of = new sf.e;
```

#### 1864. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22392` → after: `L22383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22383) · [Before (L22392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22392)

```diff
-           for (Ur = 0; Ur < 4; Ur++) rr = Zr[zr + Ur], rr > 0 && (Xr.b.FromFloat32ArrayToRefScaled(nr, Math.floor(16 * Vr[zr + Ur]), rr, Nr), Br.addToSelf(Nr));
+           for (Cf = 0; Cf < 4; Cf++) ff = nf[wf + Cf], ff > 0 && (sf.e.FromFloat32ArrayToRefScaled(Df, Math.floor(16 * Lf[wf + Cf]), ff, of), Xf.addToSelf(of));
```

#### 1865. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22394-L22395` → after: `L22385-L22386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22385-L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22385-L22386) · [Before (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22394-L22395)

```diff
-             for (Ur = 0; Ur < 4; Ur++) rr = gr[zr + Ur], rr > 0 && (Xr.b.FromFloat32ArrayToRefScaled(nr, Math.floor(16 * Rr[zr + Ur]), rr, Nr), Br.addToSelf(Nr));
-           Xr.j.TransformCoordinatesFromFloatsToRef(or._sourcePositions[Er], or._sourcePositions[Er + 1], or._sourcePositions[Er + 2], Br, Sr), Sr.toArray(mr, Er), Wr && (Xr.j.TransformNormalFromFloatsToRef(or._sourceNormals[Er], or._sourceNormals[Er + 1], or._sourceNormals[Er + 2 … [truncated]
+             for (Cf = 0; Cf < 4; Cf++) ff = df[wf + Cf], ff > 0 && (sf.e.FromFloat32ArrayToRefScaled(Df, Math.floor(16 * af[wf + Cf]), ff, of), Xf.addToSelf(of));
+           sf.o.TransformCoordinatesFromFloatsToRef(If._sourcePositions[uf], If._sourcePositions[uf + 1], If._sourcePositions[uf + 2], Xf, zf), zf.toArray(bf, uf), tf && (sf.o.TransformNormalFromFloatsToRef(If._sourceNormals[uf], If._sourceNormals[uf + 1], If._sourceNormals[uf + 2 … [truncated]
```

#### 1866. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22397` → after: `L22388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22388) · [Before (L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22397)

```diff
-         return this.updateVerticesData(Er.p.PositionKind, mr), Wr && this.updateVerticesData(Er.p.NormalKind, xr), this
+         return this.updateVerticesData(uf.l.PositionKind, bf), tf && this.updateVerticesData(uf.l.NormalKind, ef), this
```

#### 1867. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22403` → after: `L22394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22394) · [Before (L22403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22403)

```diff
-           const rr = mr.p_().boundingBox;
+           const ff = bf.FW().boundingBox;
```

#### 1868. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22410-L22411` → after: `L22401-L22402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22401-L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22401-L22402) · [Before (L22410-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22410-L22411)

```diff
-           min: Xr.j.Zero(),
-           max: Xr.j.Zero()
+           min: sf.o.Zero(),
+           max: sf.o.Zero()
```

#### 1869. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22416` → after: `L22407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22407) · [Before (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22416)

```diff
-         return Xr.j.Center(Wr.min, Wr.max)
+         return sf.o.Center(tf.min, tf.max)
```

#### 1870. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22424` → after: `L22415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22415) · [Before (L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22424)

```diff
-         return (0, Rr.m)(ir._MergeMeshesCoroutine(rr, Wr, or, mr, xr, Vr, !1))
+         return (0, af.k)(Hf._MergeMeshesCoroutine(ff, tf, If, bf, ef, Lf, !1))
```

#### 1871. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22432` → after: `L22423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22423) · [Before (L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22432)

```diff
-         return await (0, Rr.j)(ir._MergeMeshesCoroutine(rr, Wr, or, mr, xr, Vr, !0), (0, Rr.d)())
+         return await (0, af.i)(Hf._MergeMeshesCoroutine(ff, tf, If, bf, ef, Lf, !0), (0, af.e)())
```

#### 1872. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22455` → after: `L22446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22446) · [Before (L22455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22455)

```diff
-           if (or.jor) return er.c.Warn("Cannot merge instance meshes."), null;
+           if (If.htf) return hf.c.Warn("Cannot merge instance meshes."), null;
```

#### 1873. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22463-L22466` → after: `L22454-L22457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22454-L22457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22454-L22457) · [Before (L22463-L22466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22463-L22466)

```diff
-                   for (let rr = 0; rr < Wr.kxr.length; rr++) gr.indexOf(Wr.kxr[rr]) < 0 && gr.push(Wr.kxr[rr]);
-                   for (let mr = 0; mr < or.Xw.length; mr++) Xr.push(gr.indexOf(Wr.kxr[or.Xw[mr].materialIndex])), nr.push({
-                     start: rr + or.Xw[mr].indexStart,
-                     count: or.Xw[mr].indexCount
+                   for (let ff = 0; ff < tf.wbf.length; ff++) df.indexOf(tf.wbf[ff]) < 0 && df.push(tf.wbf[ff]);
+                   for (let bf = 0; bf < If.sK.length; bf++) sf.push(df.indexOf(tf.wbf[If.sK[bf].materialIndex])), Df.push({
+                     start: ff + If.sK[bf].indexStart,
+                     count: If.sK[bf].indexCount
```

#### 1874. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22470-L22472` → after: `L22461-L22463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22461-L22463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22461-L22463) · [Before (L22470-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22470-L22472)

```diff
-                   for (let mr = 0; mr < or.Xw.length; mr++) Xr.push(gr.indexOf(Wr)), nr.push({
-                     start: rr + or.Xw[mr].indexStart,
-                     count: or.Xw[mr].indexCount
+                   for (let bf = 0; bf < If.sK.length; bf++) sf.push(df.indexOf(tf)), Df.push({
+                     start: ff + If.sK[bf].indexStart,
+                     count: If.sK[bf].indexCount
```

#### 1875. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22476-L22478` → after: `L22467-L22469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22467-L22469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22467-L22469) · [Before (L22476-L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22476-L22478)

```diff
-                 for (let Wr = 0; Wr < or.Xw.length; Wr++) Xr.push(0), nr.push({
-                   start: rr + or.Xw[Wr].indexStart,
-                   count: or.Xw[Wr].indexCount
+                 for (let tf = 0; tf < If.sK.length; tf++) sf.push(0), Df.push({
+                   start: ff + If.sK[tf].indexStart,
+                   count: If.sK[tf].indexCount
```

#### 1876. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22498` → after: `L22489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22489) · [Before (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22498)

```diff
-               vertexData: Br.c.ExtractFromMesh(rr, !1, !1),
+               vertexData: Xf.e.ExtractFromMesh(ff, !1, !1),
```

#### 1877. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22503` → after: `L22494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22494) · [Before (L22503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22503)

```diff
-             vertexData: Nr,
+             vertexData: of,
```

#### 1878. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22509` → after: `L22500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22500) · [Before (L22509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22509)

```diff
-         const pr = Nr._mergeCoroutine(Ur, Dr, mr, dr, !or);
+         const Jf = of._mergeCoroutine(Cf, Uf, bf, Ef, !If);
```

#### 1879. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22513` → after: `L22504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22504) · [Before (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22513)

```diff
-         xr || (xr = new ir(Rr.name + "_merged", Rr.U_()));
+         ef || (ef = new Hf(af.name + "_merged", af.pW()));
```

#### 1880. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22521` → after: `L22512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22512) · [Before (L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22521)

```diff
-           for (const rr of xr.Xw) rr.refreshBoundingInfo();
+           for (const ff of ef.sK) ff.refreshBoundingInfo();
```

#### 1881. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22525-L22527` → after: `L22516-L22518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22516-L22518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22516-L22518) · [Before (L22525-L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22525-L22527)

```diff
-           const rr = new Kr(Rr.name + "_merged", Rr.U_());
-           rr.kxr = gr;
-           for (let Wr = 0; Wr < xr.Xw.length; Wr++) xr.Xw[Wr].materialIndex = Xr[Wr];
+           const ff = new rf(af.name + "_merged", af.pW());
+           ff.wbf = df;
+           for (let tf = 0; tf < ef.sK.length; tf++) ef.sK[tf].materialIndex = sf[tf];
```

#### 1882. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22532` → after: `L22523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22523) · [Before (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22532)

```diff
-       Axr(rr) {
+       ubf(ff) {
```

#### 1883. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22535` → after: `L22526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22526) · [Before (L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22535)

```diff
-       wxr(rr) {
+       obf(ff) {
```

#### 1884. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22546` → after: `L22537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22537) · [Before (L22546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22546)

```diff
-         return this._scene.useRightHandedSystem && this.sideOrientation === Dr.d.CounterClockWiseSideOrientation
+         return this._scene.useRightHandedSystem && this.sideOrientation === Uf.b.CounterClockWiseSideOrientation
```

#### 1885. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22549-L22550` → after: `L22540-L22541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22540-L22541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22540-L22541) · [Before (L22549-L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22549-L22550)

```diff
-         const Wr = this.U_();
-         return Wr.forcePointsCloud ? Dr.d.PointFillMode : Wr.forceWireframe ? Dr.d.WireFrameFillMode : this.overrideRenderingFillMode ?? rr
+         const tf = this.pW();
+         return tf.forcePointsCloud ? Uf.b.PointFillMode : tf.forceWireframe ? Uf.b.WireFrameFillMode : this.overrideRenderingFillMode ?? ff
```

#### 1886. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22631-L22632` → after: `L22622-L22623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22622-L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22622-L22623) · [Before (L22631-L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22631-L22632)

```diff
-     ir.FRONTSIDE = Br.c.FRONTSIDE, ir.BACKSIDE = Br.c.BACKSIDE, ir.DOUBLESIDE = Br.c.DOUBLESIDE, ir.DEFAULTSIDE = Br.c.DEFAULTSIDE, ir.NO_CAP = 0, ir.CAP_START = 1, ir.CAP_END = 2, ir.CAP_ALL = 3, ir.NO_FLIP = 0, ir.FLIP_TILE = 1, ir.ROTATE_TILE = 2, ir.FLIP_ROW = 3, ir.ROTATE_RO … [truncated]
-       throw (0, vr.j)("GroundMesh")
+     Hf.FRONTSIDE = Xf.e.FRONTSIDE, Hf.BACKSIDE = Xf.e.BACKSIDE, Hf.DOUBLESIDE = Xf.e.DOUBLESIDE, Hf.DEFAULTSIDE = Xf.e.DEFAULTSIDE, Hf.NO_CAP = 0, Hf.CAP_START = 1, Hf.CAP_END = 2, Hf.CAP_ALL = 3, Hf.NO_FLIP = 0, Hf.FLIP_TILE = 1, Hf.ROTATE_TILE = 2, Hf.FLIP_ROW = 3, Hf.ROTATE_RO … [truncated]
+       throw (0, Nf.h)("GroundMesh")
```

#### 1887. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22634` → after: `L22625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22625) · [Before (L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22634)

```diff
-       throw (0, vr.j)("GoldbergMesh")
+       throw (0, Nf.h)("GoldbergMesh")
```

#### 1888. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22636` → after: `L22627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22627) · [Before (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22636)

```diff
-       throw (0, vr.j)("LinesMesh")
+       throw (0, Nf.h)("LinesMesh")
```

#### 1889. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22638` → after: `L22629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22629) · [Before (L22638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22638)

```diff
-       throw (0, vr.j)("GreasedLineMesh")
+       throw (0, Nf.h)("GreasedLineMesh")
```

#### 1890. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22640` → after: `L22631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22631) · [Before (L22640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22640)

```diff
-       throw (0, vr.j)("GreasedLineRibbonMesh")
+       throw (0, Nf.h)("GreasedLineRibbonMesh")
```

#### 1891. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22642` → after: `L22633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22633) · [Before (L22642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22642)

```diff
-       throw (0, vr.j)("TrailMesh")
+       throw (0, Nf.h)("TrailMesh")
```

#### 1892. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22644` → after: `L22635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22635) · [Before (L22644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22644)

```diff
-       throw (0, vr.j)("GaussianSplattingMesh")
+       throw (0, Nf.h)("GaussianSplattingMesh")
```

#### 1893. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22646` → after: `L22637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22637) · [Before (L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22646)

```diff
-       throw (0, vr.j)("GaussianSplattingPartProxyMesh")
+       throw (0, Nf.h)("GaussianSplattingPartProxyMesh")
```

#### 1894. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22648` → after: `L22639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22639) · [Before (L22648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22648)

```diff
-       throw (0, vr.j)("GaussianSplattingCompoundMesh")
+       throw (0, Nf.h)("GaussianSplattingCompoundMesh")
```

#### 1895. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22653-L22654` → after: `L22644-L22645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22644-L22645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22644-L22645) · [Before (L22653-L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22653-L22654)

```diff
-       Pr || (Pr = !0, (0, Ir.f)("BABYLON.Mesh", ir))
-     }(Lr = ir.prototype).Oxr ?? (Lr.Oxr = (0, vr.f)("Mesh", "Oxr")), (lr = ir.prototype).simplify ?? (lr.simplify = (0, vr.f)("Mesh", "simplify")), (Qr = ir.prototype).thinInstanceAdd ?? (Qr.thinInstanceAdd = (0, vr.f)("Mesh", "thinInstanceAdd")), (Fr = ir.prototype).thinInstance … [truncated]
+       ft || (ft = !0, (0, vf.d)("BABYLON.Mesh", Hf))
+     }(Tf = Hf.prototype).Cbf ?? (Tf.Cbf = (0, Nf.f)("Mesh", "Cbf")), (Of = Hf.prototype).simplify ?? (Of.simplify = (0, Nf.f)("Mesh", "simplify")), (kf = Hf.prototype).thinInstanceAdd ?? (kf.thinInstanceAdd = (0, Nf.f)("Mesh", "thinInstanceAdd")), (Kf = Hf.prototype).thinInstance … [truncated]
```

#### 1896. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22656` → after: `L22647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22647) · [Before (L22656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22656)

```diff
-   41805: (rr, Wr, or) => {
+   41748: (ff, tf, If) => {
```

#### 1897. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22658` → after: `L22649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22649) · [Before (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22658)

```diff
-       c: () => Br
+       e: () => Xf
```

#### 1898. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22660-L22669` → after: `L22651-L22660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22651-L22660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22651-L22660) · [Before (L22660-L22669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22660-L22669)

```diff
-     var mr = or(41414),
-       xr = or(41374),
-       Vr = or(41544),
-       Zr = or(41263),
-       dr = or(41457),
-       Rr = or(41230),
-       gr = or(41421),
-       Xr = or(41799),
-       nr = or(41469),
-       Sr = or(41694);
+     var bf = If(41363),
+       ef = If(41332),
+       Lf = If(41479),
+       nf = If(41225),
+       Ef = If(41393),
+       af = If(41192),
+       df = If(41365),
+       sf = If(41743),
+       Df = If(41410),
+       zf = If(41638);
```

#### 1899. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22673` → after: `L22664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22664) · [Before (L22673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22673)

```diff
-       let Wr, or, Br, Nr, Ur = [];
+       let tf, If, Xf, of, Cf = [];
```

#### 1900. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22679-L22680` → after: `L22670-L22671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22670-L22671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22670-L22671) · [Before (L22679-L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22679-L22680)

```diff
-           switch (rr.length || Rr.c.Warn(`Setting vertex data kind '${Wr}' with an empty array`), Wr) {
-             case Vr.p.PositionKind:
+           switch (ff.length || af.c.Warn(`Setting vertex data kind '${tf}' with an empty array`), tf) {
+             case Lf.l.PositionKind:
```

#### 1901. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22683` → after: `L22674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22674) · [Before (L22683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22683)

```diff
-             case Vr.p.NormalKind:
+             case Lf.l.NormalKind:
```

#### 1902. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22686` → after: `L22677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22677) · [Before (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22686)

```diff
-             case Vr.p.TangentKind:
+             case Lf.l.TangentKind:
```

#### 1903. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22689` → after: `L22680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22680) · [Before (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22689)

```diff
-             case Vr.p.UVKind:
+             case Lf.l.UVKind:
```

#### 1904. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22692` → after: `L22683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22683) · [Before (L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22692)

```diff
-             case Vr.p.UV2Kind:
+             case Lf.l.UV2Kind:
```

#### 1905. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22695` → after: `L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22686) · [Before (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22695)

```diff
-             case Vr.p.UV3Kind:
+             case Lf.l.UV3Kind:
```

#### 1906. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22698` → after: `L22689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22689) · [Before (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22698)

```diff
-             case Vr.p.UV4Kind:
+             case Lf.l.UV4Kind:
```

#### 1907. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22701` → after: `L22692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22692) · [Before (L22701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22701)

```diff
-             case Vr.p.UV5Kind:
+             case Lf.l.UV5Kind:
```

#### 1908. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22704` → after: `L22695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22695) · [Before (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22704)

```diff
-             case Vr.p.UV6Kind:
+             case Lf.l.UV6Kind:
```

#### 1909. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22707` → after: `L22698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22698) · [Before (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22707)

```diff
-             case Vr.p.ColorKind:
+             case Lf.l.ColorKind:
```

#### 1910. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22710` → after: `L22701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22701) · [Before (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22710)

```diff
-             case Vr.p.MatricesIndicesKind:
+             case Lf.l.MatricesIndicesKind:
```

#### 1911. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22713` → after: `L22704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22704) · [Before (L22713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22713)

```diff
-             case Vr.p.MatricesWeightsKind:
+             case Lf.l.MatricesWeightsKind:
```

#### 1912. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22716` → after: `L22707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22707) · [Before (L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22716)

```diff
-             case Vr.p.MatricesIndicesExtraKind:
+             case Lf.l.MatricesIndicesExtraKind:
```

#### 1913. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22719` → after: `L22710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22710) · [Before (L22719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22719)

```diff
-             case Vr.p.MatricesWeightsExtraKind:
+             case Lf.l.MatricesWeightsExtraKind:
```

#### 1914. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22737` → after: `L22728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22728) · [Before (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22737)

```diff
-           if (this.positions && (rr.setVerticesData(Vr.p.PositionKind, this.positions, Wr), or && (yield)), this.normals && (rr.setVerticesData(Vr.p.NormalKind, this.normals, Wr), or && (yield)), this.tangents && (rr.setVerticesData(Vr.p.TangentKind, this.tangents, Wr), or && (yi … [truncated]
+           if (this.positions && (ff.setVerticesData(Lf.l.PositionKind, this.positions, tf), If && (yield)), this.normals && (ff.setVerticesData(Lf.l.NormalKind, this.normals, tf), If && (yield)), this.tangents && (ff.setVerticesData(Lf.l.TangentKind, this.tangents, tf), If && (yi … [truncated]
```

#### 1915. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22739` → after: `L22730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22730) · [Before (L22739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22739)

```diff
-             rr.setVerticesData(Vr.p.ColorKind, this.colors, Wr, mr), this.hasVertexAlpha && void 0 !== rr.hasVertexAlpha && (rr.hasVertexAlpha = !0), or && (yield)
+             ff.setVerticesData(Lf.l.ColorKind, this.colors, tf, bf), this.hasVertexAlpha && void 0 !== ff.hasVertexAlpha && (ff.hasVertexAlpha = !0), If && (yield)
```

#### 1916. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22741` → after: `L22732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22732) · [Before (L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22741)

```diff
-           if (this.matricesIndices && (rr.setVerticesData(Vr.p.MatricesIndicesKind, this.matricesIndices, Wr), or && (yield)), this.matricesWeights && (rr.setVerticesData(Vr.p.MatricesWeightsKind, this.matricesWeights, Wr), or && (yield)), this.matricesIndicesExtra && (rr.setVert … [truncated]
+           if (this.matricesIndices && (ff.setVerticesData(Lf.l.MatricesIndicesKind, this.matricesIndices, tf), If && (yield)), this.matricesWeights && (ff.setVerticesData(Lf.l.MatricesWeightsKind, this.matricesWeights, tf), If && (yield)), this.matricesIndicesExtra && (ff.setVert … [truncated]
```

#### 1917. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22743` → after: `L22734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22734) · [Before (L22743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22743)

```diff
-             Wr.Xw = [];
+             tf.sK = [];
```

#### 1918. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22749` → after: `L22740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22740) · [Before (L22749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22749)

```diff
-           return this.positions && rr.updateVerticesData(Vr.p.PositionKind, this.positions, Wr, or), this.normals && rr.updateVerticesData(Vr.p.NormalKind, this.normals, Wr, or), this.tangents && rr.updateVerticesData(Vr.p.TangentKind, this.tangents, Wr, or), this.uvs && rr.updat … [truncated]
+           return this.positions && ff.updateVerticesData(Lf.l.PositionKind, this.positions, tf, If), this.normals && ff.updateVerticesData(Lf.l.NormalKind, this.normals, tf, If), this.tangents && ff.updateVerticesData(Lf.l.TangentKind, this.tangents, tf, If), this.uvs && ff.updat … [truncated]
```

#### 1919. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22754-L22756` → after: `L22745-L22747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22745-L22747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22745-L22747) · [Before (L22754-L22756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22754-L22756)

```diff
-           const Vr = xr.h.uC[0],
-             Zr = xr.h.uC[1];
-           for (let dr = or; dr < or + mr; dr += 3) xr.j.FromArrayToRef(rr, dr, Vr), xr.j.TransformCoordinatesToRef(Vr, Wr, Zr), rr[dr] = Zr.x, rr[dr + 1] = Zr.y, rr[dr + 2] = Zr.z
+           const Lf = ef.l.Wk[0],
+             nf = ef.l.Wk[1];
+           for (let Ef = If; Ef < If + bf; Ef += 3) ef.o.FromArrayToRef(ff, Ef, Lf), ef.o.TransformCoordinatesToRef(Lf, tf, nf), ff[Ef] = nf.x, ff[Ef + 1] = nf.y, ff[Ef + 2] = nf.z
```

#### 1920. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22761-L22763` → after: `L22752-L22754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22752-L22754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22752-L22754) · [Before (L22761-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22761-L22763)

```diff
-           const Vr = xr.h.uC[0],
-             Zr = xr.h.uC[1];
-           for (let dr = or; dr < or + mr; dr += 3) xr.j.FromArrayToRef(rr, dr, Vr), xr.j.TransformNormalToRef(Vr, Wr, Zr), rr[dr] = Zr.x, rr[dr + 1] = Zr.y, rr[dr + 2] = Zr.z
+           const Lf = ef.l.Wk[0],
+             nf = ef.l.Wk[1];
+           for (let Ef = If; Ef < If + bf; Ef += 3) ef.o.FromArrayToRef(ff, Ef, Lf), ef.o.TransformNormalToRef(Lf, tf, nf), ff[Ef] = nf.x, ff[Ef + 1] = nf.y, ff[Ef + 2] = nf.z
```

#### 1921. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L22768-L22770` → after: `L22759-L22761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R22759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L22759-L22761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/299.js#L22759-L22761) · [Before (L22768-L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/299.js#L22768-L22770)

```diff
-           const Vr = xr.h.Vector4[0],
-             Zr = xr.h.Vector4[1];
-           for (let dr = or; dr < or + mr; dr += 4) xr.l.FromArrayToRef(rr, dr, Vr), xr.l.TransformNormalToRef(Vr, Wr, Zr), rr[dr] = Zr.x, rr[dr + 1] = Zr.y, rr[dr + 2] = Zr.z, rr[dr + 3] = Zr.w
+           const Lf = ef.l.Vector4[0],
+             nf = ef.l.Vector4[1];
+           for (let Ef = If; Ef < If + bf; Ef += 4) ef.p.FromArrayToRef(ff, Ef, Lf), ef.p.TransformNormalToRef(Lf, tf, nf), ff[Ef] = nf.x, ff[Ef + 1] = nf.y, ff[Ef + 2] = nf.z, ff[Ef + 3] = nf.w
```
