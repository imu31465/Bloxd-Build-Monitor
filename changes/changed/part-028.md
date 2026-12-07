# Changed — Bundle Modifications Report (Part 028 / 165)

- **Updated at**: `2026-12-08T03:49 JST`
- **Part**: `28 / 165` (**414** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 027](part-027.md) · [Part 029 →](part-029.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (c6caxy.bad429cd → 0b7cto.2022fe5f · continued)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (3919 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 2514. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22303-L22320` → after: `L22051-L22079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22051-L22079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22051-L22079) · [Before (L22303-L22320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22303-L22320)

```diff
-       xb(zb(), setInterval(((...bb) => {
-         bb[lb[12]] = lb[2],
-           function(...bb) {
-             return bb[lb[12]] = lb[0], typeof Yb[bb[lb[2]]] === lb[17] ? Yb[bb[lb[2]]] = function(...bb) {
-               for (xb(bb[lb[12]] = lb[0], bb[lb[0]] = '7DHOW<f*R2ht%.;Z[b9x(4qu=AE{>+dk^wy,8o"SrisU`I&M]B5CFlm0L:?P)Y_Gvn@JKNeg3!Tj/a#1XQV}|6p~zc$', bb[lb[24]] = "" + (bb[lb[2]] || ""), bb[lb[18]] = bb[lb[24]].length, bb[lb[47]] = [], bb[lb[16]] = lb[2], bb[-lb[88]] = lb[2], bb[l … [truncated]
-                 if (bb[lb[87]] = bb[lb[0]].indexOf(bb[lb[24]][bb[lb[3]]]), bb[lb[87]] !== -lb[0])
-                   if (bb[lb[27]] < lb[2]) bb[lb[27]] = bb[lb[87]];
-                   else {
-                     xb(bb[lb[27]] += bb[lb[87]] * lb[28], bb[lb[16]] |= bb[lb[27]] << bb[-lb[88]], bb[-lb[88]] += (bb[lb[27]] & lb[31]) > lb[32] ? lb[33] : lb[34]);
-                     do {
-                       xb(bb[lb[47]].push(bb[lb[16]] & lb[11]), bb[lb[16]] >>= lb[10], bb[-lb[88]] -= lb[10])
-                     } while (bb[-lb[88]] > lb[6]);
-                     bb[lb[27]] = -lb[0]
-                   } return bb[lb[27]] > -lb[0] && bb[lb[47]].push((bb[lb[16]] | bb[lb[27]] << bb[-lb[88]]) & lb[11]), Nb(bb[lb[47]])
-             }(Vb[bb[lb[2]]]) : Yb[bb[lb[2]]]
-           }(158) + "j" in sb && function(...bb) {
- ... (2 more removed lines; see GitHub link above)
+       hx(nx(), setInterval((() => {
+         (function(...xx) {
+           return xx[dx[12]] = dx[2], typeof Zx[xx[dx[1]]] === dx[17] ? Zx[xx[dx[1]]] = function(...xx) {
+             for (hx(xx[dx[12]] = dx[2], xx[dx[2]] = 'my5)"xs,oP[Q4=/!(t*zGEK@20C~8%r>qj&FSWVIR}_u;cf?l`hgbNe9]LYd<3nv+Oiw.p1^$aX|T6ZDMH7JA#kUB:{', xx[-dx[65]] = "" + (xx[dx[1]] || ""), xx[dx[35]] = xx[-dx[65]].length, xx[-dx[10]] = [], xx[dx[66]] = dx[1], xx[-dx[67]] = dx[1], xx[ … [truncated]
+               if (xx[dx[42]] = xx[dx[2]].indexOf(xx[-dx[65]][xx[dx[54]]]), xx[dx[42]] !== -dx[2])
+                 if (xx[dx[34]] < dx[1]) xx[dx[34]] = xx[dx[42]];
+                 else {
+                   hx(xx[dx[34]] += xx[dx[42]] * dx[27], xx[dx[66]] |= xx[dx[34]] << xx[-dx[67]], xx[-dx[67]] += (xx[dx[34]] & dx[30]) > dx[31] ? dx[24] : dx[32]);
+                   do {
+                     hx(xx[-dx[10]].push(xx[dx[66]] & dx[11]), xx[dx[66]] >>= dx[3], xx[-dx[67]] -= dx[3])
+                   } while (xx[-dx[67]] > dx[21]);
+                   xx[dx[34]] = -dx[2]
+                 } return xx[dx[34]] > -dx[2] && xx[-dx[10]].push((xx[dx[66]] | xx[dx[34]] << xx[-dx[67]]) & dx[11]), Yx(xx[-dx[10]])
+           }(Px[xx[dx[1]]]) : Zx[xx[dx[1]]]
+         })(114) + "D" in qx && function(...xx) {
+           var px;
+ ... (13 more added lines; see GitHub link above)
```

#### 2515. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22324` → after: `L22083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22083) · [Before (L22324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22324)

```diff
-   42466: (bb, Lb, Qb) => {
+   42522: (xx, px, gx) => {
```

#### 2516. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22330` → after: `L22089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22089) · [Before (L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22330)

```diff
-     var Yb = Qb(453),
+     var Zx = gx(505),
```

#### 2517. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22332-L22351` → after: `L22091-L22110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22091-L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22091-L22110) · [Before (L22332-L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22332-L22351)

```diff
-       Hb = Qb(42472),
-       Sb = Qb(41683),
-       rb = Qb(30),
-       fb = Qb(2962),
-       mb = Qb(40612),
-       Ab = Qb(41215),
-       Fb = Qb(41343),
-       wb = Qb(41340),
-       Xb = Qb(445),
-       Gb = Qb(2364),
-       Tb = Qb(717),
-       kb = Qb(41526),
-       ib = Qb(41047),
-       ab = Qb(40792),
-       lb = Qb(40811),
-       Nb = Qb(42478),
- ... (4 more removed lines; see GitHub link above)
+       Ux = gx(42526),
+       bx = gx(41729),
+       Fx = gx(32),
+       fx = gx(3009),
+       zx = gx(40656),
+       kx = gx(41240),
+       sx = gx(41371),
+       ax = gx(41363),
+       wx = gx(488),
+       Nx = gx(2355),
+       lx = gx(734),
+       Ix = gx(41561),
+       cx = gx(41096),
+       vx = gx(40822),
+       dx = gx(40835),
+       Yx = gx(42529),
+ ... (4 more added lines; see GitHub link above)
```

#### 2518. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22400` → after: `L22159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22159) · [Before (L22400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22400)

```diff
-         pE: (Lb, Qb) => {
+         mC: (px, gx) => {
```

#### 2519. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22410` → after: `L22169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22169) · [Before (L22410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22410)

```diff
-             const Qb = (0, fb.i)();
+             const gx = (0, fx.g)();
```

#### 2520. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22412` → after: `L22171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22171) · [Before (L22412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22412)

```diff
-               (0, zb.m)(bb.mesh.material, {
+               (0, nx.n)(xx.mesh.material, {
```

#### 2521. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22416` → after: `L22175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22175) · [Before (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22416)

```diff
-             Jb || (Jb = Sb.b.Player.capeMesh, eb = Jb.W9().boundingBox, Kb = 1 + eb.maximum.y - eb.minimum.y);
+             Tx || (Tx = bx.c.Player.capeMesh, Cx = Tx.Wm().boundingBox, Hx = 1 + Cx.maximum.y - Cx.minimum.y);
```

#### 2522. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22419` → after: `L22178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22178) · [Before (L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22419)

```diff
-               bb.mesh = Jb.clone(`Cape|${bb.n_}`, null);
+               xx.mesh = Tx.clone(`Cape|${xx.WG}`, null);
```

#### 2523. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22421-L22424` → after: `L22180-L22183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22180-L22183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22180-L22183) · [Before (L22421-L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22421-L22424)

```diff
-               bb.defaultPosition = new Pb.jG(0, (Vb - eb.maximum.y + eb.minimum.y) / 2 - 1 / 32, -1).scaleInPlace(.12), bb.mesh.position = bb.defaultPosition.clone();
-               const Hb = Lb.Wk[Lb.i_][bb.n_];
-               bb.mesh.isVisible = !(null !== Hb && void 0 !== Hb && Hb._invisibleEffect) && !(null !== (Qb = Lb.OE.WHb(bb.n_)) && void 0 !== Qb && Qb.drawnHidden);
-               const Sb = Lb.eF.e_,
+               xx.defaultPosition = new ox.rN(0, (Px - Cx.maximum.y + Cx.minimum.y) / 2 - 1 / 32, -1).scaleInPlace(.12), xx.mesh.position = xx.defaultPosition.clone();
+               const Ux = px.gc[px.rM][xx.WG];
+               xx.mesh.isVisible = !(null !== Ux && void 0 !== Ux && Ux._invisibleEffect) && !(null !== (gx = px.ZH.VPx(xx.WG)) && void 0 !== gx && gx.drawnHidden);
+               const bx = px.Ts.lG,
```

#### 2524. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22426-L22427` → after: `L22185-L22186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22185-L22186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22185-L22186) · [Before (L22426-L22427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22426-L22427)

```diff
-                   p_: rb
-                 } = Lb.OE.nHb(bb.n_),
+                   vG: Fx
+                 } = px.ZH.uPx(xx.WG),
```

#### 2525. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22430` → after: `L22189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22189) · [Before (L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22430)

```diff
-                 p_: rb,
+                 vG: Fx,
```

#### 2526. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22442` → after: `L22201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22201) · [Before (L22442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22442)

```diff
-                 hT: Lb.eF.N_(),
+                 Rl: px.Ts.pG(),
```

#### 2527. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22451` → after: `L22210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22210) · [Before (L22451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22451)

```diff
-                   (0, sb.c)(bb), (0, xb.d)(bb, Lb.eF), (0, ab.v)(bb, Nb.b, mb, Kb, eb.maximum.y), (0, ab.L)(bb), bb.castsSunShadow = !1
+                   (0, qx.e)(xx), (0, hx.b)(xx, px.Ts), (0, vx.v)(xx, Yx.e, zx, Hx, Cx.maximum.y), (0, vx.O)(xx), xx.castsSunShadow = !1
```

#### 2528. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22454` → after: `L22213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22213) · [Before (L22454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22454)

```diff
-               }).mirror, bb.mesh.K9("aOpacity", 1), bb.mesh.o9.aOpacity = null !== (Yb = null === Hb || void 0 === Hb ? void 0 : Hb.opacity) && void 0 !== Yb ? Yb : 1, (0, kb.g)(bb.mesh), bb.bones = mb, bb.paused = !1, (0, Fb.getSmoothedPosition)(Lb, bb.n_, bb.lastPos), Lb.eF.uT( … [truncated]
+               }).mirror, xx.mesh.Tm("aOpacity", 1), xx.mesh.Qm.aOpacity = null !== (Zx = null === Ux || void 0 === Ux ? void 0 : Ux.opacity) && void 0 !== Zx ? Zx : 1, (0, Ix.g)(xx.mesh), xx.bones = zx, xx.paused = !1, (0, sx.getSmoothedPosition)(px, xx.WG, xx.lastPos), px.Ts.gI( … [truncated]
```

#### 2529. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22456` → after: `L22215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22215) · [Before (L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22456)

```diff
-           }(Qb, bb), Qb.invisibleSub = rb.i.subscribe(`otherEntitySettingsClientifiedEId|${Lb}|_invisibleEffect`, (Yb => {
+           }(gx, xx), gx.invisibleSub = Fx.m.subscribe(`otherEntitySettingsClientifiedEId|${px}|_invisibleEffect`, (Zx => {
```

#### 2530. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22458` → after: `L22217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22217) · [Before (L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22458)

```diff
-             Qb.mesh && !Qb.mesh.nC() && (Qb.mesh.isVisible = !Yb && !(null !== (Vb = bb.OE.WHb(Lb)) && void 0 !== Vb && Vb.drawnHidden))
+             gx.mesh && !gx.mesh.Iy() && (gx.mesh.isVisible = !Zx && !(null !== (Px = xx.ZH.VPx(px)) && void 0 !== Px && Px.drawnHidden))
```

#### 2531. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22461-L22462` → after: `L22220-L22221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22220-L22221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22220-L22221) · [Before (L22461-L22462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22461-L22462)

```diff
-         uZ: (bb, Lb) => {
-           rb.i.unsubscribe(Lb.playerRankSub), Lb.playerRankSub = null, Bb(Lb), rb.i.unsubscribe(Lb.invisibleSub)
+         fW: (xx, px) => {
+           Fx.m.unsubscribe(px.playerRankSub), px.playerRankSub = null, Kx(px), Fx.m.unsubscribe(px.invisibleSub)
```

#### 2532. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22464-L22465` → after: `L22223-L22224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22223-L22224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22223-L22224) · [Before (L22464-L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22464-L22465)

```diff
-         qE: (Lb, Qb) => {
-           const Yb = Math.min((null !== Lb && void 0 !== Lb ? Lb : 1 / 0) / 1e3, Eb.maxDeltaTime),
+         UH: (px, gx) => {
+           const Zx = Math.min((null !== px && void 0 !== px ? px : 1 / 0) / 1e3, Jx.maxDeltaTime),
```

#### 2533. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22467` → after: `L22226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22226) · [Before (L22467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22467)

```diff
-             Hb = bb.KU / 1e3,
+             Ux = xx.NK / 1e3,
```

#### 2534. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22470-L22472` → after: `L22229-L22231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22229-L22231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22229-L22231) · [Before (L22470-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22470-L22472)

```diff
-             if (rb.mesh && ((0, mb.pausesOutOfView)(bb, rb.n_, rb.attachedTo.p_) ? rb.paused = !0 : (rb.paused && (rb.paused = !1, (0, Fb.getSmoothedPosition)(bb, rb.n_, rb.lastPos)), tb(rb, Yb, Vb, Hb, Sb, bb)), bb.eF.jT)) {
-               const Lb = bb.OE.CHb(rb.n_)._lightLevels;
-               (0, ib.m)(rb.mesh, Lb)
+             if (Fx.mesh && ((0, zx.pausesOutOfView)(xx, Fx.WG, Fx.attachedTo.vG) ? Fx.paused = !0 : (Fx.paused && (Fx.paused = !1, (0, sx.getSmoothedPosition)(xx, Fx.WG, Fx.lastPos)), tx(Fx, Zx, Px, Ux, bx, xx)), xx.Ts.il)) {
+               const px = xx.ZH.QPx(Fx.WG)._lightLevels;
+               (0, cx.j)(Fx.mesh, px)
```

#### 2535. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22480` → after: `L22239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22239) · [Before (L22480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22480)

```diff
-       bb.mesh && bb.attachedTo && !bb.mesh.nC() && (0, fb.i)().eF.e_.detachTransformNodeIfFound(bb.mesh, bb.attachedTo.p_, bb.attachedTo.nodeIndex), null === (Lb = bb.mesh) || void 0 === Lb || null === (Qb = Lb.material) || void 0 === Qb || Qb.dispose(), null === (Yb = bb.mesh) | … [truncated]
+       xx.mesh && xx.attachedTo && !xx.mesh.Iy() && (0, fx.g)().Ts.lG.detachTransformNodeIfFound(xx.mesh, xx.attachedTo.vG, xx.attachedTo.nodeIndex), null === (px = xx.mesh) || void 0 === px || null === (gx = px.material) || void 0 === gx || gx.dispose(), null === (Zx = xx.mesh) | … [truncated]
```

#### 2536. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22487` → after: `L22246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22246) · [Before (L22487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22487)

```diff
-           url: Qb(42485)(`./cape_${bb}.png`),
+           url: gx(42533)(`./cape_${xx}.png`),
```

#### 2537. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22490` → after: `L22249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22249) · [Before (L22490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22490)

```diff
-           samplingMode: lb.k.nearestNearestMipLinear
+           samplingMode: dx.h.nearestNearestMipLinear
```

#### 2538. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22492` → after: `L22251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22251) · [Before (L22492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22492)

```diff
-         Lb = (0, lb.A)((0, fb.i)().eF.N_(), Yb), (0, lb.db)(Lb), pb.set(bb, Lb)
+         px = (0, dx.t)((0, fx.g)().Ts.pG(), Zx), (0, dx._)(px), Bx.set(xx, px)
```

#### 2539. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22501` → after: `L22260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22260) · [Before (L22501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22501)

```diff
-       const mb = bb.n_;
+       const zx = xx.WG;
```

#### 2540. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22503` → after: `L22262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22262) · [Before (L22503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22503)

```diff
-       const Tb = Sb.OE.getState(mb, "updateWalkingState"),
+       const lx = bx.ZH.getState(zx, "updateWalkingState"),
```

#### 2541. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22506` → after: `L22265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22265) · [Before (L22506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22506)

```diff
-       const ab = Sb.OE.zHb(mb);
+       const vx = bx.ZH.YPx(zx);
```

#### 2542. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22513` → after: `L22272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22272) · [Before (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22513)

```diff
-           Math.abs(bb) > Math.abs(Qb) ? fb[0] = bb : fb[0] = Qb, fb[0] += Eb.angle.def
+           Math.abs(xx) > Math.abs(gx) ? fx[0] = xx : fx[0] = gx, fx[0] += Jx.angle.def
```

#### 2543. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22517-L22519` → after: `L22276-L22278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22276-L22278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22276-L22278) · [Before (L22517-L22519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22517-L22519)

```diff
-           const Hb = Sb.OE.getState(mb, "meshRotation"),
-             rb = Hb.KF ? (0, Ab.getRemoteTargetHeading)(Sb, Hb) : Hb.renderRotation[1],
-             wb = (0, Xb.Tb)(rb);
+           const Ux = bx.ZH.getState(zx, "meshRotation"),
+             Fx = Ux.Cs ? (0, kx.getRemoteTargetHeading)(bx, Ux) : Ux.renderRotation[1],
+             ax = (0, wx.Vb)(Fx);
```

#### 2544. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22522` → after: `L22281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22281) · [Before (L22522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22522)

```diff
-             kb = Sb.OE.Cbb(mb);
+             Ix = bx.ZH.k_(zx);
```

#### 2545. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22524` → after: `L22283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22283) · [Before (L22524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22524)

```diff
-           if (kb ? ib = kb.Xk : (Vb().sub(Mb, Tb, bb.lastPos), Vb().scale(Mb, Mb, Qb > 0 ? 1 / Qb : 0), ib = Mb), Yb = Vb().dot(ib, wb) * Eb.vel.self * Lb, fb[0] > Eb.angle.softMax && fb.at(-3) > Eb.angle.softMax) {
+           if (Ix ? cx = Ix.TI : (Px().sub(ex, lx, xx.lastPos), Px().scale(ex, ex, gx > 0 ? 1 / gx : 0), cx = ex), Zx = Px().dot(cx, ax) * Jx.vel.self * px, fx[0] > Jx.angle.softMax && fx.at(-3) > Jx.angle.softMax) {
```

#### 2546. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22529` → after: `L22288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22288) · [Before (L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22529)

```diff
-           Yb = (0, Gb.f)(Yb, -ab, ab), fb[0] += Yb
+           Zx = (0, Nx.e)(Zx, -vx, vx), fx[0] += Zx
```

#### 2547. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22531-L22532` → after: `L22290-L22291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22290-L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22290-L22291) · [Before (L22531-L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22531-L22532)

```diff
-         const Hb = 2 * (0, Gb.f)(fb[0] - Eb.angle.def, 0, .5),
-           rb = (0, Gb.f)(Yb, 0, 1) + Hb;
+         const Ux = 2 * (0, Nx.e)(fx[0] - Jx.angle.def, 0, .5),
+           Fx = (0, Nx.e)(Zx, 0, 1) + Ux;
```

#### 2548. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22535` → after: `L22294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22294) · [Before (L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22535)

```diff
-       fb[0] += gb.noise2D(bb.windX, Yb) * Eb.vel.wind * Lb, fb[0] = (0, Gb.f)(fb[0], Eb.angle.min, Eb.angle.max);
+       fx[0] += Lx.noise2D(xx.windX, Zx) * Jx.vel.wind * px, fx[0] = (0, Nx.e)(fx[0], Jx.angle.min, Jx.angle.max);
```

#### 2549. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22544` → after: `L22303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22303) · [Before (L22544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22544)

```diff
-       const Yb = bb.OE.getState(Lb, "cape"),
+       const Zx = xx.ZH.getState(px, "cape"),
```

#### 2550. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22550` → after: `L22309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22309) · [Before (L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22550)

```diff
-       } = bb.OE.zHb(Lb), Sb = "gliding" === Hb || "sleeping" === Hb, rb = Sb ? 0 : Eb.angle.def, fb = Sb ? 0 : jb / Yb.bones.skeleLen, mb = Sb ? 0 : Math.sin(Math.abs(bb.OE.getState(Lb, "updateWalkingState").walkingAngle)) * Ib;
+       } = xx.ZH.YPx(px), bx = "gliding" === Ux || "sleeping" === Ux, Fx = bx ? 0 : Jx.angle.def, fx = bx ? 0 : yx / Zx.bones.skeleLen, zx = bx ? 0 : Math.sin(Math.abs(xx.ZH.getState(px, "updateWalkingState").walkingAngle)) * Dx;
```

#### 2551. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22561` → after: `L22320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22320) · [Before (L22561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22561)

```diff
-   42523: (bb, Lb, Qb) => {
+   42576: (xx, px, gx) => {
```

#### 2552. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22565-L22566` → after: `L22324-L22325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22324-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22324-L22325) · [Before (L22565-L22566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22565-L22566)

```diff
-     var Yb = Qb(41373),
-       Vb = Qb(2943);
+     var Zx = gx(41398),
+       Px = gx(2994);
```

#### 2553. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22575-L22576` → after: `L22334-L22335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22334-L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22334-L22335) · [Before (L22575-L22576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22575-L22576)

```diff
-         pE: function(bb, Lb) {},
-         uZ: null,
+         mC: function(xx, px) {},
+         fW: null,
```

#### 2554. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22579-L22581` → after: `L22338-L22340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22338-L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22338-L22340) · [Before (L22579-L22581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22579-L22581)

```diff
-             const Lb = Hb.n_,
-               Qb = bb.OE.Cbb(Lb);
-             Qb.preventFallOffEdge && !Hb._preventFallOffLastTick && (0, Vb.bK)();
+             const px = Ux.WG,
+               gx = xx.ZH.k_(px);
+             gx.preventFallOffEdge && !Ux._preventFallOffLastTick && (0, Px.cL)();
```

#### 2555. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22586` → after: `L22345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22345) · [Before (L22586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22586)

```diff
-             } = bb.OE.zHb(Lb), mb = (0, Yb.e)(Sb, rb, fb, Hb._preventFallOffLastTick);
+             } = xx.ZH.YPx(px), zx = (0, Zx.j)(bx, Fx, fx, Ux._preventFallOffLastTick);
```

#### 2556. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22593` → after: `L22352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22352) · [Before (L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22593)

```diff
-   42516: (bb, Lb, Qb) => {
+   42568: (xx, px, gx) => {
```

#### 2557. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22598` → after: `L22357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22357) · [Before (L22598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22598)

```diff
-     var Yb = Qb(42519);
+     var Zx = gx(42572);
```

#### 2558. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22608-L22609` → after: `L22367-L22368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22367-L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22367-L22368) · [Before (L22608-L22609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22608-L22609)

```diff
-         pE: function(bb, Lb) {},
-         uZ: function(bb, Lb) {},
+         mC: function(xx, px) {},
+         fW: function(xx, px) {},
```

#### 2559. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22613` → after: `L22372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22372) · [Before (L22613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22613)

```diff
-             Yb.length && bb.OE.Y5(Yb[0].n_, "doOnFirstTick")
+             Zx.length && xx.ZH.mG(Zx[0].WG, "doOnFirstTick")
```

#### 2560. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22623` → after: `L22382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22382) · [Before (L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22623)

```diff
-   42529: (bb, Lb, Qb) => {
+   42579: (xx, px, gx) => {
```

#### 2561. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22627-L22638` → after: `L22386-L22397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22386-L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22386-L22397) · [Before (L22627-L22638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22627-L22638)

```diff
-     var Yb = Qb(30),
-       Vb = Qb(11011),
-       Hb = Qb(39829),
-       Sb = Qb(430),
-       rb = Qb(40822),
-       fb = Qb(42533),
-       mb = Qb(42369),
-       Ab = Qb(42375),
-       Fb = Qb(42538),
-       wb = Qb(40718),
-       Xb = Qb(23),
-       Gb = Qb(39202);
+     var Zx = gx(32),
+       Px = gx(11177),
+       Ux = gx(39846),
+       bx = gx(475),
+       Fx = gx(40844),
+       fx = gx(42582),
+       zx = gx(42410),
+       kx = gx(42425),
+       sx = gx(42584),
+       ax = gx(40755),
+       wx = gx(24),
+       Nx = gx(39298);
```

#### 2562. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22656-L22657` → after: `L22415-L22416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22415-L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22415-L22416) · [Before (L22656-L22657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22656-L22657)

```diff
-             const Lb = (0, fb.v)(bb.content).substring(0, Qb - Vb),
-               Hb = (0, fb.z)(bb.content) ? {
+             const px = (0, fx.p)(xx.content).substring(0, gx - Px),
+               Ux = (0, fx.t)(xx.content) ? {
```

#### 2563. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22680` → after: `L22439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22439) · [Before (L22680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22680)

```diff
-             for (const bb of Hb.items)(0, fb.m)(bb.content, bb.sizeCache.x, Hb.y, Hb.height, Yb, bb.sizeCache.width, Vb);
+             for (const xx of Ux.items)(0, fx.i)(xx.content, xx.sizeCache.x, Ux.y, Ux.height, Zx, xx.sizeCache.width, Px);
```

#### 2564. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22684-L22685` → after: `L22443-L22444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22443-L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22443-L22444) · [Before (L22684-L22685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22684-L22685)

```diff
-             bb.items.length > 0 && (0, fb.p)(bb.items.map((bb => bb.content)), 0, bb.y, bb.height, Yb, Vb)
-           }(0, mb.i)(Yb)
+             xx.items.length > 0 && (0, fx.j)(xx.items.map((xx => xx.content)), 0, xx.y, xx.height, Zx, Px)
+           }(0, zx.l)(Zx)
```

#### 2565. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22689` → after: `L22448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22448) · [Before (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22689)

```diff
-         bb.OE.iHb(Lb.planeEId) || function(Lb) {
+         xx.ZH.NPx(px.planeEId) || function(px) {
```

#### 2566. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22694` → after: `L22453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22453) · [Before (L22694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22694)

```diff
-           } = (0, fb.k)(bb, Lb.n_, `${Lb.n_}MultilineText`);
+           } = (0, fx.h)(xx, px.WG, `${px.WG}MultilineText`);
```

#### 2567. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22710` → after: `L22469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22469) · [Before (L22710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22710)

```diff
-         (0, rb.B)(Lb.texture, Yb.width, Yb.height), Lb.plane.gF.set(Yb.width * fb.c.TEXT_PLANE_RATIO, Yb.height * fb.c.TEXT_PLANE_RATIO, 1), lb(Lb, Yb), Lb.sizeCache = Yb
+         (0, Fx.B)(px.texture, Zx.width, Zx.height), px.plane.os.set(Zx.width * fx.c.TEXT_PLANE_RATIO, Zx.height * fx.c.TEXT_PLANE_RATIO, 1), dx(px, Zx), px.sizeCache = Zx
```

#### 2568. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22724` → after: `L22483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22483) · [Before (L22724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22724)

```diff
-         if ((0, Ab.b)(bb)) return void(Lb.newMessageWhileLost ||= !Vb);
+         if ((0, kx.c)(xx)) return void(px.newMessageWhileLost ||= !Px);
```

#### 2569. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22732-L22733` → after: `L22491-L22492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22491-L22492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22491-L22492) · [Before (L22732-L22733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22732-L22733)

```diff
-           const Lb = (0, fb.t)(bb.content, fb.c.DEFAULT_FONT_SIZE),
-             Qb = (0, fb.A)(),
+           const px = (0, fx.m)(xx.content, fx.c.DEFAULT_FONT_SIZE),
+             gx = (0, fx.x)(),
```

#### 2570. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22741-L22742` → after: `L22500-L22501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22500-L22501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22500-L22501) · [Before (L22741-L22742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22741-L22742)

```diff
-             if ((0, fb.z)(Hb)) {
-               const bb = (0, fb.v)(Hb);
+             if ((0, fx.t)(Ux)) {
+               const xx = (0, fx.p)(Ux);
```

#### 2571. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22755-L22756` → after: `L22514-L22515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22514-L22515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22514-L22515) · [Before (L22755-L22756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22755-L22756)

```diff
-                 Qb = Yb[Yb.length - 1].items.reduce(((bb, Lb) => bb + ((0, fb.z)(Lb.content) ? (0, Gb.e)((0, fb.v)(Lb.content)) : Lb.numCharacters)), 0),
-                 Vb = (0, Gb.i)(bb, Qb);
+                 gx = Zx[Zx.length - 1].items.reduce(((xx, px) => xx + ((0, fx.t)(px.content) ? (0, Nx.e)((0, fx.p)(px.content)) : px.numCharacters)), 0),
+                 Px = (0, Nx.f)(xx, gx);
```

#### 2572. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22782` → after: `L22541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22541) · [Before (L22782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22782)

```diff
-               } = (0, fb.e)(Hb.items.map((bb => bb.content)), Qb);
+               } = (0, fx.d)(Ux.items.map((xx => xx.content)), gx);
```

#### 2573. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22794` → after: `L22553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22553) · [Before (L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22794)

```diff
-             for (const bb of Qb.items)(0, fb.z)(bb.content) ? Lb += (0, fb.v)(bb.content).length : Lb += 1;
+             for (const xx of gx.items)(0, fx.t)(xx.content) ? px += (0, fx.p)(xx.content).length : px += 1;
```

#### 2574. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22797-L22798` → after: `L22556-L22557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22556-L22557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22556-L22557) · [Before (L22797-L22798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22797-L22798)

```diff
-         const mb = (0, rb.h)(Lb.texture);
-         mb.clearRect(0, 0, Lb.sizeCache.width, Lb.sizeCache.height), mb.fillStyle = null !== (Yb = Lb.processedTextBox.backgroundColor) && void 0 !== Yb ? Yb : "#22283b", mb.fillRect(0, 0, Lb.sizeCache.width, Lb.sizeCache.height), Lb.drawnCharCount > 0 ? Qb(Lb, Tb(Lb.processedTex … [truncated]
+         const zx = (0, Fx.l)(px.texture);
+         zx.clearRect(0, 0, px.sizeCache.width, px.sizeCache.height), zx.fillStyle = null !== (Zx = px.processedTextBox.backgroundColor) && void 0 !== Zx ? Zx : "#22283b", zx.fillRect(0, 0, px.sizeCache.width, px.sizeCache.height), px.drawnCharCount > 0 ? gx(px, lx(px.processedTex … [truncated]
```

#### 2575. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22803-L22806` → after: `L22562-L22565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22562-L22565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22562-L22565) · [Before (L22803-L22806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22803-L22806)

```diff
-         const wb = bb.OE.fSb(Lb.planeEId);
-         let Xb = null !== (Yb = Lb.yOffset) && void 0 !== Yb ? Yb : 2.1;
-         const Gb = bb.OE.KJ(Lb.n_),
-           Tb = bb.OE.KJ(bb.i_);
+         const ax = xx.ZH.ZUx(px.planeEId);
+         let wx = null !== (Zx = px.yOffset) && void 0 !== Zx ? Zx : 2.1;
+         const Nx = xx.ZH.Qq(px.WG),
+           lx = xx.ZH.Qq(xx.rM);
```

#### 2576. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22810` → after: `L22569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22569) · [Before (L22810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22810)

```diff
-           const Lb = bb.camera.VQb();
+           const px = xx.camera.jxx();
```

#### 2577. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22816` → after: `L22575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22575) · [Before (L22816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22816)

```diff
-           sb = null !== (Vb = Lb.xOffset) && void 0 !== Vb ? Vb : .6;
+           qx = null !== (Px = px.xOffset) && void 0 !== Px ? Px : .6;
```

#### 2578. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22823-L22825` → after: `L22582-L22584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22582-L22584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22582-L22584) · [Before (L22823-L22825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22823-L22825)

```diff
-         const Pb = bb.OE.zHb(Lb.n_);
-         Xb += null !== (Hb = null === Pb || void 0 === Pb || null === (Sb = Pb.meshOffset) || void 0 === Sb ? void 0 : Sb[1]) && void 0 !== Hb ? Hb : 0, xb += null !== (rb = null === Pb || void 0 === Pb || null === (mb = Pb.meshOffset) || void 0 === mb ? void 0 : mb[0]) && void 0 … [truncated]
-         Xb -= Qb.height * fb.c.TEXT_PLANE_RATIO / 2, bb.OE.iHb(Lb.planeEId) && (wb.offset[1] = Xb, wb.offset[0] = xb, wb.offset[2] = zb)
+         const ox = xx.ZH.YPx(px.WG);
+         wx += null !== (Ux = null === ox || void 0 === ox || null === (bx = ox.meshOffset) || void 0 === bx ? void 0 : bx[1]) && void 0 !== Ux ? Ux : 0, hx += null !== (Fx = null === ox || void 0 === ox || null === (zx = ox.meshOffset) || void 0 === zx ? void 0 : zx[0]) && void 0 … [truncated]
+         wx -= gx.height * fx.c.TEXT_PLANE_RATIO / 2, xx.ZH.NPx(px.planeEId) && (ax.offset[1] = wx, ax.offset[0] = hx, ax.offset[2] = nx)
```

#### 2579. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22829` → after: `L22588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22588) · [Before (L22829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22829)

```diff
-         return bb.OE.iHb(Lb.planeEId) ? (Lb.missingPlaneLogged = !1, Lb.plane) : (Lb.missingPlaneLogged || (0, Ab.b)(bb) || (Lb.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
+         return xx.ZH.NPx(px.planeEId) ? (px.missingPlaneLogged = !1, px.plane) : (px.missingPlaneLogged || (0, kx.c)(xx) || (px.missingPlaneLogged = !0, console.error("planeEId mesh did not exist")), null)
```

#### 2580. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22833` → after: `L22592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22592) · [Before (L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22833)

```diff
-         const Qb = bb.OE.getState(Lb.n_, "hidingMeshManager");
+         const gx = xx.ZH.getState(px.WG, "hidingMeshManager");
```

#### 2581. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22836-L22837` → after: `L22595-L22596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22595-L22596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22595-L22596) · [Before (L22836-L22837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22836-L22837)

```diff
-       return (0, Ab.f)(bb.eF.N_(), (() => {
-         for (const Qb of bb.OE.U_(Lb)) {
+       return (0, kx.e)(xx.Ts.pG(), (() => {
+         for (const gx of xx.ZH.QG(px)) {
```

#### 2582. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22867-L22870` → after: `L22626-L22629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22626-L22629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22626-L22629) · [Before (L22867-L22870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22867-L22870)

```diff
-         pE: function(Lb, Qb) {
-           Qb._visibilityCombinator = new Hb.d((Lb => {
-             (0, wb.p)(bb, Qb.planeEId, Lb)
-           })), Qb.hideNametagSub = Yb.i.subscribe("appManagerUpdated|areNametagsHidden", (bb => {
+         mC: function(px, gx) {
+           gx._visibilityCombinator = new Ux.e((px => {
+             (0, ax.q)(xx, gx.planeEId, px)
+           })), gx.hideNametagSub = Zx.m.subscribe("appManagerUpdated|areNametagsHidden", (xx => {
```

#### 2583. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22872` → after: `L22631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22631) · [Before (L22872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22872)

```diff
-           })), Qb._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !Xb.c.get("areNametagsHidden")), sb(Qb), Qb.textBoxSub = Yb.i.subscribe(`otherEntitySettingsClientifiedEId|${Lb}|multilineTextBox`, (bb => {
+           })), gx._visibilityCombinator.setBooleanType("multilineTextBoxEnabled", !wx.e.get("areNametagsHidden")), qx(gx), gx.textBoxSub = Zx.m.subscribe(`otherEntitySettingsClientifiedEId|${px}|multilineTextBox`, (xx => {
```

#### 2584. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22875` → after: `L22634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22634) · [Before (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22875)

```diff
-           Qb.unsubscribeKeyPromptChanges = (0, Vb.n)((() => {
+           gx.unsubscribeKeyPromptChanges = (0, Px.l)((() => {
```

#### 2585. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22877-L22878` → after: `L22636-L22637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22636-L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22636-L22637) · [Before (L22877-L22878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22877-L22878)

```diff
-             null !== (bb = Qb.textBox) && void 0 !== bb && null !== (Lb = bb.content) && void 0 !== Lb && Lb.some(Sb.yb) && ab(Qb, !0)
-           })), bb.i_ in bb.Wk && Lb in bb.Wk[bb.i_] && "multilineTextBox" in bb.Wk[bb.i_][Lb] && (Qb.textBox = bb.Wk[bb.i_][Lb].multilineTextBox), ab(Qb)
+             null !== (xx = gx.textBox) && void 0 !== xx && null !== (px = xx.content) && void 0 !== px && px.some(bx.rb) && vx(gx, !0)
+           })), xx.rM in xx.gc && px in xx.gc[xx.rM] && "multilineTextBox" in xx.gc[xx.rM][px] && (gx.textBox = xx.gc[xx.rM][px].multilineTextBox), vx(gx)
```

#### 2586. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22884` → after: `L22643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22643) · [Before (L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22884)

```diff
-             Qb && ((0, fb.E)(Qb, (0, Fb.o)(null === (Yb = Vb.textBox) || void 0 === Yb ? void 0 : Yb.visibleThroughWalls, bb.dJ.canSeeNametagsThroughWalls)), sb(Vb), null !== Vb.timeSinceAnimationStart && Vb.textBox && (Vb.timeSinceAnimationStart += Lb, Vb.toDrawCharCount = Math. … [truncated]
+             gx && ((0, fx.y)(gx, (0, sx.r)(null === (Zx = Px.textBox) || void 0 === Zx ? void 0 : Zx.visibleThroughWalls, xx.lL.canSeeNametagsThroughWalls)), qx(Px), null !== Px.timeSinceAnimationStart && Px.textBox && (Px.timeSinceAnimationStart += px, Px.toDrawCharCount = Math. … [truncated]
```

#### 2587. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22887` → after: `L22646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22646) · [Before (L22887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22887)

```diff
-         qE: function(Lb, Qb) {
+         UH: function(px, gx) {
```

#### 2588. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22893-L22895` → after: `L22652-L22654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22652-L22654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22652-L22654) · [Before (L22893-L22895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22893-L22895)

```diff
-               const Qb = (0, fb.E)(Lb, (0, Fb.o)(null === (Yb = Vb.textBox) || void 0 === Yb ? void 0 : Yb.visibleThroughWalls, bb.dJ.canSeeNametagsThroughWalls)),
-                 Hb = (0, Fb.q)(bb, Vb.n_, Vb.planeEId, Qb);
-               (0, Fb.h)(bb, Vb.planeEId), Lb.gF.set(Vb.sizeCache.width * fb.c.TEXT_PLANE_RATIO * Hb, Vb.sizeCache.height * fb.c.TEXT_PLANE_RATIO * Hb, 1)
+               const gx = (0, fx.y)(px, (0, sx.r)(null === (Zx = Px.textBox) || void 0 === Zx ? void 0 : Zx.visibleThroughWalls, xx.lL.canSeeNametagsThroughWalls)),
+                 Ux = (0, sx.t)(xx, Px.WG, Px.planeEId, gx);
+               (0, sx.k)(xx, Px.planeEId), px.os.set(Px.sizeCache.width * fx.c.TEXT_PLANE_RATIO * Ux, Px.sizeCache.height * fx.c.TEXT_PLANE_RATIO * Ux, 1)
```

#### 2589. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22899` → after: `L22658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22658) · [Before (L22899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22899)

```diff
-         uZ: function(Lb, Qb) {
+         fW: function(px, gx) {
```

#### 2590. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22901` → after: `L22660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22660) · [Before (L22901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22901)

```diff
-           bb.OE.deleteEntity(Qb.planeEId), Yb.i.unsubscribe(Qb.textBoxSub), Yb.i.unsubscribe(Qb.hideNametagSub), null === (Vb = Qb.unsubscribeKeyPromptChanges) || void 0 === Vb || Vb.call(Qb)
+           xx.ZH.deleteEntity(gx.planeEId), Zx.m.unsubscribe(gx.textBoxSub), Zx.m.unsubscribe(gx.hideNametagSub), null === (Px = gx.unsubscribeKeyPromptChanges) || void 0 === Px || Px.call(gx)
```

#### 2591. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22906` → after: `L22665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22665) · [Before (L22906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22906)

```diff
-   42553: (bb, Lb, Qb) => {
+   42597: (xx, px, gx) => {
```

#### 2592. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22910` → after: `L22669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22669) · [Before (L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22910)

```diff
-     var Yb = Qb(453),
+     var Zx = gx(505),
```

#### 2593. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22912-L22941` → after: `L22671-L22700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22671-L22700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22671-L22700) · [Before (L22912-L22941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22912-L22941)

```diff
-       Hb = Qb(40822),
-       Sb = Qb(41932),
-       rb = Qb(40868),
-       fb = Qb(42538),
-       mb = Qb(41964),
-       Ab = Qb(30),
-       Fb = Qb(11011),
-       wb = Qb(430),
-       Xb = Qb(717),
-       Gb = Qb(42567),
-       Tb = Qb(2962),
-       kb = Qb(111),
-       ib = Qb(39775),
-       ab = Qb(42060),
-       lb = Qb(39829),
-       Nb = Qb(40237),
- ... (14 more removed lines; see GitHub link above)
+       Ux = gx(40844),
+       bx = gx(41989),
+       Fx = gx(40919),
+       fx = gx(42584),
+       zx = gx(42021),
+       kx = gx(32),
+       sx = gx(11177),
+       ax = gx(475),
+       wx = gx(734),
+       Nx = gx(42607),
+       lx = gx(3009),
+       Ix = gx(110),
+       cx = gx(39799),
+       vx = gx(42111),
+       dx = gx(39846),
+       Yx = gx(40249),
+ ... (14 more added lines; see GitHub link above)
```

#### 2594. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22958` → after: `L22717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22717) · [Before (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22958)

```diff
-         return Number.isFinite(Qb) && Qb > 0 ? Qb : Lb
+         return Number.isFinite(gx) && gx > 0 ? gx : px
```

#### 2595. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22972` → after: `L22731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22731) · [Before (L22972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22972)

```diff
-         const Yb = null !== (Qb = bb.applyTo) && void 0 !== Qb ? Qb : "both";
+         const Zx = null !== (gx = xx.applyTo) && void 0 !== gx ? gx : "both";
```

#### 2596. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22978` → after: `L22737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22737) · [Before (L22978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22978)

```diff
-         return "glow" === bb.style ? 3 * Lb : Math.ceil(Lb / 2) + 1
+         return "glow" === xx.style ? 3 * px : Math.ceil(px / 2) + 1
```

#### 2597. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22992` → after: `L22751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22751) · [Before (L22992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22992)

```diff
-         return Math.round(Vb().CS(bb.OE.KJ(bb.i_), bb.OE.KJ(Lb)))
+         return Math.round(Px().Gb(xx.ZH.Qq(xx.rM), xx.ZH.Qq(px)))
```

#### 2598. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L22996-L22997` → after: `L22755-L22756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22755-L22756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22755-L22756) · [Before (L22996-L22997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L22996-L22997)

```diff
-         const Lb = Db(bb.n_),
-           Qb = (0, Nb.b)(Lb, bb._lastUpdateDist, bb._lastUpdateTime);
+         const px = ix(xx.WG),
+           gx = (0, Yx.d)(px, xx._lastUpdateDist, xx._lastUpdateTime);
```

#### 2599. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23002-L23003` → after: `L22761-L22762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22761-L22762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22761-L22762) · [Before (L23002-L23003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23002-L23003)

```diff
-         const Qb = (0, Tb.e)();
-         return Lb === bb.i_ || "Player" !== Qb.getLifeformType(Lb) ? null : (0, zb.i)(Qb.getRawEntityName(Lb), gb.c.shown)
+         const gx = (0, lx.c)();
+         return px === xx.rM || "Player" !== gx.getLifeformType(px) ? null : (0, nx.h)(gx.getRawEntityName(px), Lx.b.shown)
```

#### 2600. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23009-L23011` → after: `L22768-L22770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22768-L22770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22768-L22770) · [Before (L23009-L23011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23009-L23011)

```diff
-         const Qb = (0, sb.e)(bb.content, (0, sb.A)()),
-           Vb = (0, sb.e)(bb.subtitle, (0, sb.A)()),
-           Hb = (0, sb.i)(Lb),
+         const gx = (0, qx.d)(xx.content, (0, qx.x)()),
+           Px = (0, qx.d)(xx.subtitle, (0, qx.x)()),
+           Ux = (0, qx.g)(px),
```

#### 2601. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23016` → after: `L22775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22775) · [Before (L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23016)

```diff
-             return "never" === (null !== (Lb = null === (Qb = bb.healthbar) || void 0 === Qb ? void 0 : Qb.display) && void 0 !== Lb ? Lb : "onDamage") ? 0 : Yb(bb) + yb(bb)
+             return "never" === (null !== (px = null === (gx = xx.healthbar) || void 0 === gx ? void 0 : gx.display) && void 0 !== px ? px : "onDamage") ? 0 : Zx(xx) + Sx(xx)
```

#### 2602. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23035` → after: `L22794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22794) · [Before (L23035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23035)

```diff
-           mb = (0, Hb.h)(fb),
+           zx = (0, Ux.l)(fx),
```

#### 2603. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23046` → after: `L22805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22805) · [Before (L23046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23046)

```diff
-               Fb = Kb.b.getTexture(rb, pb.h.ICON).url,
+               sx = Hx.c.getTexture(Fx, Bx.i.ICON).url,
```

#### 2604. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23049` → after: `L22808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22808) · [Before (L23049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23049)

```diff
-               Qb.nameTagId === Ab && (mb.imageSmoothingEnabled = !1, mb.drawImage(wb, Yb, Hb, 64, 64), (0, Jb.i)(fb))
+               gx.nameTagId === kx && (zx.imageSmoothingEnabled = !1, zx.drawImage(ax, Zx, Ux, 64, 64), (0, Tx.l)(fx))
```

#### 2605. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23061` → after: `L22820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22820) · [Before (L23061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23061)

```diff
-         if ((0, sb.p)(bb.content, kb, Tb, rb.height.content, fb, Fb), bb.subtitle) {
+         if ((0, qx.j)(xx.content, Ix, lx, Fx.height.content, fx, sx), xx.subtitle) {
```

#### 2606. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23064` → after: `L22823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22823) · [Before (L23064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23064)

```diff
-           mb.fillStyle = bb.subtitleBackgroundColor, mb.fillRect(Xb, Tb, wb, rb.height.subtitle), (0, sb.p)(bb.subtitle, Lb, Tb, rb.height.subtitle, fb, Fb)
+           zx.fillStyle = xx.subtitleBackgroundColor, zx.fillRect(wx, lx, ax, Fx.height.subtitle), (0, qx.j)(xx.subtitle, px, lx, Fx.height.subtitle, fx, sx)
```

#### 2607. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23081` → after: `L22840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22840) · [Before (L23081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23081)

```diff
-             const Hb = [...Vb && Vb.length > 0 ? Vb : Lb].sort(((bb, Lb) => bb.healthFraction - Lb.healthFraction)),
+             const Ux = [...Px && Px.length > 0 ? Px : px].sort(((xx, px) => xx.healthFraction - px.healthFraction)),
```

#### 2608. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23083` → after: `L22842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22842) · [Before (L23083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23083)

```diff
-             return (null !== Sb && void 0 !== Sb ? Sb : Hb[Hb.length - 1]).colour
+             return (null !== bx && void 0 !== bx ? bx : Ux[Ux.length - 1]).colour
```

#### 2609. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23139` → after: `L22898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22898) · [Before (L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23139)

```diff
-         }(0, Jb.i)(fb)
+         }(0, Tx.l)(fx)
```

#### 2610. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23143` → after: `L22902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22902) · [Before (L23143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23143)

```diff
-         null !== Lb.planeEId && (bb.OE.deleteEntity(Lb.planeEId), Lb.planeEId = null, Lb._planeMesh = null, Lb._planeTexture = null, Lb._lightState = null, Lb._scaleX = NaN, Lb._scaleY = NaN, Lb._offsetY = NaN)
+         null !== px.planeEId && (xx.ZH.deleteEntity(px.planeEId), px.planeEId = null, px._planeMesh = null, px._planeTexture = null, px._lightState = null, px._scaleX = NaN, px._scaleY = NaN, px._offsetY = NaN)
```

#### 2611. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23153-L23154` → after: `L22912-L22913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22912-L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22912-L22913) · [Before (L23153-L23154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23153-L23154)

```diff
-           } = (0, sb.k)(bb, Lb.n_, `${Lb.n_}NameTag`, 1, 1, !0);
-           Lb.planeEId = Qb, Lb._planeMesh = Yb, Lb._planeTexture = Hb, Lb._lightState = Sb, bb.OE.fSb(Qb).TSb = (Qb, Yb) => {
+           } = (0, qx.h)(xx, px.WG, `${px.WG}NameTag`, 1, 1, !0);
+           px.planeEId = gx, px._planeMesh = Zx, px._planeTexture = Ux, px._lightState = bx, xx.ZH.ZUx(gx).zUx = (gx, Zx) => {
```

#### 2612. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23157` → after: `L22916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22916) · [Before (L23157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23157)

```diff
-               const mb = null !== (Qb = null === (Yb = bb.Wk[bb.i_][Lb.n_]) || void 0 === Yb ? void 0 : Yb.meshScaling) && void 0 !== Qb ? Qb : {},
+               const zx = null !== (gx = null === (Zx = xx.gc[xx.rM][px.WG]) || void 0 === Zx ? void 0 : Zx.meshScaling) && void 0 !== gx ? gx : {},
```

#### 2613. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23160-L23163` → after: `L22919-L22922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22919-L22922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22919-L22922) · [Before (L23160-L23163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23160-L23163)

```diff
-                 wb = GL(Lb.n_),
-                 Xb = (0, Tb.e)().vLb(Lb.n_);
-               let Gb = (null !== (Hb = Lb.nameYOffset) && void 0 !== Hb ? Hb : Eb.d) * Xb;
-               const kb = bb.OE.zHb(Lb.n_);
+                 ax = Np(px.WG),
+                 wx = (0, lx.c)().Gxx(px.WG);
+               let Nx = (null !== (Ux = px.nameYOffset) && void 0 !== Ux ? Ux : Jx.c) * wx;
+               const Ix = xx.ZH.YPx(px.WG);
```

#### 2614. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23165` → after: `L22924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22924) · [Before (L23165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23165)

```diff
-                 const bb = (0, Tb.e)().getLifeformType(Lb.n_);
+                 const xx = (0, lx.c)().getLifeformType(px.WG);
```

#### 2615. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23167` → after: `L22926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22926) · [Before (L23167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23167)

```diff
-                 if (null !== bb) Gb += (null !== (ib = null === (lb = (0, ab.e)(bb).poseNameRise) || void 0 === lb ? void 0 : lb[kb.pose]) && void 0 !== ib ? ib : 0) * Xb
+                 if (null !== xx) Nx += (null !== (cx = null === (dx = (0, vx.g)(xx).poseNameRise) || void 0 === dx ? void 0 : dx[Ix.pose]) && void 0 !== cx ? cx : 0) * wx
```

#### 2616. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23169-L23170` → after: `L22928-L22929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22928-L22929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22928-L22929) · [Before (L23169-L23170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23169-L23170)

```diff
-               if (Gb += null !== (Sb = null === kb || void 0 === kb || null === (rb = kb.meshOffset) || void 0 === rb ? void 0 : rb[1]) && void 0 !== Sb ? Sb : 0, wb) {
-                 const Qb = .23 * (Vb().CS(bb.OE.KJ(bb.i_), bb.OE.KJ(Lb.n_)) - fb.d) / fb.d;
+               if (Nx += null !== (bx = null === Ix || void 0 === Ix || null === (Fx = Ix.meshOffset) || void 0 === Fx ? void 0 : Fx[1]) && void 0 !== bx ? bx : 0, ax) {
+                 const gx = .23 * (Px().Gb(xx.ZH.Qq(xx.rM), xx.ZH.Qq(px.WG)) - fx.d) / fx.d;
```

#### 2617. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23180-L23182` → after: `L22939-L22941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22939-L22941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22939-L22941) · [Before (L23180-L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23180-L23182)

```diff
-         const rb = (0, sb.e)(Qb.content, (0, sb.A)()),
-           mb = (0, sb.e)(Qb.subtitle, (0, sb.A)()),
-           Ab = (0, sb.i)(Lb.effects);
+         const Fx = (0, qx.d)(gx.content, (0, qx.x)()),
+           zx = (0, qx.d)(gx.subtitle, (0, qx.x)()),
+           kx = (0, qx.g)(px.effects);
```

#### 2618. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23202` → after: `L22961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22961) · [Before (L23202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23202)

```diff
-         } = bb, Vb = kL(bb.n_, Lb, sb.c.TEXT_PLANE_RATIO * Yb.width.full), Hb = Vb * sb.c.TEXT_PLANE_RATIO * Yb.height.full;
+         } = xx, Px = Ip(xx.WG, px, qx.c.TEXT_PLANE_RATIO * Zx.width.full), Ux = Px * qx.c.TEXT_PLANE_RATIO * Zx.height.full;
```

#### 2619. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23207` → after: `L22966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22966) · [Before (L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23207)

```diff
-         bb._scaleX === Lb && bb._scaleY === Qb || (bb._scaleX = Lb, bb._scaleY = Qb, bb._planeMesh.gF.set(Lb, Qb, 1))
+         xx._scaleX === px && xx._scaleY === gx || (xx._scaleX = px, xx._scaleY = gx, xx._planeMesh.os.set(px, gx, 1))
```

#### 2620. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23212` → after: `L22971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22971) · [Before (L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23212)

```diff
-         return null !== (Lb = bb.name) && void 0 !== Lb ? Lb : (0, Tb.e)().getEntityName(bb.n_, !kb.featureFlags.canSeeRealPlayerNames)
+         return null !== (px = xx.name) && void 0 !== px ? px : (0, lx.c)().getEntityName(xx.WG, !Ix.featureFlags.canSeeRealPlayerNames)
```

#### 2621. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23221` → after: `L22980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22980) · [Before (L23221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23221)

```diff
-         if ((0, eb.b)(bb)) return;
+         if ((0, Cx.c)(xx)) return;
```

#### 2622. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23226` → after: `L22985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22985) · [Before (L23226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23226)

```diff
-           (Lb = Lb ? JSON.parse(JSON.stringify(Lb)) : {}).content ? Lb.content = (0, sb.t)(Lb.content, sb.c.DEFAULT_FONT_SIZE) : Lb.content = [{
+           (px = px ? JSON.parse(JSON.stringify(px)) : {}).content ? px.content = (0, qx.m)(px.content, qx.c.DEFAULT_FONT_SIZE) : px.content = [{
```

#### 2623. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23229-L23230` → after: `L22988-L22989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22988-L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22988-L22989) · [Before (L23229-L23230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23229-L23230)

```diff
-           const Sb = (0, Tb.e)().getPlayerRanks(bb).map((bb => Xb.i[bb])).filter((bb => bb.nameTag && bb.visible)),
-             rb = "Player" === (0, Tb.e)().getLifeformType(bb) ? (0, Pb.g)(Lb.backgroundColor) : null;
+           const bx = (0, lx.c)().getPlayerRanks(xx).map((xx => wx.k[xx])).filter((xx => xx.nameTag && xx.visible)),
+             Fx = "Player" === (0, lx.c)().getLifeformType(xx) ? (0, ox.g)(px.backgroundColor) : null;
```

#### 2624. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23232` → after: `L22991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22991) · [Before (L23232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23232)

```diff
-           const fb = Xb.t[Yb];
+           const fx = wx.w[Zx];
```

#### 2625. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23234` → after: `L22993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22993) · [Before (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23234)

```diff
-             for (const Ab of Lb.content)(0, sb.z)(Ab) && (Ab.style ? (0, wb.fc)(Ab.style) || (Ab.style.color = fb) : Ab.style = {
+             for (const kx of px.content)(0, qx.t)(kx) && (kx.style ? (0, ax.Ub)(kx.style) || (kx.style.color = fx) : kx.style = {
```

#### 2626. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23238` → after: `L22997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R22997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L22997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L22997) · [Before (L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23238)

```diff
-           if (null === mb ? nb.delete(bb) : (Lb.content.push(xb.i[mb]), nb.set(bb, mb)), GL(bb)) {
+           if (null === zx ? Ex.delete(xx) : (px.content.push(hx.j[zx]), Ex.set(xx, zx)), Np(xx)) {
```

#### 2627. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23241` → after: `L23000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23000) · [Before (L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23241)

```diff
-               str: ` ${Qb}m`,
+               str: ` ${gx}m`,
```

#### 2628. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23247-L23248` → after: `L23006-L23007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23006-L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23006-L23007) · [Before (L23247-L23248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23247-L23248)

```diff
-           return Lb.subtitle && (Lb.subtitle = (0, sb.t)(Lb.subtitle, sb.c.DEFAULT_SUBTITLE_FONT_SIZE)), Lb.backgroundColor = null !== (Vb = Lb.backgroundColor) && void 0 !== Vb ? Vb : "#22283b", Lb.subtitleBackgroundColor = null !== (Hb = Lb.subtitleBackgroundColor) && void 0 != … [truncated]
-         }(Lb.n_, Lb.nameTagInfo, Qb, Lb.nameColour);
+           return px.subtitle && (px.subtitle = (0, qx.m)(px.subtitle, qx.c.DEFAULT_SUBTITLE_FONT_SIZE)), px.backgroundColor = null !== (Px = px.backgroundColor) && void 0 !== Px ? Px : "#22283b", px.subtitleBackgroundColor = null !== (Ux = px.subtitleBackgroundColor) && void 0 != … [truncated]
+         }(px.WG, px.nameTagInfo, gx, px.nameColour);
```

#### 2629. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23251` → after: `L23010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23010) · [Before (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23251)

```diff
-             const Qb = (0, Hb.h)(bb._planeTexture);
+             const gx = (0, Ux.l)(xx._planeTexture);
```

#### 2630. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23254-L23255` → after: `L23013-L23014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23013-L23014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23013-L23014) · [Before (L23254-L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23254-L23255)

```diff
-               const Vb = null !== (Qb = null === (Yb = Lb.healthbar) || void 0 === Yb ? void 0 : Yb.display) && void 0 !== Qb ? Qb : "onDamage";
-               return "never" === Vb ? null : "always" === Vb ? null !== (Hb = bb.hb) && void 0 !== Hb ? Hb : 1 : bb.healthTimeout ? bb.hb : null;
+               const Px = null !== (gx = null === (Zx = px.healthbar) || void 0 === Zx ? void 0 : Zx.display) && void 0 !== gx ? gx : "onDamage";
+               return "never" === Px ? null : "always" === Px ? null !== (Ux = xx.mx) && void 0 !== Ux ? Ux : 1 : xx.healthTimeout ? xx.mx : null;
```

#### 2631. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23262` → after: `L23021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23021) · [Before (L23262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23262)

```diff
-           Zb(Lb.n_) !== (null !== (bb = nb.get(Lb.n_)) && void 0 !== bb ? bb : null) && fL(Lb)
+           mx(px.WG) !== (null !== (xx = Ex.get(px.WG)) && void 0 !== xx ? xx : null) && fp(px)
```

#### 2632. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23264` → after: `L23023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23023) · [Before (L23264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23264)

```diff
-       })), (0, Pb.i)((() => {
+       })), (0, ox.j)((() => {
```

#### 2633. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23266` → after: `L23025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23025) · [Before (L23266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23266)

```diff
-       })), (0, eb.f)(bb.eF.N_(), (() => {
+       })), (0, Cx.e)(xx.Ts.pG(), (() => {
```

#### 2634. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23280` → after: `L23039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23039) · [Before (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23280)

```diff
-         const Yb = (0, Tb.e)().getLifeformType(Lb);
+         const Zx = (0, lx.c)().getLifeformType(px);
```

#### 2635. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23282` → after: `L23041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23041) · [Before (L23282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23282)

```diff
-         return !!(null === (Qb = bb.OE.fSb(Lb)) || void 0 === Qb ? void 0 : Qb.XG)
+         return !!(null === (gx = xx.ZH.ZUx(px)) || void 0 === gx ? void 0 : gx.CN)
```

#### 2636. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23290` → after: `L23049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23049) · [Before (L23290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23290)

```diff
-             bb.NT("Error updating a nametag", Lb)
+             xx.Dl("Error updating a nametag", px)
```

#### 2637. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23302` → after: `L23061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23061) · [Before (L23302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23302)

```diff
-         return null !== (Qb = bb.i_ !== Lb && (null === (Yb = bb.Wk[bb.i_][Lb]) || void 0 === Yb ? void 0 : Yb.hasPriorityNametag)) && void 0 !== Qb && Qb
+         return null !== (gx = xx.rM !== px && (null === (Zx = xx.gc[xx.rM][px]) || void 0 === Zx ? void 0 : Zx.hasPriorityNametag)) && void 0 !== gx && gx
```

#### 2638. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23313` → after: `L23072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23072) · [Before (L23313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23313)

```diff
-         if (Vb === Hb && !Kb.b.getTexture(Hb, pb.h.ICON).notFound) {
+         if (Px === Ux && !Hx.c.getTexture(Ux, Bx.i.ICON).notFound) {
```

#### 2639. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23318` → after: `L23077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23077) · [Before (L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23318)

```diff
-             !Sb || null !== (rb = (0, Tb.e)().client) && void 0 !== rb && rb.isReplayMode() || (Lb = setTimeout((() => {
+             !bx || null !== (Fx = (0, lx.c)().client) && void 0 !== Fx && Fx.isReplayMode() || (px = setTimeout((() => {
```

#### 2640. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23332` → after: `L23091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23091) · [Before (L23332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23332)

```diff
-         const Hb = bb.eF.engine,
+         const Ux = xx.Ts.engine,
```

#### 2641. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23335` → after: `L23094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23094) · [Before (L23335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23335)

```diff
-           mb = (0, Eb.g)(Vb) * (0, Gb.h)(Sb, rb);
+           zx = (0, Jx.e)(Px) * (0, Nx.g)(bx, Fx);
```

#### 2642. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23337` → after: `L23096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23096) · [Before (L23337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23337)

```diff
-         const Ab = Math.tan(bb.eF.XQb().fov / 2);
+         const kx = Math.tan(xx.Ts.Fpx().fov / 2);
```

#### 2643. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23344-L23351` → after: `L23103-L23110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23103-L23110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23103-L23110) · [Before (L23344-L23351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23344-L23351)

```diff
-         const Yb = bb.OE.zHb(Lb.n_),
-           Hb = GL(Lb.n_),
-           Ab = (0, sb.E)(Lb._planeMesh, bb.dJ.canSeeNametagsThroughWalls, null === Yb || void 0 === Yb ? void 0 : Yb.crouching, Hb),
-           Fb = bb.OE.pLb(Lb.planeEId).ZLb,
-           wb = Vb().copy(Bb, (0, fb.i)(bb)),
-           Xb = Vb().CS(Fb, wb),
-           Gb = bb.OE.iHb(Lb.planeEId).offset,
-           Tb = Qb ? (0, fb.q)(bb, Lb.n_, Lb.planeEId, Ab) : 1;
+         const Zx = xx.ZH.YPx(px.WG),
+           Ux = Np(px.WG),
+           kx = (0, qx.y)(px._planeMesh, xx.lL.canSeeNametagsThroughWalls, null === Zx || void 0 === Zx ? void 0 : Zx.crouching, Ux),
+           sx = xx.ZH.hxx(px.planeEId).Vxx,
+           ax = Px().copy(Kx, (0, fx.m)(xx)),
+           wx = Px().Gb(sx, ax),
+           Nx = xx.ZH.NPx(px.planeEId).offset,
+           lx = gx ? (0, fx.t)(xx, px.WG, px.planeEId, kx) : 1;
```

#### 2644. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23359-L23360` → after: `L23118-L23119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23118-L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23118-L23119) · [Before (L23359-L23360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23359-L23360)

```diff
-         Qb && (0, fb.h)(bb, Lb.planeEId);
-         const kb = (0, fb.l)(Xb, Hb, Ab) * Tb,
+         gx && (0, fx.k)(xx, px.planeEId);
+         const Ix = (0, fx.p)(wx, Ux, kx) * lx,
```

#### 2645. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23362` → after: `L23121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23121) · [Before (L23362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23362)

```diff
-         if (Lb._layoutHeight = ib, bb.eF.jT && Lb._planeMesh.isEnabled() && Lb._planeMesh.isVisible) {
+         if (px._layoutHeight = cx, xx.Ts.il && px._planeMesh.isEnabled() && px._planeMesh.isVisible) {
```

#### 2646. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23364` → after: `L23123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23123) · [Before (L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23364)

```diff
-           const Qb = (0, Sb.c)(bb, Lb.n_),
+           const gx = (0, bx.f)(xx, px.WG),
```

#### 2647. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23368-L23369` → after: `L23127-L23128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23127-L23128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23127-L23128) · [Before (L23368-L23369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23368-L23369)

```diff
-           const fb = Mb.b.clamp(Yb / Vb, 0, 1),
-             Ab = Mb.b.lerp(null !== (lb = Hb) && void 0 !== lb ? lb : AL, FL, fb);
+           const fx = ex.d.clamp(Zx / Px, 0, 1),
+             kx = ex.d.lerp(null !== (dx = Ux) && void 0 !== dx ? dx : kp, sp, fx);
```

#### 2648. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23371` → after: `L23130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23130) · [Before (L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23371)

```diff
-           const Fb = (0, mb.applyHeldLightTint)(bb, Lb.n_, Qb, qb);
+           const sx = (0, zx.applyHeldLightTint)(xx, px.WG, gx, Vx);
```

#### 2649. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23386` → after: `L23145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23145) · [Before (L23386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23386)

```diff
-           hb: null,
+           mx: null,
```

#### 2650. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23418-L23419` → after: `L23177-L23178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23177-L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23177-L23178) · [Before (L23418-L23419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23418-L23419)

```diff
-         pE: function(Lb, Qb) {
-           Qb.effects = {}, vb.add(Qb), Qb._lightId = `nt_${Lb}`, Qb._visibilityCombinator = new lb.d((Lb => {
+         mC: function(px, gx) {
+           gx.effects = {}, jx.add(gx), gx._lightId = `nt_${px}`, gx._visibilityCombinator = new dx.e((px => {
```

#### 2651. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23421-L23423` → after: `L23180-L23182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23180-L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23180-L23182) · [Before (L23421-L23423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23421-L23423)

```diff
-             const Yb = bb.OE.WHb(Qb.n_);
-             Yb ? Yb.meshEnabledCombinator.forceUpdate() : (0, jb.p)(bb, Qb.planeEId, Lb)
-           })), Qb.entityMeshScalingSub = Ab.i.subscribe(`otherEntitySettingsClientifiedEId|${Lb}|meshScaling`, (bb => {
+             const Zx = xx.ZH.VPx(gx.WG);
+             Zx ? Zx.meshEnabledCombinator.forceUpdate() : (0, yx.q)(xx, gx.planeEId, px)
+           })), gx.entityMeshScalingSub = kx.m.subscribe(`otherEntitySettingsClientifiedEId|${px}|meshScaling`, (xx => {
```

#### 2652. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23425` → after: `L23184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23184) · [Before (L23425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23425)

```diff
-           })), Qb.nameTagInfoSub = Ab.i.subscribe(`otherEntitySettingsClientifiedEId|${Lb}|nameTagInfo`, (bb => {
+           })), gx.nameTagInfoSub = kx.m.subscribe(`otherEntitySettingsClientifiedEId|${px}|nameTagInfo`, (xx => {
```

#### 2653. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23427` → after: `L23186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23186) · [Before (L23427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23427)

```diff
-           })), Qb.priorityNametagSub = Ab.i.subscribe(`otherEntitySettingsClientifiedEId|${Lb}|hasPriorityNametag`, (bb => {
+           })), gx.priorityNametagSub = kx.m.subscribe(`otherEntitySettingsClientifiedEId|${px}|hasPriorityNametag`, (xx => {
```

#### 2654. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23429` → after: `L23188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23188) · [Before (L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23429)

```diff
-           })), Qb.rankUpdateSub = Ab.i.subscribe(`otherEntitySettingsClientifiedEId|${Lb}|ranks`, (bb => {
+           })), gx.rankUpdateSub = kx.m.subscribe(`otherEntitySettingsClientifiedEId|${px}|ranks`, (xx => {
```

#### 2655. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23431` → after: `L23190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23190) · [Before (L23431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23431)

```diff
-           })), Qb.hideNameSub = Ab.i.subscribe(`otherEntitySettingsClientifiedEId|${Lb}|hideNameSeed`, (bb => {
+           })), gx.hideNameSub = kx.m.subscribe(`otherEntitySettingsClientifiedEId|${px}|hideNameSeed`, (xx => {
```

#### 2656. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23433` → after: `L23192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23192) · [Before (L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23433)

```diff
-           })), Qb.nameChangedSub = Ab.i.subscribe(`entityNameChanged|${Lb}`, (() => {
+           })), gx.nameChangedSub = kx.m.subscribe(`entityNameChanged|${px}`, (() => {
```

#### 2657. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23435` → after: `L23194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23194) · [Before (L23435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23435)

```diff
-           })), Qb.nameColourSub = Ab.i.subscribe(`otherEntitySettingsClientifiedEId|${Lb}|nameColour`, (bb => {
+           })), gx.nameColourSub = kx.m.subscribe(`otherEntitySettingsClientifiedEId|${px}|nameColour`, (xx => {
```

#### 2658. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23437` → after: `L23196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23196) · [Before (L23437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23437)

```diff
-           })), Qb.effectInfoSub = Ab.i.subscribe("EffectUpdate", (bb => {
+           })), gx.effectInfoSub = kx.m.subscribe("EffectUpdate", (xx => {
```

#### 2659. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23439-L23440` → after: `L23198-L23199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23198-L23199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23198-L23199) · [Before (L23439-L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23439-L23440)

```diff
-             (null === (Yb = bb.showInNametag) || void 0 === Yb || Yb) && (0, ib.e)(bb.OL) === Lb && TL(Qb, bb)
-           })), Qb.removeEffectSub = Ab.i.subscribe("RemoveEffect", (bb => {
+             (null === (Zx = xx.showInNametag) || void 0 === Zx || Zx) && (0, cx.e)(xx.Sp) === px && lp(gx, xx)
+           })), gx.removeEffectSub = kx.m.subscribe("RemoveEffect", (xx => {
```

#### 2660. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23442-L23443` → after: `L23201-L23202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23201-L23202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23201-L23202) · [Before (L23442-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23442-L23443)

```diff
-             (0, ib.e)(bb.OL) === Lb && (clearTimeout(null === (Yb = Qb.effects[bb.name]) || void 0 === Yb ? void 0 : Yb.timeout), delete Qb.effects[bb.name], fL(Qb))
-           })), Qb.leaveGameSub = Ab.i.subscribe("leaveGame", (() => {
+             (0, cx.e)(xx.Sp) === px && (clearTimeout(null === (Zx = gx.effects[xx.name]) || void 0 === Zx ? void 0 : Zx.timeout), delete gx.effects[xx.name], fp(gx))
+           })), gx.leaveGameSub = kx.m.subscribe("leaveGame", (() => {
```

#### 2661. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23446` → after: `L23205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23205) · [Before (L23446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23446)

```diff
-           })), Qb.lifeformHurtSub = Ab.i.subscribe("lifeformHurt", (bb => {
+           })), gx.lifeformHurtSub = kx.m.subscribe("lifeformHurt", (xx => {
```

#### 2662. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23449` → after: `L23208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23208) · [Before (L23449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23449)

```diff
-               hb: Vb
+               mx: Px
```

#### 2663. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23453-L23454` → after: `L23212-L23213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23212-L23213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23212-L23213) · [Before (L23453-L23454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23453-L23454)

```diff
-             }), 2e3), Qb.hb = Vb, fL(Qb))
-           })), Qb.lifeformHealthChangedSub = Ab.i.subscribe("lifeformHealthChanged", (Yb => {
+             }), 2e3), gx.mx = Px, fp(gx))
+           })), gx.lifeformHealthChangedSub = kx.m.subscribe("lifeformHealthChanged", (Zx => {
```

#### 2664. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23457-L23458` → after: `L23216-L23217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23216-L23217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23216-L23217) · [Before (L23457-L23458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23457-L23458)

```diff
-               nH: Hb,
-               vH: Sb
+               Zb: Ux,
+               Pb: bx
```

#### 2665. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23463-L23464` → after: `L23222-L23223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23222-L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23222-L23223) · [Before (L23463-L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23463-L23464)

```diff
-             }), 2e3)), Qb.hb = Sb, bb.bloxd.client.gameRecorder.recordLifeformHealth(Vb, Hb, Sb), fL(Qb)
-           })), Qb.hideNametagSub = Ab.i.subscribe("appManagerUpdated|areNametagsHidden", (bb => {
+             }), 2e3)), gx.mx = bx, xx.bloxd.client.gameRecorder.recordLifeformHealth(Px, Ux, bx), fp(gx)
+           })), gx.hideNametagSub = kx.m.subscribe("appManagerUpdated|areNametagsHidden", (xx => {
```

#### 2666. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23467` → after: `L23226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23226) · [Before (L23467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23467)

```diff
-           Qb.unsubscribeKeyPromptChanges = (0, Fb.n)((() => {
+           gx.unsubscribeKeyPromptChanges = (0, sx.l)((() => {
```

#### 2667. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23469-L23472` → after: `L23228-L23231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23228-L23231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23228-L23231) · [Before (L23469-L23472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23469-L23472)

```diff
-             (null !== (bb = Qb.nameTagInfo) && void 0 !== bb && null !== (Lb = bb.content) && void 0 !== Lb && Lb.some(wb.yb) || null !== (Yb = Qb.nameTagInfo) && void 0 !== Yb && null !== (Vb = Yb.subtitle) && void 0 !== Vb && Vb.some(wb.yb)) && fL(Qb)
-           })), Qb._visibilityCombinator.setBooleanType("nametagEnabled", !ob.c.get("areNametagsHidden"));
-           const Yb = (0, Ib.d)(bb);
-           Qb.hb = Yb.getHealthFrac(Lb);
+             (null !== (xx = gx.nameTagInfo) && void 0 !== xx && null !== (px = xx.content) && void 0 !== px && px.some(ax.rb) || null !== (Zx = gx.nameTagInfo) && void 0 !== Zx && null !== (Px = Zx.subtitle) && void 0 !== Px && Px.some(ax.rb)) && fp(gx)
+           })), gx._visibilityCombinator.setBooleanType("nametagEnabled", !Xx.e.get("areNametagsHidden"));
+           const Zx = (0, Dx.e)(xx);
+           gx.mx = Zx.getHealthFrac(px);
```

#### 2668. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23482` → after: `L23241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23241) · [Before (L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23482)

```diff
-           bb.i_ in bb.Wk && Lb in bb.Wk[bb.i_] && ("nameTagInfo" in bb.Wk[bb.i_][Lb] && (Qb.nameTagInfo = bb.Wk[bb.i_][Lb].nameTagInfo), "nameColour" in bb.Wk[bb.i_][Lb] && (Qb.nameColour = bb.Wk[bb.i_][Lb].nameColour)), fL(Qb)
+           xx.rM in xx.gc && px in xx.gc[xx.rM] && ("nameTagInfo" in xx.gc[xx.rM][px] && (gx.nameTagInfo = xx.gc[xx.rM][px].nameTagInfo), "nameColour" in xx.gc[xx.rM][px] && (gx.nameColour = xx.gc[xx.rM][px].nameColour)), fp(gx)
```

#### 2669. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23487` → after: `L23246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23246) · [Before (L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23487)

```diff
-             const bb = mL(Qb.n_);
+             const xx = zp(gx.WG);
```

#### 2670. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23493` → after: `L23252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23252) · [Before (L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23493)

```diff
-             GL(Qb.n_) && Ub(Qb) && fL(Qb)
+             Np(gx.WG) && rx(gx) && fp(gx)
```

#### 2671. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23496` → after: `L23255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23255) · [Before (L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23496)

```diff
-         qE: function(bb, Lb) {
+         UH: function(xx, px) {
```

#### 2672. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23499` → after: `L23258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23258) · [Before (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23499)

```diff
-         uZ: function(bb, Lb) {
+         fW: function(xx, px) {
```

#### 2673. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23501` → after: `L23260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23260) · [Before (L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23501)

```diff
-           bL(Lb), vb.delete(Lb), nb.delete(Lb.n_), Ab.i.unsubscribe(Lb.entityMeshScalingSub), Ab.i.unsubscribe(Lb.nameTagInfoSub), Ab.i.unsubscribe(Lb.priorityNametagSub), Ab.i.unsubscribe(Lb.rankUpdateSub), Ab.i.unsubscribe(Lb.hideNameSub), Ab.i.unsubscribe(Lb.nameChangedSub), A … [truncated]
+           xp(px), jx.delete(px), Ex.delete(px.WG), kx.m.unsubscribe(px.entityMeshScalingSub), kx.m.unsubscribe(px.nameTagInfoSub), kx.m.unsubscribe(px.priorityNametagSub), kx.m.unsubscribe(px.rankUpdateSub), kx.m.unsubscribe(px.hideNameSub), kx.m.unsubscribe(px.nameChangedSub), k … [truncated]
```

#### 2674. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23513` → after: `L23272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23272) · [Before (L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23513)

```diff
-   42573: (bb, Lb, Qb) => {
+   42613: (xx, px, gx) => {
```

#### 2675. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23517-L23520` → after: `L23276-L23279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23276-L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23276-L23279) · [Before (L23517-L23520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23517-L23520)

```diff
-     var Yb = Qb(41502),
-       Vb = Qb(41078),
-       Hb = Qb(40893),
-       Sb = Qb(453),
+     var Zx = gx(41532),
+       Px = gx(41129),
+       Ux = gx(40954),
+       bx = gx(505),
```

#### 2676. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23522-L23524` → after: `L23281-L23283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23281-L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23281-L23283) · [Before (L23522-L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23522-L23524)

```diff
-       fb = Qb(41215),
-       mb = Qb(40780);
-     const Ab = Qb(42578).c,
+       fx = gx(41240),
+       zx = gx(40810);
+     const kx = gx(42618).d,
```

#### 2677. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23529-L23530` → after: `L23288-L23289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23288-L23289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23288-L23289) · [Before (L23529-L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23529-L23530)

```diff
-       const Lb = bb.eF.N_(),
-         Qb = (0, Yb.r)(bb.eF, "phBox", (0, Vb.c)({
+       const px = xx.Ts.pG(),
+         gx = (0, Zx.q)(xx.Ts, "phBox", (0, Px.e)({
```

#### 2678. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23537` → after: `L23296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23296) · [Before (L23537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23537)

```diff
-         hT: Lb,
+         Rl: px,
```

#### 2679. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23545` → after: `L23304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23304) · [Before (L23545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23545)

```diff
-       }).mirror, Qb.visibility = .5, Qb.NK(!1);
+       }).mirror, gx.visibility = .5, gx.pT(!1);
```

#### 2680. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23555` → after: `L23314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23314) · [Before (L23555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23555)

```diff
-         pE: function(Lb, Yb) {
+         mC: function(px, Zx) {
```

#### 2681. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23557` → after: `L23316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23316) · [Before (L23557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23557)

```diff
-           Yb.instance = Qb.createInstance(`mesh overlay ${Lb}`), bb.eF.uT(Yb.instance, !1, null), Yb.lastFlash = Date.now(), null === (Vb = bb.OE.WHb(Lb)) || void 0 === Vb || Vb.meshEnabledCombinator.forceUpdate()
+           Zx.instance = gx.createInstance(`mesh overlay ${px}`), xx.Ts.gI(Zx.instance, !1, null), Zx.lastFlash = Date.now(), null === (Px = xx.ZH.VPx(px)) || void 0 === Px || Px.meshEnabledCombinator.forceUpdate()
```

#### 2682. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23559` → after: `L23318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23318) · [Before (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23559)

```diff
-         uZ: function(bb, Lb) {
+         fW: function(xx, px) {
```

#### 2683. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23562` → after: `L23321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23321) · [Before (L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23562)

```diff
-         qE: function(Lb, Qb) {
+         UH: function(px, gx) {
```

#### 2684. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23565-L23566` → after: `L23324-L23325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23324-L23325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23324-L23325) · [Before (L23565-L23566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23565-L23566)

```diff
-             const Lb = (0, fb.getCaughtUpMeshRotation)(bb, Sb.n_).renderRotation,
-               Qb = bb.OE.pLb(Sb.n_).ZLb;
+             const px = (0, fx.getCaughtUpMeshRotation)(xx, bx.WG).renderRotation,
+               gx = xx.ZH.hxx(bx.WG).Vxx;
```

#### 2685. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23568` → after: `L23327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23327) · [Before (L23568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23568)

```diff
-             if (rb().set(Gb, Qb[0], Qb[1] + Ab.playerHitboxHeights.head / 2, Qb[2] + .1), rb().Qk(Gb, Gb, Qb, Lb[2]), rb().bk(Gb, Gb, Qb, Lb[0]), rb().Lk(Gb, Gb, Qb, Lb[1]), (0, Hb.q)(Sb.instance, Gb[0], Gb[1], Gb[2]), Sb.instance.rotation.set(Lb[0], Lb[1], Lb[2]), Yb > Sb.lastFl … [truncated]
+             if (Fx().set(Nx, gx[0], gx[1] + kx.playerHitboxHeights.head / 2, gx[2] + .1), Fx().wI(Nx, Nx, gx, px[2]), Fx().sI(Nx, Nx, gx, px[0]), Fx().aI(Nx, Nx, gx, px[1]), (0, Ux.t)(bx.instance, Nx[0], Nx[1], Nx[2]), bx.instance.rotation.set(px[0], px[1], px[2]), Zx > bx.lastFl … [truncated]
```

#### 2686. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23575` → after: `L23334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23334) · [Before (L23575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23575)

```diff
-   42582: (bb, Lb, Qb) => {
+   42625: (xx, px, gx) => {
```

#### 2687. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23579-L23580` → after: `L23338-L23339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23338-L23339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23338-L23339) · [Before (L23579-L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23579-L23580)

```diff
-     var Yb = Qb(1060),
-       Vb = Qb(40893);
+     var Zx = gx(1056),
+       Px = gx(40954);
```

#### 2688. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23591` → after: `L23350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23350) · [Before (L23591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23591)

```diff
-           vY: null,
+           bP: null,
```

#### 2689. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23595` → after: `L23354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23354) · [Before (L23595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23595)

```diff
-         pE: function(bb, Lb) {
+         mC: function(xx, px) {
```

#### 2690. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23598` → after: `L23357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23357) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23598)

```diff
-         uZ: function(bb, Lb) {
+         fW: function(xx, px) {
```

#### 2691. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23601` → after: `L23360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23360) · [Before (L23601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23601)

```diff
-         qE: function(Lb, Qb) {
+         UH: function(px, gx) {
```

#### 2692. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23607` → after: `L23366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23366) · [Before (L23607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23607)

```diff
-             const Lb = null === Yb.vY ? 0 : Ab(bb, bb.OE.pLb(Yb.n_).jSb, Yb.vY);
+             const px = null === Zx.bP ? 0 : kx(xx, xx.ZH.hxx(Zx.WG).oUx, Zx.bP);
```

#### 2693. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23609` → after: `L23368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23368) · [Before (L23609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23609)

```diff
-               for (let Qb = 0; Qb < Hb; Qb++) Yb.meshes.push(wb(bb, Yb.n_));
+               for (let gx = 0; gx < Ux; gx++) Zx.meshes.push(ax(xx, Zx.WG));
```

#### 2694. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23612` → after: `L23371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23371) · [Before (L23612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23612)

```diff
-               Vb && Xb(bb, Yb, Qb, Sb[Qb], Yb.vY, rb[Qb]), Yb._shown[Qb] !== Vb && (Yb._shown[Qb] = Vb, Yb.meshes[Qb].NK(Vb))
+               Px && wx(xx, Zx, gx, bx[gx], Zx.bP, Fx[gx]), Zx._shown[gx] !== Px && (Zx._shown[gx] = Px, Zx.meshes[gx].pT(Px))
```

#### 2695. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23625` → after: `L23384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23384) · [Before (L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23625)

```diff
-       const Yb = bb.uw;
+       const Zx = xx.Pw;
```

#### 2696. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23630` → after: `L23389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23389) · [Before (L23630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23630)

```diff
-         Fb(Hb, Lb, Yb, fb, mb) || bb.IF.FLb(fb, Qb, mb) || (Sb[Vb] = fb, rb[Vb] = mb, Vb++)
+         sx(Ux, px, Zx, fx, zx) || xx.ys.Pxx(fx, gx, zx) || (bx[Px] = fx, Fx[Px] = zx, Px++)
```

#### 2697. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23642-L23643` → after: `L23401-L23402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23401-L23402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23401-L23402) · [Before (L23642-L23643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23642-L23643)

```diff
-       const Qb = bb.eF.ISb.createInstance(`floatingMesh_${Lb}_${(0,Yb.d)()}`);
-       return bb.eF.uT(Qb), Qb.NK(!1), Qb
+       const gx = xx.Ts.LUx.createInstance(`floatingMesh_${px}_${(0,Zx.e)()}`);
+       return xx.Ts.gI(gx), gx.pT(!1), gx
```

#### 2698. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23647` → after: `L23406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23406) · [Before (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23647)

```diff
-       const rb = bb.uw,
+       const Fx = xx.Pw,
```

#### 2699. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23652` → after: `L23411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23411) · [Before (L23652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23652)

```diff
-       Fb[3 * Qb] === fb && Fb[3 * Qb + 1] === mb && Fb[3 * Qb + 2] === Ab || (Fb[3 * Qb] = fb, Fb[3 * Qb + 1] = mb, Fb[3 * Qb + 2] = Ab, (0, Vb.q)(Lb.meshes[Qb], fb, mb, Ab))
+       sx[3 * gx] === fx && sx[3 * gx + 1] === zx && sx[3 * gx + 2] === kx || (sx[3 * gx] = fx, sx[3 * gx + 1] = zx, sx[3 * gx + 2] = kx, (0, Px.t)(px.meshes[gx], fx, zx, kx))
```

#### 2700. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23655` → after: `L23414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23414) · [Before (L23655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23655)

```diff
-   42586: (bb, Lb, Qb) => {
+   42634: (xx, px, gx) => {
```

#### 2701. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23659-L23662` → after: `L23418-L23421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23418-L23421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23418-L23421) · [Before (L23659-L23662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23659-L23662)

```diff
-     var Yb = Qb(2454),
-       Vb = Qb(2943),
-       Hb = Qb(41194),
-       Sb = Qb(40235);
+     var Zx = gx(2431),
+       Px = gx(2994),
+       Ux = gx(41220),
+       bx = gx(40247);
```

#### 2702. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23681-L23682` → after: `L23440-L23441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23440-L23441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23440-L23441) · [Before (L23681-L23682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23681-L23682)

```diff
-         pE: function(Lb, Qb) {
-           const Sb = [Yb.b.subscribe("forcedCameraDirection", (Lb => {
+         mC: function(px, gx) {
+           const bx = [Zx.d.subscribe("forcedCameraDirection", (px => {
```

#### 2703. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23684-L23685` → after: `L23443-L23444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23443-L23444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23443-L23444) · [Before (L23684-L23685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23684-L23685)

```diff
-               if (bb.dJ.forcedCameraDirectionTransitionMs <= 0 || null === Lb) {
-                 if (null === Lb) bb.camera.uLb = null, bb.camera.cLb = null;
+               if (xx.lL.forcedCameraDirectionTransitionMs <= 0 || null === px) {
+                 if (null === px) xx.camera.Jxx = null, xx.camera.Qxx = null;
```

#### 2704. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23688-L23691` → after: `L23447-L23450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23447-L23450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23447-L23450) · [Before (L23688-L23691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23688-L23691)

```diff
-                     fF: Qb,
-                     VSb: Yb
-                   } = (0, Hb.i)(Lb);
-                   bb.camera.uLb = Yb, bb.camera.cLb = Qb
+                     Ps: gx,
+                     APx: Zx
+                   } = (0, Ux.d)(px);
+                   xx.camera.Jxx = Zx, xx.camera.Qxx = gx
```

#### 2705. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23701-L23703` → after: `L23460-L23462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23460-L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23460-L23462) · [Before (L23701-L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23701-L23703)

```diff
-                 fF: Vb,
-                 VSb: Sb
-               } = (0, Hb.i)(Lb);
+                 Ps: Px,
+                 APx: bx
+               } = (0, Ux.d)(px);
```

#### 2706. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23709` → after: `L23468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23468) · [Before (L23709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23709)

```diff
-               Qb.directionTransitionStart = rb, Qb.directionTransitionEnd = rb + bb.dJ.forcedCameraDirectionTransitionMs, bb.camera.uLb = Yb.pitch, bb.camera.cLb = Yb.heading
+               gx.directionTransitionStart = Fx, gx.directionTransitionEnd = Fx + xx.lL.forcedCameraDirectionTransitionMs, xx.camera.Jxx = Zx.pitch, xx.camera.Qxx = Zx.heading
```

#### 2707. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23711` → after: `L23470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23470) · [Before (L23711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23711)

```diff
-           })), Yb.b.subscribe("cameraRoll", (Lb => {
+           })), Zx.d.subscribe("cameraRoll", (px => {
```

#### 2708. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23713-L23714` → after: `L23472-L23473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23472-L23473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23472-L23473) · [Before (L23713-L23714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23713-L23714)

```diff
-               if (bb.dJ.cameraRollTransitionMs <= 0) return bb.camera.TF = Lb, Qb.rollTransitionFrom = null, Qb.rollTransitionTo = null, Qb.rollTransitionStart = null, void(Qb.rollTransitionEnd = null);
-               Qb.rollTransitionFrom = bb.camera.TF, Qb.rollTransitionTo = Lb;
+               if (xx.lL.cameraRollTransitionMs <= 0) return xx.camera.ws = px, gx.rollTransitionFrom = null, gx.rollTransitionTo = null, gx.rollTransitionStart = null, void(gx.rollTransitionEnd = null);
+               gx.rollTransitionFrom = xx.camera.ws, gx.rollTransitionTo = px;
```

#### 2709. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23716` → after: `L23475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23475) · [Before (L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23716)

```diff
-               Qb.rollTransitionStart = Yb, Qb.rollTransitionEnd = Yb + bb.dJ.cameraRollTransitionMs
+               gx.rollTransitionStart = Zx, gx.rollTransitionEnd = Zx + xx.lL.cameraRollTransitionMs
```

#### 2710. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23718` → after: `L23477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23477) · [Before (L23718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23718)

```diff
-           })), Yb.b.subscribe("forcedCameraDirectionTransitionMs", (bb => {
+           })), Zx.d.subscribe("forcedCameraDirectionTransitionMs", (xx => {
```

#### 2711. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23725` → after: `L23484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23484) · [Before (L23725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23725)

```diff
-           })), Yb.b.subscribe("cameraRollTransitionMs", (bb => {
+           })), Zx.d.subscribe("cameraRollTransitionMs", (xx => {
```

#### 2712. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23732` → after: `L23491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23491) · [Before (L23732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23732)

```diff
-           })), Yb.b.subscribe("cameraRotationOffset", (bb => {
+           })), Zx.d.subscribe("cameraRotationOffset", (xx => {
```

#### 2713. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23734` → after: `L23493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23493) · [Before (L23734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23734)

```diff
-           })), Yb.b.subscribe("cameraPositionOffset", (bb => {
+           })), Zx.d.subscribe("cameraPositionOffset", (xx => {
```

#### 2714. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23747-L23748` → after: `L23506-L23507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23506-L23507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23506-L23507) · [Before (L23747-L23748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23747-L23748)

```diff
-           }, mb(bb.dJ.cameraRotationOffset), Ab(bb.dJ.cameraPositionOffset), (0, Vb.onGameReset)((() => {
-             bb.camera.uLb = null, bb.camera.cLb = null, bb.camera.TF = 0, mb(rb), Ab(fb), Qb.directionTransitionFrom = null, Qb.directionTransitionTo = null, Qb.directionTransitionStart = null, Qb.directionTransitionEnd = null, Qb.rollTransitionFrom = null, Qb.rollTransitionTo =  … [truncated]
+           }, zx(xx.lL.cameraRotationOffset), kx(xx.lL.cameraPositionOffset), (0, Px.onGameReset)((() => {
+             xx.camera.Jxx = null, xx.camera.Qxx = null, xx.camera.ws = 0, zx(Fx), kx(fx), gx.directionTransitionFrom = null, gx.directionTransitionTo = null, gx.directionTransitionStart = null, gx.directionTransitionEnd = null, gx.rollTransitionFrom = null, gx.rollTransitionTo =  … [truncated]
```

#### 2715. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23751` → after: `L23510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23510) · [Before (L23751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23751)

```diff
-         uZ: function(bb, Lb) {
+         fW: function(xx, px) {
```

#### 2716. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23754` → after: `L23513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23513) · [Before (L23754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23754)

```diff
-         qE: function(Lb, Qb) {
+         UH: function(px, gx) {
```

#### 2717. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23762-L23763` → after: `L23521-L23522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23521-L23522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23521-L23522) · [Before (L23762-L23763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23762-L23763)

```diff
-               rb = (0, Sb.o)(Hb);
-             Hb >= 1 ? (bb.camera.uLb = Qb.pitch, bb.camera.cLb = Ab(Qb.heading), Yb.directionTransitionFrom = null, Yb.directionTransitionTo = null, Yb.directionTransitionStart = null, Yb.directionTransitionEnd = null) : (bb.camera.uLb = Lb.pitch + (Qb.pitch - Lb.pitch) * rb, bb. … [truncated]
+               Fx = (0, bx.u)(Ux);
+             Ux >= 1 ? (xx.camera.Jxx = gx.pitch, xx.camera.Qxx = kx(gx.heading), Zx.directionTransitionFrom = null, Zx.directionTransitionTo = null, Zx.directionTransitionStart = null, Zx.directionTransitionEnd = null) : (xx.camera.Jxx = px.pitch + (gx.pitch - px.pitch) * Fx, xx. … [truncated]
```

#### 2718. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23767-L23768` → after: `L23526-L23527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23526-L23527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23526-L23527) · [Before (L23767-L23768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23767-L23768)

```diff
-               Qb = (0, Sb.o)(Lb);
-             Lb >= 1 ? (bb.camera.TF = Yb.rollTransitionTo, Yb.rollTransitionFrom = null, Yb.rollTransitionTo = null, Yb.rollTransitionStart = null, Yb.rollTransitionEnd = null) : bb.camera.TF = Yb.rollTransitionFrom + (Yb.rollTransitionTo - Yb.rollTransitionFrom) * Qb
+               gx = (0, bx.u)(px);
+             px >= 1 ? (xx.camera.ws = Zx.rollTransitionTo, Zx.rollTransitionFrom = null, Zx.rollTransitionTo = null, Zx.rollTransitionStart = null, Zx.rollTransitionEnd = null) : xx.camera.ws = Zx.rollTransitionFrom + (Zx.rollTransitionTo - Zx.rollTransitionFrom) * gx
```

#### 2719. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23783` → after: `L23542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23542) · [Before (L23783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23783)

```diff
-       return Vb > Math.PI ? Vb -= Qb : Vb < -Math.PI && (Vb += Qb), bb + Vb
+       return Px > Math.PI ? Px -= gx : Px < -Math.PI && (Px += gx), xx + Px
```

#### 2720. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23790` → after: `L23549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23549) · [Before (L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23790)

```diff
-       }(bb) ? bb : Qb;
+       }(xx) ? xx : gx;
```

#### 2721. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23794` → after: `L23553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23553) · [Before (L23794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23794)

```diff
-   42450: (bb, Lb, Qb) => {
+   42508: (xx, px, gx) => {
```

#### 2722. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23800-L23801` → after: `L23559-L23560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23559-L23560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23559-L23560) · [Before (L23800-L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23800-L23801)

```diff
-     var Yb = Qb(40612),
-       Vb = Qb(41654);
+     var Zx = gx(40656),
+       Px = gx(41699);
```

#### 2723. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23804` → after: `L23563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23563) · [Before (L23804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23804)

```diff
-         this.p_ = null, this.ESb = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.n_ = void 0
+         this.vG = null, this.CUx = null, this.heldItemPositionParams = {}, this.maxWalkingAngleOverride = null, this._walkingAngleLastTick = 0, this._posePaused = !1, this.WG = void 0
```

#### 2724. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23813-L23814` → after: `L23572-L23573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23572-L23573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23572-L23573) · [Before (L23813-L23814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23813-L23814)

```diff
-         qE: function(Lb, Qb) {
-           for (const Vb of Qb) Vb.ESb.OSb && ((0, Yb.pausesOutOfView)(bb, Vb.n_, Vb.p_) ? Vb._posePaused = !0 : fb(bb, Vb))
+         UH: function(px, gx) {
+           for (const Px of gx) Px.CUx.HUx && ((0, Zx.pausesOutOfView)(xx, Px.WG, Px.vG) ? Px._posePaused = !0 : fx(xx, Px))
```

#### 2725. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23820` → after: `L23579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23579) · [Before (L23820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23820)

```diff
-       const Qb = bb.OE.vHb(Lb);
+       const gx = xx.ZH.iPx(px);
```

#### 2726. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23826` → after: `L23585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23585) · [Before (L23826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23826)

```diff
-       const Qb = Lb.n_;
+       const gx = px.WG;
```

#### 2727. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23830` → after: `L23589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23589) · [Before (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23830)

```diff
-       } = bb.OE.getState(Qb, "updateWalkingState");
+       } = xx.ZH.getState(gx, "updateWalkingState");
```

#### 2728. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23833` → after: `L23592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23592) · [Before (L23833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23833)

```diff
-       const Hb = bb.OE.getState(Qb, "animator");
+       const Ux = xx.ZH.getState(gx, "animator");
```

#### 2729. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23837` → after: `L23596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23596) · [Before (L23837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23837)

```diff
-   42588: (bb, Lb, Qb) => {
+   42641: (xx, px, gx) => {
```

#### 2730. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23841-L23845` → after: `L23600-L23604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23600-L23604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23600-L23604) · [Before (L23841-L23845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23841-L23845)

```diff
-     var Yb = Qb(39829),
-       Vb = Qb(30),
-       Hb = Qb(41751),
-       Sb = Qb(40718),
-       rb = Qb(41688);
+     var Zx = gx(39846),
+       Px = gx(32),
+       Ux = gx(41784),
+       bx = gx(40755),
+       Fx = gx(41735);
```

#### 2731. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23861` → after: `L23620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23620) · [Before (L23861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23861)

```diff
-         pE: function(Lb, Qb) {
+         mC: function(px, gx) {
```

#### 2732. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23863-L23865` → after: `L23622-L23624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23622-L23624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23622-L23624) · [Before (L23863-L23865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23863-L23865)

```diff
-           Qb.isAlive = (0, rb.c)("_isAlive", null === (mb = bb.Wk[bb.i_]) || void 0 === mb || null === (Ab = mb[Qb.n_]) || void 0 === Ab ? void 0 : Ab._isAlive), Qb._isAliveSub = Vb.i.subscribe(`otherEntitySettingsClientifiedEId|${Qb.n_}|_isAlive`, (bb => {
-             Qb.isAlive = (0, rb.c)("_isAlive", bb), (0, Hb.updateLocalPlayerHeldItem)()
-           })), Qb.addedTime = Date.now(), Qb._hasPriorityNametagSub = Vb.i.subscribe(`otherEntitySettingsClientifiedEId|${Qb.n_}|hasPriorityNametag`, (bb => {
+           gx.isAlive = (0, Fx.d)("_isAlive", null === (zx = xx.gc[xx.rM]) || void 0 === zx || null === (kx = zx[gx.WG]) || void 0 === kx ? void 0 : kx._isAlive), gx._isAliveSub = Px.m.subscribe(`otherEntitySettingsClientifiedEId|${gx.WG}|_isAlive`, (xx => {
+             gx.isAlive = (0, Fx.d)("_isAlive", xx), (0, Ux.updateLocalPlayerHeldItem)()
+           })), gx.addedTime = Date.now(), gx._hasPriorityNametagSub = Px.m.subscribe(`otherEntitySettingsClientifiedEId|${gx.WG}|hasPriorityNametag`, (xx => {
```

#### 2733. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23869` → after: `L23628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23628) · [Before (L23869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23869)

```diff
-             OE: Fb
+             ZH: sx
```

#### 2734. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23871` → after: `L23630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23630) · [Before (L23871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23871)

```diff
-           Qb.meshEnabledCombinator = new Yb.d(((Yb, Hb) => {
+           gx.meshEnabledCombinator = new Zx.e(((Zx, Ux) => {
```

#### 2735. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23873` → after: `L23632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23632) · [Before (L23873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23873)

```diff
-             (0, Sb.p)(bb, Lb, Yb);
+             (0, bx.q)(xx, px, Zx);
```

#### 2736. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23875` → after: `L23634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23634) · [Before (L23875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23875)

```diff
-               Ab = Fb.ZHb(Lb),
+               kx = sx.SPx(px),
```

#### 2737. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23881` → after: `L23640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23640) · [Before (L23881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23881)

```diff
-               if (null !== (Gb = null === (Tb = bb.Wk[bb.i_][Qb.n_]) || void 0 === Tb ? void 0 : Tb.hasPriorityNametag) && void 0 !== Gb && Gb)
+               if (null !== (Nx = null === (lx = xx.gc[xx.rM][gx.WG]) || void 0 === lx ? void 0 : lx.hasPriorityNametag) && void 0 !== Nx && Nx)
```

#### 2738. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23884` → after: `L23643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23643) · [Before (L23884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23884)

```diff
-               (Xb || Qb.drawnHidden) && (Lb = !1), (0, Sb.p)(bb, wb, Lb)
+               (wx || gx.drawnHidden) && (px = !1), (0, bx.q)(xx, ax, px)
```

#### 2739. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23888-L23890` → after: `L23647-L23649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23647-L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23647-L23649) · [Before (L23888-L23890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23888-L23890)

```diff
-             kb && (kb.forceSetEnabled = !!mb && null, kb.instance.NK(null !== (ib = kb.forceSetEnabled) && void 0 !== ib ? ib : kb.isEnabled));
-             Qb.n_ !== bb.i_ && (Yb ? Fb.CVb(Lb, "collideTerrain") || Fb.R_(Lb, "collideTerrain") : Fb.CVb(Lb, "collideTerrain") && Fb.Y5(Lb, "collideTerrain")), Lb === bb.i_ && Vb.i.YF("clientPlayerModelVisible", mb)
-           })), Fb.getState(Lb, Fb.names.oF).enabledCombinator = new Yb.d
+             Ix && (Ix.forceSetEnabled = !!zx && null, Ix.instance.pT(null !== (cx = Ix.forceSetEnabled) && void 0 !== cx ? cx : Ix.isEnabled));
+             gx.WG !== xx.rM && (Zx ? sx.KZx(px, "collideTerrain") || sx.iG(px, "collideTerrain") : sx.KZx(px, "collideTerrain") && sx.mG(px, "collideTerrain")), px === xx.rM && Px.m.Ak("clientPlayerModelVisible", zx)
+           })), sx.getState(px, sx.names.es).enabledCombinator = new Zx.e
```

#### 2740. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23892-L23893` → after: `L23651-L23652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23651-L23652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23651-L23652) · [Before (L23892-L23893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23892-L23893)

```diff
-         uZ: function(bb, Lb) {
-           Vb.i.unsubscribe(Lb._isAliveSub), Vb.i.unsubscribe(Lb._hasPriorityNametagSub)
+         fW: function(xx, px) {
+           Px.m.unsubscribe(px._isAliveSub), Px.m.unsubscribe(px._hasPriorityNametagSub)
```

#### 2741. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23898` → after: `L23657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23657) · [Before (L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23898)

```diff
-   42590: (bb, Lb, Qb) => {
+   42643: (xx, px, gx) => {
```

#### 2742. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23902-L23903` → after: `L23661-L23662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23661-L23662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23661-L23662) · [Before (L23902-L23903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23902-L23903)

```diff
-     var Yb = Qb(41398),
-       Vb = Qb(41624);
+     var Zx = gx(41417),
+       Px = gx(41666);
```

#### 2743. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23918` → after: `L23677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23677) · [Before (L23918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23918)

```diff
-         qE: function(Lb, Qb) {
+         UH: function(px, gx) {
```

#### 2744. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23921` → after: `L23680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23680) · [Before (L23921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23921)

```diff
-             const Lb = bb.OE.iHb(Hb.n_);
+             const px = xx.ZH.NPx(Ux.WG);
```

#### 2745. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23923-L23924` → after: `L23682-L23683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23682-L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23682-L23683) · [Before (L23923-L23924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23923-L23924)

```diff
-             const Qb = (0, Yb.j)(Hb.startedAtMs, Hb.endsAtMs, Vb);
-             Lb.mesh.gF.set(Qb, Qb, Qb), Lb.offset[1] = Hb.centreOffsetY + Hb.halfHeight * (Qb - Yb.q)
+             const gx = (0, Zx.g)(Ux.startedAtMs, Ux.endsAtMs, Px);
+             px.mesh.os.set(gx, gx, gx), px.offset[1] = Ux.centreOffsetY + Ux.halfHeight * (gx - Zx.n)
```

#### 2746. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23930` → after: `L23689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23689) · [Before (L23930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23930)

```diff
-   42599: (bb, Lb, Qb) => {
+   42646: (xx, px, gx) => {
```

#### 2747. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23935-L23936` → after: `L23694-L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23694-L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23694-L23695) · [Before (L23935-L23936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23935-L23936)

```diff
-     var Yb = Qb(901),
-       Vb = Qb(453),
+     var Zx = gx(909),
+       Px = gx(505),
```

#### 2748. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23938-L23940` → after: `L23697-L23699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23697-L23699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23697-L23699) · [Before (L23938-L23940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23938-L23940)

```diff
-       Sb = Qb(39829),
-       rb = Qb(2962),
-       fb = Qb(40602);
+       bx = gx(39846),
+       Fx = gx(3009),
+       fx = gx(40650);
```

#### 2749. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23944` → after: `L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23703) · [Before (L23944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23944)

```diff
-       wb = Yb.f.aF,
+       ax = Zx.f.Is,
```

#### 2750. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23967` → after: `L23726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23726) · [Before (L23967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23967)

```diff
-         const Yb = `${bb}|${Lb}|${Qb}`,
+         const Zx = `${xx}|${px}|${gx}`,
```

#### 2751. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23985` → after: `L23744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23744) · [Before (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23985)

```diff
-           TA: null,
+           kk: null,
```

#### 2752. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L23995-L23998` → after: `L23754-L23757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23754-L23757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23754-L23757) · [Before (L23995-L23998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L23995-L23998)

```diff
-         pE: function(Qb, Yb) {
-           if (!Yb.addMeshComponent || !Yb.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${Yb.addMeshComponent} ${Yb.removeMeshComponent}`);
-           if (Yb._lastPos = Hb().create(), Hb().copy(Yb._lastPos, bb.OE.KJ(Qb)), null !== Yb.movingHideDist && Vb.add(Yb), 0 === Lb.size && (Hb().set(zb, 1 / 0, 1 / 0, 1 / 0), Hb().copy(xb, zb)), ob(Yb), Mb(Yb, Yb._competesForCap), Yb.immediatelyUpdate) {
-             Kb(Yb, bb.OE.KJ(bb.i_))
+         mC: function(gx, Zx) {
+           if (!Zx.addMeshComponent || !Zx.removeMeshComponent) throw new Error(`Added hidingMeshManager without addMeshComponent or removeMeshComponent ${Zx.addMeshComponent} ${Zx.removeMeshComponent}`);
+           if (Zx._lastPos = Ux().create(), Ux().copy(Zx._lastPos, xx.ZH.Qq(gx)), null !== Zx.movingHideDist && Px.add(Zx), 0 === px.size && (Ux().set(nx, 1 / 0, 1 / 0, 1 / 0), Ux().copy(hx, nx)), Xx(Zx), ex(Zx, Zx._competesForCap), Zx.immediatelyUpdate) {
+             Hx(Zx, xx.ZH.Qq(xx.rM))
```

#### 2753. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24001` → after: `L23760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23760) · [Before (L24001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24001)

```diff
-         uZ: function(bb, Lb) {
+         fW: function(xx, px) {
```

#### 2754. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24005` → after: `L23764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23764) · [Before (L24005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24005)

```diff
-           const fb = bb.camera.KJ(),
+           const fx = xx.camera.Qq(),
```

#### 2755. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24024` → after: `L23783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23783) · [Before (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24024)

```diff
-                 for (const Qb of Vb) sb[Sb++] = Hb().sqrDist(Lb, bb.OE.KJ(Qb.n_));
+                 for (const gx of Px) qx[bx++] = Ux().sqrDist(px, xx.ZH.Qq(gx.WG));
```

#### 2756. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24029` → after: `L23788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23788) · [Before (L24029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24029)

```diff
-             const Qb = bb.OE.KJ(Lb.n_);
+             const gx = xx.ZH.Qq(px.WG);
```

#### 2757. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24034` → after: `L23793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23793) · [Before (L24034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24034)

```diff
-           if (!Jb) bb: for (const bb of Qb)
+           if (!Tx) xx: for (const xx of gx)
```

#### 2758. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24048-L24049` → after: `L23807-L23808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23807-L23808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23807-L23808) · [Before (L24048-L24049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24048-L24049)

```diff
-           OE: Vb
-         } = bb, Ab = Lb.n_, Fb = Vb.KJ(Ab);
+           ZH: Px
+         } = xx, kx = px.WG, sx = Px.Qq(kx);
```

#### 2759. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24057` → after: `L23816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23816) · [Before (L24057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24057)

```diff
-           Gb = Math.max(wb, null !== (Yb = Lb.movingHideDist) && void 0 !== Yb ? Yb : 0),
+           Nx = Math.max(ax, null !== (Zx = px.movingHideDist) && void 0 !== Zx ? Zx : 0),
```

#### 2760. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24059` → after: `L23818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23818) · [Before (L24059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24059)

```diff
-           kb = Tb && (Lb.displayOutsideLoadedChunk || (0, rb.e)().GLb(Math.floor(Fb[0]), Math.floor(Fb[1]), Math.floor(Fb[2])));
+           Ix = lx && (px.displayOutsideLoadedChunk || (0, Fx.c)().bxx(Math.floor(sx[0]), Math.floor(sx[1]), Math.floor(sx[2])));
```

#### 2761. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24061` → after: `L23820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23820) · [Before (L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24061)

```diff
-         const ib = Nb.get(Lb.TA),
+         const cx = Yx.get(px.kk),
```

#### 2762. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24063` → after: `L23822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23822) · [Before (L24063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24063)

```diff
-         Lb.isMeshShown !== ab && (ab ? (Vb.iHb(Ab) || (Lb.addMeshComponent(), (0, fb.i)(bb, Ab)), Lb.addShadow && !Vb.getState(Ab, Vb.names.oF) && (Vb.R_(Ab, Vb.names.oF, {
+         px.isMeshShown !== vx && (vx ? (Px.NPx(kx) || (px.addMeshComponent(), (0, fx.i)(xx, kx)), px.addShadow && !Px.getState(kx, Px.names.es) && (Px.iG(kx, Px.names.es, {
```

#### 2763. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24065` → after: `L23824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23824) · [Before (L24065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24065)

```diff
-         }), Vb.getState(Ab, Vb.names.oF).enabledCombinator = new Sb.d)) : (Lb.removeMeshComponent(), Lb.addShadow && Vb.getState(Ab, Vb.names.oF) && Vb.Y5(Ab, Vb.names.oF)), Lb.isMeshShown = ab)
+         }), Px.getState(kx, Px.names.es).enabledCombinator = new bx.e)) : (px.removeMeshComponent(), px.addShadow && Px.getState(kx, Px.names.es) && Px.mG(kx, Px.names.es)), px.isMeshShown = vx)
```

#### 2764. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24083-L24085` → after: `L23842-L23844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23842-L23844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23842-L23844) · [Before (L24083-L24085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24083-L24085)

```diff
-         if (bb._competesForCap = Lb, !bb.TA) return;
-         let Qb = lb.get(bb.TA);
-         Lb ? (Qb || (Qb = new Set, lb.set(bb.TA, Qb)), Qb.add(bb)) : Qb && (Qb.delete(bb), 0 === Qb.size && (lb.delete(bb.TA), Nb.delete(bb.TA)))
+         if (xx._competesForCap = px, !xx.kk) return;
+         let gx = dx.get(xx.kk);
+         px ? (gx || (gx = new Set, dx.set(xx.kk, gx)), gx.add(xx)) : gx && (gx.delete(xx), 0 === gx.size && (dx.delete(xx.kk), Yx.delete(xx.kk)))
```

#### 2765. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24089` → after: `L23848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23848) · [Before (L24089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24089)

```diff
-         let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb.OE.KJ(Qb.n_);
+         let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.ZH.Qq(gx.WG);
```

#### 2766. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24096` → after: `L23855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23855) · [Before (L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24096)

```diff
-         const fb = `${Vb}|${Hb}|${Sb}`,
+         const fx = `${Px}|${Ux}|${bx}`,
```

#### 2767. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24161` → after: `L23920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23920) · [Before (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24161)

```diff
-       return Math.max(bb.hideDist, null !== (Lb = bb.movingHideDist) && void 0 !== Lb ? Lb : 0)
+       return Math.max(xx.hideDist, null !== (px = xx.movingHideDist) && void 0 !== px ? px : 0)
```

#### 2768. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24167` → after: `L23926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23926) · [Before (L24167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24167)

```diff
-       return Lb < Qb ? Qb - Lb : Lb > Yb ? Lb - Yb : 0
+       return px < gx ? gx - px : px > Zx ? px - Zx : 0
```

#### 2769. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24170` → after: `L23929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23929) · [Before (L24170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24170)

```diff
-   42448: (bb, Lb, Qb) => {
+   42500: (xx, px, gx) => {
```

#### 2770. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24175-L24181` → after: `L23934-L23940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23934-L23940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23934-L23940) · [Before (L24175-L24181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24175-L24181)

```diff
-     var Yb = Qb(41099),
-       Vb = Qb(40612),
-       Hb = Qb(40692),
-       Sb = Qb(40680),
-       rb = Qb(41186),
-       fb = Qb(41654),
-       mb = Qb(41660);
+     var Zx = gx(41148),
+       Px = gx(40656),
+       Ux = gx(40735),
+       bx = gx(40724),
+       Fx = gx(41212),
+       fx = gx(41699),
+       zx = gx(41709);
```

#### 2771. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24188-L24189` → after: `L23947-L23948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23947-L23948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23947-L23948) · [Before (L24188-L24189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24188-L24189)

```diff
-           p_: null,
-           ESb: null,
+           vG: null,
+           CUx: null,
```

#### 2772. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24210-L24211` → after: `L23969-L23970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23969-L23970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23969-L23970) · [Before (L24210-L24211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24210-L24211)

```diff
-         qE: function(Lb, Qb) {
-           for (const Yb of Qb) Yb.ESb.OSb && ((0, Vb.pausesOutOfView)(bb, Yb.n_, Yb.p_) ? (Yb._posePaused = !0, wb(bb, Yb, Lb)) : Gb(bb, Yb, Lb))
+         UH: function(px, gx) {
+           for (const Zx of gx) Zx.CUx.HUx && ((0, Px.pausesOutOfView)(xx, Zx.WG, Zx.vG) ? (Zx._posePaused = !0, ax(xx, Zx, px)) : Nx(xx, Zx, px))
```

#### 2773. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24217` → after: `L23976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23976) · [Before (L24217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24217)

```diff
-       const Qb = bb.OE.nHb(Lb);
+       const gx = xx.ZH.uPx(px);
```

#### 2774. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24222` → after: `L23981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23981) · [Before (L24222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24222)

```diff
-       const Yb = bb.OE.zHb(Lb.n_);
+       const Zx = xx.ZH.YPx(px.WG);
```

#### 2775. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24225` → after: `L23984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23984) · [Before (L24225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24225)

```diff
-       (0, mb.d)(bb, Lb.n_) || "gliding" === Vb || "driving" === Vb || (ab(bb, Lb) ? lb(bb, Lb, Yb) : "zombie" !== Vb && Nb(bb, Lb, Yb, Xb(bb, Lb), Qb))
+       (0, zx.c)(xx, px.WG) || "gliding" === Px || "driving" === Px || (vx(xx, px) ? dx(xx, px, Zx) : "zombie" !== Px && Yx(xx, px, Zx, wx(xx, px), gx))
```

#### 2776. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24229` → after: `L23988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23988) · [Before (L24229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24229)

```diff
-       return bb.OE.getState(Lb.n_, "animator")
+       return xx.ZH.getState(px.WG, "animator")
```

#### 2777. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24235` → after: `L23994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23994) · [Before (L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24235)

```diff
-       const Vb = bb.OE.zHb(Lb.n_),
+       const Px = xx.ZH.YPx(px.WG),
```

#### 2778. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24239-L24240` → after: `L23998-L23999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R23998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L23998-L23999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L23998-L23999) · [Before (L24239-L24240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24239-L24240)

```diff
-         Fb = Lb.n_ === bb.i_ ? rb.c.getPlayerFacingPitch(bb) : Vb.cameraPitch,
-         wb = null === (Yb = bb.OE.DHb(Lb.n_)) || void 0 === Yb ? void 0 : Yb.TE,
+         sx = px.WG === xx.rM ? Fx.d.getPlayerFacingPitch(xx) : Px.cameraPitch,
+         ax = null === (Zx = xx.ZH.MPx(px.WG)) || void 0 === Zx ? void 0 : Zx.WC,
```

#### 2779. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24242` → after: `L24001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24001) · [Before (L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24242)

```diff
-         kb = (0, mb.d)(bb, Lb.n_),
+         Ix = (0, zx.c)(xx, px.WG),
```

#### 2780. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24244` → after: `L24003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24003) · [Before (L24244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24244)

```diff
-         pb = (0, fb.getRigController)(bb, Lb.n_),
+         Bx = (0, fx.getRigController)(xx, px.WG),
```

#### 2781. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24272` → after: `L24031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24031) · [Before (L24272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24272)

```diff
-         mb = rb ? bb.OE.getState(Lb.n_, "updateWalkingState") : null,
+         zx = Fx ? xx.ZH.getState(px.WG, "updateWalkingState") : null,
```

#### 2782. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24289` → after: `L24048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24048) · [Before (L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24289)

```diff
-       return (0, fb.rigHasAction)(bb, Lb.n_, Yb.p)
+       return (0, fx.rigHasAction)(xx, px.WG, Zx.k)
```

#### 2783. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24293` → after: `L24052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24052) · [Before (L24293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24293)

```diff
-       (!Lb.consumedNetworkArmSwing || Qb.armSwinging && !(0, fb.rigActionPlaying)(bb, Lb.n_, Yb.p)) && (0, fb.playRigAction)(bb, Lb.n_, Yb.p), Lb.consumedNetworkArmSwing = !0, Lb._queuedSwing = !1
+       (!px.consumedNetworkArmSwing || gx.armSwinging && !(0, fx.rigActionPlaying)(xx, px.WG, Zx.k)) && (0, fx.playRigAction)(xx, px.WG, Zx.k), px.consumedNetworkArmSwing = !0, px._queuedSwing = !1
```

#### 2784. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24298` → after: `L24057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24057) · [Before (L24298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24298)

```diff
-       const rb = bb.KU,
+       const Fx = xx.NK,
```

#### 2785. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24301` → after: `L24060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24060) · [Before (L24301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24301)

```diff
-           HV: mb
+           NP: zx
```

#### 2786. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24303` → after: `L24062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24062) · [Before (L24303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24303)

```diff
-       Qb.armSwinging || !Lb.consumedNetworkArmSwing ? (Lb.consumedNetworkArmSwing = !0, fb >= mb ? (Hb = Vb / mb, Lb._queuedSwing = !1) : fb >= .65 * mb && !Lb._queuedSwing && (Lb._queuedSwing = !0)) : Lb._queuedSwing && fb >= mb && (Hb = Math.min(Vb, fb - mb) / mb, Lb._queuedSwi … [truncated]
+       gx.armSwinging || !px.consumedNetworkArmSwing ? (px.consumedNetworkArmSwing = !0, fx >= zx ? (Ux = Px / zx, px._queuedSwing = !1) : fx >= .65 * zx && !px._queuedSwing && (px._queuedSwing = !0)) : px._queuedSwing && fx >= zx && (Ux = Math.min(Px, fx - zx) / zx, px._queuedSwi … [truncated]
```

#### 2787. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24317-L24318` → after: `L24076-L24077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24076-L24077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24076-L24077) · [Before (L24317-L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24317-L24318)

```diff
-       const Qb = bb.OE.zHb(Lb.n_),
-         Yb = Lb.n_ === bb.i_ ? rb.c.getPlayerFacingPitch(bb) : Qb.cameraPitch,
+       const gx = xx.ZH.YPx(px.WG),
+         Zx = px.WG === xx.rM ? Fx.d.getPlayerFacingPitch(xx) : gx.cameraPitch,
```

#### 2788. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24328` → after: `L24087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24087) · [Before (L24328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24328)

```diff
-       } = bb.OE.getState(Lb.n_, "updateWalkingState"), Sb = Xb(bb, Lb), {
+       } = xx.ZH.getState(px.WG, "updateWalkingState"), bx = wx(xx, px), {
```

#### 2789. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24341` → after: `L24100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24100) · [Before (L24341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24341)

```diff
-       return null === (Qb = bb.OE.getState(Lb.n_, bb.OE.names.meshAttachments)) || void 0 === Qb ? void 0 : Qb.attachments
+       return null === (gx = xx.ZH.getState(px.WG, xx.ZH.names.meshAttachments)) || void 0 === gx ? void 0 : gx.attachments
```

#### 2790. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24352-L24353` → after: `L24111-L24112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24111-L24112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24111-L24112) · [Before (L24352-L24353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24352-L24353)

```diff
-       HV: 250,
-       rV: {
+       NP: 250,
+       IP: {
```

#### 2791. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24358` → after: `L24117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24117) · [Before (L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24358)

```diff
-               AV: "catmull-rom-spline",
+               dP: "catmull-rom-spline",
```

#### 2792. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24364` → after: `L24123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24123) · [Before (L24364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24364)

```diff
-               AV: "catmull-rom-spline",
+               dP: "catmull-rom-spline",
```

#### 2793. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24370` → after: `L24129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24129) · [Before (L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24370)

```diff
-               AV: "catmull-rom-spline",
+               dP: "catmull-rom-spline",
```

#### 2794. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24376` → after: `L24135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24135) · [Before (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24376)

```diff
-               AV: "catmull-rom-spline",
+               dP: "catmull-rom-spline",
```

#### 2795. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24382` → after: `L24141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24141) · [Before (L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24382)

```diff
-               AV: "catmull-rom-spline",
+               dP: "catmull-rom-spline",
```

#### 2796. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24390` → after: `L24149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24149) · [Before (L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24390)

```diff
-   42601: (bb, Lb, Qb) => {
+   42654: (xx, px, gx) => {
```

#### 2797. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24394` → after: `L24153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24153) · [Before (L24394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24394)

```diff
-     var Yb = Qb(2962);
+     var Zx = gx(3009);
```

#### 2798. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24406` → after: `L24165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24165) · [Before (L24406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24406)

```diff
-         pE: function(bb, Qb) {
+         mC: function(xx, gx) {
```

#### 2799. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24415-L24416` → after: `L24174-L24175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24174-L24175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24174-L24175) · [Before (L24415-L24416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24415-L24416)

```diff
-         const Qb = bb.OE.KJ(Lb.n_),
-           Vb = (0, Yb.e)().GLb(Qb[0], Qb[1], Qb[2]);
+         const gx = xx.ZH.Qq(px.WG),
+           Px = (0, Zx.c)().bxx(gx[0], gx[1], gx[2]);
```

#### 2800. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24421` → after: `L24180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24180) · [Before (L24421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24421)

```diff
-   42490: (bb, Lb, Qb) => {
+   42538: (xx, px, gx) => {
```

#### 2801. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24426-L24433` → after: `L24185-L24192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24185-L24192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24185-L24192) · [Before (L24426-L24433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24426-L24433)

```diff
-     var Yb = Qb(40741),
-       Vb = Qb(39775),
-       Hb = Qb(40620),
-       Sb = Qb(41502),
-       rb = Qb(40893);
-     const fb = Hb.jG.Up(),
-       mb = new Hb.jG(0, -.5, .5),
-       Ab = new Hb.jG(.16, .01, .1).scaleInPlace(1.4),
+     var Zx = gx(40777),
+       Px = gx(39799),
+       Ux = gx(40660),
+       bx = gx(41532),
+       Fx = gx(40954);
+     const fx = Ux.rN.Up(),
+       zx = new Ux.rN(0, -.5, .5),
+       kx = new Ux.rN(.16, .01, .1).scaleInPlace(1.4),
```

#### 2802. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24460-L24462` → after: `L24219-L24221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24219-L24221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24219-L24221) · [Before (L24460-L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24460-L24462)

```diff
-         pE: function(Lb, Qb) {
-           if (Qb._targetEId = (0, Vb.e)(Qb.lineToEId), !bb.OE.pLb(Qb.n_)) return console.warn(`Skipping line from entity ${Qb.n_}, which has no position`), void bb.OE.Y5(Qb.n_, "lineToEntity");
-           Qb._thisPos = Hb.jG.Zero(), Qb._targetPos = Hb.jG.Zero(), Qb._forward = Hb.jG.Zero(), Qb._right = Hb.jG.Zero(), Qb._up = Hb.jG.Zero(), Qb._quat = Hb.Quaternion.Zero(), Qb._displacement = Hb.jG.Zero(), Qb._cameraOffset = Hb.jG.Zero(), Qb._initialCameraOffset = Hb.jG.Zero … [truncated]
+         mC: function(px, gx) {
+           if (gx._targetEId = (0, Px.e)(gx.lineToEId), !xx.ZH.hxx(gx.WG)) return console.warn(`Skipping line from entity ${gx.WG}, which has no position`), void xx.ZH.mG(gx.WG, "lineToEntity");
+           gx._thisPos = Ux.rN.Zero(), gx._targetPos = Ux.rN.Zero(), gx._forward = Ux.rN.Zero(), gx._right = Ux.rN.Zero(), gx._up = Ux.rN.Zero(), gx._quat = Ux.Quaternion.Zero(), gx._displacement = Ux.rN.Zero(), gx._cameraOffset = Ux.rN.Zero(), gx._initialCameraOffset = Ux.rN.Zero … [truncated]
```

#### 2803. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24473` → after: `L24232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24232) · [Before (L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24473)

```diff
-           }()), Qb._line.color = wb, Qb._line.CT = !1, bb.eF.uT(Qb._line)
+           }()), gx._line.color = ax, gx._line.xI = !1, xx.Ts.gI(gx._line)
```

#### 2804. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24475` → after: `L24234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24234) · [Before (L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24475)

```diff
-         uZ: function(bb, Lb) {
+         fW: function(xx, px) {
```

#### 2805. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24478` → after: `L24237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24237) · [Before (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24478)

```diff
-         qE: function(Lb, Qb) {
+         UH: function(px, gx) {
```

#### 2806. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24485-L24488` → after: `L24244-L24247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24244-L24247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24244-L24247) · [Before (L24485-L24488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24485-L24488)

```diff
-       const Qb = bb.OE.pLb(Lb._targetEId);
-       if (!Qb) return Lb._line.NK(!1), void(Lb._enabled = null);
-       const Yb = Lb._thisPos.HF(bb.OE.pLb(Lb.n_).ZLb);
-       (0, rb.q)(Lb._line, Yb.x, Yb.y, Yb.z);
+       const gx = xx.ZH.hxx(px._targetEId);
+       if (!gx) return px._line.pT(!1), void(px._enabled = null);
+       const Zx = px._thisPos.ps(xx.ZH.hxx(px.WG).Vxx);
+       (0, Fx.t)(px._line, Zx.x, Zx.y, Zx.z);
```

#### 2807. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24492-L24494` → after: `L24251-L24253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24251-L24253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24251-L24253) · [Before (L24492-L24494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24492-L24494)

```diff
-               Sb = bb.OE.nHb(Lb._targetEId);
-             if (!Sb) return Vb.HF(Yb.ZLb), lb.NON_HUMANOID;
-             const rb = bb.eF.e_,
+               bx = xx.ZH.uPx(px._targetEId);
+             if (!bx) return Px.ps(Zx.Vxx), dx.NON_HUMANOID;
+             const Fx = xx.Ts.lG,
```

#### 2808. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24496` → after: `L24255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24255) · [Before (L24496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24496)

```diff
-                 p_: fb
+                 vG: fx
```

#### 2809. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24501` → after: `L24260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24260) · [Before (L24501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24501)

```diff
-               return Hb.jG.TransformCoordinatesToRef(mb, bb, Vb), lb.THIRD_PERSON_HUMANOID
+               return Ux.rN.TransformCoordinatesToRef(zx, xx, Px), dx.THIRD_PERSON_HUMANOID
```

#### 2810. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24503-L24506` → after: `L24262-L24265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24262-L24265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24262-L24265) · [Before (L24503-L24506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24503-L24506)

```diff
-             if (Lb._targetEId !== bb.i_) return Vb.HF(Yb.ZLb), Vb.y += .8, lb.THIRD_PERSON_HUMANOID;
-             const wb = bb.camera.pitch + bb.camera.rk[0],
-               Xb = bb.camera.heading + bb.camera.rk[1],
-               Gb = bb.camera.TF + bb.camera.rk[2];
+             if (px._targetEId !== xx.rM) return Px.ps(Zx.Vxx), Px.y += .8, dx.THIRD_PERSON_HUMANOID;
+             const ax = xx.camera.pitch + xx.camera.YI[0],
+               wx = xx.camera.heading + xx.camera.YI[1],
+               Nx = xx.camera.ws + xx.camera.YI[2];
```

#### 2811. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24508` → after: `L24267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24267) · [Before (L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24508)

```diff
-             const Tb = bb.OE.pLb(bb.camera.eLb).ZLb;
+             const lx = xx.ZH.hxx(xx.camera.Yxx).Vxx;
```

#### 2812. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24512` → after: `L24271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24271) · [Before (L24512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24512)

```diff
-           Lb._targetPos.subtractToRef(Qb, Lb._displacement), null === Lb._enabled ? Vb === lb.FIRST_PERSON_HUMANOID ? (Lb._initialCameraOffset.qD(Lb._cameraOffset), Lb._enabled = !1, Lb._line.NK(!1)) : (Lb._enabled = !0, Lb._line.NK(!0)) : !1 !== Lb._enabled || Vb === lb.FIRST_PE … [truncated]
+           px._targetPos.subtractToRef(gx, px._displacement), null === px._enabled ? Px === dx.FIRST_PERSON_HUMANOID ? (px._initialCameraOffset.iJ(px._cameraOffset), px._enabled = !1, px._line.pT(!1)) : (px._enabled = !0, px._line.pT(!0)) : !1 !== px._enabled || Px === dx.FIRST_PE … [truncated]
```

#### 2813. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24517-L24518` → after: `L24276-L24277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24276-L24277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24276-L24277) · [Before (L24517-L24518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24517-L24518)

```diff
-         kb = Hb.jG.CrossToRef(fb, wb, Lb._right).normalizeToRef(Lb._right),
-         ib = Hb.jG.CrossToRef(wb, kb, Lb._up),
+         Ix = Ux.rN.CrossToRef(fx, ax, px._right).normalizeToRef(px._right),
+         cx = Ux.rN.CrossToRef(ax, Ix, px._up),
```

#### 2814. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24520` → after: `L24279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24279) · [Before (L24520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24520)

```diff
-       (0, rb.s)(Lb._line, ab.x, ab.y, ab.z, ab.w);
+       (0, Fx.w)(px._line, vx.x, vx.y, vx.z, vx.w);
```

#### 2815. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24522` → after: `L24281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24281) · [Before (L24522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24522)

```diff
-       Lb._line.gF.set(1, Nb, Sb)
+       px._line.os.set(1, Yx, bx)
```

#### 2816. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24528` → after: `L24287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24287) · [Before (L24528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24528)

```diff
-   42603: (bb, Lb, Qb) => {
+   42659: (xx, px, gx) => {
```

#### 2817. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24533-L24535` → after: `L24292-L24294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24292-L24294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24292-L24294) · [Before (L24533-L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24533-L24535)

```diff
-     var Yb = Qb(2943),
-       Vb = Qb(39829),
-       Hb = Qb(453),
+     var Zx = gx(2994),
+       Px = gx(39846),
+       Ux = gx(505),
```

#### 2818. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24537-L24545` → after: `L24296-L24304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24296-L24304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24296-L24304) · [Before (L24537-L24545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24537-L24545)

```diff
-       rb = Qb(30),
-       fb = Qb(2454),
-       mb = Qb(2364),
-       Ab = Qb(8465),
-       Fb = Qb(23),
-       wb = Qb(1239),
-       Xb = Qb(2962),
-       Gb = Qb(424),
-       Tb = Qb(445);
+       Fx = gx(32),
+       fx = gx(2431),
+       zx = gx(2355),
+       kx = gx(8539),
+       sx = gx(24),
+       ax = gx(1240),
+       wx = gx(3009),
+       Nx = gx(462),
+       lx = gx(488);
```

#### 2819. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24552` → after: `L24311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24311) · [Before (L24552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24552)

```diff
-       return (0, wb.F)((0, wb.o)(Fb.c.get("clientEscMenuOptions")))
+       return (0, ax.B)((0, ax.n)(sx.e.get("clientEscMenuOptions")))
```

#### 2820. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24557-L24558` → after: `L24316-L24317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24316-L24317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24316-L24317) · [Before (L24557-L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24557-L24558)

```diff
-       fb.b.subscribe("movementBasedFovScale", (bb => {
-         Lb = "number" === typeof bb && isFinite(bb) ? bb : 1
+       fx.d.subscribe("movementBasedFovScale", (xx => {
+         px = "number" === typeof xx && isFinite(xx) ? xx : 1
```

#### 2821. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24562` → after: `L24321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24321) · [Before (L24562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24562)

```diff
-       const Qb = (Lb, Qb, Yb) => bb.IF.FLb(Lb, Qb, Yb);
+       const gx = (px, gx, Zx) => xx.ys.Pxx(px, gx, Zx);
```

#### 2822. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24565` → after: `L24324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24324) · [Before (L24565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24565)

```diff
-         const Lb = Math.min((0, Xb.e)().getEyeCappingBodyHeight(bb.i_), function() {
+         const px = Math.min((0, wx.c)().getEyeCappingBodyHeight(xx.rM), function() {
```

#### 2823. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24567-L24568` → after: `L24326-L24327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24326-L24327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24326-L24327) · [Before (L24567-L24568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24567-L24568)

```diff
-           const Yb = bb.i_,
-             Vb = null === (Lb = bb.OE.zHb(Yb)) || void 0 === Lb ? void 0 : Lb.ridingVehicleEId;
+           const Zx = xx.rM,
+             Px = null === (px = xx.ZH.YPx(Zx)) || void 0 === px ? void 0 : px.ridingVehicleEId;
```

#### 2824. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24570-L24574` → after: `L24329-L24333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24329-L24333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24329-L24333) · [Before (L24570-L24574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24570-L24574)

```diff
-           const Hb = bb.OE.pLb(Yb).ZLb,
-             rb = bb.OE.fSb(bb.camera.eLb);
-           null !== rb && void 0 !== rb && rb.TSb ? rb.TSb(ab, !0, lb) : Sb().set(ab, 0, 0, 0), Number.isFinite(ab[0]) && Number.isFinite(ab[2]) || Sb().set(ab, 0, 0, 0);
-           const fb = bb.uw;
-           return (0, wb.B)(Hb[0] + fb[0] + ab[0], Hb[1] + fb[1], Hb[2] + fb[2] + ab[2], (0, Xb.e)().getLifeformEyeHeight(Yb), Qb)
+           const Ux = xx.ZH.hxx(Zx).Vxx,
+             Fx = xx.ZH.ZUx(xx.camera.Yxx);
+           null !== Fx && void 0 !== Fx && Fx.zUx ? Fx.zUx(vx, !0, dx) : bx().set(vx, 0, 0, 0), Number.isFinite(vx[0]) && Number.isFinite(vx[2]) || bx().set(vx, 0, 0, 0);
+           const fx = xx.Pw;
+           return (0, ax.x)(Ux[0] + fx[0] + vx[0], Ux[1] + fx[1], Ux[2] + fx[2] + vx[2], (0, wx.c)().getLifeformEyeHeight(Zx), gx)
```

#### 2825. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24577-L24578` → after: `L24336-L24337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24336-L24337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24336-L24337) · [Before (L24577-L24578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24577-L24578)

```diff
-         const Yb = bb.eF.XQb();
-         return (0, wb.t)(Lb, Yb.near, Yb.fov, (0, wb.r)(bb.eF.engine))
+         const Zx = xx.Ts.Fpx();
+         return (0, ax.p)(px, Zx.near, Zx.fov, (0, ax.o)(xx.Ts.engine))
```

#### 2826. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24580-L24582` → after: `L24339-L24341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24339-L24341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24339-L24341) · [Before (L24580-L24582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24580-L24582)

```diff
-       return rb.i.subscribe(`entityScale|${bb.i_}`, (function() {
-         const Lb = bb.OE.fSb(bb.camera.eLb);
-         Lb && ((0, Xb.e)().removeFromEyeHeightCache(bb.i_), Lb.offset[1] = Math.min((0, Xb.e)().getLifeformEyeHeight(bb.i_), Hb()))
+       return Fx.m.subscribe(`entityScale|${xx.rM}`, (function() {
+         const px = xx.ZH.ZUx(xx.camera.Yxx);
+         px && ((0, wx.c)().removeFromEyeHeightCache(xx.rM), px.offset[1] = Math.min((0, wx.c)().getLifeformEyeHeight(xx.rM), Ux()))
```

#### 2827. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24588` → after: `L24347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24347) · [Before (L24588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24588)

```diff
-           fovMultiplier: new Vb.f,
+           fovMultiplier: new Px.m,
```

#### 2828. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24595` → after: `L24354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24354) · [Before (L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24595)

```diff
-         qE: function(Qb, Yb) {
+         UH: function(gx, Zx) {
```

#### 2829. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24597-L24601` → after: `L24356-L24360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24356-L24360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24356-L24360) · [Before (L24597-L24601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24597-L24601)

```diff
-             const Yb = bb.OE.fSb(bb.camera.eLb),
-               rb = bb.OE.getState(Vb.n_, "movement"),
-               fb = bb.OE.YHb(Vb.n_).physicsState,
-               ab = bb.OE.Cbb(Vb.n_);
-             Sb().set(kb, ab.Xk[0], fb.type === Ab.p.GLIDER ? ab.Xk[1] : 0, ab.Xk[2]);
+             const Zx = xx.ZH.ZUx(xx.camera.Yxx),
+               Fx = xx.ZH.getState(Px.WG, "movement"),
+               fx = xx.ZH.pPx(Px.WG).physicsState,
+               vx = xx.ZH.k_(Px.WG);
+             bx().set(Ix, vx.TI[0], fx.type === kx.s.GLIDER ? vx.TI[1] : 0, vx.TI[2]);
```

#### 2830. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24603-L24609` → after: `L24362-L24368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24362-L24368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24362-L24368) · [Before (L24603-L24609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24603-L24609)

```diff
-               Nb = 4 * (rb._flying ? bb.dJ.flySpeedMultiplier : 1);
-             let sb = wb.m;
-             lb > Nb && (sb += Math.min(.033 * (lb - 4), .5) * Lb), sb *= Vb.fovMultiplier.getTotalMultipliedVal(), Vb.zoomKeyPressed && bb.dJ.canUseZoomKey && (sb *= .2), sb *= (0, wb.o)(Fb.c.get("clientEscMenuOptions")) / 100, sb = Math.min(sb, wb.l), Vb.movementBasedFov = Vb.mo … [truncated]
-             const xb = (0, Xb.e)().getLifeformEyeHeight(Vb.n_);
-             if (ib[1] += xb, !1 === Fb.c.get("clientEscMenuOptions").disableBobbing) {
-               const Lb = (0, Xb.e)().getIsStoodOnBlock(Vb.n_);
-               0 === lb || !1 === Lb || 0 !== bb.camera.MLb ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += Qb / (140 - 2 * (0, mb.f)(lb, 1, 100));
+               Yx = 4 * (Fx._flying ? xx.lL.flySpeedMultiplier : 1);
+             let qx = ax.k;
+             dx > Yx && (qx += Math.min(.033 * (dx - 4), .5) * px), qx *= Px.fovMultiplier.getTotalMultipliedVal(), Px.zoomKeyPressed && xx.lL.canUseZoomKey && (qx *= .2), qx *= (0, ax.n)(sx.e.get("clientEscMenuOptions")) / 100, qx = Math.min(qx, ax.j), Px.movementBasedFov = Px.mo … [truncated]
+             const hx = (0, wx.c)().getLifeformEyeHeight(Px.WG);
+             if (cx[1] += hx, !1 === sx.e.get("clientEscMenuOptions").disableBobbing) {
+               const px = (0, wx.c)().getIsStoodOnBlock(Px.WG);
+               0 === dx || !1 === px || 0 !== xx.camera.nxx ? this.state.bobbleProgress = 0 : this.state.bobbleProgress += gx / (140 - 2 * (0, zx.e)(dx, 1, 100));
```

#### 2831. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24611` → after: `L24370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24370) · [Before (L24611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24611)

```diff
-               this.state.bobbleValue = (0, Gb.ob)(this.state.bobbleValue, Yb, .1);
+               this.state.bobbleValue = (0, Nx.wb)(this.state.bobbleValue, Zx, .1);
```

#### 2832. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24615-L24616` → after: `L24374-L24375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24374-L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24374-L24375) · [Before (L24615-L24616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24615-L24616)

```diff
-             const zb = (0, Xb.e)().vLb(Vb.n_),
-               Pb = Tb.b.clamp(zb / 3 * .08, .04, 1);
+             const nx = (0, wx.c)().Gxx(Px.WG),
+               ox = lx.d.clamp(nx / 3 * .08, .04, 1);
```

#### 2833. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24618` → after: `L24377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24377) · [Before (L24618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24618)

```diff
-               for (let bb = 0; bb < 3; bb++) Yb.offset[bb] = (0, Gb.ob)(Yb.offset[bb], ib[bb], Pb);
+               for (let xx = 0; xx < 3; xx++) Zx.offset[xx] = (0, Nx.wb)(Zx.offset[xx], cx[xx], ox);
```

#### 2834. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24627` → after: `L24386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24386) · [Before (L24627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24627)

```diff
-   42606: (bb, Lb, Qb) => {
+   42661: (xx, px, gx) => {
```

#### 2835. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24631-L24632` → after: `L24390-L24391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24390-L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24390-L24391) · [Before (L24631-L24632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24631-L24632)

```diff
-     var Yb = Qb(6887),
-       Vb = Qb(901);
+     var Zx = gx(6900),
+       Px = gx(909);
```

#### 2836. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24658-L24661` → after: `L24417-L24420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24417-L24420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24417-L24420) · [Before (L24658-L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24658-L24661)

```diff
-           const mb = bb.OE.KJ(bb.i_),
-             Ab = bb.camera.VQb(),
-             Fb = bb.camera.LQb();
-           Lb[0] = mb[2], Lb[1] = mb[1] + Vb.f.Xi * Vb.f.playerEyeToHeightRatio, Lb[2] = mb[0], Lb[3] = Ab[2], Lb[4] = Ab[1], Lb[5] = Ab[0], Lb[6] = Fb[2], Lb[7] = Fb[1], Lb[8] = Fb[0];
+           const zx = xx.ZH.Qq(xx.rM),
+             kx = xx.camera.jxx(),
+             sx = xx.camera.rxx();
+           px[0] = zx[2], px[1] = zx[1] + Px.f.hc * Px.f.playerEyeToHeightRatio, px[2] = zx[0], px[3] = kx[2], px[4] = kx[1], px[5] = kx[0], px[6] = sx[2], px[7] = sx[1], px[8] = sx[0];
```

#### 2837. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24667` → after: `L24426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24426) · [Before (L24667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24667)

```diff
-         qE: null
+         UH: null
```

#### 2838. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24671` → after: `L24430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24430) · [Before (L24671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24671)

```diff
-   42611: (bb, Lb, Qb) => {
+   42664: (xx, px, gx) => {
```

#### 2839. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24675` → after: `L24434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24434) · [Before (L24675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24675)

```diff
-     var Yb = Qb(453),
+     var Zx = gx(505),
```

#### 2840. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24677-L24678` → after: `L24436-L24437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24436-L24437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24436-L24437) · [Before (L24677-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24677-L24678)

```diff
-       Hb = Qb(30),
-       Sb = Qb(2454);
+       Ux = gx(32),
+       bx = gx(2431);
```

#### 2841. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24695-L24696` → after: `L24454-L24455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24454-L24455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24454-L24455) · [Before (L24695-L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24695-L24696)

```diff
-         pE: function(Lb, Qb) {
-           Qb.thisPlayerTeleportSub = Hb.i.subscribe(`otherPlayerTeleported|${Lb}`, (Lb => {
+         mC: function(px, gx) {
+           gx.thisPlayerTeleportSub = Ux.m.subscribe(`otherPlayerTeleported|${px}`, (px => {
```

#### 2842. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24700` → after: `L24459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24459) · [Before (L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24700)

```diff
-             const Vb = bb.OE.KJ(bb.i_);
+             const Px = xx.ZH.Qq(xx.rM);
```

#### 2843. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24702` → after: `L24461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24461) · [Before (L24702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24702)

```diff
-           })), Qb.localPlayerTeleportSub = Hb.i.subscribe("localPlayerTeleported", (Yb => {
+           })), gx.localPlayerTeleportSub = Ux.m.subscribe("localPlayerTeleported", (Zx => {
```

#### 2844. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24708` → after: `L24467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24467) · [Before (L24708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24708)

```diff
-             const Sb = bb.OE.getState(Lb, "smoothToServerPos");
+             const bx = xx.ZH.getState(px, "smoothToServerPos");
```

#### 2845. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24712-L24713` → after: `L24471-L24472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24471-L24472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24471-L24472) · [Before (L24712-L24713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24712-L24713)

```diff
-         uZ: function(Lb, Qb) {
-           Hb.i.unsubscribe(Qb.thisPlayerTeleportSub), Hb.i.unsubscribe(Qb.localPlayerTeleportSub);
+         fW: function(px, gx) {
+           Ux.m.unsubscribe(gx.thisPlayerTeleportSub), Ux.m.unsubscribe(gx.localPlayerTeleportSub);
```

#### 2846. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24715-L24716` → after: `L24474-L24475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24474-L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24474-L24475) · [Before (L24715-L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24715-L24716)

```diff
-             OE: Yb
-           } = bb, Vb = Yb.WHb(Lb);
+             ZH: Zx
+           } = xx, Px = Zx.VPx(px);
```

#### 2847. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24718` → after: `L24477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24477) · [Before (L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24718)

```diff
-           const Sb = Yb.getState(Lb, Yb.names.oF);
+           const bx = Zx.getState(px, Zx.names.es);
```

#### 2848. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24722` → after: `L24481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24481) · [Before (L24722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24722)

```diff
-           const Yb = bb.OE.KJ(bb.i_);
+           const Zx = xx.ZH.Qq(xx.rM);
```

#### 2849. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24733` → after: `L24492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24492) · [Before (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24733)

```diff
-             const Lb = bb.OE.getState(Vb.n_, "smoothToServerPos");
+             const px = xx.ZH.getState(Px.WG, "smoothToServerPos");
```

#### 2850. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24744-L24745` → after: `L24503-L24504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24503-L24504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24503-L24504) · [Before (L24744-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24744-L24745)

```diff
-         OE: Yb
-       } = bb, Vb = Yb.WHb(Lb.n_);
+         ZH: Zx
+       } = xx, Px = Zx.VPx(px.WG);
```

#### 2851. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24747` → after: `L24506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24506) · [Before (L24747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24747)

```diff
-       const Hb = Yb.getState(Lb.n_, Yb.names.oF);
+       const Ux = Zx.getState(px.WG, Zx.names.es);
```

#### 2852. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24763-L24764` → after: `L24522-L24523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24522-L24523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24522-L24523) · [Before (L24763-L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24763-L24764)

```diff
-         const Vb = null === (Qb = bb.OE.zHb(bb.i_)) || void 0 === Qb ? void 0 : Qb.ridingVehicleEId;
-         return !!Vb && Vb === (null === (Yb = bb.OE.zHb(Lb.n_)) || void 0 === Yb ? void 0 : Yb.ridingVehicleEId)
+         const Px = null === (gx = xx.ZH.YPx(xx.rM)) || void 0 === gx ? void 0 : gx.ridingVehicleEId;
+         return !!Px && Px === (null === (Zx = xx.ZH.YPx(px.WG)) || void 0 === Zx ? void 0 : Zx.ridingVehicleEId)
```

#### 2853. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24766` → after: `L24525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24525) · [Before (L24766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24766)

```diff
-         const Lb = Sb.b.get("gameCamera");
+         const px = bx.d.get("gameCamera");
```

#### 2854. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24768` → after: `L24527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24527) · [Before (L24768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24768)

```diff
-       }(Lb.n_)
+       }(px.WG)
```

#### 2855. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24779` → after: `L24538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24538) · [Before (L24779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24779)

```diff
-   42618: (bb, Lb, Qb) => {
+   42668: (xx, px, gx) => {
```

#### 2856. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24785` → after: `L24544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24544) · [Before (L24785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24785)

```diff
-     var Yb = Qb(453),
+     var Zx = gx(505),
```

#### 2857. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24787-L24792` → after: `L24546-L24551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24546-L24551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24546-L24551) · [Before (L24787-L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24787-L24792)

```diff
-       Hb = Qb(39763),
-       Sb = Qb(39758),
-       rb = Qb(11506),
-       fb = Qb(2962),
-       mb = Qb(41583),
-       Ab = Qb(41654);
+       Ux = gx(39782),
+       bx = gx(39780),
+       Fx = gx(11659),
+       fx = gx(3009),
+       zx = gx(41616),
+       kx = gx(41699);
```

#### 2858. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24805` → after: `L24564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24564) · [Before (L24805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24805)

```diff
-         pE: (bb, Lb) => {
+         mC: (xx, px) => {
```

#### 2859. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24808` → after: `L24567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24567) · [Before (L24808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24808)

```diff
-         uZ: null,
+         fW: null,
```

#### 2860. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24810` → after: `L24569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24569) · [Before (L24810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24810)

```diff
-           const Yb = (0, fb.e)();
+           const Zx = (0, fx.c)();
```

#### 2861. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24812-L24813` → after: `L24571-L24572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24571-L24572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24571-L24572) · [Before (L24812-L24813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24812-L24813)

```diff
-             if (!bb.OE.WHb(fb.n_).isAlive) continue;
-             const Lb = bb.OE.YHb(fb.n_);
+             if (!xx.ZH.VPx(fx.WG).isAlive) continue;
+             const px = xx.ZH.pPx(fx.WG);
```

#### 2862. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24816-L24818` → after: `L24575-L24577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24575-L24577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24575-L24577) · [Before (L24816-L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24816-L24818)

```diff
-             if (bb.bloxd.getResolvedPhysicsSettings(fb.n_, Qb).disableFootstepSounds) continue;
-             const wb = bb.OE.KJ(fb.n_);
-             let Gb = Yb.bJ(Math.floor(wb[0]), Math.ceil(wb[1]) - 1, Math.floor(wb[2]));
+             if (xx.bloxd.getResolvedPhysicsSettings(fx.WG, gx).disableFootstepSounds) continue;
+             const ax = xx.ZH.Qq(fx.WG);
+             let Nx = Zx.rY(Math.floor(ax[0]), Math.ceil(ax[1]) - 1, Math.floor(ax[2]));
```

#### 2863. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24823` → after: `L24582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24582) · [Before (L24823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24823)

```diff
-             const Tb = Vb().CS(fb.lastPos, wb);
+             const lx = Px().Gb(fx.lastPos, ax);
```

#### 2864. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24825` → after: `L24584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24584) · [Before (L24825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24825)

```diff
-             const kb = (0, Ab.getRigFootfallPhase)(bb, fb.n_);
+             const Ix = (0, kx.getRigFootfallPhase)(xx, fx.WG);
```

#### 2865. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24827-L24830` → after: `L24586-L24589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24586-L24589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24586-L24589) · [Before (L24827-L24830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24827-L24830)

```diff
-             const ib = Number.isNaN(kb) ? fb.distSinceLastSound > Fb : fb.stepPending;
-             if (Lb.isOnGround() && 0 !== Gb && (ib && !rb.f[Gb].lX)) {
-               const bb = (0, Hb.e)(`step_${(0,mb.e)(Gb,!1)}`);
-               void 0 !== bb && Sb.b.play(bb, .15), fb.distSinceLastSound = 0, fb.stepPending = !1
+             const cx = Number.isNaN(Ix) ? fx.distSinceLastSound > sx : fx.stepPending;
+             if (px.isOnGround() && 0 !== Nx && (cx && !Fx.i[Nx].Jw)) {
+               const xx = (0, Ux.g)(`step_${(0,zx.d)(Nx,!1)}`);
+               void 0 !== xx && bx.c.play(xx, .15), fx.distSinceLastSound = 0, fx.stepPending = !1
```

#### 2866. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24843` → after: `L24602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24602) · [Before (L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24843)

```diff
-   42624: (bb, Lb, Qb) => {
+   42674: (xx, px, gx) => {
```

#### 2867. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24849-L24850` → after: `L24608-L24609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24608-L24609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24608-L24609) · [Before (L24849-L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24849-L24850)

```diff
-         pE: function(bb, Lb) {},
-         uZ: function(bb, Lb) {},
+         mC: function(xx, px) {},
+         fW: function(xx, px) {},
```

#### 2868. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24858` → after: `L24617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24617) · [Before (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24858)

```diff
-   42519: (bb, Lb, Qb) => {
+   42572: (xx, px, gx) => {
```

#### 2869. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24863-L24864` → after: `L24622-L24623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24622-L24623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24622-L24623) · [Before (L24863-L24864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24863-L24864)

```diff
-     var Yb = Qb(2943),
-       Vb = Qb(453),
+     var Zx = gx(2994),
+       Px = gx(505),
```

#### 2870. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24866-L24870` → after: `L24625-L24629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24625-L24629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24625-L24629) · [Before (L24866-L24870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24866-L24870)

```diff
-       Sb = Qb(3067),
-       rb = Qb(42502),
-       fb = Qb(1527),
-       mb = Qb(41232),
-       Ab = Qb(41186);
+       bx = gx(3107),
+       Fx = gx(42554),
+       fx = gx(1489),
+       zx = gx(41259),
+       kx = gx(41212);
```

#### 2871. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24879` → after: `L24638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24638) · [Before (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24879)

```diff
-           if (console.assert(1 === Qb.length, "There should only be one entity with updateServerOfMovement."), bb.OE.WHb(bb.i_).isAlive)
+           if (console.assert(1 === gx.length, "There should only be one entity with updateServerOfMovement."), xx.ZH.VPx(xx.rM).isAlive)
```

#### 2872. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24882` → after: `L24641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24641) · [Before (L24882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24882)

```diff
-               const Lb = bb.OE.pLb(bb.i_).LHb;
+               const px = xx.ZH.hxx(xx.rM).AZx;
```

#### 2873. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24884-L24885` → after: `L24643-L24644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24643-L24644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24643-L24644) · [Before (L24884-L24885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24884-L24885)

```diff
-               const Qb = bb.OE.zHb(rb.n_),
-                 wb = bb.OE.YHb(rb.n_),
+               const gx = xx.ZH.YPx(Fx.WG),
+                 ax = xx.ZH.pPx(Fx.WG),
```

#### 2874. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24887-L24904` → after: `L24646-L24663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24646-L24663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24646-L24663) · [Before (L24887-L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24887-L24904)

```diff
-                   hm: Lb[0],
-                   tm: Lb[1],
-                   Cm: Lb[2],
-                   um: (0, mb.m)(bb.bloxd.getResolvedPhysicsSettings(rb.n_, wb.physicsState), wb.steeringHeading, Ab.c.getPlayerFacingHeading(bb)),
-                   qm: Qb.heading,
-                   ym: Qb.speed,
-                   Wm: Qb.jumping,
-                   Dm: Qb.crouching,
-                   Um: Qb.cameraPitch,
-                   Zm: Qb.armSwinging,
-                   nm: null !== (Vb = bb.cVb) && void 0 !== Vb ? Vb : Hb().copy(Fb, bb.camera.VQb()),
-                   Rm: Qb.cameraDirection,
-                   dm: (0, Yb.getLastReceivedPacketId)(),
-                   bA: bb.uw,
-                   LA: Qb.bunnyHopDisabled,
-                   QA: Qb.toggleFly,
- ... (2 more removed lines; see GitHub link above)
+                   Qz: px[0],
+                   Kz: px[1],
+                   Wz: px[2],
+                   Oz: (0, zx.s)(xx.bloxd.getResolvedPhysicsSettings(Fx.WG, ax.physicsState), ax.steeringHeading, kx.d.getPlayerFacingHeading(xx)),
+                   tz: gx.heading,
+                   Vz: gx.speed,
+                   Mz: gx.jumping,
+                   Gz: gx.crouching,
+                   Sz: gx.cameraPitch,
+                   uz: gx.armSwinging,
+                   iz: null !== (Px = xx.OZx) && void 0 !== Px ? Px : Ux().copy(sx, xx.camera.jxx()),
+                   rz: gx.cameraDirection,
+                   mz: (0, Zx.getLastReceivedPacketId)(),
+                   Ez: xx.Pw,
+                   jz: gx.bunnyHopDisabled,
+                   Rz: gx.toggleFly,
+ ... (2 more added lines; see GitHub link above)
```

#### 2875. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24906` → after: `L24665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24665) · [Before (L24906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24906)

```diff
-               isNaN(Xb.ym) && (console.error("speed was NaN! Setting to 0"), Xb.ym = 0);
+               isNaN(wx.Vz) && (console.error("speed was NaN! Setting to 0"), wx.Vz = 0);
```

#### 2876. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24920` → after: `L24679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24679) · [Before (L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24920)

```diff
-               Gb.pitch = bb.camera.pitch, Tb.speed = Qb.speed, 0 === Gb.pitch && (Tb.speed *= 1.3), (0, Yb.sendColyMessage)(Sb.pi, Xb)
+               Nx.pitch = xx.camera.pitch, lx.speed = gx.speed, 0 === Nx.pitch && (lx.speed *= 1.3), (0, Zx.sendColyMessage)(bx.bi, wx)
```

#### 2877. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24930` → after: `L24689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24689) · [Before (L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24930)

```diff
-   42627: (bb, Lb, Qb) => {
+   42681: (xx, px, gx) => {
```

#### 2878. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24934-L24944` → after: `L24693-L24703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24693-L24703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24693-L24703) · [Before (L24934-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24934-L24944)

```diff
-     var Yb = Qb(41369),
-       Vb = Qb(8465),
-       Hb = Qb(4419),
-       Sb = Qb(39763),
-       rb = Qb(30),
-       fb = Qb(39758),
-       mb = Qb(39815),
-       Ab = Qb(2962),
-       Fb = Qb(42633),
-       wb = Qb(42643),
-       Xb = Qb(42648);
+     var Zx = gx(41396),
+       Px = gx(8539),
+       Ux = gx(4468),
+       bx = gx(39782),
+       Fx = gx(32),
+       fx = gx(39780),
+       zx = gx(39831),
+       kx = gx(3009),
+       sx = gx(42690),
+       ax = gx(42697),
+       wx = gx(42701);
```

#### 2879. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24948` → after: `L24707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24707) · [Before (L24948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24948)

```diff
-       return "water" === (0, Yb.g)(bb)
+       return "water" === (0, Zx.r)(xx)
```

#### 2880. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24985-L24986` → after: `L24744-L24745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24744-L24745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24744-L24745) · [Before (L24985-L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24985-L24986)

```diff
-         pE: (bb, Lb) => {
-           const Qb = new Xb.g({
+         mC: (xx, px) => {
+           const gx = new wx.i({
```

#### 2881. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24988-L24989` → after: `L24747-L24748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24747-L24748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24747-L24748) · [Before (L24988-L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24988-L24989)

```diff
-                 const Yb = (0, Sb.e)(bb);
-                 (0, Hb.p)("audio") && (0, Hb.j)("audio", `water: play ${null!==Yb&&void 0!==Yb?Yb:bb} volume ${Lb.toFixed(2)}`), Yb && fb.b.play(Yb, Lb).rate(Qb)
+                 const Zx = (0, bx.g)(xx);
+                 (0, Ux.k)("audio") && (0, Ux.i)("audio", `water: play ${null!==Zx&&void 0!==Zx?Zx:xx} volume ${px.toFixed(2)}`), Zx && fx.c.play(Zx, px).rate(gx)
```

#### 2882. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24994` → after: `L24753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24753) · [Before (L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L24994)

```diff
-                 null === (Yb = Vb.sound) || void 0 === Yb || Yb.stop(), Vb.sound = fb.b.play(Qb, 0, bb, void 0, void 0, !0), (0, Hb.p)("audio") && (0, Hb.j)("audio", `water: play ${Qb} loop`), ab(Vb, 0), Vb.target = 0
+                 null === (Zx = Px.sound) || void 0 === Zx || Zx.stop(), Px.sound = fx.c.play(gx, 0, xx, void 0, void 0, !0), (0, Ux.k)("audio") && (0, Ux.i)("audio", `water: play ${gx} loop`), vx(Px, 0), Px.target = 0
```

#### 2883. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25017` → after: `L24776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24776) · [Before (L25017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25017)

```diff
-             Yb = new Fb.c({
+             Zx = new sx.f({
```

#### 2884. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25019` → after: `L24778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24778) · [Before (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25019)

```diff
-                 (0, Hb.p)("audio") && (0, Hb.j)("audio", `lava: play ${bb} volume ${Lb.toFixed(2)}`), fb.b.play(bb, Lb).rate(Qb)
+                 (0, Ux.k)("audio") && (0, Ux.i)("audio", `lava: play ${xx} volume ${px.toFixed(2)}`), fx.c.play(xx, px).rate(gx)
```

#### 2885. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25026-L25027` → after: `L24785-L24786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24785-L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24785-L24786) · [Before (L25026-L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25026-L25027)

```diff
-           }, fb.b.preloadAtIdle(wb.d), Lb.volumeWatch = rb.i.subscribe("appManagerUpdated|soundVolume", (() => {
-             for (const bb of Xb.d) {
+           }, fx.c.preloadAtIdle(ax.e), px.volumeWatch = Fx.m.subscribe("appManagerUpdated|soundVolume", (() => {
+             for (const xx of wx.b) {
```

#### 2886. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25033` → after: `L24792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24792) · [Before (L25033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25033)

```diff
-         uZ: (bb, Lb) => {
+         fW: (xx, px) => {
```

#### 2887. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25035` → after: `L24794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24794) · [Before (L25035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25035)

```diff
-           null === (Qb = Lb.sounds) || void 0 === Qb || Qb.water.reset(), null === (Yb = Lb.sounds) || void 0 === Yb || Yb.lava.reset(), Lb.sounds = null, Lb.volumeWatch && (rb.i.unsubscribe(Lb.volumeWatch), Lb.volumeWatch = null)
+           null === (gx = px.sounds) || void 0 === gx || gx.water.reset(), null === (Zx = px.sounds) || void 0 === Zx || Zx.lava.reset(), px.sounds = null, px.volumeWatch && (Fx.m.unsubscribe(px.volumeWatch), px.volumeWatch = null)
```

#### 2888. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25040` → after: `L24799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24799) · [Before (L25040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25040)

```diff
-             Hb = null !== (Yb = bb.eF.BSb) && void 0 !== Yb ? Yb : 0;
+             Ux = null !== (Zx = xx.Ts.BUx) && void 0 !== Zx ? Zx : 0;
```

#### 2889. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25043` → after: `L24802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24802) · [Before (L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25043)

```diff
-               Qb = bb.OE.YHb(Sb.n_);
+               gx = xx.ZH.pPx(bx.WG);
```

#### 2890. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25048` → after: `L24807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24807) · [Before (L25048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25048)

```diff
-             } = Lb, mb = bb.OE.Cbb(Sb.n_), Ab = bb.OE.KJ(Sb.n_);
+             } = px, zx = xx.ZH.k_(bx.WG), kx = xx.ZH.Qq(bx.WG);
```

#### 2891. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25060-L25061` → after: `L24819-L24820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24819-L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24819-L24820) · [Before (L25060-L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25060-L25061)

```diff
-               const Lb = mb.iw.base,
-                 Qb = bb.uw,
+               const px = zx.Xa.base,
+                 gx = xx.Pw,
```

#### 2892. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25072` → after: `L24831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24831) · [Before (L25072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25072)

```diff
-               for (const bb of Xb.d) fb.b.preload(bb)
+               for (const xx of wx.b) fx.c.preload(xx)
```

#### 2893. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25076` → after: `L24835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24835) · [Before (L25076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25076)

```diff
-               zb = (sb || xb) && ib(bb, Sb.n_, Qb),
+               nx = (qx || hx) && cx(xx, bx.WG, gx),
```

#### 2894. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25079` → after: `L24838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24838) · [Before (L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25079)

```diff
-               Jb = mb.Xk,
+               Tx = zx.TI,
```

#### 2895. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25082` → after: `L24841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24841) · [Before (L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25082)

```diff
-             rb.pF({
+             Fx.Hs({
```

#### 2896. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25086` → after: `L24845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24845) · [Before (L25086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25086)

```diff
-               bZ: eb,
+               pW: Cx,
```

#### 2897. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25089` → after: `L24848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24848) · [Before (L25089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25089)

```diff
-             }), Yb.pF({
+             }), Zx.Hs({
```

#### 2898. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25095` → after: `L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24854) · [Before (L25095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25095)

```diff
-               bZ: eb,
+               pW: Cx,
```

#### 2899. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25099` → after: `L24858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24858) · [Before (L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25099)

```diff
-               CS: Fb,
+               Gb: sx,
```

#### 2900. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25108` → after: `L24867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24867) · [Before (L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25108)

```diff
-       return bb.OE.WHb(Lb).isAlive && Qb.physicsState.type === Vb.p.DEFAULT && !Qb._flying && !bb.bloxd.getResolvedPhysicsSettings(Lb, Qb.physicsState).disableFootstepSounds
+       return xx.ZH.VPx(px).isAlive && gx.physicsState.type === Px.s.DEFAULT && !gx._flying && !xx.bloxd.getResolvedPhysicsSettings(px, gx.physicsState).disableFootstepSounds
```

#### 2901. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25116-L25119` → after: `L24875-L24878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24875-L24878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24875-L24878) · [Before (L25116-L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25116-L25119)

```diff
-       const Vb = (0, Ab.e)(),
-         Hb = (0, Yb.g)(Vb.bJ(bb, Lb, Qb)),
-         Sb = (0, Yb.g)(Vb.bJ(bb, Lb + 1, Qb));
-       return "water" === Hb || "water" === Sb ? "water" : null !== Hb && void 0 !== Hb ? Hb : Sb
+       const Px = (0, kx.c)(),
+         Ux = (0, Zx.r)(Px.rY(xx, px, gx)),
+         bx = (0, Zx.r)(Px.rY(xx, px + 1, gx));
+       return "water" === Ux || "water" === bx ? "water" : null !== Ux && void 0 !== Ux ? Ux : bx
```

#### 2902. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25122` → after: `L24881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24881) · [Before (L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25122)

```diff
-   42802: (bb, Lb, Qb) => {
+   42838: (xx, px, gx) => {
```

#### 2903. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25124-L25125` → after: `L24883-L24884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24883-L24884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24883-L24884) · [Before (L25124-L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25124-L25125)

```diff
-       d: () => Nb,
-       e: () => lb
+       b: () => Yx,
+       c: () => dx
```

#### 2904. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25127-L25138` → after: `L24886-L24897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24886-L24897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24886-L24897) · [Before (L25127-L25138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25127-L25138)

```diff
-     var Yb = Qb(901),
-       Vb = Qb(2975),
-       Hb = Qb(1594),
-       Sb = Qb(2226),
-       rb = Qb(36587),
-       fb = Qb(6067),
-       mb = Qb(2972),
-       Ab = Qb(5622),
-       Fb = Qb(39103),
-       wb = Qb(39385),
-       Xb = Qb(39393),
-       Gb = Qb(30);
+     var Zx = gx(909),
+       Px = gx(3027),
+       Ux = gx(1551),
+       bx = gx(2219),
+       Fx = gx(36737),
+       fx = gx(6063),
+       zx = gx(3019),
+       kx = gx(5621),
+       sx = gx(39179),
+       ax = gx(39483),
+       wx = gx(39492),
+       Nx = gx(32);
```

#### 2905. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25145` → after: `L24904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24904) · [Before (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25145)

```diff
-       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xb.v,
+       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wx.t,
```

#### 2906. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25160-L25161` → after: `L24919-L24920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24919-L24920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24919-L24920) · [Before (L25160-L25161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25160-L25161)

```diff
-         lb = new Xb.c(Sb, (() => 0), (bb => {
-           (0, mb.f)("memory", bb)
+         dx = new wx.e(bx, (() => 0), (xx => {
+           (0, zx.h)("memory", xx)
```

#### 2907. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25165` → after: `L24924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24924) · [Before (L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25165)

```diff
-           const [Lb, Qb] = bb.IF.aU, Vb = Math.max(Yb.f.defaultChunkHorizAddDistance, Lb - Tb);
+           const [px, gx] = xx.ys.sK, Px = Math.max(Zx.f.defaultChunkHorizAddDistance, px - lx);
```

#### 2908. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25171` → after: `L24930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24930) · [Before (L25171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25171)

```diff
-           return (0, fb.i)(Vb), (0, fb.d)(bb.IF, Hb), (0, wb.n)(...(0, fb.e)(Hb))
+           return (0, fx.q)(Px), (0, fx.c)(xx.ys, Ux), (0, ax.u)(...(0, fx.f)(Ux))
```

#### 2909. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25173` → after: `L24932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24932) · [Before (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25173)

```diff
-         return null === Qb ? (0, Xb.n)(Lb) && (rb = Lb) : Hb = -1 / 0, Qb
+         return null === gx ? (0, wx.j)(px) && (Fx = px) : Ux = -1 / 0, gx
```

#### 2910. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25175-L25176` → after: `L24934-L24935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24934-L24935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24934-L24935) · [Before (L25175-L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25175-L25176)

```diff
-         1 === Qb ? sb("shed", bb, Yb, Lb.memoryBytes()) : console.warn(`wasm memory: shed again (${bb}): shed ${Qb}`, Yb.wasmMemoryShed)
-       }), (() => bb.IF.aU[0])), (0, Vb.Y)((() => {
+         1 === gx ? qx("shed", xx, Zx, px.memoryBytes()) : console.warn(`wasm memory: shed again (${xx}): shed ${gx}`, Zx.wasmMemoryShed)
+       }), (() => xx.ys.sK[0])), (0, Px.W)((() => {
```

#### 2911. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25183-L25185` → after: `L24942-L24944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24942-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24942-L24944) · [Before (L25183-L25185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25183-L25185)

```diff
-       const Nb = Gb.i.subscribe("appManagerUpdated|gameState", (bb => {
-         "inGame" === bb && (Gb.i.unsubscribe(Nb), (0, Ab.g)((() => {
-           lb.reserveAtJoin((0, Xb.j)(Lb.memoryBytes())), Fb()
+       const Yx = Nx.m.subscribe("appManagerUpdated|gameState", (xx => {
+         "inGame" === xx && (Nx.m.unsubscribe(Yx), (0, kx.d)((() => {
+           dx.reserveAtJoin((0, wx.i)(px.memoryBytes())), sx()
```

#### 2912. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25209-L25211` → after: `L24968-L24970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24968-L24970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24968-L24970) · [Before (L25209-L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25209-L25211)

```diff
-         fb = `${(0,Xb.y)(Lb)} (${Lb}): ${Vb}`,
-         mb = `wasm_memory_${bb}_${Lb}_m${(0,Fb.l)(Yb)}`;
-       (0, Hb.sT)(new Error(fb), {
+         fx = `${(0,wx.u)(px)} (${px}): ${Px}`,
+         zx = `wasm_memory_${xx}_${px}_m${(0,sx.h)(Zx)}`;
+       (0, Ux.Jl)(new Error(fx), {
```

#### 2913. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25219` → after: `L24978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24978) · [Before (L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25219)

```diff
-   42375: (bb, Lb, Qb) => {
+   42425: (xx, px, gx) => {
```

#### 2914. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25221-L25222` → after: `L24980-L24981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24980-L24981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24980-L24981) · [Before (L25221-L25222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25221-L25222)

```diff
-       b: () => Hb,
-       f: () => Sb
+       c: () => Ux,
+       e: () => bx
```

#### 2915. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25224-L25225` → after: `L24983-L24984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24983-L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24983-L24984) · [Before (L25224-L25225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25224-L25225)

```diff
-     var Yb = Qb(40825),
-       Vb = Qb(4832);
+     var Zx = gx(40847),
+       Px = gx(4856);
```

#### 2916. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25230-L25231` → after: `L24989-L24990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24989-L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24989-L24990) · [Before (L25230-L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25230-L25231)

```diff
-       } = bb.eF;
-       return "pG" in Lb && Lb._gl.isContextLost()
+       } = xx.Ts;
+       return "SN" in px && px._gl.isContextLost()
```

#### 2917. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25238` → after: `L24997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R24997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L24997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L24997) · [Before (L25238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25238)

```diff
-       if (!("x_" in bb)) {
+       if (!("sG" in xx)) {
```

#### 2918. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25241` → after: `L25000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25000) · [Before (L25241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25241)

```diff
-         const bb = (0, Vb.k)();
+         const xx = (0, Px.i)();
```

#### 2919. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25244` → after: `L25003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25003) · [Before (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25244)

```diff
-           rb = (0, Yb.c)(Lb);
+           Fx = (0, Zx.e)(px);
```

#### 2920. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25249-L25250` → after: `L25008-L25009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25008-L25009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25008-L25009) · [Before (L25249-L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25249-L25250)

```diff
-       const Sb = bb.MG(),
-         rb = Sb.pG.add((() => {
+       const bx = xx.uN(),
+         Fx = bx.SN.add((() => {
```

#### 2921. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25257-L25258` → after: `L25016-L25017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25016-L25017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25016-L25017) · [Before (L25257-L25258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25257-L25258)

```diff
-         fb = bb.x_.addOnce((() => {
-           Sb.pG.remove(rb)
+         fx = xx.sG.addOnce((() => {
+           bx.SN.remove(Fx)
```

#### 2922. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25261` → after: `L25020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25020) · [Before (L25261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25261)

```diff
-         Sb.pG.remove(rb), bb.x_.remove(fb)
+         bx.SN.remove(Fx), xx.sG.remove(fx)
```

#### 2923. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25265` → after: `L25024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25024) · [Before (L25265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25265)

```diff
-   42901: (bb, Lb, Qb) => {
+   42954: (xx, px, gx) => {
```

#### 2924. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25271-L25278` → after: `L25030-L25037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25030-L25037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25030-L25037) · [Before (L25271-L25278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25271-L25278)

```diff
-     var Yb = Qb(725),
-       Vb = Qb(885),
-       Hb = Qb(1858),
-       Sb = Qb(2219),
-       rb = Qb(1868),
-       fb = Qb(39928),
-       mb = Qb(1066),
-       Ab = Qb(4848);
+     var Zx = gx(739),
+       Px = gx(897),
+       Ux = gx(1825),
+       bx = gx(2215),
+       Fx = gx(1834),
+       fx = gx(39935),
+       zx = gx(1061),
+       kx = gx(4873);
```

#### 2925. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25281` → after: `L25040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25040) · [Before (L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25281)

```diff
-       (0, Sb.reportClientError)("matchmake_failed", bb, Yb.m[Yb.m.SHADER_PACK])
+       (0, bx.reportClientError)("matchmake_failed", xx, Zx.i[Zx.i.SHADER_PACK])
```

#### 2926. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25289` → after: `L25048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25048) · [Before (L25289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25289)

```diff
-           } = await Qb.e(162).then((() => Qb(8678)));
+           } = await gx.e(162).then((() => gx(8720)));
```

#### 2927. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L25299-L25300` → after: `L25058-L25059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R25058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L25058-L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/116.js#L25058-L25059) · [Before (L25299-L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/116.js#L25299-L25300)

```diff
-         Sb = (0, fb.e)();
-       Yb && null !== Sb && await rb.c.reportShaderPackSession(bb, {
+         bx = (0, fx.d)();
+       Zx && null !== bx && await Fx.e.reportShaderPackSession(xx, {
```
