# Changed — Bundle Modifications Report (Part 067 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `67 / 168` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 066](part-066.md) · [Part 068 →](part-068.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (457 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 71. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L412)

```diff
-         ws.m.TransformCoordinatesToRef(ss.origin, Qs, fs.origin), ws.m.TransformNormalToRef(ss.direction, Qs, fs.direction), fs.length = ss.length, fs.epsilon = ss.epsilon;
+         Kx.n.TransformCoordinatesToRef(xx.origin, Hx, Ox.origin), Kx.n.TransformNormalToRef(xx.direction, Hx, Ox.direction), Ox.length = xx.length, Ox.epsilon = xx.epsilon;
```

#### 72. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L422)

```diff
-         const vs = ws.i.Matrix[0];
+         const Sx = Kx.j.Matrix[0];
```

#### 73. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L425-L430` → after: `L425-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L425-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L425-L430) · [Before (L425-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L425-L430)

```diff
-           Hs = ws.i.rO[0];
-         Hs.x = ss / fs * 2 - 1, Hs.y = -(Qs / Ts * 2 - 1), Hs.z = Us?.UDs ? 1 : Us?.isNDCHalfZRange ? 0 : -1;
-         const as = ws.i.rO[1].WQs(Hs.x, Hs.y, 1 - 1e-8),
-           Bs = ws.i.rO[2],
-           Os = ws.i.rO[3];
-         ws.m.TransformCoordinatesToRef(Hs, vs, Bs), ws.m.TransformCoordinatesToRef(as, vs, Os), this.origin.RJ(Bs), Os.subtractToRef(Bs, this.direction), this.direction.normalize()
+           ox = Kx.j.hj[0];
+         ox.x = xx / Ox * 2 - 1, ox.y = -(Hx / rx * 2 - 1), ox.z = Dx?.hhx ? 1 : Dx?.isNDCHalfZRange ? 0 : -1;
+         const ix = Kx.j.hj[1].BHx(ox.x, ox.y, 1 - 1e-8),
+           Xx = Kx.j.hj[2],
+           Ix = Kx.j.hj[3];
+         Kx.n.TransformCoordinatesToRef(ox, Sx, Xx), Kx.n.TransformCoordinatesToRef(ix, Sx, Ix), this.origin.xR(Xx), Ix.subtractToRef(Xx, this.direction), this.direction.normalize()
```

#### 74. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L434)

```diff
-     function as(ss, Qs, fs, Ts, ws) {
+     function ix(xx, Hx, Ox, rx, Kx) {
```

#### 75. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L443)

```diff
-       const vs = ss.tO();
+       const Sx = xx.rj();
```

#### 76. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L448)

```diff
-           x: as,
+           x: ix,
```

#### 77. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L454) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L454)

```diff
-       return Qs = Qs * Ms - as, fs = fs * Ms - (Hs - Bs - As), Ds.update(Qs, fs, Os, As, Ts || ws.c.IdentityReadOnly, ls ? ws.c.IdentityReadOnly : Ks.getViewMatrix(), Ks.getProjectionMatrix(), Fs), ss
+       return Hx = Hx * Nx - ix, Ox = Ox * Nx - (ox - Xx - jx), hx.update(Hx, Ox, Ix, jx, rx || Kx.b.IdentityReadOnly, Jx ? Kx.b.IdentityReadOnly : cx.getViewMatrix(), cx.getProjectionMatrix(), tx), xx
```

#### 78. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L463-L464` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L463-L464) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L463-L464)

```diff
-       if (!ls.c) return ss;
-       const Ks = ss.tO();
+       if (!Jx.b) return xx;
+       const cx = xx.rj();
```

#### 79. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L471) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L471)

```diff
-           width: as,
+           width: ix,
```

#### 80. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L474)

```diff
-         Os = ws.c.Identity(),
+         Ix = Kx.b.Identity(),
```

#### 81. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L476)

```diff
-       return Qs = Qs * As - Us, fs = fs * As - (vs - Hs - Bs), Ts.update(Qs, fs, as, Bs, Os, Os, Ds.getProjectionMatrix()), ss
+       return Hx = Hx * jx - Dx, Ox = Ox * jx - (Sx - ox - Xx), rx.update(Hx, Ox, ix, Xx, Ix, Ix, hx.getProjectionMatrix()), xx
```

#### 82. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L485)

```diff
-       return Fs && Fs.hit ? !ws && null != ss && Fs.distance >= ss.distance ? null : Fs : null
+       return tx && tx.hit ? !Kx && null != xx && tx.distance >= xx.distance ? null : tx : null
```

#### 83. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L507)

```diff
-       return Ds.intersectsSphere(Ts.NFs, ws) && Ds.intersectsBox(Ts.boundingBox, ws) ? Ds : null
+       return hx.intersectsSphere(rx.Dtx, Kx) && hx.intersectsBox(rx.boundingBox, Kx) ? hx : null
```

#### 84. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L514-L515` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L514-L515) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L514-L515)

```diff
-         as = Us.internalPickerForMesh || Ms,
-         Bs = as === Ms;
+         ix = Dx.internalPickerForMesh || Nx,
+         Xx = ix === Nx;
```

#### 85. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L520) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L520)

```diff
-         } else if (!Us.isEnabled() || !Us.isVisible || !Us.iA) continue;
+         } else if (!Dx.isEnabled() || !Dx.isVisible || !Dx.XN) continue;
```

#### 86. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L523-L524` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L523-L524) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L523-L524)

```diff
-         if (Us.hasThinInstances && Us.dTs) {
-           const ss = as(Fs, Qs, Us, As, !0, !0, Ks);
+         if (Dx.hasThinInstances && Dx.Grx) {
+           const xx = ix(tx, Hx, Dx, jx, !0, !0, cx);
```

#### 87. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L532-L534` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L532-L534) · [Before (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L532-L534)

```diff
-               const ss = ws.i.Matrix[0],
-                 Os = ws.i.Matrix[1],
-                 Ms = Math.min(Us.CQs, Hs.length >> 4);
+               const xx = Kx.j.Matrix[0],
+                 Ix = Kx.j.Matrix[1],
+                 Nx = Math.min(Dx.WHx, ox.length >> 4);
```

#### 88. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L537)

```diff
-                 ws.c.FromArrayToRef(Hs, es << 4, ss), ss.multiplyToRef(As, Os);
+                 Kx.b.FromArrayToRef(ox, fx << 4, xx), xx.multiplyToRef(jx, Ix);
```

#### 89. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L540)

```diff
-                 const ns = Bs && Ms ? ys(Fs, Us, Os, Ms, Ts, Ds, Ks, !0) : as(Fs, Qs, Us, Os, Ts, Ds, Ks, !0);
+                 const Tx = Xx && Nx ? Ax(tx, Dx, Ix, Nx, rx, hx, cx, !0) : ix(tx, Hx, Dx, Ix, rx, hx, cx, !0);
```

#### 90. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L546)

```diff
-           const ss = as(Fs, Qs, Us, As, Ts, Ds, Ks);
+           const xx = ix(tx, Hx, Dx, jx, rx, hx, cx);
```

#### 91. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L550) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L550)

```diff
-       return Fs || new ls.c
+       return tx || new Jx.b
```

#### 92. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L554)

```diff
-       if (!ls.c) return null;
+       if (!Jx.b) return null;
```

#### 93. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L564-L567` → after: `L564-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L564-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L564-L567) · [Before (L564-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L564-L567)

```diff
-         } else if (!Us.isEnabled() || !Us.isVisible || !Us.iA) continue;
-         const as = Ks && Us.isWorldMatrixCameraDependent(),
-           Bs = Us.computeWorldMatrix(as, Fs);
-         if (Us.hasThinInstances && Us.dTs) {
+         } else if (!Dx.isEnabled() || !Dx.isVisible || !Dx.XN) continue;
+         const ix = cx && Dx.isWorldMatrixCameraDependent(),
+           Xx = Dx.computeWorldMatrix(ix, tx);
+         if (Dx.hasThinInstances && Dx.Grx) {
```

#### 94. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L574-L576` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L574-L576) · [Before (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L574-L576)

```diff
-               const Fs = ws.i.Matrix[0],
-                 as = ws.i.Matrix[1],
-                 Os = Math.min(Us.CQs, ls.length >> 4);
+               const tx = Kx.j.Matrix[0],
+                 ix = Kx.j.Matrix[1],
+                 Ix = Math.min(Dx.WHx, Jx.length >> 4);
```

#### 95. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L579-L580` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L579-L580) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L579-L580)

```diff
-                 ws.c.FromArrayToRef(ls, As << 4, Fs), Fs.multiplyToRef(Bs, as);
-                 const Os = Hs && ss ? Ns(Qs, Us, as, ss, Ks) : null;
+                 Kx.b.FromArrayToRef(Jx, jx << 4, tx), tx.multiplyToRef(Xx, ix);
+                 const Ix = ox && xx ? ax(Hx, Dx, ix, xx, cx) : null;
```

#### 96. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L582)

```diff
-                 const Ms = Hs && Os ? ys(null, Us, as, Os, !1, !1, Ts, !0) : vs(null, Qs, Us, as, !1, !1, Ts, !0);
+                 const Nx = ox && Ix ? Ax(null, Dx, ix, Ix, !1, !1, rx, !0) : Sx(null, Hx, Dx, ix, !1, !1, rx, !0);
```

#### 97. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L596) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L596)

```diff
-       if (!ls.c) return null;
+       if (!Jx.b) return null;
```

#### 98. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L598)

```diff
-       return Fs && (Fs.ray = as(ss, Qs, fs, ws.c.Identity(), Ks || null)), Fs
+       return tx && (tx.ray = ix(xx, Hx, Ox, Kx.b.Identity(), cx || null)), tx
```

#### 99. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L603)

```diff
-       return Fs && (Fs.ray = as(ss, Qs, fs, ws.c.Identity(), Ks || null)), Fs
+       return tx && (tx.ray = ix(xx, Hx, Ox, Kx.b.Identity(), cx || null)), tx
```

#### 100. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L607)

```diff
-       const Ks = cs(ss, (fs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = ws.c.Identity()), fs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Hs.Zero()), Hs.TransformToRef(Qs, ss._pickWithRayInverseMatrix … [truncated]
+       const cx = Px(xx, (Ox => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = Kx.b.Identity()), Ox.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = ox.Zero()), ox.TransformToRef(Hx, xx._pickWithRayInverseMatrix … [truncated]
```

#### 101. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L612)

```diff
-       return Gs(ss, (Ts => as(ss, Qs, fs, Ts, ws || null)), Ts, Ds)
+       return zx(xx, (rx => ix(xx, Hx, Ox, rx, Kx || null)), rx, hx)
```

#### 102. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L616)

```diff
-       return Gs(ss, (fs => (ss._pickWithRayInverseMatrix || (ss._pickWithRayInverseMatrix = ws.c.Identity()), fs.invertToRef(ss._pickWithRayInverseMatrix), ss._cachedRayForTransform || (ss._cachedRayForTransform = Hs.Zero()), Hs.TransformToRef(Qs, ss._pickWithRayInverseMatrix, ss … [truncated]
+       return zx(xx, (Ox => (xx._pickWithRayInverseMatrix || (xx._pickWithRayInverseMatrix = Kx.b.Identity()), Ox.invertToRef(xx._pickWithRayInverseMatrix), xx._cachedRayForTransform || (xx._cachedRayForTransform = ox.Zero()), ox.TransformToRef(Hx, xx._pickWithRayInverseMatrix, xx … [truncated]
```

#### 103. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L623-L624` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L623-L624) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L623-L624)

```diff
-       Ts || (Ts = ss.getWorldMatrix()), Qs.length = fs, Ds ? Qs.origin.RJ(Ds) : Qs.origin.RJ(ss.position);
-       const Ks = ws.i.rO[2];
+       rx || (rx = xx.getWorldMatrix()), Hx.length = Ox, hx ? Hx.origin.xR(hx) : Hx.origin.xR(xx.position);
+       const cx = Kx.j.hj[2];
```

#### 104. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L626-L627` → after: `L626-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L626-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L626-L627) · [Before (L626-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L626-L627)

```diff
-       const ls = ws.i.rO[3];
-       return ws.m.TransformNormalToRef(Ks, Ts, ls), ws.m.NormalizeToRef(ls, Qs.direction), Qs
+       const Jx = Kx.j.hj[3];
+       return Kx.n.TransformNormalToRef(cx, rx, Jx), Kx.n.NormalizeToRef(Jx, Hx.direction), Hx
```

#### 105. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L635)

```diff
-         return ds(this, new Hs(ws.m.Zero(), ws.m.Zero(), ss), ss, Qs, fs)
+         return Gx(this, new ox(Kx.n.Zero(), Kx.n.Zero(), xx), xx, Hx, Ox)
```

#### 106. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L638-L639` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L638-L639) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L638-L639)

```diff
-       }), ss && (vs.d._IsPickingAvailable = !0, ss.prototype.createPickingRay = function(ss, Qs, fs, Ts) {
-         return as(this, ss, Qs, fs, Ts, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
+       }), xx && (Sx.b._IsPickingAvailable = !0, xx.prototype.createPickingRay = function(xx, Hx, Ox, rx) {
+         return ix(this, xx, Hx, Ox, rx, arguments.length > 4 && void 0 !== arguments[4] && arguments[4])
```

#### 107. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L642)

```diff
-     Hs._TmpVector3 = (0, Ds.c)(6, ws.m.Zero), Hs._RayDistant = Hs.Zero(), Hs._Smallnum = 1e-8, Hs._Rayl = 1e9
+     ox._TmpVector3 = (0, hx.b)(6, Kx.n.Zero), ox._RayDistant = ox.Zero(), ox._Smallnum = 1e-8, ox._Rayl = 1e9
```

#### 108. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L644` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L644) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L644)

```diff
-   54391: (ss, Qs, fs) => {
+   54911: (xx, Hx, Ox) => {
```

#### 109. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L646)

```diff
-       b: () => Ds.z
+       e: () => hx.D
```

#### 110. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L648-L650` → after: `L648-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L648-L650) · [Before (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L648-L650)

```diff
-     var Ts = fs(42486),
-       ws = fs(42593),
-       Ds = fs(54396);
+     var rx = Ox(42849),
+       Kx = Ox(42986),
+       hx = Ox(54914);
```

#### 111. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L652)

```diff
-     Ks || (Ks = !0, (0, Ds.c)(Ts.d, ws.b), Ts.d.prototype.createPickingRayToRef = function(ss, Qs, fs, Ts, ws) {
+     cx || (cx = !0, (0, hx.c)(rx.i, Kx.d), rx.i.prototype.createPickingRayToRef = function(xx, Hx, Ox, rx, Kx) {
```

#### 112. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L655-L656` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L655-L656) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L655-L656)

```diff
-       return (0, Ds.j)(this, ss, Qs, fs, Ts, ws, Ks, ls)
-     }, Ts.d.prototype.createPickingRayInCameraSpace = function(ss, Qs, fs) {
+       return (0, hx.l)(this, xx, Hx, Ox, rx, Kx, cx, Jx)
+     }, rx.i.prototype.createPickingRayInCameraSpace = function(xx, Hx, Ox) {
```

#### 113. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L658-L662` → after: `L658-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L658-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L658-L662) · [Before (L658-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L658-L662)

```diff
-     }, Ts.d.prototype.createPickingRayInCameraSpaceToRef = function(ss, Qs, fs, Ts) {
-       return (0, Ds.d)(this, ss, Qs, fs, Ts)
-     }, Ts.d.prototype.pickWithBoundingInfo = function(ss, Qs, fs, Ts, ws) {
-       return (0, Ds.r)(this, ss, Qs, fs, Ts, ws)
-     }, Ts.d.prototype.aB = function(ss, Qs, fs, Ts, ws, Ks) {
+     }, rx.i.prototype.createPickingRayInCameraSpaceToRef = function(xx, Hx, Ox, rx) {
+       return (0, hx.g)(this, xx, Hx, Ox, rx)
+     }, rx.i.prototype.pickWithBoundingInfo = function(xx, Hx, Ox, rx, Kx) {
+       return (0, hx.v)(this, xx, Hx, Ox, rx, Kx)
+     }, rx.i.prototype.EX = function(xx, Hx, Ox, rx, Kx, cx) {
```

#### 114. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L664-L670` → after: `L664-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L664-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L664-L670) · [Before (L664-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L664-L670)

```diff
-       return (0, Ds.v)(this, ss, Qs, fs, Ts, ws, Ks, ls)
-     }, Ts.d.prototype.pickWithRay = function(ss, Qs, fs, Ts) {
-       return (0, Ds.u)(this, ss, Qs, fs, Ts)
-     }, Ts.d.prototype.multiPick = function(ss, Qs, fs, Ts, ws) {
-       return (0, Ds.n)(this, ss, Qs, fs, Ts, ws)
-     }, Ts.d.prototype.multiPickWithRay = function(ss, Qs, fs) {
-       return (0, Ds.l)(this, ss, Qs, fs)
+       return (0, hx.A)(this, xx, Hx, Ox, rx, Kx, cx, Jx)
+     }, rx.i.prototype.pickWithRay = function(xx, Hx, Ox, rx) {
+       return (0, hx.y)(this, xx, Hx, Ox, rx)
+     }, rx.i.prototype.multiPick = function(xx, Hx, Ox, rx, Kx) {
+       return (0, hx.r)(this, xx, Hx, Ox, rx, Kx)
+     }, rx.i.prototype.multiPickWithRay = function(xx, Hx, Ox) {
+       return (0, hx.n)(this, xx, Hx, Ox)
```

#### 115. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L673)

```diff
-   54402: (ss, Qs, fs) => {
+   54917: (xx, Hx, Ox) => {
```

#### 116. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L675)

```diff
-       b: () => Us
+       e: () => Dx
```

#### 117. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L677-L683` → after: `L677-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L677-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L677-L683) · [Before (L677-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L677-L683)

```diff
-     var Ts = fs(42400),
-       ws = fs(42406),
-       Ds = fs(39049),
-       Ks = fs(42644),
-       ls = fs(54411),
-       Fs = fs(42601),
-       vs = fs(39095);
+     var rx = Ox(42735),
+       Kx = Ox(42738),
+       hx = Ox(39428),
+       cx = Ox(43013),
+       Jx = Ox(54921),
+       tx = Ox(42989),
+       Sx = Ox(39478);
```

#### 118. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L686)

```diff
-         let Qs, fs, Fs, vs, Us, Hs, as, Bs, Os = ls.b,
+         let Hx, Ox, tx, Sx, Dx, ox, ix, Xx, Ix = Jx.d,
```

#### 119. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L738)

```diff
-             super(ss, fs, ws), this._shadowFrustumSize = ((0, Ts.l)(this, As), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, Ts.l)(this, Ms, !0), this.autoCalcShadowZBounds = ((0, Ts.l)(this, ys), (0, Ts.l)(this, es, !1)), this._orthoLeft = ((0, Ts.l)(this, ns), ( … [truncated]
+             super(xx, Ox, Kx), this._shadowFrustumSize = ((0, rx.k)(this, jx), 0), this._shadowOrthoScale = .1, this.autoUpdateExtends = (0, rx.k)(this, Nx, !0), this.autoCalcShadowZBounds = ((0, rx.k)(this, Ax), (0, rx.k)(this, fx, !1)), this._orthoLeft = ((0, rx.k)(this, Tx), ( … [truncated]
```

#### 120. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L744)

```diff
-             return Ks.c.LIGHTTYPEID_DIRECTIONALLIGHT
+             return cx.e.LIGHTTYPEID_DIRECTIONALLIGHT
```

#### 121. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L750-L751)

```diff
-             const Qs = this.Rm().activeCamera;
-             Ds.c.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Qs ? Qs.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Qs ? Qs.maxZ : 1e4, ss, this.Rm().tO().isNDCHalfZRange)
+             const Hx = this.qL().activeCamera;
+             hx.b.OrthoLHToRef(this.shadowFrustumSize, this.shadowFrustumSize, void 0 !== this.shadowMinZ ? this.shadowMinZ : Hx ? Hx.minZ : 0, void 0 !== this.shadowMaxZ ? this.shadowMaxZ : Hx ? Hx.maxZ : 1e4, xx, this.qL().rj().isNDCHalfZRange)
```

#### 122. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L754` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L754) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L754)

```diff
-             const Ts = this.Rm().activeCamera;
+             const rx = this.qL().activeCamera;
```

#### 123. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L756)

```diff
-               const ss = Ds.m.Zero();
+               const xx = hx.n.Zero();
```

#### 124. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L763-L764` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L763-L764) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L763-L764)

```diff
-                 const Fs = ls.XV().boundingBox;
-                 for (let fs = 0; fs < Fs.vectorsWorld.length; fs++) Ds.m.TransformCoordinatesToRef(Fs.vectorsWorld[fs], Qs, ss), ss.x < this._orthoLeft && (this._orthoLeft = ss.x), ss.y < this._orthoBottom && (this._orthoBottom = ss.y), ss.x > this._orthoRight && (this._orthoRigh … [truncated]
+                 const tx = Jx.Kw().boundingBox;
+                 for (let Ox = 0; Ox < tx.vectorsWorld.length; Ox++) hx.n.TransformCoordinatesToRef(tx.vectorsWorld[Ox], Hx, xx), xx.x < this._orthoLeft && (this._orthoLeft = xx.x), xx.y < this._orthoBottom && (this._orthoBottom = xx.y), xx.x > this._orthoRight && (this._orthoRigh … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L772-L773` → after: `L772-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L772-L773) · [Before (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L772-L773)

```diff
-               vs = this.Rm().tO().UDs;
-             Ds.c.OrthoOffCenterLHToRef(this._orthoLeft - ws * this.shadowOrthoScale, this._orthoRight + ws * this.shadowOrthoScale, this._orthoBottom - Ks * this.shadowOrthoScale, this._orthoTop + Ks * this.shadowOrthoScale, vs ? Fs : ls, vs ? ls : Fs, ss, this.Rm().tO().isNDCHal … [truncated]
+               Sx = this.qL().rj().hhx;
+             hx.b.OrthoOffCenterLHToRef(this._orthoLeft - Kx * this.shadowOrthoScale, this._orthoRight + Kx * this.shadowOrthoScale, this._orthoBottom - cx * this.shadowOrthoScale, this._orthoTop + cx * this.shadowOrthoScale, Sx ? tx : Jx, Sx ? Jx : tx, xx, this.qL().rj().isNDCHal … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L785-L786` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L785-L786) · [Before (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L785-L786)

```diff
-             const Qs = this._scene.tO();
-             return !Qs.UDs && Qs.isNDCHalfZRange ? 0 : 1
+             const Hx = this._scene.rj();
+             return !Hx.hhx && Hx.isNDCHalfZRange ? 0 : 1
```

#### 127. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L789-L790` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L789-L790) · [Before (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L789-L790)

```diff
-             const Qs = this._scene.tO();
-             return Qs.UDs && Qs.isNDCHalfZRange ? 0 : 1
+             const Hx = this._scene.rj();
+             return Hx.hhx && Hx.isNDCHalfZRange ? 0 : 1
```

#### 128. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L797) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L797)

```diff
-           Qs = [(0, ws.J)()], fs = [(0, ws.J)()], Fs = [(0, ws.J)()], vs = [(0, ws.J)()], Us = [(0, ws.J)("orthoLeft")], Hs = [(0, ws.J)("orthoRight")], as = [(0, ws.J)("orthoTop")], Bs = [(0, ws.J)("orthoBottom")], (0, Ts.i)(ss, null, Qs, {
+           Hx = [(0, Kx.L)()], Ox = [(0, Kx.L)()], tx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], Dx = [(0, Kx.L)("orthoLeft")], ox = [(0, Kx.L)("orthoRight")], ix = [(0, Kx.L)("orthoTop")], Xx = [(0, Kx.L)("orthoBottom")], (0, rx.h)(xx, null, Hx, {
```

#### 129. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L807) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L807)

```diff
-           }, null, As), (0, Ts.i)(ss, null, fs, {
+           }, null, jx), (0, rx.h)(xx, null, Ox, {
```

#### 130. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L817)

```diff
-           }, null, As), (0, Ts.i)(null, null, Fs, {
+           }, null, jx), (0, rx.h)(null, null, tx, {
```

#### 131. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L830)

```diff
-           }, Ms, ys), (0, Ts.i)(null, null, vs, {
+           }, Nx, Ax), (0, rx.h)(null, null, Sx, {
```

#### 132. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L843) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L843)

```diff
-           }, es, ns), (0, Ts.i)(null, null, Us, {
+           }, fx, Tx), (0, rx.h)(null, null, Dx, {
```

#### 133. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L856` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L856) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L856)

```diff
-           }, Ns, cs), (0, Ts.i)(null, null, Hs, {
+           }, ax, Px), (0, rx.h)(null, null, ox, {
```

#### 134. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L869)

```diff
-           }, Gs, Cs), (0, Ts.i)(null, null, as, {
+           }, zx, Wx), (0, rx.h)(null, null, ix, {
```

#### 135. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L882)

```diff
-           }, ks, hs), (0, Ts.i)(null, null, Bs, {
+           }, Yx, Fx), (0, rx.h)(null, null, Xx, {
```

#### 136. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L904)

```diff
-     Hs || (Hs = !0, Fs.b.AddNodeConstructor("Light_Type_1", ((ss, Qs) => () => new Us(ss, Ds.m.Zero(), Qs))), (0, vs.h)("BABYLON.DirectionalLight", Us))
+     ox || (ox = !0, tx.c.AddNodeConstructor("Light_Type_1", ((xx, Hx) => () => new Dx(xx, hx.n.Zero(), Hx))), (0, Sx.f)("BABYLON.DirectionalLight", Dx))
```

#### 137. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L906) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L906)

```diff
-   40787: (ss, Qs, fs) => {
+   41099: (xx, Hx, Ox) => {
```

#### 138. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L909-L910` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L909-L910) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L909-L910)

```diff
-       e: () => Ds,
-       h: () => Ks,
+       d: () => hx,
+       g: () => cx,
```

#### 139. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L913)

```diff
-     var Ts = fs(39168);
+     var rx = Ox(39555);
```

#### 140. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L919` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L919) · [Before (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L919)

```diff
-         this.color2 ? Ts.e.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.RJ(this.color1)
+         this.color2 ? rx.g.LerpToRef(this.color1, this.color2, Math.random(), xx) : xx.xR(this.color1)
```

#### 141. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L950)

```diff
-   40791: (ss, Qs, fs) => {
+   41106: (xx, Hx, Ox) => {
```

#### 142. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L952` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L952) · [Before (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L952)

```diff
-       c: () => Ks
+       e: () => cx
```

#### 143. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L954-L956` → after: `L954-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L954-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L954-L956) · [Before (L954-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L954-L956)

```diff
-     var Ts = fs(39049),
-       ws = fs(39085),
-       Ds = fs(40750);
+     var rx = Ox(39428),
+       Kx = Ox(39472),
+       hx = Ox(41062);
```

#### 144. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L959` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L959) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L959)

```diff
-         this.direction1 = new Ts.m(0, 1, 0), this.direction2 = new Ts.m(0, 1, 0), this.minEmitBox = new Ts.m(-.5, -.5, -.5), this.maxEmitBox = new Ts.m(.5, .5, .5)
+         this.direction1 = new rx.n(0, 1, 0), this.direction2 = new rx.n(0, 1, 0), this.minEmitBox = new rx.n(-.5, -.5, -.5), this.maxEmitBox = new rx.n(.5, .5, .5)
```

#### 145. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L966` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L966) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L966)

```diff
-         Ts.m.TransformNormalFromFloatsToRef(Ks, ls, Fs, ss, Qs)
+         rx.n.TransformNormalFromFloatsToRef(cx, Jx, tx, xx, Hx)
```

#### 146. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L973)

```diff
-         Ts.m.TransformCoordinatesFromFloatsToRef(Ks, ls, Fs, ss, Qs)
+         rx.n.TransformCoordinatesFromFloatsToRef(cx, Jx, tx, xx, Hx)
```

#### 147. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L977` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L977) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L977)

```diff
-         return Ds.e.DeepCopy(this, ss), ss
+         return hx.d.DeepCopy(this, xx), xx
```

#### 148. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L993) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L993)

```diff
-         return ss.type = this.getClassName(), ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss.minEmitBox = this.minEmitBox.aDs(), ss.maxEmitBox = this.maxEmitBox.aDs(), ss
+         return xx.type = this.getClassName(), xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx.minEmitBox = this.minEmitBox.Jhx(), xx.maxEmitBox = this.maxEmitBox.Jhx(), xx
```

#### 149. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L996` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L996) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L996)

```diff
-         Ts.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ts.m.FromArrayToRef(ss.direction2, 0, this.direction2), Ts.m.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), Ts.m.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
+         rx.n.FromArrayToRef(xx.direction1, 0, this.direction1), rx.n.FromArrayToRef(xx.direction2, 0, this.direction2), rx.n.FromArrayToRef(xx.minEmitBox, 0, this.minEmitBox), rx.n.FromArrayToRef(xx.maxEmitBox, 0, this.maxEmitBox)
```

#### 150. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1000` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1000) · [Before (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1000)

```diff
-   40741: (ss, Qs, fs) => {
+   41055: (xx, Hx, Ox) => {
```

#### 151. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1002-L1003` → after: `L1002-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1002-L1003) · [Before (L1002-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1002-L1003)

```diff
-       c: () => ls,
-       g: () => Ks
+       e: () => Jx,
+       h: () => cx
```

#### 152. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1005-L1007` → after: `L1005-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1005-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1005-L1007) · [Before (L1005-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1005-L1007)

```diff
-     var Ts = fs(39049),
-       ws = fs(39085),
-       Ds = fs(40750);
+     var rx = Ox(39428),
+       Kx = Ox(39472),
+       hx = Ox(41062);
```

#### 153. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1014) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1014)

```diff
-         this.radius = ss, this.height = Qs, this.radiusRange = fs, this.directionRandomizer = ws, this._tempVector = Ts.m.Zero()
+         this.radius = xx, this.height = Hx, this.radiusRange = Ox, this.directionRandomizer = Kx, this._tempVector = rx.n.Zero()
```

#### 154. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1017` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1017) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1017)

```diff
-         fs.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), Ts.m.TransformNormalToRef(this._tempVector, Ks, this._tempVector);
+         Ox.position.subtractToRef(xx.getTranslation(), this._tempVector), this._tempVector.normalize(), rx.n.TransformNormalToRef(this._tempVector, cx, this._tempVector);
```

#### 155. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1020` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1020) · [Before (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1020)

```diff
-         Fs += (0, ws.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = ls, this._tempVector.x = Math.sin(Fs), this._tempVector.z = Math.cos(Fs), this._tempVector.normalize(), Ds ? Qs.RJ(this._tempVector) : Ts.m.TransformNormalFromFloatsToRef … [truncated]
+         tx += (0, Kx.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Jx, this._tempVector.x = Math.sin(tx), this._tempVector.z = Math.cos(tx), this._tempVector.normalize(), hx ? Hx.xR(this._tempVector) : rx.n.TransformNormalFromFloatsToRef … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1029` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1029) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1029)

```diff
-         Ds ? Qs.WQs(Us, Ks, Hs) : Ts.m.TransformCoordinatesFromFloatsToRef(Us, Ks, Hs, ss, Qs)
+         hx ? Hx.BHx(Dx, cx, ox) : rx.n.TransformCoordinatesFromFloatsToRef(Dx, cx, ox, xx, Hx)
```

#### 157. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1033)

```diff
-         return Ds.e.DeepCopy(this, ss), ss
+         return hx.d.DeepCopy(this, xx), xx
```

#### 158. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1060-L1061` → after: `L1060-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1060-L1061) · [Before (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1060-L1061)

```diff
-           ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ts.m(0, 1, 0),
-           Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ts.m(0, 1, 0);
+           Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new rx.n(0, 1, 0),
+           hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new rx.n(0, 1, 0);
```

#### 159. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1068` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1068) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1068)

```diff
-         Ds ? Qs.WQs(Ks, ls, Fs) : Ts.m.TransformNormalFromFloatsToRef(Ks, ls, Fs, ss, Qs)
+         hx ? Hx.BHx(cx, Jx, tx) : rx.n.TransformNormalFromFloatsToRef(cx, Jx, tx, xx, Hx)
```

#### 160. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1072` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1072) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1072)

```diff
-         return Ds.e.DeepCopy(this, ss), ss
+         return hx.d.DeepCopy(this, xx), xx
```

#### 161. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1088` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1088) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1088)

```diff
-         return ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss
+         return xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx
```

#### 162. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1091) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1091)

```diff
-         super.parse(ss), Ts.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ts.m.FromArrayToRef(ss.direction2, 0, this.direction2)
+         super.parse(xx), rx.n.FromArrayToRef(xx.direction1, 0, this.direction1), rx.n.FromArrayToRef(xx.direction2, 0, this.direction2)
```

#### 163. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1095` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1095) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1095)

```diff
-   54418: (ss, Qs, fs) => {
+   54932: (xx, Hx, Ox) => {
```

#### 164. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1097` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1097) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1097)

```diff
-       c: () => WQ
+       b: () => wH
```

#### 165. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1099-L1109` → after: `L1099-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1099-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1099-L1109) · [Before (L1099-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1099-L1109)

```diff
-     var Ts = fs(40787),
-       ws = fs(39081),
-       Ds = fs(39049),
-       Ks = fs(42534),
-       ls = fs(54425),
-       Fs = fs(39074),
-       vs = fs(42667),
-       Us = fs(39168),
-       Hs = fs(40791),
-       as = fs(40750),
-       Bs = fs(39085);
+     var rx = Ox(41099),
+       Kx = Ox(39463),
+       hx = Ox(39428),
+       cx = Ox(42912),
+       Jx = Ox(54941),
+       tx = Ox(39456),
+       Sx = Ox(43032),
+       Dx = Ox(39555),
+       ox = Ox(41106),
+       ix = Ox(41062),
+       Xx = Ox(39472);
```

#### 166. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1112` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1112) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1112)

```diff
-         this.direction1 = new Ds.m(0, 1, 0), this.direction2 = new Ds.m(0, 1, 0)
+         this.direction1 = new hx.n(0, 1, 0), this.direction2 = new hx.n(0, 1, 0)
```

#### 167. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1118` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1118) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1118)

```diff
-         Ts ? Qs.WQs(ws, Ks, ls) : Ds.m.TransformNormalFromFloatsToRef(ws, Ks, ls, ss, Qs)
+         rx ? Hx.BHx(Kx, cx, Jx) : hx.n.TransformNormalFromFloatsToRef(Kx, cx, Jx, xx, Hx)
```

#### 168. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1121) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1121)

```diff
-         Ts ? Qs.WQs(0, 0, 0) : Ds.m.TransformCoordinatesFromFloatsToRef(0, 0, 0, ss, Qs)
+         rx ? Hx.BHx(0, 0, 0) : hx.n.TransformCoordinatesFromFloatsToRef(0, 0, 0, xx, Hx)
```

#### 169. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1125` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1125) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1125)

```diff
-         return as.e.DeepCopy(this, ss), ss
+         return ix.d.DeepCopy(this, xx), xx
```

#### 170. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1141` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1141) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1141)

```diff
-         return ss.type = this.getClassName(), ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss
+         return xx.type = this.getClassName(), xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx
```

#### 171. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1144` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1144) · [Before (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1144)

```diff
-         Ds.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ds.m.FromArrayToRef(ss.direction2, 0, this.direction2)
+         hx.n.FromArrayToRef(xx.direction1, 0, this.direction1), hx.n.FromArrayToRef(xx.direction2, 0, this.direction2)
```

#### 172. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1159` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1159) · [Before (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1159)

```diff
-         ws.x += Ks, ws.y += ls, ws.z += Fs, ws.normalize(), Ts ? Qs.RJ(ws) : Ds.m.TransformNormalFromFloatsToRef(ws.x, ws.y, ws.z, ss, Qs)
+         Kx.x += cx, Kx.y += Jx, Kx.z += tx, Kx.normalize(), rx ? Hx.xR(Kx) : hx.n.TransformNormalFromFloatsToRef(Kx.x, Kx.y, Kx.z, xx, Hx)
```

#### 173. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1169` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1169) · [Before (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1169)

```diff
-         Ts ? Qs.WQs(vs, Math.abs(Us), Hs) : Ds.m.TransformCoordinatesFromFloatsToRef(vs, Math.abs(Us), Hs, ss, Qs)
+         rx ? Hx.BHx(Sx, Math.abs(Dx), ox) : hx.n.TransformCoordinatesFromFloatsToRef(Sx, Math.abs(Dx), ox, xx, Hx)
```

#### 174. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1173` → after: `L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1173) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1173)

```diff
-         return as.e.DeepCopy(this, ss), ss
+         return ix.d.DeepCopy(this, xx), xx
```

#### 175. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1207` → after: `L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1207) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1207)

```diff
-         ws.x += Ks, ws.y += ls, ws.z += Fs, ws.normalize(), Ts ? Qs.RJ(ws) : Ds.m.TransformNormalFromFloatsToRef(ws.x, ws.y, ws.z, ss, Qs)
+         Kx.x += cx, Kx.y += Jx, Kx.z += tx, Kx.normalize(), rx ? Hx.xR(Kx) : hx.n.TransformNormalFromFloatsToRef(Kx.x, Kx.y, Kx.z, xx, Hx)
```

#### 176. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1217` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1217) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1217)

```diff
-         Ts ? Qs.WQs(vs, Us, Hs) : Ds.m.TransformCoordinatesFromFloatsToRef(vs, Us, Hs, ss, Qs)
+         rx ? Hx.BHx(Sx, Dx, ox) : hx.n.TransformCoordinatesFromFloatsToRef(Sx, Dx, ox, xx, Hx)
```

#### 177. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1221)

```diff
-         return as.e.DeepCopy(this, ss), ss
+         return ix.d.DeepCopy(this, xx), xx
```

#### 178. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1246-L1247` → after: `L1246-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1246-L1247) · [Before (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1246-L1247)

```diff
-           Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ds.m(0, 1, 0),
-           fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0);
+           Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new hx.n(0, 1, 0),
+           Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0);
```

#### 179. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1254)

```diff
-         Ts ? Qs.WQs(ws, Ks, ls) : Ds.m.TransformNormalFromFloatsToRef(ws, Ks, ls, ss, Qs)
+         rx ? Hx.BHx(Kx, cx, Jx) : hx.n.TransformNormalFromFloatsToRef(Kx, cx, Jx, xx, Hx)
```

#### 180. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1258` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1258) · [Before (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1258)

```diff
-         return as.e.DeepCopy(this, ss), ss
+         return ix.d.DeepCopy(this, xx), xx
```

#### 181. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1274` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1274) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1274)

```diff
-         return ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss
+         return xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx
```

#### 182. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1277) · [Before (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1277)

```diff
-         super.parse(ss), Ds.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ds.m.FromArrayToRef(ss.direction2, 0, this.direction2)
+         super.parse(xx), hx.n.FromArrayToRef(xx.direction1, 0, this.direction1), hx.n.FromArrayToRef(xx.direction2, 0, this.direction2)
```

#### 183. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1280` → after: `L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1280) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1280)

```diff
-     var es = fs(40741);
+     var fx = Ox(41055);
```

#### 184. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1308` → after: `L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1308) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1308)

```diff
-         ws.x += Ks, ws.y += ls, ws.z += Fs, ws.normalize(), Ts ? Qs.RJ(ws) : Ds.m.TransformNormalFromFloatsToRef(ws.x, ws.y, ws.z, ss, Qs)
+         Kx.x += cx, Kx.y += Jx, Kx.z += tx, Kx.normalize(), rx ? Hx.xR(Kx) : hx.n.TransformNormalFromFloatsToRef(Kx.x, Kx.y, Kx.z, xx, Hx)
```

#### 185. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1320` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1320) · [Before (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1320)

```diff
-         Ds.m.TransformCoordinatesFromFloatsToRef(Fs, Us, vs, ss, Qs)
+         hx.n.TransformCoordinatesFromFloatsToRef(tx, Dx, Sx, xx, Hx)
```

#### 186. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1324` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1324) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1324)

```diff
-         return as.e.DeepCopy(this, ss), ss
+         return ix.d.DeepCopy(this, xx), xx
```

#### 187. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1351-L1352` → after: `L1351-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1351-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1351-L1352) · [Before (L1351-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1351-L1352)

```diff
-           fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0),
-           Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ds.m(0, 1, 0);
+           Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0),
+           rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hx.n(0, 1, 0);
```

#### 188. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1359) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1359)

```diff
-         Ts ? Qs.WQs(ws, Ks, ls) : Ds.m.TransformNormalFromFloatsToRef(ws, Ks, ls, ss, Qs)
+         rx ? Hx.BHx(Kx, cx, Jx) : hx.n.TransformNormalFromFloatsToRef(Kx, cx, Jx, xx, Hx)
```

#### 189. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1363` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1363) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1363)

```diff
-         return as.e.DeepCopy(this, ss), ss
+         return ix.d.DeepCopy(this, xx), xx
```

#### 190. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1379` → after: `L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1379) · [Before (L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1379)

```diff
-         return ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss
+         return xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx
```

#### 191. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1382` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1382) · [Before (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1382)

```diff
-         super.parse(ss), Ds.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ds.m.FromArrayToRef(ss.direction2, 0, this.direction2)
+         super.parse(xx), hx.n.FromArrayToRef(xx.direction1, 0, this.direction1), hx.n.FromArrayToRef(xx.direction2, 0, this.direction2)
```

#### 192. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1390` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1390) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1390)

```diff
-         this._mesh !== ss && (this._mesh = ss, ss ? (this._indices = ss.BDs(), this._positions = ss.getVerticesData(Ks.n.PositionKind), this._normals = ss.getVerticesData(Ks.n.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
+         this._mesh !== xx && (this._mesh = xx, xx ? (this._indices = xx.thx(), this._positions = xx.getVerticesData(cx.k.PositionKind), this._normals = xx.getVerticesData(cx.k.NormalKind)) : (this._indices = null, this._positions = null, this._normals = null))
```

#### 193. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1394` → after: `L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1394) · [Before (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1394)

```diff
-         this._indices = null, this._positions = null, this._normals = null, this._storedNormal = Ds.m.Zero(), this._mesh = null, this.direction1 = new Ds.m(0, 1, 0), this.direction2 = new Ds.m(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = ss
+         this._indices = null, this._positions = null, this._normals = null, this._storedNormal = hx.n.Zero(), this._mesh = null, this.direction1 = new hx.n(0, 1, 0), this.direction2 = new hx.n(0, 1, 0), this.useMeshNormalsForDirection = !0, this.mesh = xx
```

#### 194. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1397` → after: `L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1397) · [Before (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1397)

```diff
-         if (this.useMeshNormalsForDirection && this._normals) return void Ds.m.TransformNormalToRef(this._storedNormal, ss, Qs);
+         if (this.useMeshNormalsForDirection && this._normals) return void hx.n.TransformNormalToRef(this._storedNormal, xx, Hx);
```

#### 195. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1401` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1401) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1401)

```diff
-         Ts ? Qs.WQs(ws, Ks, ls) : Ds.m.TransformNormalFromFloatsToRef(ws, Ks, ls, ss, Qs)
+         rx ? Hx.BHx(Kx, cx, Jx) : hx.n.TransformNormalFromFloatsToRef(Kx, cx, Jx, xx, Hx)
```

#### 196. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1412-L1416` → after: `L1412-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1412-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1412-L1416) · [Before (L1412-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1412-L1416)

```diff
-           as = Ds.i.rO[0],
-           Bs = Ds.i.rO[1],
-           Os = Ds.i.rO[2],
-           As = Ds.i.rO[3];
-         Ds.m.FromArrayToRef(this._positions, 3 * vs, as), Ds.m.FromArrayToRef(this._positions, 3 * Us, Bs), Ds.m.FromArrayToRef(this._positions, 3 * Hs, Os), As.x = Ks * as.x + ls * Bs.x + Fs * Os.x, As.y = Ks * as.y + ls * Bs.y + Fs * Os.y, As.z = Ks * as.z + ls * Bs.z + Fs * Os … [truncated]
+           ix = hx.j.hj[0],
+           Xx = hx.j.hj[1],
+           Ix = hx.j.hj[2],
+           jx = hx.j.hj[3];
+         hx.n.FromArrayToRef(this._positions, 3 * Sx, ix), hx.n.FromArrayToRef(this._positions, 3 * Dx, Xx), hx.n.FromArrayToRef(this._positions, 3 * ox, Ix), jx.x = cx * ix.x + Jx * Xx.x + tx * Ix.x, jx.y = cx * ix.y + Jx * Xx.y + tx * Ix.y, jx.z = cx * ix.z + Jx * Xx.z + tx * Ix … [truncated]
```

#### 197. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1420` → after: `L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1420) · [Before (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1420)

```diff
-         return as.e.DeepCopy(this, ss), ss
+         return ix.d.DeepCopy(this, xx), xx
```

#### 198. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1436` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1436) · [Before (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1436)

```diff
-         return ss.type = this.getClassName(), ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss.meshId = this.mesh?.id, ss.useMeshNormalsForDirection = this.useMeshNormalsForDirection, ss
+         return xx.type = this.getClassName(), xx.direction1 = this.direction1.Jhx(), xx.direction2 = this.direction2.Jhx(), xx.meshId = this.mesh?.id, xx.useMeshNormalsForDirection = this.useMeshNormalsForDirection, xx
```

#### 199. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1439` → after: `L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1439) · [Before (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1439)

```diff
-         Ds.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ds.m.FromArrayToRef(ss.direction2, 0, this.direction2), ss.meshId && Qs && (this.mesh = Qs.getLastMeshById(ss.meshId)), this.useMeshNormalsForDirection = ss.useMeshNormalsForDirection
+         hx.n.FromArrayToRef(xx.direction1, 0, this.direction1), hx.n.FromArrayToRef(xx.direction2, 0, this.direction2), xx.meshId && Hx && (this.mesh = Hx.getLastMeshById(xx.meshId)), this.useMeshNormalsForDirection = xx.useMeshNormalsForDirection
```

#### 200. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1483` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1483) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1483)

```diff
-         this._useLogarithmicDepth = ss && this.Rm().tO().getCaps().fragmentDepthSupported
+         this._useLogarithmicDepth = xx && this.qL().rj().getCaps().fragmentDepthSupported
```

#### 201. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1552` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1552) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1552)

```diff
-         return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : Ds.m.Zero()
+         return this.particleEmitterType.direction1 ? this.particleEmitterType.direction1 : hx.n.Zero()
```

#### 202. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1558` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1558) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1558)

```diff
-         return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : Ds.m.Zero()
+         return this.particleEmitterType.direction2 ? this.particleEmitterType.direction2 : hx.n.Zero()
```

#### 203. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1564` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1564) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1564)

```diff
-         return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : Ds.m.Zero()
+         return this.particleEmitterType.minEmitBox ? this.particleEmitterType.minEmitBox : hx.n.Zero()
```

#### 204. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1570` → after: `L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1570) · [Before (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1570)

```diff
-         return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : Ds.m.Zero()
+         return this.particleEmitterType.maxEmitBox ? this.particleEmitterType.maxEmitBox : hx.n.Zero()
```

#### 205. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1598` → after: `L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1598) · [Before (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1598)

```diff
-         const Ds = new Ts.h(Qs, fs, ws);
+         const hx = new rx.g(Hx, Ox, Kx);
```

#### 206. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1625` → after: `L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1625) · [Before (L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1625)

```diff
-         this.animations = [], this.renderingGroupId = 0, this.emitter = Ds.m.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, t … [truncated]
+         this.animations = [], this.renderingGroupId = 0, this.emitter = hx.n.Zero(), this.emitRate = 10, this.manualEmitCount = -1, this.updateSpeed = .01, this._targetStopDuration = 0, this.disposeOnStop = !1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minLifeTime = 1, t … [truncated]
```

#### 207. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1649-L1650` → after: `L1649-L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1649-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1649-L1650) · [Before (L1649-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1649-L1650)

```diff
-             Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ds.m(0, 1, 0),
-             fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0);
+             Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new hx.n(0, 1, 0),
+             Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0);
```

#### 208. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1652` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1652) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1652)

```diff
-         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ds.m(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0));
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new hx.n(0, 1, 0), arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0));
```

#### 209. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1661` → after: `L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1661) · [Before (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1661)

```diff
-           return new es.g(ss, Qs, fs, Ts)
+           return new fx.h(xx, Hx, Ox, rx)
```

#### 210. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1670-L1673` → after: `L1670-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1670-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1670-L1673) · [Before (L1670-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1670-L1673)

```diff
-             Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ds.m(0, 1, 0),
-             ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ds.m(0, 1, 0);
-           return new es.c(ss, Qs, fs, Ts, ws)
-         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n … [truncated]
+             rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hx.n(0, 1, 0),
+             Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new hx.n(0, 1, 0);
+           return new fx.e(xx, Hx, Ox, rx, Kx)
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : n … [truncated]
```

#### 211. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1688-L1689` → after: `L1688-L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1688-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1688-L1689) · [Before (L1688-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1688-L1689)

```diff
-             fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0),
-             Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ds.m(0, 1, 0);
+             Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0),
+             rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new hx.n(0, 1, 0);
```

#### 212. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1691` → after: `L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1691) · [Before (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1691)

```diff
-         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ds.m(0, 1, 0), arguments.length > 3 && void 0 !== argum … [truncated]
+         }(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Math.PI / 4, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new hx.n(0, 1, 0), arguments.length > 3 && void 0 !== argum … [truncated]
```

#### 213. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1695` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1695) · [Before (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1695)

```diff
-         const ws = new Hs.c;
+         const Kx = new ox.e;
```

#### 214. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1708` → after: `L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1708) · [Before (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1708)

```diff
-         this.attachedSubEmitters = null, this.currentColor1 = new Us.e(0, 0, 0, 0), this.currentColor2 = new Us.e(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVeloci … [truncated]
+         this.attachedSubEmitters = null, this.currentColor1 = new Dx.g(0, 0, 0, 0), this.currentColor2 = new Dx.g(0, 0, 0, 0), this.currentSize1 = 0, this.currentSize2 = 0, this.currentAngularSpeed1 = 0, this.currentAngularSpeed2 = 0, this.currentVelocity1 = 0, this.currentVeloci … [truncated]
```

#### 215. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1716` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1716) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1716)

```diff
-         this.particleSystem = ss, this.position = Ds.m.Zero(), this.direction = Ds.m.Zero(), this.color = new Us.e(0, 0, 0, 0), this.colorStep = new Us.e(0, 0, 0, 0), this.initialColor = new Us.e(0, 0, 0, 0), this.colorDead = new Us.e(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, … [truncated]
+         this.particleSystem = xx, this.position = hx.n.Zero(), this.direction = hx.n.Zero(), this.color = new Dx.g(0, 0, 0, 0), this.colorStep = new Dx.g(0, 0, 0, 0), this.initialColor = new Dx.g(0, 0, 0, 0), this.colorDead = new Dx.g(0, 0, 0, 0), this.lifeTime = 1, this.age = 0, … [truncated]
```

#### 216. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1732-L1733` → after: `L1732-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1732-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1732-L1733) · [Before (L1732-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1732-L1733)

```diff
-           if (Qs.position.RJ(this.position), ss.inheritDirection) {
-             const ss = Ds.i.rO[0];
+           if (Hx.position.xR(this.position), xx.inheritDirection) {
+             const xx = hx.j.hj[0];
```

#### 217. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1737` → after: `L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1737) · [Before (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1737)

```diff
-           ss.particleSystem.emitter.RJ(this.position)
+           xx.particleSystem.emitter.xR(this.position)
```

#### 218. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1739` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1739) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1739)

```diff
-         this.direction.scaleToRef(ss.inheritedVelocityAmount / 2, Ds.i.rO[0]), ss.particleSystem._inheritedVelocityOffset.RJ(Ds.i.rO[0])
+         this.direction.scaleToRef(xx.inheritedVelocityAmount / 2, hx.j.hj[0]), xx.particleSystem._inheritedVelocityOffset.xR(hx.j.hj[0])
```

#### 219. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1749` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1749) · [Before (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1749)

```diff
-         ss.position.RJ(this.position), this._properties.initialDirection ? ss._properties.initialDirection ? ss._properties.initialDirection.RJ(this._properties.initialDirection) : ss._properties.initialDirection = this._properties.initialDirection.clone() : ss._properties.initia … [truncated]
+         xx.position.xR(this.position), this._properties.initialDirection ? xx._properties.initialDirection ? xx._properties.initialDirection.xR(this._properties.initialDirection) : xx._properties.initialDirection = this._properties.initialDirection.clone() : xx._properties.initia … [truncated]
```

#### 220. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1753) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1753)

```diff
-     var hs = fs(43321);
+     var Fx = Ox(43694);
```

#### 221. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1789` → after: `L1789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1789) · [Before (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1789)

```diff
-         if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget  … [truncated]
+         if (this._events = new Array, this._currentFrame = 0, this._originalValue = new Array, this._originalBlendValue = null, this._offsetsCache = {}, this._highLimitsCache = {}, this._stopped = !1, this._blendingFactor = 0, this._currentValue = null, this._currentActiveTarget  … [truncated]
```

#### 222. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1792-L1793` → after: `L1792-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1792-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1792-L1793) · [Before (L1792-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1792-L1793)

```diff
-             CD: this._getCorrectLoopMode()
-           }, this._animation.dataType === hs.c.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = Ds.c.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
+             ah: this._getCorrectLoopMode()
+           }, this._animation.dataType === Fx.e.ANIMATIONTYPE_MATRIX && (this._animationState.workValue = hx.b.Zero()), this._keys = this._animation.getKeys(), this._minFrame = this._keys[0].frame, this._maxFrame = this._keys[this._keys.length - 1].frame, 0 !== this._minFrame) {
```

#### 223. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1800` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1800) · [Before (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1800)

```diff
-         if (this.hH instanceof Array) {
+         if (this.Hi instanceof Array) {
```

#### 224. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1802` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1802) · [Before (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1802)

```diff
-           for (const Qs of this.hH) this._preparePath(Qs, ss), this._getOriginalValues(ss), ss++;
+           for (const Hx of this.Hi) this._preparePath(Hx, xx), this._getOriginalValues(xx), xx++;
```

#### 225. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1804` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1804) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1804)

```diff
-         } else this._preparePath(this.hH), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
+         } else this._preparePath(this.Hi), this._getOriginalValues(), this._targetIsArray = !1, this._directTarget = this._activeTargets[0];
```

#### 226. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1817)

```diff
-             if (Ts = Ts[Qs], void 0 === Ts) throw new Error(`Invalid property (${Qs}) in property path (${fs.join(".")})`)
+             if (rx = rx[Hx], void 0 === rx) throw new Error(`Invalid property (${Hx}) in property path (${Ox.join(".")})`)
```

#### 227. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1821` → after: `L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1821) · [Before (L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1821)

```diff
-         if (void 0 === this._activeTargets[Qs][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${fs.join(".")})`)
+         if (void 0 === this._activeTargets[Hx][this._targetPath]) throw new Error(`Invalid property (${this._targetPath}) in property path (${Ox.join(".")})`)
```

#### 228. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1828` → after: `L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1828) · [Before (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1828)

```diff
-           if (this.hH instanceof Array) {
+           if (this.Hi instanceof Array) {
```

#### 229. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1830-L1831` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1830-L1831) · [Before (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1830-L1831)

```diff
-             for (const Qs of this.hH) void 0 !== this._originalValue[ss] && this._setValue(Qs, this._activeTargets[ss], this._originalValue[ss], -1, ss), ss++
-           } else void 0 !== this._originalValue[0] && this._setValue(this.hH, this._directTarget, this._originalValue[0], -1, 0);
+             for (const Hx of this.Hi) void 0 !== this._originalValue[xx] && this._setValue(Hx, this._activeTargets[xx], this._originalValue[xx], -1, xx), xx++
+           } else void 0 !== this._originalValue[0] && this._setValue(this.Hi, this._directTarget, this._originalValue[0], -1, 0);
```

#### 230. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1844-L1845` → after: `L1844-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1844-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1844-L1845) · [Before (L1844-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1844-L1845)

```diff
-           for (let fs = 0; fs < this.hH.length; fs++) {
-             const Ts = this.hH[fs];
+           for (let Ox = 0; Ox < this.Hi.length; Ox++) {
+             const rx = this.Hi[Ox];
```

#### 231. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1847` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1847) · [Before (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1847)

```diff
-           } else this._setValue(this.hH, this._directTarget, ss, Qs, 0)
+           } else this._setValue(this.Hi, this._directTarget, xx, Hx, 0)
```

#### 232. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1852` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1852) · [Before (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1852)

```diff
-         if (hs.c.InheritOriginalValueFromActiveAnimations) {
+         if (Fx.e.InheritOriginalValueFromActiveAnimations) {
```

#### 233. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1886-L1887` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1886-L1887) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1886-L1887)

```diff
-             UM: !1
-           }), Fs.runtimeAnimation = this, Fs.target = ss, Fs.weight = Ts, Fs.additive = this.isAdditive, Fs.UM = !1, this._currentActiveTarget = Qs, this._weight = Ts, this._enableBlending && this._blendingFactor <= 1) {
+             nN: !1
+           }), tx.runtimeAnimation = this, tx.target = xx, tx.weight = rx, tx.additive = this.isAdditive, tx.nN = !1, this._currentActiveTarget = Hx, this._weight = rx, this._enableBlending && this._blendingFactor <= 1) {
```

#### 234. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1892) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1892)

```diff
-           this._originalBlendValue.m ? hs.c.AllowMatrixDecomposeForInterpolation ? this._currentValue ? Ds.c.DecomposeLerpToRef(this._originalBlendValue, fs, this._blendingFactor, this._currentValue) : this._currentValue = Ds.c.DecomposeLerp(this._originalBlendValue, fs, this._bl … [truncated]
+           this._originalBlendValue.m ? Fx.e.AllowMatrixDecomposeForInterpolation ? this._currentValue ? hx.b.DecomposeLerpToRef(this._originalBlendValue, Ox, this._blendingFactor, this._currentValue) : this._currentValue = hx.b.DecomposeLerp(this._originalBlendValue, Ox, this._bl … [truncated]
```

#### 235. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1895` → after: `L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1895) · [Before (L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1895)

```diff
-         } else Fs.blendingFactor = 1, this._currentValue ? this._currentValue.RJ ? this._currentValue.RJ(fs) : this._currentValue = fs : this._currentValue = fs?.clone ? fs.clone() : fs; - 1 !== Ts ? this._registerTargetForLateAnimationBinding(this, this._originalValue[ws]) : thi … [truncated]
+         } else tx.blendingFactor = 1, this._currentValue ? this._currentValue.xR ? this._currentValue.xR(Ox) : this._currentValue = Ox : this._currentValue = Ox?.clone ? Ox.clone() : Ox; - 1 !== rx ? this._registerTargetForLateAnimationBinding(this, this._originalValue[Kx]) : thi … [truncated]
```

#### 236. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1898-L1899` → after: `L1898-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1898-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1898-L1899) · [Before (L1898-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1898-L1899)

```diff
-         if (this.hH && this.hH.animationPropertiesOverride) {
-           return "MorphTarget" === this.hH.getClassName?.() && null == this.hH._animationPropertiesOverride ? this._animation.CD : this.hH.animationPropertiesOverride.CD
+         if (this.Hi && this.Hi.animationPropertiesOverride) {
+           return "MorphTarget" === this.Hi.getClassName?.() && null == this.Hi._animationPropertiesOverride ? this._animation.ah : this.Hi.animationPropertiesOverride.ah
```

#### 237. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1901) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1901)

```diff
-         return this._animation.CD
+         return this._animation.ah
```

#### 238. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1931` → after: `L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1931) · [Before (L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1931)

```diff
-             as = 0,
+             ix = 0,
```

#### 239. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1933` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1933) · [Before (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1933)

```diff
-           const Os = Ts && this._animationState.CD === hs.c.ANIMATIONLOOPMODE_YOYO;
+           const Ix = rx && this._animationState.ah === Fx.e.ANIMATIONLOOPMODE_YOYO;
```

#### 240. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1941-L1943` → after: `L1941-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1941-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1941-L1943) · [Before (L1941-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1941-L1943)

```diff
-           if (this._previousElapsedTime = ss, this._previousAbsoluteFrame = ls, !Ts && fs >= Qs && (ls >= Hs && ws > 0 || ls <= 0 && ws < 0)) vs = !1, as = Ks.evaluate(fs);
-           else if (!Ts && Qs >= fs && (ls <= Hs && ws < 0 || ls >= 0 && ws > 0)) vs = !1, as = Ks.evaluate(Qs);
-           else if (this._animationState.CD !== hs.c.ANIMATIONLOOPMODE_CYCLE) {
+           if (this._previousElapsedTime = xx, this._previousAbsoluteFrame = Jx, !rx && Ox >= Hx && (Jx >= ox && Kx > 0 || Jx <= 0 && Kx < 0)) Sx = !1, ix = cx.evaluate(Ox);
+           else if (!rx && Hx >= Ox && (Jx <= ox && Kx < 0 || Jx >= 0 && Kx > 0)) Sx = !1, ix = cx.evaluate(Hx);
+           else if (this._animationState.ah !== Fx.e.ANIMATIONLOOPMODE_CYCLE) {
```

#### 241. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1946` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1946) · [Before (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1946)

```diff
-               this._animationState.repeatCount = 0, this._animationState.CD = hs.c.ANIMATIONLOOPMODE_CYCLE;
+               this._animationState.repeatCount = 0, this._animationState.ah = Fx.e.ANIMATIONLOOPMODE_CYCLE;
```

#### 242. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1949-L1950` → after: `L1949-L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1949-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1949-L1950) · [Before (L1949-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1949-L1950)

```diff
-               switch (this._animationState.CD = this._getCorrectLoopMode(), Ks.dataType) {
-                 case hs.c.ANIMATIONTYPE_FLOAT:
+               switch (this._animationState.ah = this._getCorrectLoopMode(), cx.dataType) {
+                 case Fx.e.ANIMATIONTYPE_FLOAT:
```

#### 243. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1953-L1958` → after: `L1953-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1953-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1953-L1958) · [Before (L1953-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1953-L1958)

```diff
-                 case hs.c.ANIMATIONTYPE_QUATERNION:
-                 case hs.c.ANIMATIONTYPE_VECTOR3:
-                 case hs.c.ANIMATIONTYPE_VECTOR2:
-                 case hs.c.ANIMATIONTYPE_SIZE:
-                 case hs.c.ANIMATIONTYPE_COLOR3:
-                 case hs.c.ANIMATIONTYPE_COLOR4:
+                 case Fx.e.ANIMATIONTYPE_QUATERNION:
+                 case Fx.e.ANIMATIONTYPE_VECTOR3:
+                 case Fx.e.ANIMATIONTYPE_VECTOR2:
+                 case Fx.e.ANIMATIONTYPE_SIZE:
+                 case Fx.e.ANIMATIONTYPE_COLOR3:
+                 case Fx.e.ANIMATIONTYPE_COLOR4:
```

#### 244. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1963` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1963) · [Before (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1963)

```diff
-             as = this._highLimitsCache[ss], Ds = this._offsetsCache[ss]
+             ix = this._highLimitsCache[xx], hx = this._offsetsCache[xx]
```

#### 245. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1966` → after: `L1966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1966) · [Before (L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1966)

```diff
-             case hs.c.ANIMATIONTYPE_FLOAT:
+             case Fx.e.ANIMATIONTYPE_FLOAT:
```

#### 246. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1969` → after: `L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1969) · [Before (L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1969)

```diff
-             case hs.c.ANIMATIONTYPE_QUATERNION:
+             case Fx.e.ANIMATIONTYPE_QUATERNION:
```

#### 247. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1972-L1973` → after: `L1972-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1972-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1972-L1973) · [Before (L1972-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1972-L1973)

```diff
-             case hs.c.ANIMATIONTYPE_VECTOR3:
-               Ds = hs.w;
+             case Fx.e.ANIMATIONTYPE_VECTOR3:
+               hx = Fx.A;
```

#### 248. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1975-L1976` → after: `L1975-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1975-L1976) · [Before (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1975-L1976)

```diff
-             case hs.c.ANIMATIONTYPE_VECTOR2:
-               Ds = hs.v;
+             case Fx.e.ANIMATIONTYPE_VECTOR2:
+               hx = Fx.y;
```

#### 249. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1978` → after: `L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1978) · [Before (L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1978)

```diff
-             case hs.c.ANIMATIONTYPE_SIZE:
+             case Fx.e.ANIMATIONTYPE_SIZE:
```

#### 250. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1981-L1982` → after: `L1981-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1981-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1981-L1982) · [Before (L1981-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1981-L1982)

```diff
-             case hs.c.ANIMATIONTYPE_COLOR3:
-               Ds = hs.j;
+             case Fx.e.ANIMATIONTYPE_COLOR3:
+               hx = Fx.k;
```

#### 251. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1984-L1985` → after: `L1984-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1984-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L1984-L1985) · [Before (L1984-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L1984-L1985)

```diff
-             case hs.c.ANIMATIONTYPE_COLOR4:
-               Ds = hs.m
+             case Fx.e.ANIMATIONTYPE_COLOR4:
+               hx = Fx.n
```

#### 252. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2004` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2004) · [Before (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2004)

```diff
-           } else Fs = ls > 0 && Qs > fs || ls < 0 && Qs < fs ? vs && 0 !== Hs ? fs + ls % Hs : Qs : vs && 0 !== Hs ? Qs + ls % Hs : fs;
+           } else tx = Jx > 0 && Hx > Ox || Jx < 0 && Hx < Ox ? Sx && 0 !== ox ? Ox + Jx % ox : Hx : Sx && 0 !== ox ? Hx + Jx % ox : Ox;
```

#### 253. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2010-L2011` → after: `L2010-L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2010-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2010-L2011) · [Before (L2010-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2010-L2011)

```diff
-           if (this._currentFrame = Fs, this._animationState.repeatCount = 0 === Hs ? 0 : ls / Hs | 0, this._animationState.highLimitValue = as, this._animationState.offsetValue = Ds, this._playbackFrom = Qs, this._playbackTo = fs, this._playbackJumped = es, this._playbackSyncRoot … [truncated]
-           else if (vs) Ms = Os ? Fs === Qs && ls === fs ? Hs : Fs - Qs : ls;
+           if (this._currentFrame = tx, this._animationState.repeatCount = 0 === ox ? 0 : Jx / ox | 0, this._animationState.highLimitValue = ix, this._animationState.offsetValue = hx, this._playbackFrom = Hx, this._playbackTo = Ox, this._playbackJumped = fx, this._playbackSyncRoot … [truncated]
+           else if (Sx) Nx = Ix ? tx === Hx && Jx === Ox ? ox : tx - Hx : Jx;
```

#### 254. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2016` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2016) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2016)

```diff
-           this._playbackFrames = Ms, this._playbackProgress = this._animationState.CD === hs.c.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? Hs : Ms
+           this._playbackFrames = Nx, this._playbackProgress = this._animationState.ah === Fx.e.ANIMATIONLOOPMODE_CONSTANT && this._animationState.repeatCount > 0 ? ox : Nx
```

#### 255. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2018-L2019` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2018-L2019) · [Before (L2018-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2018-L2019)

```diff
-         const as = Ks._interpolate(Fs, this._animationState);
-         if (this.setValue(as, Ds), Us.length)
+         const ix = cx._interpolate(tx, this._animationState);
+         if (this.setValue(ix, hx), Dx.length)
```

#### 256. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2027` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2027) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2027)

```diff
-     var Ls = fs(42301);
+     var dx = Ox(42624);
```

#### 257. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2063` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2063) · [Before (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2063)

```diff
-         this.target = Qs, this.fromFrame = fs, this.toFrame = Ts, this.loopAnimation = Ds, this.onAnimationEnd = ls, this.onAnimationLoop = vs, this.isAdditive = Us, this.playOrder = Hs, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._ … [truncated]
+         this.target = Hx, this.fromFrame = Ox, this.toFrame = rx, this.loopAnimation = hx, this.onAnimationEnd = Jx, this.onAnimationLoop = Sx, this.isAdditive = Dx, this.playOrder = ox, this._localDelayOffset = null, this._pausedDelay = null, this._manualJumpDelay = null, this._ … [truncated]
```

#### 258. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2122` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2122) · [Before (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2122)

```diff
-         return this.CH
+         return this.vo
```

#### 259. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2125` → after: `L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2125) · [Before (L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2125)

```diff
-         this.CH || (this.CH = !0)
+         this.vo || (this.vo = !0)
```

#### 260. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2128` → after: `L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2128) · [Before (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2128)

```diff
-         this.CH = !1
+         this.vo = !1
```

#### 261. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2164` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2164) · [Before (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2164)

```diff
-         if (this.CH) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = ss), !0;
+         if (this.vo) return this.animationStarted = !1, null === this._pausedDelay && (this._pausedDelay = xx), !0;
```

#### 262. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2186-L2188` → after: `L2186-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2186-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2186-L2188) · [Before (L2186-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2186-L2188)

```diff
-       const fs = Ds.i.rO[0],
-         Ts = Ds.i.rO[1],
-         ws = Ds.i.Quaternion[0];
+       const Ox = hx.j.hj[0],
+         rx = hx.j.hj[1],
+         Kx = hx.j.Quaternion[0];
```

#### 263. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2207-L2210` → after: `L2207-L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2207-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2207-L2210) · [Before (L2207-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2207-L2210)

```diff
-           const Fs = Ds.i.rO[2],
-             Us = Ds.i.rO[3],
-             Hs = Ds.i.Quaternion[1];
-           Ks.currentValue.decompose(Us, Hs, Fs), Us.scaleAndAddToRef(vs, Ts), Hs.scaleAndAddToRef(Ds.d.Dot(ws, Hs) > 0 ? vs : -vs, ws), Fs.scaleAndAddToRef(vs, fs)
+           const tx = hx.j.hj[2],
+             Dx = hx.j.hj[3],
+             ox = hx.j.Quaternion[1];
+           cx.currentValue.decompose(Dx, ox, tx), Dx.scaleAndAddToRef(Sx, rx), ox.scaleAndAddToRef(hx.f.Dot(Kx, ox) > 0 ? Sx : -Sx, Kx), tx.scaleAndAddToRef(Sx, Ox)
```

#### 264. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2214-L2215` → after: `L2214-L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2214-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2214-L2215) · [Before (L2214-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2214-L2215)

```diff
-       for (let as = 0; as < ss.additiveAnimations.length; as++) {
-         const Qs = ss.additiveAnimations[as];
+       for (let ix = 0; ix < xx.additiveAnimations.length; ix++) {
+         const Hx = xx.additiveAnimations[ix];
```

#### 265. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2217-L2220` → after: `L2217-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2217-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2217-L2220) · [Before (L2217-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2217-L2220)

```diff
-         const Ks = Ds.i.rO[2],
-           ls = Ds.i.rO[3],
-           Fs = Ds.i.Quaternion[1];
-         Qs.currentValue.decompose(ls, Fs, Ks), ls.multiplyToRef(Ts, ls), Ds.m.LerpToRef(Ts, ls, Qs.weight, Ts), ws.multiplyToRef(Fs, Fs), Ds.d.SlerpToRef(ws, Fs, Qs.weight, ws), Ks.scaleAndAddToRef(Qs.weight, fs)
+         const cx = hx.j.hj[2],
+           Jx = hx.j.hj[3],
+           tx = hx.j.Quaternion[1];
+         Hx.currentValue.decompose(Jx, tx, cx), Jx.multiplyToRef(rx, Jx), hx.n.LerpToRef(rx, Jx, Hx.weight, rx), Kx.multiplyToRef(tx, tx), hx.f.SlerpToRef(Kx, tx, Hx.weight, Kx), cx.scaleAndAddToRef(Hx.weight, Ox)
```

#### 266. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2222-L2223` → after: `L2222-L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2222-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2222-L2223) · [Before (L2222-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2222-L2223)

```diff
-       const Hs = ls ? ls._animationState.workValue : Ds.i.Matrix[0].clone();
-       return Ds.c.ComposeToRef(Ts, ws, fs, Hs), Hs
+       const ox = Jx ? Jx._animationState.workValue : hx.j.Matrix[0].clone();
+       return hx.b.ComposeToRef(rx, Kx, Ox, ox), ox
```

#### 267. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2231` → after: `L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2231) · [Before (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2231)

```diff
-       if (0 === ss.totalWeight && ss.totalAdditiveWeight > 0) ws.RJ(Ts);
+       if (0 === xx.totalWeight && xx.totalAdditiveWeight > 0) Kx.xR(rx);
```

#### 268. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2233` → after: `L2233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2233) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2233)

```diff
-         if (Ds.d.SlerpToRef(Ts, fs.currentValue, Math.min(1, ss.totalWeight), ws), 0 === ss.totalAdditiveWeight) return ws
+         if (hx.f.SlerpToRef(rx, Ox.currentValue, Math.min(1, xx.totalWeight), Kx), 0 === xx.totalAdditiveWeight) return Kx
```

#### 269. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2240) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2240)

```diff
-           if (2 === ss.animations.length && (Ds.d.SlerpToRef(ss.animations[0].currentValue, ss.animations[1].currentValue, ss.animations[1].weight / ss.totalWeight, Qs), 0 === ss.totalAdditiveWeight)) return Qs;
+           if (2 === xx.animations.length && (hx.f.SlerpToRef(xx.animations[0].currentValue, xx.animations[1].currentValue, xx.animations[1].weight / xx.totalWeight, Hx), 0 === xx.totalAdditiveWeight)) return Hx;
```

#### 270. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2248` → after: `L2248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2248) · [Before (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2248)

```diff
-         for (let ss = 0; ss < fs.length;) ss ? (Fs += Ks[ss], Ds.d.SlerpToRef(ws, fs[ss], Ks[ss] / Fs, ws), ss++) : (Ds.d.SlerpToRef(fs[ss], fs[ss + 1], Ks[ss + 1] / (Ks[ss] + Ks[ss + 1]), Qs), ws = Qs, Fs = Ks[ss] + Ks[ss + 1], ss += 2)
+         for (let xx = 0; xx < Ox.length;) xx ? (tx += cx[xx], hx.f.SlerpToRef(Kx, Ox[xx], cx[xx] / tx, Kx), xx++) : (hx.f.SlerpToRef(Ox[xx], Ox[xx + 1], cx[xx + 1] / (cx[xx] + cx[xx + 1]), Hx), Kx = Hx, tx = cx[xx] + cx[xx + 1], xx += 2)
```

#### 271. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2252` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2252) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2252)

```diff
-         0 !== Qs.weight && (ws.multiplyToRef(Qs.currentValue, Ds.i.Quaternion[0]), Ds.d.SlerpToRef(ws, Ds.i.Quaternion[0], Qs.weight, ws))
+         0 !== Hx.weight && (Kx.multiplyToRef(Hx.currentValue, hx.j.Quaternion[0]), hx.f.SlerpToRef(Kx, hx.j.Quaternion[0], Hx.weight, Kx))
```

#### 272. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2261` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2261) · [Before (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2261)

```diff
-         0 === this.animations.length && (this.animations.push(new hs.c(this.name, "_matrix", ss.animations[0].framePerSecond, hs.c.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
+         0 === this.animations.length && (this.animations.push(new Fx.e(this.name, "_matrix", xx.animations[0].framePerSecond, Fx.e.ANIMATIONTYPE_MATRIX, 0)), this.animations[0].setKeys([]));
```

#### 273. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2270-L2271` → after: `L2270-L2271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2270-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2270-L2271) · [Before (L2270-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2270-L2271)

```diff
-           as = Ts && Us && vs && this.length && vs !== this.length,
-           Bs = as && Hs && Us ? Hs.length / Us.length : 1,
+           ix = rx && Dx && Sx && this.length && Sx !== this.length,
+           Xx = ix && ox && Dx ? ox.length / Dx.length : 1,
```

#### 274. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2275` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2275) · [Before (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2275)

```diff
-         for (let ns = 0, Ns = Fs.length; ns < Ns; ns++) Ms = Fs[ns], Ms.frame >= Ks && Ms.frame <= ls && (Ts ? (es = Ms.value.clone(), as ? (ys = es.getTranslation(), es.setTranslation(ys.scaleInPlace(Bs))) : Os && ws ? (ys = es.getTranslation(), es.setTranslation(ys.multiplyInPl … [truncated]
+         for (let Tx = 0, ax = tx.length; Tx < ax; Tx++) Nx = tx[Tx], Nx.frame >= cx && Nx.frame <= Jx && (rx ? (fx = Nx.value.clone(), ix ? (Ax = fx.getTranslation(), fx.setTranslation(Ax.scaleInPlace(Xx))) : Ix && Kx ? (Ax = fx.getTranslation(), fx.setTranslation(Ax.multiplyInPl … [truncated]
```

#### 275. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2286` → after: `L2286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2286) · [Before (L2286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2286)

```diff
-           ss.UM && -1 === ss.weight || (ss.UM = !0, Qs[Ds] = Qs[Ts], Qs[Ts] = ss, Ts++)
+           xx.nN && -1 === xx.weight || (xx.nN = !0, Hx[hx] = Hx[rx], Hx[rx] = xx, rx++)
```

#### 276. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2293` → after: `L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2293) · [Before (L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2293)

```diff
-         const ws = Ls.d.Now;
+         const Kx = dx.e.Now;
```

#### 277. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2298` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2298) · [Before (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2298)

```diff
-         this.deltaTime = void 0 !== ss ? ss : this.useConstantAnimationDeltaTime ? 16 : (ws - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = ws;
+         this.deltaTime = void 0 !== xx ? xx : this.useConstantAnimationDeltaTime ? 16 : (Kx - this._animationTimeLast) * this.animationTimeScale, this._animationTimeLast = Kx;
```

#### 278. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2316` → after: `L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2316) · [Before (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2316)

```diff
-                 const Ks = hs.c.AllowMatrixDecomposeForInterpolation && ws.m;
+                 const cx = Fx.e.AllowMatrixDecomposeForInterpolation && Kx.m;
```

#### 279. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2319` → after: `L2319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2319) · [Before (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2319)

```diff
-                 else if (void 0 !== ws.w) ls = rs(Qs, ls || Ds.d.Identity());
+                 else if (void 0 !== Kx.w) Jx = Mx(Hx, Jx || hx.f.Identity());
```

#### 280. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2323-L2324` → after: `L2323-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2323-L2324) · [Before (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2323-L2324)

```diff
-                   const Ds = Ts && Ts._animationState.CD === hs.c.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
-                   if (Qs.totalWeight < 1) ls = Ds ? ws.clone ? ws.clone() : ws : Ts && ws.scale ? ws.scale(1 - Qs.totalWeight) : Ts ? ws * (1 - Qs.totalWeight) : ws.clone ? ws.clone() : ws;
+                   const hx = rx && rx._animationState.ah === Fx.e.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;
+                   if (Hx.totalWeight < 1) Jx = hx ? Kx.clone ? Kx.clone() : Kx : rx && Kx.scale ? Kx.scale(1 - Hx.totalWeight) : rx ? Kx * (1 - Hx.totalWeight) : Kx.clone ? Kx.clone() : Kx;
```

#### 281. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2328` → after: `L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2328) · [Before (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2328)

```diff
-                     ls = 1 !== Ks ? Ts.currentValue.scale ? Ts.currentValue.scale(Ks) : Ts.currentValue * Ks : (Qs.animations.length > 1 || Qs.additiveAnimations.length > 0) && Ts.currentValue.clone ? Ts.currentValue.clone() : Ts.currentValue, Ds && (ls.addToRef ? ls.addToRef(ws, … [truncated]
+                     Jx = 1 !== cx ? rx.currentValue.scale ? rx.currentValue.scale(cx) : rx.currentValue * cx : (Hx.animations.length > 1 || Hx.additiveAnimations.length > 0) && rx.currentValue.clone ? rx.currentValue.clone() : rx.currentValue, hx && (Jx.addToRef ? Jx.addToRef(Kx, … [truncated]
```

#### 282. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2388-L2391` → after: `L2388-L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2388-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2388-L2391) · [Before (L2388-L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2388-L2391)

```diff
-           as = [];
-         as.push(this.beginAnimation(ss, fs, Ts, ws, Ds, Ks, ls, Fs, vs, void 0, Us));
-         for (const Bs of Hs) as.push(this.beginAnimation(Bs, fs, Ts, ws, Ds, Ks, ls, Fs, vs, void 0, Us));
-         return as
+           ix = [];
+         ix.push(this.beginAnimation(xx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, void 0, Dx));
+         for (const Xx of ox) ix.push(this.beginAnimation(Xx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, void 0, Dx));
+         return ix
```

#### 283. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2405` → after: `L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2405) · [Before (L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2405)

```diff
-         for (const as of Us) Hs.push(this.beginDirectAnimation(as, fs, Ts, ws, Ds, Ks, ls, Fs, vs));
+         for (const ix of Dx) ox.push(this.beginDirectAnimation(ix, Ox, rx, Kx, hx, cx, Jx, tx, Sx));
```

#### 284. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2427-L2430` → after: `L2427-L2430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2427-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2427-L2430) · [Before (L2427-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2427-L2430)

```diff
-     var Is, ps = fs(39060),
-       xs = fs(42601),
-       qs = fs(42282);
-     class ms extends xs.b {
+     var mx, sx = Ox(39444),
+       nx = Ox(42989),
+       lx = Ox(42595);
+     class ex extends nx.c {
```

#### 285. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2435` → after: `L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2435) · [Before (L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2435)

```diff
-         (ss.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.RJ(ss), this._markAsDirtyAndDecompose())
+         (xx.updateFlag !== this._localMatrix.updateFlag || this._needToCompose) && (this._needToCompose = !1, this._localMatrix.xR(xx), this._markAsDirtyAndDecompose())
```

#### 286. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2443` → after: `L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2443) · [Before (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2443)

```diff
-         super(ss, Qs.Rm(), !1), this.name = ss, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTr … [truncated]
+         super(xx, Hx.qL(), !1), this.name = xx, this.children = [], this.animations = [], this._index = null, this._scalingDeterminant = 1, this._needToDecompose = !0, this._needToCompose = !1, this._linkedTransformNode = null, this._waitingTransformNodeId = null, this._waitingTr … [truncated]
```

#### 287. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2472) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2472)

```diff
-           this._parentNode = ss, this.parent && this.parent.children.push(this), Qs && this._updateAbsoluteBindMatrices(), this.VTs()
+           this._parentNode = xx, this.parent && this.parent.children.push(this), Hx && this._updateAbsoluteBindMatrices(), this.prx()
```

#### 288. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2491` → after: `L2491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2491) · [Before (L2491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2491)

```diff
-         this._restMatrix.RJ(ss)
+         this._restMatrix.xR(xx)
```

#### 289. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2500` → after: `L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2500) · [Before (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2500)

```diff
-         this.JQs(ss)
+         this.MHx(xx)
```

#### 290. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2513-L2516` → after: `L2513-L2516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2513-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2513-L2516) · [Before (L2513-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2513-L2516)

```diff
-           const ss = Ds.i.rO[0],
-             Qs = Ds.i.Quaternion[0],
-             fs = Ds.i.rO[1];
-           this.getRestMatrix().decompose(ss, Qs, fs), this._linkedTransformNode.position.RJ(fs), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? Ds.d.Identity(), this._linkedTransformNode.rotationQuaternion.RJ(Qs), this._linkedTransf … [truncated]
+           const xx = hx.j.hj[0],
+             Hx = hx.j.Quaternion[0],
+             Ox = hx.j.hj[1];
+           this.getRestMatrix().decompose(xx, Hx, Ox), this._linkedTransformNode.position.xR(Ox), this._linkedTransformNode.rotationQuaternion = this._linkedTransformNode.rotationQuaternion ?? hx.f.Identity(), this._linkedTransformNode.rotationQuaternion.xR(Hx), this._linkedTransf … [truncated]
```

#### 291. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2538` → after: `L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2538) · [Before (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2538)

```diff
-         return this._decompose(), this.sTs
+         return this._decompose(), this.vOx
```

#### 292. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2541` → after: `L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2541) · [Before (L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2541)

```diff
-         this._decompose(), this.sTs.RJ(ss), this._markAsDirtyAndCompose()
+         this._decompose(), this.vOx.xR(xx), this._markAsDirtyAndCompose()
```

#### 293. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2565` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2565) · [Before (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2565)

```diff
-         this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Ds.m.Zero(), this._localRotation = Ds.d.Zero(), this.sTs = Ds.m.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.sTs))
+         this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = hx.n.Zero(), this._localRotation = hx.f.Zero(), this.vOx = hx.n.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.vOx))
```

#### 294. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2568` → after: `L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2568) · [Before (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2568)

```diff
-         this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Ds.c.ComposeToRef(this._localScaling, this._localRotation, this.sTs, this._localMatrix)) : this._needToCompose = !1)
+         this._needToCompose && (this._localScaling ? (this._needToCompose = !1, hx.b.ComposeToRef(this._localScaling, this._localRotation, this.vOx, this._localMatrix)) : this._needToCompose = !1)
```

#### 295. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2570` → after: `L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2570) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2570)

```diff
-       JQs(ss) {
+       MHx(xx) {
```

#### 296. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2573` → after: `L2573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2573) · [Before (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2573)

```diff
-         this._bindMatrix.RJ(ss), Qs && this._updateAbsoluteBindMatrices(), fs ? this._matrix = ss : this.VTs()
+         this._bindMatrix.xR(xx), Hx && this._updateAbsoluteBindMatrices(), Ox ? this._matrix = xx : this.prx()
```

#### 297. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2577` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2577) · [Before (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2577)

```diff
-         if (ss || (ss = this._bindMatrix), this.parent ? ss.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.RJ(ss), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Qs)
+         if (xx || (xx = this._bindMatrix), this.parent ? xx.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.xR(xx), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Hx)
```

#### 298. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2581` → after: `L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2581) · [Before (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2581)

```diff
-       VTs() {
+       prx() {
```

#### 299. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2585` → after: `L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2585) · [Before (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2585)

```diff
-         this.VTs(), this._needToCompose = !0
+         this.prx(), this._needToCompose = !0
```

#### 300. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2588` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2588) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2588)

```diff
-         this.VTs(), this._needToDecompose = !0
+         this.prx(), this._needToDecompose = !0
```

#### 301. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2599) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2599)

```diff
-           this.parent ? (Qs.RJ(this.parent.getAbsoluteMatrix()), fs && Qs.multiplyToRef(fs.getWorldMatrix(), Qs)) : Ds.c.IdentityToRef(Qs), Ts && Qs.setTranslationFromFloats(0, 0, 0), Qs.invert(), Ds.m.TransformCoordinatesToRef(ss, Qs, Ks), Ts ? (ws.addAtIndex(12, Ks.x), ws.addAt … [truncated]
+           this.parent ? (Hx.xR(this.parent.getAbsoluteMatrix()), Ox && Hx.multiplyToRef(Ox.getWorldMatrix(), Hx)) : hx.b.IdentityToRef(Hx), rx && Hx.setTranslationFromFloats(0, 0, 0), Hx.invert(), hx.n.TransformCoordinatesToRef(xx, Hx, cx), rx ? (Kx.addAtIndex(12, cx.x), Kx.addAt … [truncated]
```

#### 302. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2620` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2620) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2620)

```diff
-         Ds.c.ScalingToRef(ss, Qs, fs, Ks), Ks.multiplyToRef(ws, ws), Ks.invert();
+         hx.b.ScalingToRef(xx, Hx, Ox, cx), cx.multiplyToRef(Kx, Kx), cx.invert();
```

#### 303. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2629` → after: `L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2629) · [Before (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2629)

```diff
-         this._decompose(), this._localScaling.RJ(ss), this._markAsDirtyAndCompose()
+         this._decompose(), this._localScaling.xR(xx), this._markAsDirtyAndCompose()
```

#### 304. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2635` → after: `L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2635) · [Before (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2635)

```diff
-         this._decompose(), ss.RJ(this._localScaling)
+         this._decompose(), xx.xR(this._localScaling)
```

#### 305. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2642)

```diff
-           return Ds.d.RotationYawPitchRollToRef(ss, Qs, fs, Ks), void this.setRotationQuaternion(Ks, Ts, ws)
+           return hx.f.RotationYawPitchRollToRef(xx, Hx, Ox, cx), void this.setRotationQuaternion(cx, rx, Kx)
```

#### 306. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2647` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2647) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2647)

```diff
-         Ds.c.RotationYawPitchRollToRef(ss, Qs, fs, ls), Ks.multiplyToRef(ls, ls), this._rotateWithMatrix(ls, Ts, ws)
+         hx.b.RotationYawPitchRollToRef(xx, Hx, Ox, Jx), cx.multiplyToRef(Jx, Jx), this._rotateWithMatrix(Jx, rx, Kx)
```

#### 307. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2653` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2653) · [Before (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2653)

```diff
-         ws.setTranslationFromFloats(0, 0, 0), Ds.c.RotationAxisToRef(ss, Qs, ws), this._rotateWithMatrix(ws, fs, Ts)
+         Kx.setTranslationFromFloats(0, 0, 0), hx.b.RotationAxisToRef(xx, Hx, Kx), this._rotateWithMatrix(Kx, Ox, rx)
```

#### 308. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2660)

```diff
-           return Ds.d.RotationAxisToRef(ss, Qs, ws), void this.setRotationQuaternion(ws, fs, Ts)
+           return hx.f.RotationAxisToRef(xx, Hx, Kx), void this.setRotationQuaternion(Kx, Ox, rx)
```

#### 309. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2665` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2665) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2665)

```diff
-         Ds.c.RotationAxisToRef(ss, Qs, Ks), ws.multiplyToRef(Ks, Ks), this._rotateWithMatrix(Ks, fs, Ts)
+         hx.b.RotationAxisToRef(xx, Hx, cx), Kx.multiplyToRef(cx, cx), this._rotateWithMatrix(cx, Ox, rx)
```

#### 310. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2675` → after: `L2675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2675) · [Before (L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2675)

```diff
-         if (0 === Qs) return this._decompose(), this._localRotation.RJ(ss), void this._markAsDirtyAndCompose();
+         if (0 === Hx) return this._decompose(), this._localRotation.xR(xx), void this._markAsDirtyAndCompose();
```

#### 311. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2679` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2679) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2679)

```diff
-         Ds.c.FromQuaternionToRef(ss, ws), Ts.multiplyToRef(ws, ws), this._rotateWithMatrix(ws, Qs, fs)
+         hx.b.FromQuaternionToRef(xx, Kx), rx.multiplyToRef(Kx, Kx), this._rotateWithMatrix(Kx, Hx, Ox)
```

#### 312. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2686` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2686) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2686)

```diff
-           return Ds.d.FromRotationMatrixToRef(ss, Ts), void this.setRotationQuaternion(Ts, Qs, fs)
+           return hx.f.FromRotationMatrixToRef(xx, rx), void this.setRotationQuaternion(rx, Hx, Ox)
```

#### 313. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2691` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2691) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2691)

```diff
-         ws.RJ(ss), Ts.multiplyToRef(ss, ws), this._rotateWithMatrix(ws, Qs, fs)
+         Kx.xR(xx), rx.multiplyToRef(xx, Kx), this._rotateWithMatrix(Kx, Hx, Ox)
```

#### 314. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2703` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2703) · [Before (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2703)

```diff
-         ls && 1 == Qs ? (fs ? (Fs.RJ(fs.getWorldMatrix()), ls.getAbsoluteMatrix().multiplyToRef(Fs, Fs)) : Fs.RJ(ls.getAbsoluteMatrix()), vs.RJ(Fs), vs.invert(), Ts.multiplyToRef(Fs, Ts), Ts.multiplyToRef(ss, Ts), Ts.multiplyToRef(vs, Ts)) : 1 == Qs && fs ? (Fs.RJ(fs.getWorldMatr … [truncated]
+         Jx && 1 == Hx ? (Ox ? (tx.xR(Ox.getWorldMatrix()), Jx.getAbsoluteMatrix().multiplyToRef(tx, tx)) : tx.xR(Jx.getAbsoluteMatrix()), Sx.xR(tx), Sx.invert(), rx.multiplyToRef(tx, rx), rx.multiplyToRef(xx, rx), rx.multiplyToRef(Sx, rx)) : 1 == Hx && Ox ? (tx.xR(Ox.getWorldMatr … [truncated]
```

#### 315. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2707` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2707) · [Before (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2707)

```diff
-         return ss.RJ(this.getAbsoluteMatrix()), Qs ? (ss.multiplyToRef(Qs.getWorldMatrix(), ss), Ds.c.ScalingToRef(Qs.cH.x, Qs.cH.y, Qs.cH.z, fs)) : Ds.c.IdentityToRef(fs), ss.invert(), !isNaN(ss.m[0]) && (fs.multiplyAtIndex(0, this._scalingDeterminant), ss.multiplyToRef(fs, ss), … [truncated]
+         return xx.xR(this.getAbsoluteMatrix()), Hx ? (xx.multiplyToRef(Hx.getWorldMatrix(), xx), hx.b.ScalingToRef(Hx.Co.x, Hx.Co.y, Hx.Co.z, Ox)) : hx.b.IdentityToRef(Ox), xx.invert(), !isNaN(xx.m[0]) && (Ox.multiplyAtIndex(0, this._scalingDeterminant), xx.multiplyToRef(Ox, xx), … [truncated]
```

#### 316. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2712` → after: `L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2712) · [Before (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2712)

```diff
-         const fs = Ds.m.Zero();
+         const Ox = hx.n.Zero();
```

#### 317. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2722` → after: `L2722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2722) · [Before (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2722)

```diff
-           const fs = ms._TmpMats[0].RJ(this.getAbsoluteMatrix());
+           const Ox = ex._TmpMats[0].xR(this.getAbsoluteMatrix());
```

#### 318. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2728` → after: `L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2728) · [Before (L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2728)

```diff
-         const Qs = Ds.m.Zero();
+         const Hx = hx.n.Zero();
```

#### 319. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2737` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2737) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2737)

```diff
-           this._absoluteMatrix.RJ(this._localMatrix);
+           this._absoluteMatrix.xR(this._localMatrix);
```

#### 320. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2750` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2750) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2750)

```diff
-         const fs = Ds.m.Zero();
+         const Ox = hx.n.Zero();
```

#### 321. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2756-L2757` → after: `L2756-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2756-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2756-L2757) · [Before (L2756-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2756-L2757)

```diff
-         const Ts = ms._TmpMats[0].RJ(this.getAbsoluteMatrix());
-         Qs && Ts.multiplyToRef(Qs.getWorldMatrix(), Ts), Ds.m.TransformNormalToRef(ss, Ts, fs), fs.normalize()
+         const rx = ex._TmpMats[0].xR(this.getAbsoluteMatrix());
+         Hx && rx.multiplyToRef(Hx.getWorldMatrix(), rx), hx.n.TransformNormalToRef(xx, rx, Ox), Ox.normalize()
```

#### 322. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2762` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2762) · [Before (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2762)

```diff
-         const fs = Ds.m.Zero();
+         const Ox = hx.n.Zero();
```

#### 323. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2775) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2775)

```diff
-         const fs = Ds.d.Identity();
+         const Ox = hx.f.Identity();
```

#### 324. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2781` → after: `L2781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2781) · [Before (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2781)

```diff
-         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Qs.RJ(this._localRotation);
+         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Hx.xR(this._localRotation);
```

#### 325. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2785` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2785) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2785)

```diff
-           ss ? Ts.multiplyToRef(ss.getWorldMatrix(), fs) : fs.RJ(Ts), fs.multiplyAtIndex(0, this._scalingDeterminant), fs.multiplyAtIndex(1, this._scalingDeterminant), fs.multiplyAtIndex(2, this._scalingDeterminant), fs.decompose(void 0, Qs, void 0)
+           xx ? rx.multiplyToRef(xx.getWorldMatrix(), Ox) : Ox.xR(rx), Ox.multiplyAtIndex(0, this._scalingDeterminant), Ox.multiplyAtIndex(1, this._scalingDeterminant), Ox.multiplyAtIndex(2, this._scalingDeterminant), Ox.decompose(void 0, Hx, void 0)
```

#### 326. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2791` → after: `L2791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2791) · [Before (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2791)

```diff
-         const fs = Ds.c.Identity();
+         const Ox = hx.b.Identity();
```

#### 327. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2801` → after: `L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2801) · [Before (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2801)

```diff
-           ss ? Ts.multiplyToRef(ss.getWorldMatrix(), fs) : fs.RJ(Ts), fs.multiplyAtIndex(0, this._scalingDeterminant), fs.multiplyAtIndex(1, this._scalingDeterminant), fs.multiplyAtIndex(2, this._scalingDeterminant), fs.getRotationMatrixToRef(Qs)
+           xx ? rx.multiplyToRef(xx.getWorldMatrix(), Ox) : Ox.xR(rx), Ox.multiplyAtIndex(0, this._scalingDeterminant), Ox.multiplyAtIndex(1, this._scalingDeterminant), Ox.multiplyAtIndex(2, this._scalingDeterminant), Ox.getRotationMatrixToRef(Hx)
```

#### 328. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2806` → after: `L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2806) · [Before (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2806)

```diff
-         const fs = Ds.m.Zero();
+         const Ox = hx.n.Zero();
```

#### 329. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2812-L2813` → after: `L2812-L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2812-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2812-L2813) · [Before (L2812-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2812-L2813)

```diff
-         const Ts = ms._TmpMats[0].RJ(this.getAbsoluteMatrix());
-         Qs && Ts.multiplyToRef(Qs.getWorldMatrix(), Ts), Ds.m.TransformCoordinatesToRef(ss, Ts, fs)
+         const rx = ex._TmpMats[0].xR(this.getAbsoluteMatrix());
+         Hx && rx.multiplyToRef(Hx.getWorldMatrix(), rx), hx.n.TransformCoordinatesToRef(xx, rx, Ox)
```

#### 330. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2817` → after: `L2817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2817) · [Before (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2817)

```diff
-         const fs = Ds.m.Zero();
+         const Ox = hx.n.Zero();
```

#### 331. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2823-L2824` → after: `L2823-L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2823-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2823-L2824) · [Before (L2823-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2823-L2824)

```diff
-         const Ts = ms._TmpMats[0].RJ(this.getAbsoluteMatrix());
-         Qs && Ts.multiplyToRef(Qs.getWorldMatrix(), Ts), Ts.invert(), Ds.m.TransformCoordinatesToRef(ss, Ts, fs)
+         const rx = ex._TmpMats[0].xR(this.getAbsoluteMatrix());
+         Hx && rx.multiplyToRef(Hx.getWorldMatrix(), rx), rx.invert(), hx.n.TransformCoordinatesToRef(xx, rx, Ox)
```

#### 332. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2839-L2840` → after: `L2839-L2840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2839-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2839-L2840) · [Before (L2839-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2839-L2840)

```diff
-     ms._TmpVecs = (0, ps.c)(2, Ds.m.Zero), ms._TmpQuat = Ds.d.Identity(), ms._TmpMats = (0, ps.c)(5, Ds.c.Identity), (Is = ms.prototype).copyAnimationRange ?? (Is.copyAnimationRange = (0, qs.h)("Bone", "copyAnimationRange"));
-     var is = fs(42486);
+     ex._TmpVecs = (0, sx.b)(2, hx.n.Zero), ex._TmpQuat = hx.f.Identity(), ex._TmpMats = (0, sx.b)(5, hx.b.Identity), (mx = ex.prototype).copyAnimationRange ?? (mx.copyAnimationRange = (0, lx.j)("Bone", "copyAnimationRange"));
+     var px = Ox(42849);
```

#### 333. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2842-L2846` → after: `L2842-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2842-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2842-L2846) · [Before (L2842-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2842-L2846)

```diff
-     var Es = fs(42364),
-       zs = fs(42714),
-       Ys = fs(42728),
-       gs = fs(42719),
-       bs = fs(42520);
+     var Rx = Ox(42690),
+       Ux = Ox(43078),
+       qx = Ox(43085),
+       Lx = Ox(43083),
+       Vx = Ox(42889);
```

#### 334. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2850` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2850) · [Before (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2850)

```diff
-       Us.e.LerpToRef(Qs.color1, Qs.color2, fs, ss.color)
+       Dx.g.LerpToRef(Hx.color1, Hx.color2, Ox, xx.color)
```

#### 335. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2858` → after: `L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2858) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2858)

```diff
-       ss._properties.currentColorGradient = Qs._colorGradients[0], ss._properties.currentColorGradient.getColorToRef(ss.color), ss._properties.currentColor1.RJ(ss.color), Qs._colorGradients.length > 1 ? Qs._colorGradients[1].getColorToRef(ss._properties.currentColor2) : ss._prope … [truncated]
+       xx._properties.currentColorGradient = Hx._colorGradients[0], xx._properties.currentColorGradient.getColorToRef(xx.color), xx._properties.currentColor1.xR(xx.color), Hx._colorGradients.length > 1 ? Hx._colorGradients[1].getColorToRef(xx._properties.currentColor2) : xx._prope … [truncated]
```

#### 336. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2864` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2864) · [Before (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2864)

```diff
-         Qs !== ss._properties.currentColorGradient && (ss._properties.currentColor1.RJ(ss._properties.currentColor2), fs.getColorToRef(ss._properties.currentColor2), ss._properties.currentColorGradient = Qs), Us.e.LerpToRef(ss._properties.currentColor1, ss._properties.currentColo … [truncated]
+         Hx !== xx._properties.currentColorGradient && (xx._properties.currentColor1.xR(xx._properties.currentColor2), Ox.getColorToRef(xx._properties.currentColor2), xx._properties.currentColorGradient = Hx), Dx.g.LerpToRef(xx._properties.currentColor1, xx._properties.currentColo … [truncated]
```

#### 337. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2925` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2925) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2925)

```diff
-       ss._properties.localPosition ? ss._properties.localPosition.RJ(ss.position) : ss._properties.localPosition = ss.position.clone(), Ds.m.TransformCoordinatesToRef(ss._properties.localPosition, Qs._emitterWorldMatrix, ss.position)
+       xx._properties.localPosition ? xx._properties.localPosition.xR(xx.position) : xx._properties.localPosition = xx.position.clone(), hx.n.TransformCoordinatesToRef(xx._properties.localPosition, Hx._emitterWorldMatrix, xx.position)
```

#### 338. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2929` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2929) · [Before (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2929)

```diff
-       Qs.isLocal && ss._properties.localPosition ? (ss._properties.localPosition.addInPlace(ss._properties.scaledDirection), Ds.m.TransformCoordinatesToRef(ss._properties.localPosition, Qs._emitterWorldMatrix, ss.position)) : ss.position.addInPlace(ss._properties.scaledDirection)
+       Hx.isLocal && xx._properties.localPosition ? (xx._properties.localPosition.addInPlace(xx._properties.scaledDirection), hx.n.TransformCoordinatesToRef(xx._properties.localPosition, Hx._emitterWorldMatrix, xx.position)) : xx.position.addInPlace(xx._properties.scaledDirection)
```

#### 339. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2945` → after: `L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2945) · [Before (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2945)

```diff
-       ss._properties.randomNoiseCoordinates1 && ss._properties.randomNoiseCoordinates2 ? (ss._properties.randomNoiseCoordinates1.WQs(Math.random(), Math.random(), Math.random()), ss._properties.randomNoiseCoordinates2.WQs(Math.random(), Math.random(), Math.random())) : (ss._prope … [truncated]
+       xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2 ? (xx._properties.randomNoiseCoordinates1.BHx(Math.random(), Math.random(), Math.random()), xx._properties.randomNoiseCoordinates2.BHx(Math.random(), Math.random(), Math.random())) : (xx._prope … [truncated]
```

#### 340. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2955-L2957` → after: `L2955-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2955-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2955-L2957) · [Before (L2955-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2955-L2957)

```diff
-           Fs = Ds.i.rO[0],
-           vs = Ds.i.rO[1];
-         Fs.WQs((2 * ws - 1) * Qs.noiseStrength.x, (2 * Ks - 1) * Qs.noiseStrength.y, (2 * ls - 1) * Qs.noiseStrength.z), Fs.scaleToRef(Qs._tempScaledUpdateSpeed, vs), ss.direction.addInPlace(vs)
+           tx = hx.j.hj[0],
+           Sx = hx.j.hj[1];
+         tx.BHx((2 * Kx - 1) * Hx.noiseStrength.x, (2 * cx - 1) * Hx.noiseStrength.y, (2 * Jx - 1) * Hx.noiseStrength.z), tx.scaleToRef(Hx._tempScaledUpdateSpeed, Sx), xx.direction.addInPlace(Sx)
```

#### 341. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2966` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2966) · [Before (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2966)

```diff
-       ss.size = (0, Bs.RandomRange)(Qs.minSize, Qs.maxSize), ss.scale.WQs((0, Bs.RandomRange)(Qs.minScaleX, Qs.maxScaleX), (0, Bs.RandomRange)(Qs.minScaleY, Qs.maxScaleY))
+       xx.size = (0, Xx.RandomRange)(Hx.minSize, Hx.maxSize), xx.scale.BHx((0, Xx.RandomRange)(Hx.minScaleX, Hx.maxScaleX), (0, Xx.RandomRange)(Hx.minScaleY, Hx.maxScaleY))
```

#### 342. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2970` → after: `L2970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2970) · [Before (L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2970)

```diff
-       ss._properties.currentSizeGradient = Qs._sizeGradients[0], ss._properties.currentSize1 = ss._properties.currentSizeGradient.getFactor(), ss.size = ss._properties.currentSize1, Qs._sizeGradients.length > 1 ? ss._properties.currentSize2 = Qs._sizeGradients[1].getFactor() : ss … [truncated]
+       xx._properties.currentSizeGradient = Hx._sizeGradients[0], xx._properties.currentSize1 = xx._properties.currentSizeGradient.getFactor(), xx.size = xx._properties.currentSize1, Hx._sizeGradients.length > 1 ? xx._properties.currentSize2 = Hx._sizeGradients[1].getFactor() : xx … [truncated]
```

#### 343. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2989` → after: `L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L2989) · [Before (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L2989)

```diff
-       ss.remapData = new Ds.n(0, 1, 0, 1)
+       xx.remapData = new hx.o(0, 1, 0, 1)
```

#### 344. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3021` → after: `L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3021) · [Before (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3021)

```diff
-       0 === Qs._emitPower ? (ss._properties.initialDirection ? ss._properties.initialDirection.RJ(ss.direction) : ss._properties.initialDirection = ss.direction.clone(), ss.direction.set(0, 0, 0)) : (ss._properties.initialDirection = null, ss.direction.scaleInPlace(Qs._emitPower) … [truncated]
+       0 === Hx._emitPower ? (xx._properties.initialDirection ? xx._properties.initialDirection.xR(xx.direction) : xx._properties.initialDirection = xx.direction.clone(), xx.direction.set(0, 0, 0)) : (xx._properties.initialDirection = null, xx.direction.scaleInPlace(Hx._emitPower) … [truncated]
```

#### 345. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3047` → after: `L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3047) · [Before (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3047)

```diff
-     var rQ = fs(42767);
+     var MH = Ox(43124);
```

#### 346. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3053` → after: `L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3053) · [Before (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3053)

```diff
-         this._startDirectionFunction !== ss && (this._startDirectionFunction = ss, this._directionCreation.process = ss ? fQ : QQ)
+         this._startDirectionFunction !== xx && (this._startDirectionFunction = xx, this._directionCreation.process = xx ? xH : vx)
```

#### 347. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3059` → after: `L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3059) · [Before (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3059)

```diff
-         this._startPositionFunction !== ss && (this._startPositionFunction = ss, this._positionCreation.process = ss ? vQ : FQ)
+         this._startPositionFunction !== xx && (this._startPositionFunction = xx, this._positionCreation.process = xx ? JH : cH)
```

#### 348. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3062` → after: `L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3062) · [Before (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3062)

```diff
-         this._onDisposeObserver && this.sV.remove(this._onDisposeObserver), this._onDisposeObserver = this.sV.add(ss)
+         this._onDisposeObserver && this.gL.remove(this._onDisposeObserver), this._onDisposeObserver = this.gL.add(xx)
```

#### 349. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3126` → after: `L3126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3126) · [Before (L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3126)

```diff
-         this._customWrappers[Qs] = new zs.d(this._engine), this._customWrappers[Qs].effect = ss, this._customWrappers[Qs].drawContext && (this._customWrappers[Qs].drawContext.useInstancing = this._useInstancing)
+         this._customWrappers[Hx] = new Ux.b(this._engine), this._customWrappers[Hx].effect = xx, this._customWrappers[Hx].drawContext && (this._customWrappers[Hx].drawContext.useInstancing = this._useInstancing)
```

#### 350. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3129` → after: `L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3129) · [Before (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3129)

```diff
-         return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new ws.e), this._onBeforeDrawParticlesObservable
+         return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Kx.c), this._onBeforeDrawParticlesObservable
```

#### 351. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3162` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3162) · [Before (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3162)

```diff
-         Vs || (Vs = !0, us(is.d, ms)), (0, Es.d)(), super(ss), this._emitterInverseWorldMatrix = Ds.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Ds.m, this.sV = new ws.e, this.onStoppedObservable = new  … [truncated]
+         Ex || (Ex = !0, Qx(px.i, ex)), (0, Rx.d)(), super(xx), this._emitterInverseWorldMatrix = hx.b.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new hx.n, this.gL = new Kx.c, this.onStoppedObservable = new  … [truncated]
```

#### 352. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3168` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3168) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3168)

```diff
-         }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Qs, this._epsilon = ls, fs && "Scene" !== fs.getClassName() ? (this._engine = fs, this.defaultProjectionMatrix = Ds.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = fs || Fs. … [truncated]
+         }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Hx, this._epsilon = Jx, Ox && "Scene" !== Ox.getClassName() ? (this._engine = Ox, this.defaultProjectionMatrix = hx.b.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = Ox || tx. … [truncated]
```

#### 353. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3221-L3222` → after: `L3221-L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3221-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3221-L3222) · [Before (L3221-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3221-L3222)

```diff
-           0: new zs.d(this._engine)
-         }, this._customWrappers[0].effect = Ts, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Hs.c, this.updateFunction = ss => {
+           0: new Ux.b(this._engine)
+         }, this._customWrappers[0].effect = rx, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new ox.e, this.updateFunction = xx => {
```

#### 354. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3256` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3256) · [Before (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3256)

```diff
-         this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = jQ : this._lifeTimeCreation.process = CQ
+         this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = PH : this._lifeTimeCreation.process = zH
```

#### 355. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3360` → after: `L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3360) · [Before (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3360)

```diff
-           Qs = Us.l.Color3[0];
+           Hx = Dx.j.Color3[0];
```

#### 356. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3364` → after: `L3364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3364) · [Before (L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3364)

```diff
-             Us.d.LerpToRef(Ts.color, ws.color, Ds, Qs), ss[4 * fs] = 255 * Qs.r, ss[4 * fs + 1] = 255 * Qs.g, ss[4 * fs + 2] = 255 * Qs.b, ss[4 * fs + 3] = 255
+             Dx.e.LerpToRef(rx.color, Kx.color, hx, Hx), xx[4 * Ox] = 255 * Hx.r, xx[4 * Ox + 1] = 255 * Hx.g, xx[4 * Ox + 2] = 255 * Hx.b, xx[4 * Ox + 3] = 255
```

#### 357. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3367` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3367) · [Before (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3367)

```diff
-         this._rampGradientsTexture = ls.c.CreateRGBATexture(ss, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
+         this._rampGradientsTexture = Jx.d.CreateRGBATexture(xx, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
```

#### 358. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3380` → after: `L3380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3380) · [Before (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3380)

```diff
-         const fs = new Ts.e(ss, Qs);
+         const Ox = new rx.d(xx, Hx);
```

#### 359. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3424` → after: `L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3424) · [Before (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3424)

```diff
-         this._vertexData = new Float32Array(this._capacity * Qs), this._vertexBuffer = new Ks.c(ss, this._vertexData, !0, Qs);
+         this._vertexData = new Float32Array(this._capacity * Hx), this._vertexBuffer = new cx.b(xx, this._vertexData, !0, Hx);
```

#### 360. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3426-L3429` → after: `L3426-L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3426-L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3426-L3429) · [Before (L3426-L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3426-L3429)

```diff
-         const Ts = this._vertexBuffer.createVertexBuffer(Ks.n.PositionKind, fs, 3, this._vertexBufferSize, this._useInstancing);
-         this._vertexBuffers[Ks.n.PositionKind] = Ts, fs += 3;
-         const ws = this._vertexBuffer.createVertexBuffer(Ks.n.ColorKind, fs, 4, this._vertexBufferSize, this._useInstancing);
-         this._vertexBuffers[Ks.n.ColorKind] = ws, fs += 4;
+         const rx = this._vertexBuffer.createVertexBuffer(cx.k.PositionKind, Ox, 3, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[cx.k.PositionKind] = rx, Ox += 3;
+         const Kx = this._vertexBuffer.createVertexBuffer(cx.k.ColorKind, Ox, 4, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[cx.k.ColorKind] = Kx, Ox += 4;
```

#### 361. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3448` → after: `L3448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3448) · [Before (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3448)

```diff
-           this._spriteBuffer = new Ks.c(ss, Qs, !1, 2), Fs = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
+           this._spriteBuffer = new cx.b(xx, Hx, !1, 2), tx = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
```

#### 362. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3499` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3499) · [Before (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3499)

```diff
-         const Ks = Ds.i.rO[0].RJ(this._scene?.floatingOriginOffset || Ds.m.ZeroReadOnly);
+         const cx = hx.j.hj[0].xR(this._scene?.floatingOriginOffset || hx.n.ZeroReadOnly);
```

#### 363. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3503` → after: `L3503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3503) · [Before (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3503)

```diff
-           this.isLocal && (Ds.m.TransformNormalToRef(ss, this._emitterWorldMatrix, Ds.i.rO[0]), ss = Ds.i.rO[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[ws++] = ss.x, this._vertexData[ws++] = ss.y, this._vertexData[ws++] = ss.z
+           this.isLocal && (hx.n.TransformNormalToRef(xx, this._emitterWorldMatrix, hx.j.hj[0]), xx = hx.j.hj[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[Kx++] = xx.x, this._vertexData[Kx++] = xx.y, this._vertexData[Kx++] = xx.z
```

#### 364. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3506)

```diff
-           this.isLocal && (Ds.m.TransformNormalToRef(ss, this._emitterWorldMatrix, Ds.i.rO[0]), ss = Ds.i.rO[0]), 0 === ss.x && 0 === ss.z && (ss.x = .001), this._vertexData[ws++] = ss.x, this._vertexData[ws++] = ss.y, this._vertexData[ws++] = ss.z
+           this.isLocal && (hx.n.TransformNormalToRef(xx, this._emitterWorldMatrix, hx.j.hj[0]), xx = hx.j.hj[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[Kx++] = xx.x, this._vertexData[Kx++] = xx.y, this._vertexData[Kx++] = xx.z
```

#### 365. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3526` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3526) · [Before (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3526)

```diff
-           this._emitterWorldMatrix = Ds.c.Translation(ss.x, ss.y, ss.z)
+           this._emitterWorldMatrix = hx.b.Translation(xx.x, xx.y, xx.z)
```

#### 366. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3534` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3534) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3534)

```diff
-         const Ts = [Ks.n.PositionKind, Ks.n.ColorKind, "angle", "offset", "size"];
+         const rx = [cx.k.PositionKind, cx.k.ColorKind, "angle", "offset", "size"];
```

#### 367. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3542` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3542) · [Before (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3542)

```diff
-         return (0, Ys.b)(Ts), ss && Ts.push("particlesInfos"), Qs && Ts.push("logarithmicDepthConstant"), fs && (Ts.push("vFogInfos"), Ts.push("vFogColor")), Ts
+         return (0, qx.e)(rx), xx && rx.push("particlesInfos"), Hx && rx.push("logarithmicDepthConstant"), Ox && (rx.push("vFogInfos"), rx.push("vFogColor")), rx
```

#### 368. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3546` → after: `L3546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3546) · [Before (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3546)

```diff
-         if (this._scene && ((0, Ys.i)(this, this._scene, ss), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && ss.push("#define FOG")), this._isAnimationSheetEnabled && ss.push("#define ANIMATESHEET"), this.useLogarithmicDepth && ss.push("#define LOGARITHMI … [truncated]
+         if (this._scene && ((0, qx.k)(this, this._scene, xx), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && xx.push("#define FOG")), this._isAnimationSheetEnabled && xx.push("#define ANIMATESHEET"), this.useLogarithmicDepth && xx.push("#define LOGARITHMI … [truncated]
```

#### 369. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3560` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3560) · [Before (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3560)

```diff
-         Qs.push(...uQ._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), ss.push(...uQ._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDep … [truncated]
+         Hx.push(...QH._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), xx.push(...QH._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDep … [truncated]
```

#### 370. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3569-L3570` → after: `L3569-L3570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3569-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3569-L3570) · [Before (L3569-L3570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3569-L3570)

```diff
-           Ks = rQ.e._PrepareStringDefines(Ds, Ts),
-           ls = Ks ? rQ.e.GetConfiguration(Ds) : void 0;
+           cx = MH.c._PrepareStringDefines(hx, rx),
+           Jx = cx ? MH.c.GetConfiguration(hx) : void 0;
```

#### 371. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3572` → after: `L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3572) · [Before (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3572)

```diff
-         Fs || (Fs = this._drawWrappers[Ds] = [], 0 === Ds || this._renderPassObserver || (this._renderPassObserver = ((Qs = this._engine)._onReleaseRenderPassObservable ?? (Qs._onReleaseRenderPassObservable = new ws.e)).add((ss => {
+         tx || (tx = this._drawWrappers[hx] = [], 0 === hx || this._renderPassObserver || (this._renderPassObserver = ((Hx = this._engine)._onReleaseRenderPassObservable ?? (Hx._onReleaseRenderPassObservable = new Kx.c)).add((xx => {
```

#### 372. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3580` → after: `L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3580) · [Before (L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3580)

```diff
-         vs || (vs = new zs.d(this._engine), vs.drawContext && (vs.drawContext.useInstancing = this._useInstancing), Fs[ss] = vs);
+         Sx || (Sx = new Ux.b(this._engine), Sx.drawContext && (Sx.drawContext.useInstancing = this._useInstancing), tx[xx] = Sx);
```

#### 373. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3602` → after: `L3602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3602) · [Before (L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3602)

```diff
-           fs = rQ.e.GetConfiguration(Qs);
+           Ox = MH.c.GetConfiguration(Hx);
```

#### 374. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3608` → after: `L3608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3608) · [Before (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3608)

```diff
-           const Qs = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Ds.m.ZeroReadOnly, Ds.i.rO[0]);
+           const Hx = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || hx.n.ZeroReadOnly, hx.j.hj[0]);
```

#### 375. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3666` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3666) · [Before (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3666)

```diff
-         this._engine.isWebGPU && !uQ.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([fs.e(670).then((() => fs(65187))), fs.e(664).then((() => fs(65191)))])) : await Promise.all([fs.e(653).then((() => fs(65197))), Promise.all([fs.e(646), fs.e(679)]).then((() => fs(65200) … [truncated]
+         this._engine.isWebGPU && !QH.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Ox.e(670).then((() => Ox(65523))), Ox.e(664).then((() => Ox(65525)))])) : await Promise.all([Ox.e(653).then((() => Ox(65530))), Promise.all([Ox.e(646), Ox.e(679)]).then((() => Ox(65535) … [truncated]
```

#### 376. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3697` → after: `L3697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3697) · [Before (L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3697)

```diff
-         this._scene && ((0, Ys.e)(fs, this, this._scene), this.applyFog && (0, gs.h)(this._scene, void 0, fs)), ls.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (ws.invertToRef(Ds.i.Matrix[0]), fs.setMatrix("invView", Ds.i.Matrix[0])), fs._multiTarget && this._bindGeometryRenderin … [truncated]
+         this._scene && ((0, qx.h)(Ox, this, this._scene), this.applyFog && (0, Lx.g)(this._scene, void 0, Ox)), Jx.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Kx.invertToRef(hx.j.Matrix[0]), Ox.setMatrix("invView", hx.j.Matrix[0])), Ox._multiTarget && this._bindGeometryRenderin … [truncated]
```

#### 377. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3700` → after: `L3700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3700) · [Before (L3700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3700)

```diff
-           rQ.e._BindAttachmentsForEffect(Ts, fs) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(fs), this._useInstancing ? this._scene?.forceWireframe ? Ts.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._cap … [truncated]
+           MH.c._BindAttachmentsForEffect(rx, Ox) && (this._onBeforeDrawParticlesObservable && this._onBeforeDrawParticlesObservable.notifyObservers(Ox), this._useInstancing ? this._scene?.forceWireframe ? rx.drawElementsType(6, 0, 10, this._useFixedCapacityForSnapshot ? this._cap … [truncated]
```

#### 378. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3702` → after: `L3702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3702) · [Before (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3702)

```diff
-           rQ.e._RestoreAttachments(Ts)
+           MH.c._RestoreAttachments(rx)
```

#### 379. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3718-L3719` → after: `L3718-L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3718-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3718-L3719) · [Before (L3718-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3718-L3719)

```diff
-           const ss = this._scene.Lk.indexOf(this);
-           ss > -1 && this._scene.Lk.splice(ss, 1), this._scene._activeParticleSystems.dispose()
+           const xx = this._scene.QG.indexOf(this);
+           xx > -1 && this._scene.QG.splice(xx, 1), this._scene._activeParticleSystems.dispose()
```

#### 380. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3721) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3721)

```diff
-         this.sV.notifyObservers(this), this.sV.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
+         this.gL.notifyObservers(this), this.gL.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
```

#### 381. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3725` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3725) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3725)

```diff
-     var IQ, pQ = fs(39095);
+     var mH, sH = Ox(39478);
```

#### 382. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3733` → after: `L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3733) · [Before (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3733)

```diff
-           ss.emitter = new Qs("SubemitterSystemEmitter", ss.Rm()), ss._disposeEmitterOnDispose = !0
+           xx.emitter = new Hx("SubemitterSystemEmitter", xx.qL()), xx._disposeEmitterOnDispose = !0
```

#### 383. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3739` → after: `L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3739) · [Before (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3739)

```diff
-           if (ss instanceof Ds.m) ss = ss.clone();
+           if (xx instanceof hx.n) xx = xx.clone();
```

#### 384. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3741` → after: `L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3741) · [Before (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3741)

```diff
-             ss = new((0, pQ.d)("BABYLON.Mesh"))("", ss.Rm()), ss.isVisible = !1
+             xx = new((0, sH.d)("BABYLON.Mesh"))("", xx.qL()), xx.isVisible = !1
```

#### 385. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3743` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3743) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3743)

```diff
-         } else ss = new Ds.m;
+         } else xx = new hx.n;
```

#### 386. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3753` → after: `L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3753) · [Before (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3753)

```diff
-         throw (0, qs.i)("ParseParticle")
+         throw (0, lx.k)("ParseParticle")
```

#### 387. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3764-L3765` → after: `L3764-L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3764-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3764-L3765) · [Before (L3764-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3764-L3765)

```diff
-     var qQ = fs(42294),
-       mQ = fs(42422);
+     var lH = Ox(42617),
+       eH = Ox(42758);
```

#### 388. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3772` → after: `L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3772) · [Before (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3772)

```diff
-         const ws = Ds.i.rO[0];
+         const Kx = hx.j.hj[0];
```

#### 389. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3776` → after: `L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3776) · [Before (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3776)

```diff
-           const ss = Ds.i.rO[1];
+           const xx = hx.j.hj[1];
```

#### 390. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3779` → after: `L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3779) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3779)

```diff
-         Ts ? Qs.RJ(ws) : Ds.m.TransformNormalToRef(ws, ss, Qs)
+         rx ? Hx.xR(Kx) : hx.n.TransformNormalToRef(Kx, xx, Hx)
```

#### 391. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3782-L3783` → after: `L3782-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3782-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3782-L3783) · [Before (L3782-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3782-L3783)

```diff
-         const ws = Ds.i.rO[0];
-         this.particlePositionGenerator && this.particlePositionGenerator !== iQ ? this.particlePositionGenerator(-1, fs, ws) : ws.set(0, 0, 0), Ts ? Qs.RJ(ws) : Ds.m.TransformCoordinatesToRef(ws, ss, Qs)
+         const Kx = hx.j.hj[0];
+         this.particlePositionGenerator && this.particlePositionGenerator !== pH ? this.particlePositionGenerator(-1, Ox, Kx) : Kx.set(0, 0, 0), rx ? Hx.xR(Kx) : hx.n.TransformCoordinatesToRef(Kx, xx, Hx)
```

#### 392. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3787` → after: `L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3787) · [Before (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3787)

```diff
-         return as.e.DeepCopy(this, ss), ss
+         return ix.d.DeepCopy(this, xx), xx
```

#### 393. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3805-L3807` → after: `L3805-L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3805-L3807) · [Before (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3805-L3807)

```diff
-     const EQ = Ds.m.Zero(),
-       zQ = Ds.m.Zero(),
-       YQ = Ds.m.Zero();
+     const RH = hx.n.Zero(),
+       UH = hx.n.Zero(),
+       qH = hx.n.Zero();
```

#### 394. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3810` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3810) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3810)

```diff
-         this.strength = 0, this.position = Ds.m.Zero()
+         this.strength = 0, this.position = hx.n.Zero()
```

#### 395. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3819` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3819) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3819)

```diff
-           position: this.position.aDs(),
+           position: this.position.Jhx(),
```

#### 396. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3849` → after: `L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3849) · [Before (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3849)

```diff
-             const Qs = this.Rm()?.getTransformMatrix();
+             const Hx = this.qL()?.getTransformMatrix();
```

#### 397. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3921` → after: `L3921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3921) · [Before (L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3921)

```diff
-         ws = fs instanceof qQ.c ? null : fs;
+         Kx = Ox instanceof lH.d ? null : Ox;
```

#### 398. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3932` → after: `L3932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3932) · [Before (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3932)

```diff
-         if (ss.emitterId || 0 === ss.emitterId || void 0 !== ss.emitter ? (ss.emitterId || 0 === ss.emitterId) && ws ? (Qs.emitter = ws.getLastMeshById(ss.emitterId), Qs.emitter || (Qs.emitter = Ds.m.Zero())) : Qs.emitter = Ds.m.FromArray(ss.emitter) : Qs.emitter = Ds.m.Zero(), Q … [truncated]
+         if (xx.emitterId || 0 === xx.emitterId || void 0 !== xx.emitter ? (xx.emitterId || 0 === xx.emitterId) && Kx ? (Hx.emitter = Kx.getLastMeshById(xx.emitterId), Hx.emitter || (Hx.emitter = hx.n.Zero())) : Hx.emitter = hx.n.FromArray(xx.emitter) : Hx.emitter = hx.n.Zero(), H … [truncated]
```

#### 399. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3940-L3941` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3940-L3941) · [Before (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3940-L3941)

```diff
-         if (ss.autoAnimate && ws && ws.beginAnimation(Qs, ss.autoAnimateFrom, ss.autoAnimateTo, ss.autoAnimateLoop, ss.autoAnimateSpeed || 1), Qs.startDelay = 0 | ss.startDelay, Qs.minAngularSpeed = ss.minAngularSpeed, Qs.maxAngularSpeed = ss.maxAngularSpeed, Qs.minSize = ss.minS … [truncated]
-           for (const Ds of ss.colorGradients) Qs.addColorGradient(Ds.gradient, Us.e.FromArray(Ds.color1), Ds.color2 ? Us.e.FromArray(Ds.color2) : void 0);
+         if (xx.autoAnimate && Kx && Kx.beginAnimation(Hx, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), Hx.startDelay = 0 | xx.startDelay, Hx.minAngularSpeed = xx.minAngularSpeed, Hx.maxAngularSpeed = xx.maxAngularSpeed, Hx.minSize = xx.minS … [truncated]
+           for (const hx of xx.colorGradients) Hx.addColorGradient(hx.gradient, Dx.g.FromArray(hx.color1), hx.color2 ? Dx.g.FromArray(hx.color2) : void 0);
```

#### 400. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3943` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3943) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3943)

```diff
-           for (const fs of ss.rampGradients) Qs.addRampGradient(fs.gradient, Us.d.FromArray(fs.color));
+           for (const Ox of xx.rampGradients) Hx.addRampGradient(Ox.gradient, Dx.e.FromArray(Ox.color));
```

#### 401. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3989` → after: `L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3989) · [Before (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3989)

```diff
-               ls = new es.g;
+               Jx = new fx.h;
```

#### 402. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L3992` → after: `L3992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R3992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L3992) · [Before (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L3992)

```diff
-               ls = new es.c;
+               Jx = new fx.e;
```

#### 403. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4007` → after: `L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4007) · [Before (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4007)

```diff
-               ls = new Hs.c
+               Jx = new ox.e
```

#### 404. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4010` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4010) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4010)

```diff
-         } else ls = new Hs.c, ls.parse(ss, ws);
+         } else Jx = new ox.e, Jx.parse(xx, Kx);
```

#### 405. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4019` → after: `L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4019) · [Before (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4019)

```diff
-         if (Qs instanceof qQ.c ? ls = Qs : (Fs = Qs, ls = Fs.tO()), ss.customShader && (0, qs.d)(ls.createEffectForParticles)) {
+         if (Hx instanceof lH.d ? Jx = Hx : (tx = Hx, Jx = tx.rj()), xx.customShader && (0, lx.c)(Jx.createEffectForParticles)) {
```

#### 406. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4024-L4026` → after: `L4024-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4024-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4024-L4026) · [Before (L4024-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4024-L4026)

```diff
-         const as = new WQ(Ks, ws || ss.gH, Qs, vs, ss.isAnimationSheetEnabled);
-         if (as.customShader = Hs, as._rootUrl = fs, ss.id && (as.id = ss.id), ss.subEmitters) {
-           as.subEmitters = [];
+         const ix = new wH(cx, Kx || xx.ji, Hx, Sx, xx.isAnimationSheetEnabled);
+         if (ix.customShader = ox, ix._rootUrl = Ox, xx.id && (ix.id = xx.id), xx.subEmitters) {
+           ix.subEmitters = [];
```

#### 407. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4030) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4030)

```diff
-             as.subEmitters.push(ss)
+             ix.subEmitters.push(xx)
```

#### 408. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4036` → after: `L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4036) · [Before (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4036)

```diff
-             ss.position = Ds.m.FromArray(Us.position), ss.strength = Us.strength, as.addAttractor(ss)
+             xx.position = hx.n.FromArray(Dx.position), xx.strength = Dx.strength, ix.addAttractor(xx)
```

#### 409. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4038` → after: `L4038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4038) · [Before (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4038)

```diff
-         return WQ._Parse(ss, as, Qs, fs), ss.textureMask && (as.textureMask = Us.e.FromArray(ss.textureMask)), ss.worldOffset && (as.worldOffset = Ds.m.FromArray(ss.worldOffset)), ss.preventAutoStart && (as.preventAutoStart = ss.preventAutoStart), ss.metadata && (as.metadata = ss … [truncated]
+         return wH._Parse(xx, ix, Hx, Ox), xx.textureMask && (ix.textureMask = Dx.g.FromArray(xx.textureMask)), xx.worldOffset && (ix.worldOffset = hx.n.FromArray(xx.worldOffset)), xx.preventAutoStart && (ix.preventAutoStart = xx.preventAutoStart), xx.metadata && (ix.metadata = xx … [truncated]
```

#### 410. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4043` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4043) · [Before (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4043)

```diff
-         if (WQ._Serialize(Qs, this, ss), Qs.textureMask = this.textureMask.aDs(), Qs.customShader = this.customShader, Qs.preventAutoStart = this.preventAutoStart, Qs.worldOffset = this.worldOffset.aDs(), this.metadata && (Qs.metadata = this.metadata), this.subEmitters) {
+         if (wH._Serialize(Hx, this, xx), Hx.textureMask = this.textureMask.Jhx(), Hx.customShader = this.customShader, Hx.preventAutoStart = this.preventAutoStart, Hx.worldOffset = this.worldOffset.Jhx(), this.metadata && (Hx.metadata = this.metadata), this.subEmitters) {
```

#### 411. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4058` → after: `L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4058) · [Before (L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4058)

```diff
-         if (ss.name = Qs.name, ss.id = Qs.id, ss.gH = Qs.getCapacity(), ss.disposeOnStop = Qs.disposeOnStop, ss.manualEmitCount = Qs.manualEmitCount, Qs.emitter.position) {
+         if (xx.name = Hx.name, xx.id = Hx.id, xx.ji = Hx.getCapacity(), xx.disposeOnStop = Hx.disposeOnStop, xx.manualEmitCount = Hx.manualEmitCount, Hx.emitter.position) {
```

#### 412. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4063` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4063) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4063)

```diff
-           ss.emitter = fs.aDs()
+           xx.emitter = Ox.Jhx()
```

#### 413. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4073` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4073) · [Before (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4073)

```diff
-           } ss.isLocal = Qs.isLocal, mQ.e.AppendSerializedAnimations(Qs, ss), ss.beginAnimationOnStart = Qs.beginAnimationOnStart, ss.beginAnimationFrom = Qs.beginAnimationFrom, ss.beginAnimationTo = Qs.beginAnimationTo, ss.beginAnimationLoop = Qs.beginAnimationLoop, ss.startDela … [truncated]
+           } xx.isLocal = Hx.isLocal, eH.c.AppendSerializedAnimations(Hx, xx), xx.beginAnimationOnStart = Hx.beginAnimationOnStart, xx.beginAnimationFrom = Hx.beginAnimationFrom, xx.beginAnimationTo = Hx.beginAnimationTo, xx.beginAnimationLoop = Hx.beginAnimationLoop, xx.startDela … [truncated]
```

#### 414. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4080` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4080) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4080)

```diff
-               color1: Qs.color1.aDs()
+               color1: Hx.color1.Jhx()
```

#### 415. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4082` → after: `L4082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4082) · [Before (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4082)

```diff
-             Qs.color2 ? fs.color2 = Qs.color2.aDs() : fs.color2 = Qs.color1.aDs(), ss.colorGradients.push(fs)
+             Hx.color2 ? Ox.color2 = Hx.color2.Jhx() : Ox.color2 = Hx.color1.Jhx(), xx.colorGradients.push(Ox)
```

#### 416. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4091` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4091) · [Before (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4091)

```diff
-               color: Qs.color.aDs()
+               color: Hx.color.Jhx()
```

#### 417. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4174-L4175` → after: `L4174-L4175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4174-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4174-L4175) · [Before (L4174-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4174-L4175)

```diff
-         const as = Qs.getStartSizeGradients();
-         if (as) {
+         const ix = Hx.getStartSizeGradients();
+         if (ix) {
```

#### 418. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4177` → after: `L4177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4177) · [Before (L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4177)

```diff
-           for (const Qs of as) {
+           for (const Hx of ix) {
```

#### 419. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4217` → after: `L4217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4217) · [Before (L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4217)

```diff
-         if ((0, qs.d)(Ds.createEffectForParticles) && null != this.customShader) {
+         if ((0, lx.c)(hx.createEffectForParticles) && null != this.customShader) {
```

#### 420. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4221` → after: `L4221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4221) · [Before (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4221)

```diff
-           Ts[0] ? Ts[0].effect = Qs : this.setCustomEffect(Qs, 0)
+           rx[0] ? rx[0].effect = Hx : this.setCustomEffect(Hx, 0)
```

#### 421. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4234` → after: `L4234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4234) · [Before (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4234)

```diff
-   54481: (ss, Qs, fs) => {
+   55003: (xx, Hx, Ox) => {
```

#### 422. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4239-L4253` → after: `L4239-L4253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4239-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4239-L4253) · [Before (L4239-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4239-L4253)

```diff
-     var Ts = fs(42400),
-       ws = fs(42406),
-       Ds = fs(42422),
-       Ks = fs(39044),
-       ls = fs(42670),
-       Fs = fs(42740),
-       vs = fs(54432),
-       Us = fs(43371),
-       Hs = fs(42484),
-       as = fs(39095),
-       Bs = fs(42764),
-       Os = fs(42745),
-       As = fs(42728),
-       Ms = fs(42719);
-     class ys extends ls.c {
+     var rx = Ox(42735),
+       Kx = Ox(42738),
+       hx = Ox(42758),
+       cx = Ox(39424),
+       Jx = Ox(43036),
+       tx = Ox(43093),
+       Sx = Ox(54943),
+       Dx = Ox(43756),
+       ox = Ox(42841),
+       ix = Ox(39478),
+       Xx = Ox(43117),
+       Ix = Ox(43098),
+       jx = Ox(43085),
+       Nx = Ox(43083);
+     class Ax extends Jx.b {
```

#### 423. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4261` → after: `L4261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4261) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4261)

```diff
-         case vs.b.TEXTURETYPE_HALF_FLOAT:
+         case Sx.e.TEXTURETYPE_HALF_FLOAT:
```

#### 424. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4263` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4263) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4263)

```diff
-         case vs.b.TEXTURETYPE_FLOAT:
+         case Sx.e.TEXTURETYPE_FLOAT:
```

#### 425. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4271` → after: `L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4271) · [Before (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4271)

```diff
-       let Qs, ls, vs, as, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs = Fs.c,
+       let Hx, Jx, Sx, ix, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx = tx.d,
```

#### 426. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4304` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4304) · [Before (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4304)

```diff
-           super(ss, Qs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Ts.l)(this, us, 1), this.turbidity = ((0, Ts.l)(this, Is), (0, Ts.l)(this, ps, 10)), this.rayleigh = ((0, Ts.l)(this, xs), (0, Ts.l)(this, qs, 2)), this.mieCoeff … [truncated]
+           super(xx, Hx, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, rx.k)(this, Qx, 1), this.turbidity = ((0, rx.k)(this, mx), (0, rx.k)(this, sx, 10)), this.rayleigh = ((0, rx.k)(this, nx), (0, rx.k)(this, lx, 2)), this.mieCoeff … [truncated]
```

#### 427. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4320` → after: `L4320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4320) · [Before (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4320)

```diff
-             Ds = this.Rm();
+             hx = this.qL();
```

#### 428. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4322` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4322) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4322)

```diff
-           if ((0, Ms.eb)(Qs, Ds, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, ws, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Ms.S)(Qs, ws, !0, !1), ws.IMAGEPROCESSINGPOSTPROCESS !== Ds.imageProcessingConfiguration.applyByPostProcess && ws.mar … [truncated]
+           if ((0, Nx.eb)(Hx, hx, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Kx, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Nx.U)(Hx, Kx, !0, !1), Kx.IMAGEPROCESSINGPOSTPROCESS !== hx.imageProcessingConfiguration.applyByPostProcess && Kx.mar … [truncated]
```

#### 429. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4324` → after: `L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4324) · [Before (L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4324)

```diff
-             const Qs = new Os.e;
+             const Hx = new Ix.b;
```

#### 430. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4326-L4327` → after: `L4326-L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4326-L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4326-L4327) · [Before (L4326-L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4326-L4327)

```diff
-             const Ts = [Us.c.PositionKind];
-             ws.VERTEXCOLOR && Ts.push(Us.c.ColorKind);
+             const rx = [Dx.g.PositionKind];
+             Kx.VERTEXCOLOR && rx.push(Dx.g.ColorKind);
```

#### 431. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4330` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4330) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4330)

```diff
-             (0, As.b)(ls);
+             (0, jx.e)(Jx);
```

#### 432. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4332` → after: `L4332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4332) · [Before (L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4332)

```diff
-             fs.setEffect(Ds.tO().createEffect(Ks, {
+             Ox.setEffect(hx.rj().createEffect(cx, {
```

#### 433. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4343` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4343) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4343)

```diff
-             }, Ds.tO()), ws, this._materialContext)
+             }, hx.rj()), Kx, this._materialContext)
```

#### 434. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4348` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4348) · [Before (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4348)

```diff
-           const Ts = this.Rm(),
+           const rx = this.qL(),
```

#### 435. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4353` → after: `L4353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4353) · [Before (L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4353)

```diff
-           this._activeEffect = Ds, this.bindOnlyWorldMatrix(ss), this._activeEffect.setMatrix("viewProjection", Ts.getTransformMatrix()), this._mustRebind(Ts, Ds, fs) && ((0, As.e)(Ds, this, Ts), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._ … [truncated]
+           this._activeEffect = hx, this.bindOnlyWorldMatrix(xx), this._activeEffect.setMatrix("viewProjection", rx.getTransformMatrix()), this._mustRebind(rx, hx, Ox) && ((0, jx.h)(hx, this, rx), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._ … [truncated]
```

#### 436. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4357` → after: `L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4357) · [Before (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4357)

```diff
-             this._cameraPosition.x = ss.m[12], this._cameraPosition.y = ss.m[13], this._cameraPosition.z = ss.m[14], this._activeEffect.setVector3("cameraPosition", Ks.TmpVectors.rO[0].RJ(this._cameraPosition).MFs(Ts.floatingOriginOffset))
+             this._cameraPosition.x = xx.m[12], this._cameraPosition.y = xx.m[13], this._cameraPosition.z = xx.m[14], this._activeEffect.setVector3("cameraPosition", cx.TmpVectors.hj[0].xR(this._cameraPosition).htx(rx.floatingOriginOffset))
```

#### 437. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4360` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4360) · [Before (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4360)

```diff
-             const ss = Ts.tO()._currentRenderTarget;
+             const xx = rx.rj()._currentRenderTarget;
```

#### 438. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4366` → after: `L4366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4366) · [Before (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4366)

```diff
-             this.sunPosition.x = this.distance * Math.cos(Qs) * Math.cos(ss), this.sunPosition.y = this.distance * Math.sin(-ss), this.sunPosition.z = this.distance * Math.sin(Qs) * Math.cos(ss), Ks.Quaternion.FromUnitVectorsToRef(Ks.rO.UpReadOnly, this.up, this._skyOrientation), … [truncated]
+             this.sunPosition.x = this.distance * Math.cos(Hx) * Math.cos(xx), this.sunPosition.y = this.distance * Math.sin(-xx), this.sunPosition.z = this.distance * Math.sin(Hx) * Math.cos(xx), cx.Quaternion.FromUnitVectorsToRef(cx.hj.UpReadOnly, this.up, this._skyOrientation), … [truncated]
```

#### 439. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4377` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4377) · [Before (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4377)

```diff
-           return Ds.e.Clone((() => new ss(Qs, this.Rm())), this)
+           return hx.c.Clone((() => new xx(Hx, this.qL())), this)
```

#### 440. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4387` → after: `L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4387) · [Before (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4387)

```diff
-           return Ds.e.Parse((() => new ss(Qs.name, fs)), Qs, fs, Ts)
+           return hx.c.Parse((() => new xx(Hx.name, Ox)), Hx, Ox, rx)
```

#### 441. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4391` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4391) · [Before (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4391)

```diff
-         Qs = [(0, ws.J)()], ls = [(0, ws.J)()], vs = [(0, ws.J)()], as = [(0, ws.J)()], ns = [(0, ws.J)()], Ns = [(0, ws.J)()], cs = [(0, ws.J)()], Gs = [(0, ws.J)()], Cs = [(0, ws.F)()], ks = [(0, ws.J)()], hs = [(0, ws.F)()], Zs = [(0, ws.F)()], Ls = [(0, ws.J)()], ds = [(0, ws … [truncated]
+         Hx = [(0, Kx.L)()], Jx = [(0, Kx.L)()], Sx = [(0, Kx.L)()], ix = [(0, Kx.L)()], Tx = [(0, Kx.L)()], ax = [(0, Kx.L)()], Px = [(0, Kx.L)()], zx = [(0, Kx.L)()], Wx = [(0, Kx.J)()], Yx = [(0, Kx.L)()], Fx = [(0, Kx.J)()], ux = [(0, Kx.J)()], dx = [(0, Kx.L)()], Gx = [(0, Kx … [truncated]
```

#### 442. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4404` → after: `L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4404) · [Before (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4404)

```diff
-         }, us, Is), (0, Ts.i)(null, null, ls, {
+         }, Qx, mx), (0, rx.h)(null, null, Jx, {
```

#### 443. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4417` → after: `L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4417) · [Before (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4417)

```diff
-         }, ps, xs), (0, Ts.i)(null, null, vs, {
+         }, sx, nx), (0, rx.h)(null, null, Sx, {
```

#### 444. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4430)

```diff
-         }, qs, ms), (0, Ts.i)(null, null, as, {
+         }, lx, ex), (0, rx.h)(null, null, ix, {
```

#### 445. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4443` → after: `L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4443) · [Before (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4443)

```diff
-         }, is, Vs), (0, Ts.i)(null, null, ns, {
+         }, px, Ex), (0, rx.h)(null, null, Tx, {
```

#### 446. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4456` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4456) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4456)

```diff
-         }, Es, zs), (0, Ts.i)(null, null, Ns, {
+         }, Rx, Ux), (0, rx.h)(null, null, ax, {
```

#### 447. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4469` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4469) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4469)

```diff
-         }, Ys, gs), (0, Ts.i)(null, null, cs, {
+         }, qx, Lx), (0, rx.h)(null, null, Px, {
```

#### 448. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4482) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4482)

```diff
-         }, bs, Ws), (0, Ts.i)(null, null, Gs, {
+         }, Vx, wx), (0, rx.h)(null, null, zx, {
```

#### 449. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4495` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4495) · [Before (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4495)

```diff
-         }, Xs, Rs), (0, Ts.i)(null, null, Cs, {
+         }, Bx, Zx), (0, rx.h)(null, null, Wx, {
```

#### 450. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4508` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4508) · [Before (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4508)

```diff
-         }, Ps, os), (0, Ts.i)(null, null, ks, {
+         }, gx, Cx), (0, rx.h)(null, null, Yx, {
```

#### 451. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4521` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4521) · [Before (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4521)

```diff
-         }, Ss, sQ), (0, Ts.i)(null, null, hs, {
+         }, kx, yx), (0, rx.h)(null, null, Fx, {
```

#### 452. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4534` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4534) · [Before (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4534)

```diff
-         }, QQ, fQ), (0, Ts.i)(null, null, Zs, {
+         }, vx, xH), (0, rx.h)(null, null, ux, {
```

#### 453. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4547` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4547) · [Before (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4547)

```diff
-         }, TQ, wQ), (0, Ts.i)(null, null, Ls, {
+         }, HH, OH), (0, rx.h)(null, null, dx, {
```

#### 454. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4560` → after: `L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4560) · [Before (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4560)

```diff
-         }, DQ, KQ), (0, Ts.i)(null, null, ds, {
+         }, rH, KH), (0, rx.h)(null, null, Gx, {
```

#### 455. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4573` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4573) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4573)

```diff
-         }, lQ, FQ), (0, Ts.i)(null, null, ts, {
+         }, hH, cH), (0, rx.h)(null, null, bx, {
```

#### 456. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4592` → after: `L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4592) · [Before (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4592)

```diff
-       })(), ss._ShaderLoader = new Bs.e((() => [fs.e(654).then((() => fs(65204))), fs.e(647).then((() => fs(65212)))]), (() => [fs.e(671).then((() => fs(65218))), fs.e(665).then((() => fs(65225)))])), ss
+       })(), xx._ShaderLoader = new Xx.b((() => [Ox.e(654).then((() => Ox(65543))), Ox.e(647).then((() => Ox(65545)))]), (() => [Ox.e(671).then((() => Ox(65551))), Ox.e(665).then((() => Ox(65559)))])), xx
```

#### 457. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4594` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/284.js#L4594) · [Before (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/284.js#L4594)

```diff
-     (0, as.h)("BABYLON.SkyMaterial", ns)
+     (0, ix.f)("BABYLON.SkyMaterial", Tx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   43314: (ss, Qs, fs) => {
+   43690: (xx, Hx, Ox) => {
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L6-L8)

```diff
-       b: () => Ks,
-       c: () => Us,
-       f: () => vs
+       d: () => cx,
+       f: () => Dx,
+       h: () => Sx
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L10-L11)

```diff
-     var Ts, ws = fs(39085),
-       Ds = fs(39049);
+     var rx, Kx = Ox(39472),
+       hx = Ox(39428);
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L67)

```diff
-         this.centerPoint = new Ds.k((ws * (Qs.y - fs.y) - Ks * (ss.y - Qs.y)) / Fs, ((ss.x - Qs.x) * Ks - (Qs.x - fs.x) * ws) / Fs), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = ls.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         this.centerPoint = new hx.m((Kx * (Hx.y - Ox.y) - cx * (xx.y - Hx.y)) / tx, ((xx.x - Hx.x) * cx - (Hx.x - Ox.x) * Kx) / tx), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Jx.BetweenTwoPoints(this.centerPoint, this.startPoint);
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L71)

```diff
-         Us - vs > 180 && (Us -= 360), Us - vs < -180 && (Us += 360), Hs - Us > 180 && (Hs -= 360), Hs - Us < -180 && (Hs += 360), this.orientation = Us - vs < 0 ? 0 : 1, this.angle = ls.FromDegrees(0 === this.orientation ? vs - Hs : Hs - vs)
+         Dx - Sx > 180 && (Dx -= 360), Dx - Sx < -180 && (Dx += 360), ox - Dx > 180 && (ox -= 360), ox - Dx < -180 && (ox += 360), this.orientation = Dx - Sx < 0 ? 0 : 1, this.angle = Jx.FromDegrees(0 === this.orientation ? Sx - ox : ox - Sx)
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L76)

```diff
-         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Ds.k(ss, Qs))
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new hx.m(xx, Hx))
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L80)

```diff
-         const fs = new Ds.k(ss, Qs),
+         const Ox = new hx.m(xx, Hx),
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L88-L89` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L88-L89) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L88-L89)

```diff
-           ls = new Ds.k(ss, Qs),
-           vs = new Ds.k(fs, Ts),
+           Jx = new hx.m(xx, Hx),
+           Sx = new hx.m(Ox, rx),
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L93)

```diff
-         let as = Us.startAngle.radians() + Hs;
+         let ix = Dx.startAngle.radians() + ox;
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L95-L97)

```diff
-           const ss = Math.cos(as) * Us.radius + Us.centerPoint.x,
-             Qs = Math.sin(as) * Us.radius + Us.centerPoint.y;
-           this.addLineTo(ss, Qs), as += Hs
+           const xx = Math.cos(ix) * Dx.radius + Dx.centerPoint.x,
+             Hx = Math.sin(ix) * Dx.radius + Dx.centerPoint.y;
+           this.addLineTo(xx, Hx), ix += ox
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L122-L123` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L122-L123) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L122-L123)

```diff
-             as = ls(Us, Fs.y, Qs, Ts, Ds);
-           this.addLineTo(Hs, as)
+             ix = Jx(Dx, tx.y, Hx, rx, hx);
+           this.addLineTo(ox, ix)
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L172)

```diff
-         if (ss < 0 || ss > 1) return Ds.k.Zero();
+         if (xx < 0 || xx > 1) return hx.m.Zero();
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L183)

```diff
-             return new Ds.k(ws.x + ss.x * Ts, ws.y + ss.y * Ts)
+             return new hx.m(Kx.x + xx.x * rx, Kx.y + xx.y * rx)
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L187)

```diff
-         return Ds.k.Zero()
+         return hx.m.Zero()
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L195)

```diff
-         Ts = Ts > 2 ? Ts : 3;
+         rx = rx > 2 ? rx : 3;
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L198)

```diff
-         for (let ls = 0; ls <= Ts; ls++) ws.push(new Ds.m(Ks(ls / Ts, ss.x, Qs.x, fs.x), Ks(ls / Ts, ss.y, Qs.y, fs.y), Ks(ls / Ts, ss.z, Qs.z, fs.z)));
+         for (let Jx = 0; Jx <= rx; Jx++) Kx.push(new hx.n(cx(Jx / rx, xx.x, Hx.x, Ox.x), cx(Jx / rx, xx.y, Hx.y, Ox.y), cx(Jx / rx, xx.z, Hx.z, Ox.z)));
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L202)

```diff
-         ws = ws > 3 ? ws : 4;
+         Kx = Kx > 3 ? Kx : 4;
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L205)

```diff
-         for (let Fs = 0; Fs <= ws; Fs++) Ks.push(new Ds.m(ls(Fs / ws, ss.x, Qs.x, fs.x, Ts.x), ls(Fs / ws, ss.y, Qs.y, fs.y, Ts.y), ls(Fs / ws, ss.z, Qs.z, fs.z, Ts.z)));
+         for (let tx = 0; tx <= Kx; tx++) cx.push(new hx.n(Jx(tx / Kx, xx.x, Hx.x, Ox.x, rx.x), Jx(tx / Kx, xx.y, Hx.y, Ox.y, rx.y), Jx(tx / Kx, xx.z, Hx.z, Ox.z, rx.z)));
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L211)

```diff
-         for (let Fs = 0; Fs <= ws; Fs++) Ks.push(Ds.m.Hermite(ss, Qs, fs, Ts, Fs * ls));
+         for (let tx = 0; tx <= Kx; tx++) cx.push(hx.n.Hermite(xx, Hx, Ox, rx, tx * Jx));
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L222)

```diff
-             for (let Fs = 0; Fs < Qs; Fs++) Ts.push(Ds.m.CatmullRom(ss[ls % fs], ss[(ls + 1) % fs], ss[(ls + 2) % fs], ss[(ls + 3) % fs], Ks)), Ks += ws
+             for (let tx = 0; tx < Hx; tx++) rx.push(hx.n.CatmullRom(xx[Jx % Ox], xx[(Jx + 1) % Ox], xx[(Jx + 2) % Ox], xx[(Jx + 3) % Ox], cx)), cx += Kx
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L231-L233` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/285.js#L231-L233) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/285.js#L231-L233)

```diff
-             for (let ss = 0; ss < Qs; ss++) Ts.push(Ds.m.CatmullRom(fs[ls], fs[ls + 1], fs[ls + 2], fs[ls + 3], Ks)), Ks += ws
-           }
-           ls--, Ts.push(Ds.m.CatmullRom(fs[ls], fs[ls + 1], fs[ls + 2], fs[ls + 3], Ks))
+             for (let xx = 0; xx < Hx; xx++) rx.push(hx.n.CatmullRom(Ox[Jx], Ox[Jx + 1], Ox[Jx + 2], Ox[Jx + 3], cx)), cx += Kx
+           }
+           Jx--, rx.push(hx.n.CatmullRom(Ox[Jx], Ox[Jx + 1], Ox[Jx + 2], Ox[Jx + 3], cx))
```
